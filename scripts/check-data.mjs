import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const checkNetwork = process.argv.includes('--network');

const BANNED_WORDS = [
  '必冲',
  '强推',
  '天花板',
  '富矿',
  '实锤',
  '黄埔军校',
  '宝藏赛事',
  '赋能',
  '抓手',
  '闭环',
];

function isHttpUrl(str) {
  if (!str || typeof str !== 'string') return false;
  try {
    const u = new URL(str.trim());
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function collectStrings(obj, pathPrefix = '', out = []) {
  if (typeof obj === 'string') {
    out.push({ path: pathPrefix, value: obj });
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => collectStrings(item, `${pathPrefix}[${idx}]`, out));
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'url' || k === 'source' || k === 'scheduleSource' || k === 'officialUrl') continue;
      collectStrings(v, pathPrefix ? `${pathPrefix}.${k}` : k, out);
    }
  }
  return out;
}

const vite = await createServer({
  root: projectRoot,
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
});

const errors = [];
const warnings = [];
const allUrls = new Set();

try {
  const { seedRecords, recordSchema } = await vite.ssrLoadModule('/lib/ledger.ts');
  const { competitionRows } = await vite.ssrLoadModule('/lib/competition-families.ts');
  const { resolveGuide } = await vite.ssrLoadModule('/lib/competition-guide.ts');
  const { competitionResearch } = await vite.ssrLoadModule('/lib/competition-research.ts');

  // 1. Validate seedRecords
  const idSet = new Set();
  for (const rec of seedRecords) {
    if (idSet.has(rec.id)) {
      errors.push(`[重复ID] lib/ledger-seed.json 存在重复 id: ${rec.id}`);
    }
    idSet.add(rec.id);

    const parsed = recordSchema.safeParse(rec);
    if (!parsed.success) {
      errors.push(`[台账格式] ${rec.id}: ${parsed.error.issues[0]?.message}`);
    }

    const guide = resolveGuide(rec);
    if (!guide.majors || guide.majors.length === 0) {
      errors.push(`[专业归属缺失] ${rec.id} 未关联任何本院本科专业`);
    }
    if (!guide.officialUrl || !isHttpUrl(guide.officialUrl)) {
      errors.push(`[官网链接缺失或非法] ${rec.id}: "${guide.officialUrl}"`);
    } else {
      allUrls.add(guide.officialUrl);
    }
    if (rec.source && isHttpUrl(rec.source)) allUrls.add(rec.source);
    if (rec.scheduleSource && isHttpUrl(rec.scheduleSource)) allUrls.add(rec.scheduleSource);

    for (const { path, value } of collectStrings(rec, `seed.${rec.id}`)) {
      if (/[！!]/.test(value)) {
        errors.push(`[文风检查-感叹号] ${path} 含有感叹号: "${value.slice(0, 40)}..."`);
      }
      for (const word of BANNED_WORDS) {
        if (value.includes(word)) {
          errors.push(`[文风检查-夸大词] ${path} 含有禁用词「${word}」`);
        }
      }
    }
  }

  // 2. Validate all canonical competition rows & deep research coverage
  const rows = competitionRows(seedRecords.filter(r => !r.archived));
  for (const row of rows) {
    const res = competitionResearch[row.key];
    if (!res) {
      errors.push(`[深度档案缺失] 赛事 "${row.key}" (${row.title}) 尚未在 data/research/ 中注册`);
      continue;
    }

    for (const field of ['organizer', 'usualMonths', 'summary']) {
      if (!res[field] || typeof res[field] !== 'string' || res[field].trim().length < 4) {
        errors.push(`[必填字段不足] data/research/items/${row.key}.ts 缺少有效的 ${field}`);
      }
    }

    if (!Array.isArray(res.annualCycle) || res.annualCycle.length < 2) {
      errors.push(`[时间轴不足] ${row.key}.ts 的 annualCycle 至少需要 2 个阶段`);
    }
    if (!Array.isArray(res.pastReferences) || res.pastReferences.length < 2) {
      errors.push(`[往届考题参考不足] ${row.key}.ts 的 pastReferences 至少需要 2 条说明`);
    }
    if (!Array.isArray(res.externalResources) || res.externalResources.length < 2) {
      errors.push(`[外部题库参考不足] ${row.key}.ts 的 externalResources 至少需要 2 个链接`);
    } else {
      for (const ext of res.externalResources) {
        if (!isHttpUrl(ext.url)) {
          errors.push(`[非法外链] ${row.key}.ts externalResources "${ext.label}" URL 无效: ${ext.url}`);
        } else {
          allUrls.add(ext.url);
        }
      }
    }

    if (!Array.isArray(res.sources) || res.sources.length < 1) {
      errors.push(`[官方依据缺失] ${row.key}.ts 的 sources 至少需要 1 个官方出处`);
    } else {
      for (const s of res.sources) {
        if (!isHttpUrl(s.url)) {
          errors.push(`[非法来源链接] ${row.key}.ts sources "${s.label}" URL 无效: ${s.url}`);
        } else {
          allUrls.add(s.url);
        }
      }
    }

    const expectedTracks = row.kind === 'single' ? [row.record.id] : row.records.map(r => r.id);
    for (const tid of expectedTracks) {
      const tr = res.tracks?.[tid];
      if (!tr) {
        errors.push(`[赛道缺失] ${row.key}.ts 的 tracks 中缺少赛道键 "${tid}"`);
        continue;
      }
      for (const tf of ['basis', 'format', 'eligibility', 'assessment', 'majorFit']) {
        if (!tr[tf] || typeof tr[tf] !== 'string' || tr[tf].trim().length < 4) {
          errors.push(`[赛道字段不足] ${row.key}.ts -> tracks["${tid}"].${tf} 为空或过短`);
        }
      }
      if (!Array.isArray(tr.changes) || tr.changes.length < 1) {
        errors.push(`[历届演变缺失] ${row.key}.ts -> tracks["${tid}"].changes 至少需要 1 条记录`);
      } else {
        for (const ch of tr.changes) {
          if (!ch.evidence || !isHttpUrl(ch.evidence.url)) {
            errors.push(`[演变证据URL无效] ${row.key}.ts -> tracks["${tid}"] "${ch.edition}"`);
          } else {
            allUrls.add(ch.evidence.url);
          }
        }
      }
    }

    for (const { path, value } of collectStrings(res, `research.${row.key}`)) {
      if (/[！!]/.test(value)) {
        errors.push(`[文风检查-感叹号] ${path} 含有感叹号: "${value.slice(0, 45)}..."`);
      }
      for (const word of BANNED_WORDS) {
        if (value.includes(word)) {
          errors.push(`[文风检查-夸大词] ${path} 含有禁用词「${word}」`);
        }
      }
    }
  }

  console.log(
    `[check:data] 已扫描 ${seedRecords.length} 条赛道记录、${rows.length} 项独立赛事档案、${allUrls.size} 个唯一外部链接。`,
  );

  if (checkNetwork && errors.length === 0) {
    console.log('[check:links] 正在并发检测外部链接可达性（超时 8 秒）...');
    const urls = [...allUrls];
    const concurrency = 10;
    let idx = 0;
    let okCount = 0;

    async function worker() {
      while (idx < urls.length) {
        const current = urls[idx++];
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 8000);
          const resp = await fetch(current, {
            method: 'GET',
            redirect: 'follow',
            signal: ctrl.signal,
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36',
            },
          });
          clearTimeout(timer);
          if (resp.status >= 400) {
            warnings.push(`HTTP ${resp.status} -> ${current}`);
          } else {
            okCount += 1;
          }
        } catch (err) {
          warnings.push(`请求超时或受校园网/防火墙限制 (${err?.name || 'Error'}) -> ${current}`);
        }
      }
    }

    await Promise.all(Array.from({ length: concurrency }, () => worker()));
    console.log(`[check:links] 正常响应: ${okCount}/${urls.length}，需人工浏览器复核: ${warnings.length}`);
  }
} finally {
  await vite.close();
}

if (warnings.length > 0) {
  console.log('\n--- 需人工浏览器抽检的链接提示 ---');
  warnings.forEach(w => console.log(`  [提示] ${w}`));
}

if (errors.length > 0) {
  console.error(`\n[check:data] 发现 ${errors.length} 处数据问题：`);
  errors.slice(0, 40).forEach(e => console.error(`  ✗ ${e}`));
  if (errors.length > 40) {
    console.error(`  ... 以及其余 ${errors.length - 40} 处问题`);
  }
  process.exit(1);
}

console.log('[check:data] ✓ 全部赛事数据结构、专业映射、链接格式与平实文风校验通过。');

'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Archive, CalendarDays, Plus, RotateCcw, X } from 'lucide-react';
import { familyFor } from '../../lib/competition-families';
import { registrationModeLabels, resolveGuide, teamModeLabels } from '../../lib/competition-guide';
import {
  bases,
  categories,
  departments,
  jiftMajorLabels,
  jiftMajors,
  keyTag,
  priorities,
  recognition,
  recordSchema,
  registrationModes,
  statuses,
  teamModes,
  type JiftMajor,
  type LedgerRecord,
  type Milestone,
  type RegistrationMode,
  type TeamMode,
} from '../../lib/ledger';

const textFields = [
  ['title', '赛事／赛道名称'],
  ['season', '届次／赛季'],
  ['deadline', '报名或交稿截止', 'date'],
  ['start', '比赛或评审开始', 'date'],
  ['end', '比赛或评审结束', 'date'],
  ['checked', '核验日期', 'date'],
  ['officialUrl', '大赛官网／报名直达链接', 'url'],
  ['source', '官方通知或承办方依据链接', 'url'],
  ['scheduleSource', '补充赛程来源链接', 'url'],
] as const;

const selects = [
  ['category', '专业方向', categories],
  ['status', '当前状态', statuses],
  ['priority', '跟进优先级', priorities],
  ['basis', '日期依据', bases],
  ['department', '江服归口', departments],
  ['recognition', '江服认定', recognition],
] as const;

const longFields = [
  ['deliverable', '比赛内容与交付物'],
  ['action', '当前跟进要点'],
  ['registration', '报名时间说明'],
  ['schedule', '比赛阶段说明'],
  ['previous', '往届时间参考'],
  ['schoolBasis', '江服通知或目录依据'],
] as const;

function hydrateRecordForEdit(record: LedgerRecord, isNew: boolean): LedgerRecord {
  if (isNew) return record;
  const guide = resolveGuide(record);
  return {
    ...record,
    officialUrl: record.officialUrl ?? guide.officialUrl,
    majors: record.majors?.length ? record.majors : guide.majors,
    teamMode: record.teamMode ?? guide.teamMode,
    teamSizeNote: record.teamSizeNote ?? guide.teamSizeNote,
    teamRoleAdvice: record.teamRoleAdvice ?? guide.teamRoleAdvice,
    registrationMode: record.registrationMode ?? guide.registrationMode,
    registrationSteps: record.registrationSteps ?? guide.registrationSteps.map((s, i) => `${i + 1}. ${s}`).join('\n'),
    beginnerFriendly: record.beginnerFriendly ?? guide.beginnerFriendly,
    skillTags: record.skillTags ?? guide.skillTags,
  };
}

export function RecordDialog({
  record,
  isNew,
  onClose,
  onSave,
  competitionOptions,
}: {
  record: LedgerRecord;
  isNew: boolean;
  onClose: () => void;
  onSave: (record: LedgerRecord) => Promise<LedgerRecord>;
  competitionOptions: string[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<LedgerRecord>(() => hydrateRecordForEdit(record, isNew));
  const [skillsText, setSkillsText] = useState(() => (hydrateRecordForEdit(record, isNew).skillTags ?? []).join('，'));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function field<K extends keyof LedgerRecord>(key: K, value: LedgerRecord[K]) {
    setDraft(previous => ({ ...previous, [key]: value }));
  }

  function setMilestone(index: number, update: Partial<Milestone>) {
    setDraft(previous => ({
      ...previous,
      milestones: previous.milestones.map((milestone, i) => (index === i ? { ...milestone, ...update } : milestone)),
    }));
  }

  async function persist(nextDraft: LedgerRecord) {
    const parsedSkills = skillsText
      .split(/[,，、/]/)
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 8);

    const candidate: LedgerRecord = {
      ...nextDraft,
      skillTags: parsedSkills,
    };

    const parsed = recordSchema.safeParse(candidate);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? '记录格式不正确。');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave(parsed.data);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存失败，请重试。');
    } finally {
      setSaving(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void persist(draft);
  }

  return (
    <dialog
      ref={dialog}
      className="record-dialog"
      aria-labelledby="record-dialog-title"
      onCancel={event => {
        if (saving) event.preventDefault();
        else onClose();
      }}
      onClick={event => {
        if (!saving && event.target === dialog.current) onClose();
      }}
    >
      <div className="dialog-head">
        <div>
          <span className="eyebrow">{isNew ? '新增全院公共赛事' : '编辑公共赛事与备赛指引'}</span>
          <h2 id="record-dialog-title">{draft.title || '新增赛事'}</h2>
        </div>
        <button type="button" className="icon-button" aria-label="关闭编辑窗口" disabled={saving} onClick={onClose}>
          <X size={21} />
        </button>
      </div>

      <form onSubmit={submit} className="record-form">
        <div className="dialog-content">
          <div className="field-grid">
            {textFields.map(([key, label, type]) => (
              <label key={key}>
                {label}
                <input
                  type={type ?? 'text'}
                  required={key === 'title'}
                  value={(draft[key] as string | undefined) ?? ''}
                  onChange={event => field(key, event.target.value)}
                />
              </label>
            ))}

            {selects.map(([key, label, items]) => (
              <label key={key}>
                {label}
                <select value={draft[key]} onChange={event => field(key, event.target.value)}>
                  <option value="">未填写</option>
                  {draft[key] && !items.includes(draft[key]) && <option>{draft[key]}</option>}
                  {items.map(item => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            ))}

            <label>
              报名通道性质
              <select
                value={draft.registrationMode ?? 'pending'}
                onChange={event => field('registrationMode', event.target.value as RegistrationMode)}
              >
                {registrationModes.map(mode => (
                  <option key={mode} value={mode}>
                    {registrationModeLabels[mode]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              参赛形式
              <select
                value={draft.teamMode ?? 'team'}
                onChange={event => field('teamMode', event.target.value as TeamMode)}
              >
                {teamModes.map(mode => (
                  <option key={mode} value={mode}>
                    {teamModeLabels[mode]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              人数与导师要求简述
              <input
                placeholder="如：同校 1–3 人 + 1 名指导教师"
                value={draft.teamSizeNote ?? ''}
                onChange={event => field('teamSizeNote', event.target.value)}
              />
            </label>

            <label>
              技能标签（用逗号分隔）
              <input
                placeholder="如：Python，数据分析，可视化"
                value={skillsText}
                onChange={event => setSkillsText(event.target.value)}
              />
            </label>

            <label>
              全国目录序号
              <input
                type="number"
                min={1}
                max={84}
                value={draft.catalog ?? ''}
                onChange={event => field('catalog', event.target.value ? Number(event.target.value) : null)}
              />
            </label>

            <div className="checkbox-pair">
              <label className="check">
                <input
                  type="checkbox"
                  checked={draft.tag === keyTag}
                  onChange={event => field('tag', event.target.checked ? keyTag : '')}
                />
                84 项重点
              </label>
              <label className="check">
                <input
                  type="checkbox"
                  checked={Boolean(draft.beginnerFriendly)}
                  onChange={event => field('beginnerFriendly', event.target.checked)}
                />
                新手友好
              </label>
            </div>
          </div>

          <div className="majors-edit-box">
            <span className="majors-edit-label">适用本院本科专业（至少选一项）</span>
            <div className="checkbox-pair">
              {jiftMajors.map((m: JiftMajor) => {
                const current = draft.majors ?? [...jiftMajors];
                const checked = current.includes(m);
                return (
                  <label key={m} className="check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={ev => {
                        const next = ev.target.checked
                          ? [...current, m]
                          : current.filter(item => item !== m);
                        if (next.length > 0) field('majors', next);
                      }}
                    />
                    {jiftMajorLabels[m].full}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="field-grid track-editor">
            <label>
              所属赛事家族（多赛道合并可选）
              <input
                list="competition-families"
                value={draft.competition ?? familyFor(draft)?.title ?? ''}
                onChange={event => field('competition', event.target.value)}
              />
              <datalist id="competition-families">
                {competitionOptions.map(title => (
                  <option key={title} value={title} />
                ))}
              </datalist>
            </label>
            <label>
              子赛道简称（可选）
              <input value={draft.trackName ?? ''} onChange={event => field('trackName', event.target.value)} />
            </label>
          </div>

          <div className="long-fields">
            <label>
              报名操作步骤指引（每行一步）
              <textarea
                rows={3}
                placeholder="1. 前往官网完成学生认证&#10;2. 选择对应组别报名..."
                value={draft.registrationSteps ?? ''}
                onChange={event => field('registrationSteps', event.target.value)}
              />
            </label>
            <label>
              组队配置与分工建议
              <textarea
                rows={2}
                placeholder="说明是否需要找队友，以及推荐的能力互补角色..."
                value={draft.teamRoleAdvice ?? ''}
                onChange={event => field('teamRoleAdvice', event.target.value)}
              />
            </label>
            {longFields.map(([key, label]) => (
              <label key={key}>
                {label}
                <textarea rows={2} value={draft[key]} onChange={event => field(key, event.target.value)} />
              </label>
            ))}
            <label>
              赛道规则补充
              <textarea
                rows={2}
                value={draft.ruleNotes ?? ''}
                onChange={event => field('ruleNotes', event.target.value)}
              />
            </label>
            <label>
              近届变化补充
              <textarea
                rows={2}
                value={draft.changeNotes ?? ''}
                onChange={event => field('changeNotes', event.target.value)}
              />
            </label>
          </div>

          <section className="milestone-edit">
            <div className="section-title">
              <div>
                <CalendarDays size={18} />
                <h3>具体赛程节点</h3>
              </div>
              <button
                type="button"
                className="button small"
                onClick={() =>
                  field('milestones', [
                    ...draft.milestones,
                    { date: '', kind: 'competition', label: '', time: '', tentative: false },
                  ])
                }
              >
                <Plus size={16} />
                添加节点
              </button>
            </div>
            {draft.milestones.map((milestone, index) => (
              <div className="milestone-fields" key={index}>
                <label>
                  日期
                  <input
                    required
                    type="date"
                    value={milestone.date}
                    onChange={event => setMilestone(index, { date: event.target.value })}
                  />
                </label>
                <label>
                  类型
                  <select
                    value={milestone.kind}
                    onChange={event => setMilestone(index, { kind: event.target.value as Milestone['kind'] })}
                  >
                    <option value="competition">比赛／评审</option>
                    <option value="deadline">报名／交稿截止</option>
                  </select>
                </label>
                <label>
                  节点名称
                  <input
                    required
                    value={milestone.label}
                    onChange={event => setMilestone(index, { label: event.target.value })}
                  />
                </label>
                <label>
                  时刻
                  <input
                    value={milestone.time}
                    placeholder="如 14:00"
                    onChange={event => setMilestone(index, { time: event.target.value })}
                  />
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={milestone.tentative}
                    onChange={event => setMilestone(index, { tentative: event.target.checked })}
                  />
                  暂定
                </label>
                <button
                  type="button"
                  className="icon-button"
                  aria-label={`移除第 ${index + 1} 个赛程节点`}
                  onClick={() => field('milestones', draft.milestones.filter((_, i) => i !== index))}
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </section>
        </div>

        {error && (
          <p role="alert" className="dialog-error">
            {error}
          </p>
        )}

        <div className="dialog-actions prep-actions">
          {!isNew ? (
            <button
              type="button"
              className="button"
              disabled={saving}
              onClick={() => void persist({ ...draft, archived: !draft.archived })}
            >
              {draft.archived ? <RotateCcw size={16} /> : <Archive size={16} />}
              {draft.archived ? '恢复展示' : '归档隐藏'}
            </button>
          ) : (
            <span />
          )}
          <div className="admin-inline-buttons">
            <button className="button" type="button" disabled={saving} onClick={onClose}>
              取消
            </button>
            <button className="button primary" disabled={saving}>
              {saving ? '正在保存...' : '保存全院生效'}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}

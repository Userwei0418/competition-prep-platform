import {
  clearAdminCookie,
  configuredAdminPasscode,
  createAdminCookie,
  isAdminRequest,
  isSameOriginJson,
  verifyPasscode,
} from '../../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

function json(body: unknown, status = 200, extraHeaders?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      ...extraHeaders,
    },
  });
}

export async function GET(request: Request) {
  const configured = Boolean(configuredAdminPasscode());
  const isAdmin = configured ? await isAdminRequest(request) : false;
  return json({ isAdmin, configured });
}

export async function POST(request: Request) {
  if (!isSameOriginJson(request)) {
    return json({ error: '无效的请求来源。' }, 403);
  }
  if (!configuredAdminPasscode()) {
    return json({ error: '部署环境尚未配置 ADMIN_PASSCODE 环境变量，暂无法开启维护模式。' }, 503);
  }
  const body = await request.json().catch(() => null) as { passcode?: unknown } | null;
  const passcode = typeof body?.passcode === 'string' ? body.passcode : '';
  if (!await verifyPasscode(passcode)) {
    return json({ error: '维护口令不正确，请重新输入。' }, 401);
  }
  const cookie = await createAdminCookie(request.url);
  return json({ isAdmin: true }, 200, { 'Set-Cookie': cookie });
}

export async function DELETE(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return json({ error: '无效的退出请求。' }, 403);
  }
  return json({ isAdmin: false }, 200, { 'Set-Cookie': clearAdminCookie(request.url) });
}

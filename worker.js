export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOW_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    let body;
    let targetUrl = env.APPS_SCRIPT_URL;

    if (request.method === 'POST') {
      body = await request.text();
      try {
        const parsed = JSON.parse(body);
        if (parsed.target === 'store') {
          targetUrl = env.STORE_APPS_SCRIPT_URL;
        }
      } catch (e) {
        // 非 JSON，走預設
      }
    }

    const upstream = await fetch(targetUrl, {
      method: request.method,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: body,
      redirect: 'follow'
    });

    const responseBody = await upstream.text();
    return new Response(responseBody, {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': 'application/json' }
    });
  }
}

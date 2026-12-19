export const config = { runtime: 'edge' };

export default async function handler(req) {
    if (req.method !== 'POST') {
        return new Response('Method not allowed', { status: 405 });
    }
    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
    if (!BOT_TOKEN || !CHAT_ID) {
        return new Response(
            JSON.stringify({ ok: false, error: 'Server not configured' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
    let payload;
    try { payload = await req.json(); }
    catch { return new Response('Bad JSON', { status: 400 }); }
    const text = (payload && payload.text) ? String(payload.text) : '';
    if (!text || text.length > 4096) {
        return new Response('Invalid text', { status: 400 });
    }
    const tgUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const tgRes = await fetch(tgUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text,
            parse_mode: payload.parse_mode || 'Markdown'
        })
    });
    const data = await tgRes.json();
    return new Response(JSON.stringify(data), {
        status: tgRes.ok ? 200 : 502,
        headers: { 'Content-Type': 'application/json' }
    });
}

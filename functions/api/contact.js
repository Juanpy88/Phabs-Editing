// Cloudflare Pages Function -> guarda los mensajes en D1 (binding "DB")
export async function onRequestPost({ request, env }) {
  let d;
  try { d = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }
  if (d.website) return new Response('ok'); // honeypot anti-spam
  const name = String(d.name || '').trim().slice(0, 100);
  const email = String(d.email || '').trim().slice(0, 150);
  const message = String(d.message || '').trim().slice(0, 2000);
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) return new Response('Invalid', { status: 422 });
  await env.DB.prepare('INSERT INTO leads (name, email, message) VALUES (?, ?, ?)').bind(name, email, message).run();
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
}

export default function handler(req, res) {
  const id = process.env.KEAP_CLIENT_ID;
  if (!id) { res.status(500).send("KEAP_CLIENT_ID not set"); return; }
  const base = process.env.PUBLIC_BASE_URL || `https://${req.headers.host}`;
  const redirect = `${base}/api/keap/callback`;
  const url =
    `https://accounts.infusionsoft.com/app/oauth/authorize?client_id=${id}` +
    `&redirect_uri=${encodeURIComponent(redirect)}&response_type=code&scope=full`;
  res.writeHead(302, { Location: url });
  res.end();
}

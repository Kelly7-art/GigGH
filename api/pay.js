const { PRICES } = require('./_config');

module.exports = async (req, res) => {
  if (req.method === 'GET') return res.status(200).json(PRICES);
  if (req.method !== 'POST') return res.status(405).end();

  const { network, gb, phone } = req.body || {};
  const price = PRICES[network] && PRICES[network][gb];
  if (!price || !/^0\d{9}$/.test(phone)) return res.status(400).json({ error: 'Wrong order details' });

  // The order details travel inside the reference. No database needed.
  const reference = `GIG-${network}-${gb}-${phone}-${Date.now()}`;

  try {
    // ===== EDIT 1: match this to the Nardopay docs =====
    const r = await fetch(process.env.NARDO_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.NARDO_SECRET },
      body: JSON.stringify({
        amount: price,
        currency: 'GHS',
        reference,
        callback_url: process.env.SITE_URL + '/buy?paid=1',
        webhook_url: process.env.SITE_URL + '/api/webhook'
      })
    });
    const d = await r.json();
    const url = d.checkout_url || (d.data && d.data.checkout_url); // the field name may differ
    // ===================================================
    if (!url) return res.status(502).json({ error: 'Payment could not start' });
    return res.status(200).json({ url });
  } catch (e) {
    return res.status(502).json({ error: 'Payment could not start' });
  }
};

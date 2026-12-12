// api/pay.js  (runs on Vercel server; the browser never sees your keys)
const { PRICES, baseAmount } = require('./_config');

module.exports = async (req, res) => {
  // The website asks for the price list here
  if (req.method === 'GET') return res.status(200).json(PRICES);
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed.' });

  // The Nardopay key can be saved in Vercel under GIG_PAY_KEY (or the older names)
  const KEY = (process.env.GIG_PAY_KEY || process.env.NARDO_SECRET || process.env.NARDOPAY_KEY || '').trim();
  const need = ['NARDO_API_URL', 'NARDO_WEBHOOK_SECRET', 'SITE_URL'];
  const missing = need.filter((k) => !String(process.env[k] || '').trim());
  if (!KEY) missing.push('GIG_PAY_KEY');
  if (missing.length) {
    console.error('Missing variables:', missing.join(', '));
    return res.status(500).json({ message: 'Missing in Vercel: ' + missing.join(', ') });
  }

  // 1. Check what the customer sent
  const { network, gb, phone } = req.body || {};
  const price = PRICES[network] && PRICES[network][gb];
  if (!price || !/^0\d{9}$/.test(String(phone || ''))) {
    return res.status(400).json({ message: 'This order is not valid.' });
  }

  // 2. Our own order number
  const orderId = 'GG-' + Date.now().toString(36).toUpperCase() +
    Math.random().toString(36).slice(2, 6).toUpperCase();

  // 3. Ask Nardopay for a payment link
  try {
    const response = await fetch(process.env.NARDO_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + KEY
      },
      body: JSON.stringify({
        link_type: 'payment',
        product_name: `GigGH - ${gb}GB ${network} data`,
        amount: baseAmount(price), // the customer's total after Nardopay fees = the price shown on the site
        amount_mode: 'fixed',
        metadata: { order_id: orderId, network: network, gb: Number(gb), phone: String(phone) },
        webhook_url: process.env.SITE_URL + '/api/webhook?key=' + encodeURIComponent(process.env.NARDO_WEBHOOK_SECRET),
        redirect_url: process.env.SITE_URL + '/buy?paid=1'
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.url) {
      console.error('Nardopay error:', response.status, data);
      return res.status(502).json({ message: 'We could not start your payment.' });
    }
    return res.status(200).json({ url: data.url, orderId: orderId });
  } catch (err) {
    console.error('pay failed:', err);
    return res.status(502).json({ message: 'We could not start your payment.' });
  }
};

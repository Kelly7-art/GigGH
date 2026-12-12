const { PRICES } = require('./_config');
const NAMES = { MTN: 'MTN', TELECEL: 'Telecel', AT: 'AirtelTigo' };

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const e = req.body || {};

  // ===== EDIT 2: check that the call really comes from Nardopay =====
  if (req.headers['x-nardopay-signature'] !== process.env.NARDO_WEBHOOK_SECRET) return res.status(401).end();
  const paid = e.status === 'success';          // use the real "paid" value
  const reference = e.reference;                // the same reference we sent
  const amount = Number(e.amount);              // amount the customer paid
  // ==================================================================

  const [, network, gb, phone] = String(reference || '').split('-');
  const price = PRICES[network] && PRICES[network][gb];
  if (!paid || !price || amount < price) return res.status(200).end(); // ignore unpaid or short payments

  const text = `✅ NEW PAID ORDER\n${NAMES[network]} ${gb}GB\nSend to: ${phone}\nPaid: GH₵${amount}\nRef: ${reference}`;
  await fetch(`https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: process.env.TG_CHAT_ID, text })
  });
  return res.status(200).end();
};

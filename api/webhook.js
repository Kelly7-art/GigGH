// api/webhook.js
// Nardopay calls this when a payment is completed. We check it, then tell your Telegram.
const crypto = require('crypto');
const { PRICES, baseAmount } = require('./_config');
const NAMES = { MTN: 'MTN', TELECEL: 'Telecel', AT: 'AirtelTigo' };

const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function sameSecret(a, b) {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(200).json({ received: true });

  // 1. Only Nardopay knows the secret word in the address
  const secret = process.env.NARDO_WEBHOOK_SECRET;
  if (!secret || !sameSecret(req.query && req.query.key, secret)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  // 2. Only act on completed payments
  const b = req.body || {};
  if (b.event !== 'payment.completed' || b.status !== 'completed') {
    return res.status(200).json({ ignored: true });
  }

  // 3. Check the amount against our own price list
  const m = b.metadata || {};
  const listed = PRICES[m.network] && PRICES[m.network][m.gb];
  const expected = listed ? baseAmount(listed) : null;
  const paid = Number(b.amount);
  let warning = '';
  if (!expected) warning = '⚠️ No order details came with this payment. Check the Nardopay dashboard.';
  else if (b.currency !== 'GHS') warning = `⚠️ Currency is ${esc(b.currency)}, not GHS. Do NOT send this data.`;
  else if (paid < expected - 0.01) warning = `⚠️ PAID TOO LITTLE. Expected at least GHS ${expected}. Do NOT send this data.`;

  // 4. Send the order to Telegram
  const token = process.env.TG_BOT_TOKEN, chatId = process.env.TG_CHAT_ID;
  if (!token || !chatId) {
    console.error('Missing TG_BOT_TOKEN or TG_CHAT_ID.');
    return res.status(500).json({ message: 'Telegram is not set up.' });
  }
  const text = [
    '🔔 <b>PAID ORDER - GIGGH</b> 🔔',
    warning ? `\n<b>${warning}</b>` : '',
    '',
    '━━━━━━━━━━━━━━━━━━━━━',
    `📶 <b>Network:</b> ${esc(NAMES[m.network] || m.network)}`,
    `📊 <b>Data:</b> ${esc(m.gb)}GB`,
    `📞 <b>Send to:</b> <code>${esc(m.phone)}</code>`,
    `💰 <b>Paid:</b> ${esc(b.currency)} ${esc(b.amount)} (site price: GHS ${esc(listed)})`,
    '━━━━━━━━━━━━━━━━━━━━━',
    `👤 <b>Payer:</b> ${esc(b.payer_name)}`,
    `🧾 <b>Order ID:</b> <code>${esc(m.order_id)}</code>`,
    `🔖 <b>Transaction:</b> <code>${esc(b.transaction_id)}</code>`,
    `🕐 <b>Time:</b> ${esc(b.created_at)}`
  ].join('\n');

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: text, parse_mode: 'HTML' })
    });
    if (!tg.ok) {
      console.error('Telegram error:', tg.status, await tg.text());
      return res.status(500).json({ message: 'Could not send to Telegram.' });
    }
    return res.status(200).json({ received: true });
  } catch (err) {
    console.error('Webhook failed:', err);
    return res.status(500).json({ message: 'Webhook failed.' });
  }
};
    

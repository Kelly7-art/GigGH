GigGH - setup (Vercel)
1. Upload this folder to GitHub, import it in Vercel.
2. In Vercel > Settings > Environment Variables add:
   NARDO_API_URL, NARDO_SECRET, NARDO_WEBHOOK_SECRET,
   TG_BOT_TOKEN, TG_CHAT_ID, SITE_URL (https://gigh.com)
3. api/pay.js and api/webhook.js are already set for Nardopay. NARDO_API_URL = the create-payment-link-api address from SocioBoost.
   with the Nardopay docs (url, field names, how the webhook is checked).
4. Edit your prices in api/_config.js. Edit WhatsApp/Telegram links at the bottom of index.html.
5. In Nardopay, set the webhook URL to SITE_URL/api/webhook.
Note: a webhook can arrive twice. If you see double messages, check the Ref and send once.
6. Domain: in Vercel > Domains add gigh.com and follow the DNS steps.
Pages: / (home), /buy (order), /terms (terms and privacy: have it checked before launch). Orders come to your Telegram bot.
Christmas offer: end time is PROMO in site.js. LOWER your real prices in api/_config.js. The banner does not change prices. After 7 Jan, put normal prices back.

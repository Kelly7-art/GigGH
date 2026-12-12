GigGH - setup (Vercel)
1. Upload this folder to GitHub, import it in Vercel.
2. In Vercel > Settings > Environment Variables add:
   NARDO_API_URL, NARDO_SECRET, NARDO_WEBHOOK_SECRET,
   TG_BOT_TOKEN, TG_CHAT_ID, SITE_URL (https://gigh.com)
3. Open api/pay.js and api/webhook.js. Fix the parts marked EDIT 1 and EDIT 2
   with the Nardopay docs (url, field names, how the webhook is checked).
4. Edit your prices in api/_config.js. Edit WhatsApp/Telegram links at the bottom of index.html.
5. In Nardopay, set the webhook URL to SITE_URL/api/webhook.
Note: a webhook can arrive twice. If you see double messages, check the Ref and send once.
6. Domain: in Vercel > Domains add gigh.com and follow the DNS steps.
Pages: / (home), /buy (order), /terms (terms and privacy: have it checked before launch). Orders come to your Telegram bot.

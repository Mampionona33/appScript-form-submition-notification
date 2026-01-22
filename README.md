# Google Apps Script – Notifications (Email, Google Chat, WhatsApp)

Ce projet permet d’envoyer automatiquement des notifications lorsqu’un formulaire Google est soumis.  
Les notifications sont envoyées par **Email**, **Google Chat** et **WhatsApp (via CallMeBot)**.

---

## ⚙️ Configuration

1. **Google Chat Webhook**
   - Remplace la constante `CHAT_WEBHOOK_URL` par ton webhook Google Chat.
   - Exemple :
     ```js
     const CHAT_WEBHOOK_URL =
       "https://chat.googleapis.com/v1/spaces/XXXX/messages?key=...&token=...";
     ```

2. **Emails**
   - Ajoute les adresses email des destinataires dans le tableau `EMAILS`.
   - Exemple :
     ```js
     const EMAILS = ["user1@example.com", "user2@example.com"];
     ```

3. **WhatsApp (CallMeBot)**
   - Pour utiliser CallMeBot, tu dois obtenir une **API key** liée à ton numéro WhatsApp.
   - Envoie ce message depuis ton WhatsApp au numéro **+34 623 75 84 18** :
     ```
     I allow callmebot to send me messages
     ```
   - Tu recevras en retour ton **API key** personnelle.

   - Ajoute tes contacts dans le tableau `contacts` :
     ```js
     const contacts = [
       { phone: "261XXXXXXXXX", apiKey: "YOUR_API_KEY" },
       { phone: "261YYYYYYYYY", apiKey: "ANOTHER_API_KEY" },
     ];
     ```

---

## 📤 Fonctionnement

- Lorsqu’un utilisateur soumet le formulaire :
  - Un email est envoyé aux destinataires.
  - Un message est posté dans Google Chat.
  - Un message WhatsApp est envoyé à tous les contacts configurés.

---

## 📌 Exemple de message WhatsApp pour obtenir l’API key

Envoyer depuis ton WhatsApp au numéro **+34 623 75 84 18** :

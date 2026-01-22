/**
 * Individual notification script by Email and Google Chat
 * Works with an installable trigger "On form submit"
 */

// --- CONFIGURATION ---
const CHAT_WEBHOOK_URL = "https://chat.googleapis.com/v1/spaces/AAQAK87i7qc/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=NU4Nv8hZTbIbH3ildxakoOfufAFA1OQGOICgp_EuDsg"; // Replace with your real webhook
const EMAILS = [
  "andry.rajaona@mail.penta-ocean.co.jp",
  "htet.myatthu@mail.penta-ocean.co.jp",
  "tsanta.m@mail.penta-ocean.co.jp"
];
// ---------------------

function buildMessage(e, ss, sheetResponses) {
  const fileName = ss.getName();
  const newValues = e.values ? e.values.join(", ") : "No values provided";
  const userEmail = "Collaborator"; // Session.getActiveUser() not available with installable trigger

  return `New form submission\n\n` +
         `• File: ${fileName}\n` +
         `• Response sheet: ${sheetResponses.getName()}\n` +
         `• Submitted values: ${newValues}\n` +
         `• Submitted by: ${userEmail}`;
}

function sendEmails(subject, body) {
  EMAILS.forEach(recipient => {
    GmailApp.sendEmail(recipient, subject, body);
    Logger.log("Email sent to: " + recipient);
  });
}

function sendChat(message) {
  if (CHAT_WEBHOOK_URL && CHAT_WEBHOOK_URL.startsWith("https://chat.googleapis.com")) {
    UrlFetchApp.fetch(CHAT_WEBHOOK_URL, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ text: message })
    });
    Logger.log("Notification sent to Google Chat");
  }
}

/**
 * Send WhatsApp message using CallMeBot API
 * @param {string} phoneNumber - Recipient phone number in international format (e.g. 261XXXXXXXXX)
 * @param {string} apiKey - Your CallMeBot API key
 * @param {string} message - The message text to send
 */
function sendWhatsApp(phoneNumber, apiKey, message) {
  try {
    // Encodage du message pour éviter les erreurs avec les espaces ou caractères spéciaux
    const encodedMessage = encodeURIComponent(message);

    // Construction de l’URL complète avec paramètres GET
    const url = `https://api.callmebot.com/whatsapp.php?phone=${phoneNumber}&text=${encodedMessage}&apikey=${apiKey}`;

    const response = UrlFetchApp.fetch(url);
    Logger.log("WhatsApp message sent to " + phoneNumber + ": " + response.getContentText());
  } catch (err) {
    console.error("Error sending WhatsApp message to " + phoneNumber + ": " + err.toString());
  }
}

function sendWhatsAppToContacts(message) {
  // Tableau de contacts : numéro + clé API CallMeBot
  const contacts = [
    { phone: "261347444496", apiKey: "7426923" },
    { phone: "261340767080", apiKey: "7710313" },
    // Ajoute autant de contacts que nécessaire
  ];

  contacts.forEach(contact => {
    sendWhatsApp(contact.phone, contact.apiKey, message);
  });
}

// Triggered when the form is submitted
function onFormSubmit(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetResponses = ss.getSheetByName("Réponses au formulaire 1");

    // Retrieve fields by their exact labels in the Google Form
    const fullName = e.namedValues["Full name"]?.[0] || "Name not provided"; 
    const emailAddress = e.namedValues["Adresse e-mail"]?.[0] || "Email not provided"; 
    const timestamp = e.values?.[0] || "Timestamp not available"; 
    const printerModel = e.values?.[3] || "Model not specified"; 
    const cartridgeColor = e.values?.[4] || "Color not specified";

    // Build the message
    const messageChat = `
    *Printer cartridge request*\n\n` + 
    `• Requestor Full name: ${fullName}\n` + 
    `• Requestor Email address: ${emailAddress}\n` + 
    `• Submission details:\n` + 
    ` - Timestamp: ${timestamp}\n` + 
    ` - Printer model: *${printerModel}*\n` + 
    ` - Cartridge color: *${cartridgeColor}*`;

    const subject = `Notification: New submission in ${ss.getName()}`;
    const messageEmail = messageChat.replace(/\*/g, "");

    // Send notifications
    sendEmails(subject, messageEmail);
    sendChat(messageChat);
    // Envoi WhatsApp à tous les contacts 
    sendWhatsAppToContacts(messageChat);

  } catch (err) {
    console.error("Error: " + err.toString());
  }
}

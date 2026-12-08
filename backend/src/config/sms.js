const env = require("./env");

module.exports = {
  provider: "africas_talking", // africas_talking | twilio | orange
  africasTalking: {
    apiKey: env.africasTalking.apiKey,
    username: env.africasTalking.username,
    senderId: env.africasTalking.senderId,
  },
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    fromNumber: process.env.TWILIO_FROM_NUMBER,
  },
  // Fonction d'envoi SMS à implémenter selon le provider choisi
  sendSms: async (to, message) => {
    console.log(`[SMS] To: ${to} | Message: ${message}`);
    // Intégration Africa's Talking / Twilio / Orange à implémenter ici
    return { success: true, messageId: "sms_" + Date.now() };
  },
};
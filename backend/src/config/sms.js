const env = require("./env");
const { formatPhoneNumber } = require("../utils/helpers");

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
  // Send SMS using the configured provider
  sendSms: async (to, message) => {
    const formattedTo = formatPhoneNumber(to);

    try {
      switch (env.smsProvider || "africas_talking") {
        case "africas_talking": {
          const AfricasTalking = require("africastalking")(
            env.africasTalking.apiKey,
            env.africasTalking.username
          );
          const sms = AfricasTalking.SMS;
          const result = await sms.send({
            to: [formattedTo],
            message,
            from: env.africasTalking.senderId,
          });
          return { success: true, messageId: result.SMSMessageData?.Recipients?.[0]?.messageId || "sms_" + Date.now(), provider: "africas_talking" };
        }
        case "twilio": {
          const twilio = require("twilio")(env.twilio.accountSid, env.twilio.authToken);
          const result = await twilio.messages.create({
            body: message,
            from: env.twilio.fromNumber,
            to: formattedTo,
          });
          return { success: true, messageId: result.sid, provider: "twilio" };
        }
        default:
          // Fallback: log only (development mode)
          console.log(`[SMS] To: ${formattedTo} | Message: ${message}`);
          return { success: true, messageId: "sms_" + Date.now(), provider: "mock" };
      }
    } catch (error) {
      console.error(`[SMS Error] ${error.message}`);
      throw error;
    }
  },
};
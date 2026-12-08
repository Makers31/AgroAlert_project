const { sendSms } = require("../config/sms");

// Send weather alert SMS to a farmer
const sendWeatherAlert = async (phone, message) => {
  return await sendSms(phone, `🌾 AgroAlert Météo: ${message}`);
};

// Send disease alert SMS
const sendDiseaseAlert = async (phone, message) => {
  return await sendSms(phone, `🦠 AgroAlert Maladie: ${message}`);
};

// Send generic SMS
const sendSmsNotification = async (phone, message) => {
  return await sendSms(phone, message);
};

module.exports = { sendWeatherAlert, sendDiseaseAlert, sendSmsNotification };
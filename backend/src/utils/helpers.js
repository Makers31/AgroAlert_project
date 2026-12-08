/**
 * Utility helpers for AgroAlert backend
 */

// Format phone number for SMS (E.164 format)
const formatPhoneNumber = (phone) => {
  // Remove spaces and special chars
  const cleaned = phone.replace(/\s+/g, "").replace(/[-]/g, "");
  // If starts with 0, replace with country code (e.g., +225 for Ivory Coast, +233 for Ghana, etc.)
  // Default: assume +225 (Côte d'Ivoire) - should be configurable per country
  if (cleaned.startsWith("0")) {
    return "+225" + cleaned.substring(1);
  }
  if (!cleaned.startsWith("+")) {
    return "+" + cleaned;
  }
  return cleaned;
};

// Calculate distance between two GPS coordinates (Haversine)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

module.exports = { formatPhoneNumber, calculateDistance };
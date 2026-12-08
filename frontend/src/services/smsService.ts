/**
 * Service SMS - Lecture des SMS reçus sur l'appareil mobile
 * Nécessite l'API Web SMS ou une intégration Cordova/Capacitor pour mobile.
 * Sur navigateur web classique, cette fonctionnalité est limitée.
 */

export const requestSmsPermission = async (): Promise<boolean> => {
  try {
    // Placeholder: sur mobile (Capacitor/Cordova), utiliser un plugin SMS
    console.log("SMS permission requested (placeholder)");
    return true;
  } catch (error) {
    console.error("SMS permission error:", error);
    return false;
  }
};

export const sendSms = async (to: string, message: string): Promise<boolean> => {
  try {
    console.log(`[SMS] To: ${to} | ${message}`);
    // Intégration avec API SMS côté backend nécessaire
    return true;
  } catch (error) {
    console.error("Send SMS error:", error);
    return false;
  }
};

export const listenForIncomingSms = (callback: (message: string) => void) => {
  // Placeholder: écoute des SMS entrants sur mobile
  console.log("SMS listener initialized (placeholder)");
  return () => {
    console.log("SMS listener stopped");
  };
};
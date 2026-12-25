export const CONTACT_EMAIL = "rahim100codeur@gmail.com";
export const CONTACT_PHONE_LABEL = "+228 91 79 61 15";
export const CONTACT_PHONE_HREF = "tel:+22891796115";

// Comptes personnels de Rahim, co-fondateur
export const LINKEDIN_URL = "https://www.linkedin.com/in/rahim-ali-a6003226b";
export const INSTAGRAM_URL = "https://instagram.com/rahim.aldev";

const WHATSAPP_URL = "https://wa.me/22891796115";

export function getWhatsAppHref(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function getEmailHref(subject: string, message: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

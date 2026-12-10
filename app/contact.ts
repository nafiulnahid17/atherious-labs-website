export const CONTACT_EMAIL = "contact@atheriouslabs.com";

export function whatsappUrl(message: string) {
  return `https://wa.me/8801303498506?text=${encodeURIComponent(message)}`;
}

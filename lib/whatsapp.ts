export const CLINIC_WHATSAPP_DIGITS = "919145705656";
export const CLINIC_PHONE_DISPLAY = "+91 91457 05656";

/**
 * Builds a wa.me URL with a URL-encoded prefilled message.
 * All WhatsApp deep links across the site must use this helper.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim();
  return `https://wa.me/${CLINIC_WHATSAPP_DIGITS}?text=${encodeURIComponent(cleanMessage)}`;
}

export const DEFAULT_WHATSAPP_GREETING =
  "Hello Doctor Skinn Clinic, I visited your website and would like to enquire about an appointment with Dr. Namrata.";

export function getDefaultWhatsAppUrl(): string {
  return buildWhatsAppUrl(DEFAULT_WHATSAPP_GREETING);
}

export function buildTreatmentWhatsAppUrl(
  categoryTitle: string,
  specificService?: string
): string {
  const detail = specificService
    ? `${specificService} (${categoryTitle})`
    : categoryTitle;
  return buildWhatsAppUrl(
    `Hello Doctor Skinn Clinic, I would like to enquire about ${detail} and book a consultation with Dr. Namrata.`
  );
}

export interface BookingWhatsAppParams {
  name: string;
  phone: string;
  treatment: string;
  preferredDate?: string;
  message?: string;
}

export function buildBookingWhatsAppUrl(params: BookingWhatsAppParams): string {
  const lines = [
    "Hello Doctor Skinn Clinic, I would like to request an appointment.",
    `Name: ${params.name.trim()}`,
    `Phone: ${params.phone.trim()}`,
    `Treatment / Concern: ${params.treatment.trim()}`,
  ];

  if (params.preferredDate?.trim()) {
    lines.push(`Preferred Date: ${params.preferredDate.trim()}`);
  }

  if (params.message?.trim()) {
    lines.push(`Notes: ${params.message.trim()}`);
  }

  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildAssistantWhatsAppUrl(
  concern: string,
  userName?: string
): string {
  const nameLine = userName?.trim()
    ? `My name is ${userName.trim()}. `
    : "";
  const cleanConcern = concern.trim() || "skin and hair consultation";
  return buildWhatsAppUrl(
    `Hello Doctor Skinn Clinic, ${nameLine}I was chatting with Skinn Assist about "${cleanConcern}" and would like to consult Dr. Namrata.`
  );
}

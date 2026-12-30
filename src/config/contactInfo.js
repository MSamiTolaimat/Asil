import { CONTACT, USE_SAMPLE_WHEN_EMPTY } from "./config";

/** Sample data for preview only; shown when all CONTACT fields are empty */
export const CONTACT_SAMPLE = {
  phone: "+963 000 000 000",
  whatsapp: "",
  email: "hello@example.com",
  address: "العنوان .......",
  mapUrl: "",
  mapEmbedUrl: "",
  hours: [
    { days: "السبت - الخميس", time: "٩ صباحاً - ١٠ مساءً" },
    { days: "الجمعة", time: "٤ عصراً - ١٠ مساءً" },
  ],
};

/** Use actual values when available, keeping preview data for empty fields */
export const getContactInfo = () => {
  if (!USE_SAMPLE_WHEN_EMPTY) return CONTACT;

  return {
    phone: CONTACT.phone || CONTACT_SAMPLE.phone,
    whatsapp: CONTACT.whatsapp || CONTACT_SAMPLE.whatsapp,
    email: CONTACT.email || CONTACT_SAMPLE.email,
    address: CONTACT.address || CONTACT_SAMPLE.address,
    mapUrl: CONTACT.mapUrl || CONTACT_SAMPLE.mapUrl,
    mapEmbedUrl: CONTACT.mapEmbedUrl || CONTACT_SAMPLE.mapEmbedUrl,
    hours: CONTACT.hours?.length ? CONTACT.hours : CONTACT_SAMPLE.hours,
  };
};

import { CONTACT, USE_SAMPLE_WHEN_EMPTY } from "./config";

/** بيانات تجريبية للمعاينة فقط، تظهر حين تكون إعدادات CONTACT فارغة كلها */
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

export const isContactEmpty = (c) =>
  !c.phone &&
  !c.whatsapp &&
  !c.email &&
  !c.address &&
  !c.mapUrl &&
  !c.mapEmbedUrl &&
  !c.hours?.length;

/** معلومات التواصل الفعلية، أو التجريبية إن كانت الإعدادات فارغة */
export const getContactInfo = () =>
  USE_SAMPLE_WHEN_EMPTY && isContactEmpty(CONTACT) ? CONTACT_SAMPLE : CONTACT;

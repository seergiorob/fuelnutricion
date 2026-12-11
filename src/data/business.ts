import { parsePhoneNumberFromString } from "libphonenumber-js/max";
export function normalize(raw = "") {
  if (!/^\+?[\d ()-]+$/.test(raw.trim())) return null;
  const phone = parsePhoneNumberFromString("+" + raw.replace(/\D/g, ""));
  return phone?.isValid() ? phone.number.slice(1) : null;
}
export const business = {
  phone: normalize(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+5493585715851",
  ),
  location: "Despeñaderos, Córdoba",
  instagram: null as string | null,
  legal: null as string | null,
  showPlans: false,
  showDemoMenuPublicly: true,
};
export const site = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
export const indexable =
  !!site &&
  process.env.NODE_ENV === "production" &&
  process.env.ALLOW_INDEXING === "true" &&
  process.env.VERCEL_ENV !== "preview";
export const plans = ["Fuel Daily", "Fuel Flex", "Fuel Club"];
export const faq = [
  [
    "¿Cómo hago mi pedido?",
    "Elegí el día y la cantidad. Mandanos el mensaje por WhatsApp y esperá nuestra confirmación de disponibilidad, envío y total.",
  ],
  [
    "¿Dónde realizan entregas?",
    "Repartimos en Despeñaderos, Córdoba. Consultanos por tu dirección y el costo del envío.",
  ],
  ["¿Hasta qué hora puedo pedir?", null],
  ["¿Cómo calculan los valores nutricionales?", null],
  [
    "¿Puedo pedir más de una vianda?",
    "Podés seleccionar varias y consultar disponibilidad por WhatsApp.",
  ],
  ["¿Tienen opciones vegetarianas?", null],
  [
    "¿Qué pasa si tengo una alergia alimentaria?",
    "Antes de pedir, consultanos por los ingredientes y la posibilidad de contacto cruzado. La información sobre alérgenos está sujeta a confirmación.",
  ],
  ["¿Cómo puedo pagar?", null],
] as const;

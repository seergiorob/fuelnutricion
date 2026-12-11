import { z } from "zod";
const value = z.number().nonnegative().nullable();
const mealSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  ingredients: z.array(z.string()),
  allergens: z.array(z.string()).nullable(),
  image: z.string().startsWith("/images/"),
  imageAlt: z.string().min(1),
  portionWeightGrams: value,
  nutrition: z.object({
    calories: value,
    proteinGrams: value,
    carbohydratesGrams: value,
    fatGrams: value,
    fiberGrams: value,
  }),
  priceARS: z.int().positive().nullable(),
  availability: z.enum(["available", "limited", "sold", "closed", "soon"]),
  isDemo: z.boolean(),
});
export type Meal = z.infer<typeof mealSchema>;
export type DailyMenu = { date: string; meal: Meal };
export function publish(data: DailyMenu[], production: boolean) {
  const valid = z
    .array(z.object({ date: z.iso.date(), meal: mealSchema }))
    .parse(data)
    .filter((d) => !production || !d.meal.isDemo)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (
    valid.some(
      (d, i) =>
        !week(valid[0].date).includes(d.date) || d.date === valid[i - 1]?.date,
    )
  )
    throw Error("Use unique weekdays from one week");
  return valid;
}
export function today(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Argentina/Cordoba",
  }).format(now);
}
export function week(date: string) {
  const day = new Date(date + "T12:00Z");
  const start = day.getTime() + (1 - (day.getUTCDay() || 7)) * 86400000;
  return Array.from({ length: 5 }, (_, i) =>
    new Date(start + i * 86400000).toISOString().slice(0, 10),
  );
}
export function initialDate(data: DailyMenu[], now: string) {
  return data.find((d) => d.date >= now)?.date ?? week(data[0]?.date ?? now)[0];
}
export function label(date: string) {
  return new Date(date + "T12:00Z")
    .toLocaleDateString("es-AR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    })
    .replace(",", "");
}
export const money = (price: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
export function subtotal(price: number | null, quantity: number) {
  if (!Number.isSafeInteger(quantity) || quantity < 1)
    throw RangeError("Invalid quantity");
  return price === null ? null : price * quantity;
}
export function orderable(status: Meal["availability"]) {
  return status === "available" || status === "limited";
}
export function orderMessage(meal: Meal, date: string, quantity: number) {
  const total = subtotal(meal.priceARS, quantity);
  return `¡Hola, Fuel Nutrición!

Quiero consultar por el siguiente pedido:

Plato: ${meal.name}
Fecha: ${label(date)}
Cantidad: ${quantity}
Subtotal: ${total === null ? "A confirmar" : money(total)}

Envío y total final a confirmar.
¿Hay disponibilidad? ¿Podemos coordinar la entrega?`;
}
export function whatsapp(phone: string | null, message: string) {
  return phone && /^[1-9]\d{6,14}$/.test(phone)
    ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)
    : null;
}

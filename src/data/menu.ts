import { business } from "./business";
import { publish, type DailyMenu, type Meal } from "../lib/domain";
const live: DailyMenu[] =
  process.env.NODE_ENV === "development" && process.env.TEST_MENU
    ? JSON.parse(process.env.TEST_MENU)
    : [];
function example(
  date: string,
  id: string,
  name: string,
  description: string,
  ingredients: string[],
  availability: Meal["availability"],
  priceARS: number,
  proteinGrams: number,
  allergens: string[] | null = null,
): DailyMenu {
  return {
    date,
    meal: {
      id,
      slug: id,
      name,
      description,
      ingredients,
      availability,
      priceARS,
      allergens,
      isDemo: true,
      image: "/images/" + id + ".webp",
      imageAlt: description,
      portionWeightGrams: 450,
      nutrition: {
        calories: 580,
        proteinGrams,
        carbohydratesGrams: 56,
        fatGrams: 17,
        fiberGrams: 7,
      },
    },
  };
}
export const examples = [
  example(
    "2026-12-14",
    "chicken",
    "Power Chicken",
    "Pechuga grillada con batatas al horno y arroz.",
    ["Pollo", "batata", "arroz", "brócoli", "tomates cherry", "perejil"],
    "available",
    15000,
    50,
  ),
  example(
    "2026-12-15",
    "beef",
    "Beef Performance",
    "Bife a la parrilla con papas doradas y chauchas.",
    ["Carne vacuna", "papas", "chauchas", "perejil"],
    "limited",
    16500,
    52,
  ),
  example(
    "2026-12-16",
    "bowl",
    "Mediterranean Bowl",
    "Pollo con quinoa, garbanzos y ensalada fresca.",
    ["Pollo", "quinoa", "garbanzos", "pepino", "tomate", "queso feta"],
    "sold",
    14500,
    46,
    ["Leche"],
  ),
  example(
    "2026-12-17",
    "teriyaki",
    "Fuel Teriyaki",
    "Pollo glaseado con arroz y brócoli al vapor.",
    ["Pollo", "salsa teriyaki", "arroz", "brócoli", "sésamo"],
    "closed",
    15000,
    48,
    ["Soja", "trigo", "sésamo"],
  ),
  example(
    "2026-12-18",
    "salmon",
    "Friday Power",
    "Salmón dorado con puré de calabaza y espárragos.",
    ["Salmón", "calabaza", "espárragos", "semillas"],
    "soon",
    18000,
    49,
    ["Pescado"],
  ),
];
export const menu = publish(
  live.length ? live : examples,
  process.env.NODE_ENV === "production" &&
    !business.showDemoMenuPublicly,
);

import { defineConfig } from "@playwright/test";
import numbers from "libphonenumber-js/examples.mobile.json";
const baseURL = "http://127.0.0.1:3210";
const fixture = {
  id: "test",
  slug: "test",
  image: "/images/chicken.webp",
  imageAlt: "Pollo",
  name: "Plato de prueba",
  description: "Pollo",
  ingredients: ["Pollo"],
  allergens: null,
  portionWeightGrams: null,
  nutrition: {
    calories: null,
    proteinGrams: null,
    carbohydratesGrams: null,
    fatGrams: null,
    fiberGrams: null,
  },
  priceARS: 15000,
  isDemo: false,
};
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL, reducedMotion: "reduce" },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3210",
    url: baseURL,
    env: {
      NEXT_PUBLIC_WHATSAPP_NUMBER: "54" + numbers.AR,
      TEST_MENU: JSON.stringify(
        ["available", "limited", "sold"].map((availability, i) => ({
          date: "2026-12-" + (14 + i),
          meal: { ...fixture, availability },
        })),
      ),
    },
  },
});

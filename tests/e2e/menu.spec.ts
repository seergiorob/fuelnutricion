import { test, expect } from "@playwright/test";
import numbers from "libphonenumber-js/examples.mobile.json";
for (const width of [320, 390, 768, 1024, 1440])
  test("order flow at " + width, async ({ page }) => {
    await page.route("https://wa.me/**", (route) => route.abort());
    await page.clock.setFixedTime(new Date("2026-12-14T14:00Z"));
    await page.setViewportSize({ width, height: 840 });
    await page.goto("/");
    await expect(page.getByLabel("Lunes")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    if (width < 1024) await page.getByLabel("Menú de navegación").click();
    await page.getByRole("link", { name: "Menú", exact: true }).click();
    await expect(page).toHaveURL(/#menu$/);
    await page.getByLabel("Martes").click();
    await page.getByLabel("Sumar una vianda").click();
    const link = page.getByRole("link", { name: "Pedir por WhatsApp" });
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://wa.me/54" + numbers.AR);
    expect(url.searchParams.get("text")).toMatch(
      /Plato: Plato de prueba\nFecha: martes 15 de diciembre\nCantidad: 2\nSubtotal: \$\s?30\.000/,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.getByLabel("Miércoles").click();
    await expect(page.getByText("Agotado")).toBeVisible();
    await expect(link).toHaveCount(0);
    await page.getByLabel("Viernes").click();
    await expect(page.getByText(/no hay menú publicado/)).toBeVisible();
  });

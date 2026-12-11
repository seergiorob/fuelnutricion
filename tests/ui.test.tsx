import { afterEach, expect, test, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FAQ } from "../src/features/faq";
import { WeeklyMenu } from "../src/features/menu";
import { Contact } from "../src/features/actions";
import { examples } from "../src/data/menu";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
function setup() {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-14T15:00Z"));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  render(<WeeklyMenu phone={null} data={examples} />);
}
test("meal details and subtotal, reset on day change", () => {
  setup();
  screen.getByText("Power Chicken");
  screen.getByText("50 g");
  fireEvent.click(screen.getByLabelText("Sumar una vianda"));
  screen.getByText(/Subtotal.*30\.000/);
  fireEvent.click(screen.getByLabelText("Martes"));
  screen.getByText("Beef Performance");
  expect(screen.getByLabelText("Cantidad").textContent).toBe("1");
});
test.each([
  ["Miércoles", "Agotado"],
  ["Jueves", "Pedidos cerrados"],
  ["Viernes", "Próximamente"],
])("unavailable %s", (day, status) => {
  setup();
  fireEvent.click(screen.getByLabelText(day));
  screen.getByText(status);
  expect(screen.queryByText("Pedir por WhatsApp")).toBeNull();
});
test("missing number cannot navigate", () => {
  render(<Contact phone={null} location="hero" />);
  expect(screen.queryByRole("link")).toBeNull();
  screen.getByText(/todavía no está habilitado/);
});
test("FAQ discloses and collapses", async () => {
  render(<FAQ />);
  const q = screen.getByText("¿Cómo puedo pagar?");
  await userEvent.click(q);
  expect(q.closest("details")?.open).toBe(true);
  await userEvent.click(q);
  expect(q.closest("details")?.open).toBe(false);
});

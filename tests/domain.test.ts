import { expect, test } from "vitest";
import { examples } from "../src/data/menu";
import { normalize } from "../src/data/business";
import {
  money,
  today,
  initialDate,
  orderable,
  publish,
  subtotal,
  whatsapp,
  week,
  orderMessage,
} from "../src/lib/domain";
import numbers from "libphonenumber-js/examples.mobile.json";
test("validate and normalize international numbers", () => {
  expect(normalize("+54 (" + numbers.AR + ")")).toBe("54" + numbers.AR);
  for (const n of ["", "123", "+0", "+54abc"]) expect(normalize(n)).toBeNull();
});
test("encode a single message and refuse missing phone", () => {
  const number = normalize("54" + numbers.AR);
  expect(whatsapp(number, "¡Hola & vos!")).toBe(
    "https://wa.me/" + number + "?text=%C2%A1Hola%20%26%20vos!",
  );
  expect(whatsapp(null, "hey")).toBeNull();
  expect(
    orderMessage({ ...examples[0].meal, priceARS: null }, examples[0].date, 1),
  ).toContain("Subtotal: A confirmar");
});
test("ARS, quantities and subtotal", () => {
  expect(money(30000)).toMatch(/\$\s?30\.000/);
  expect(subtotal(15000, 2)).toBe(30000);
  expect(subtotal(null, 2)).toBeNull();
  for (const q of [-1, 0, NaN, 1.2]) expect(() => subtotal(1, q)).toThrow();
});
test("Cordoba rollover and week selection", () => {
  expect(today(new Date("2026-12-15T02:59Z"))).toBe("2026-12-14");
  expect(initialDate(examples, "2026-12-16")).toBe("2026-12-16");
  expect(week("2027-01-03")[0]).toBe("2026-12-28");
  expect(initialDate(examples.slice(1), "2026-12-14")).toBe("2026-12-15");
});
test("manual availability and release guard", () => {
  expect(examples.map((d) => orderable(d.meal.availability))).toEqual([
    true,
    true,
    false,
    false,
    false,
  ]);
  expect(publish(examples, true)).toEqual([]);
  expect(() => publish([...examples, examples[0]], false)).toThrow();
  expect(
    publish(
      [{ ...examples[0], meal: { ...examples[0].meal, isDemo: false } }],
      true,
    ),
  ).toHaveLength(1);
});

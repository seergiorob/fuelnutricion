"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { Minus, Plus } from "lucide-react";
import { Contact, track } from "./actions";
import {
  type DailyMenu,
  type Meal,
  today,
  week,
  label,
  initialDate,
  orderable,
  money,
  subtotal,
  orderMessage,
} from "../lib/domain";
const statuses = {
  available: "Disponible",
  limited: "Últimas porciones",
  sold: "Agotado",
  closed: "Pedidos cerrados",
  soon: "Próximamente",
};
const display = (n: number | null, unit = "g") =>
  n === null ? "A confirmar" : n + " " + unit;
function Dish({
  meal,
  date,
  phone,
  now,
}: {
  meal: Meal;
  date: string;
  phone: string | null;
  now: string;
}) {
  const [quantity, set] = useState(1);
  const total = subtotal(meal.priceARS, quantity);
  const properties = {
    quantity,
    meal_id: meal.id,
    selected_date: date,
    subtotal: total,
  };
  function change(n: number) {
    set(n);
    track("quantity_changed", {
      ...properties,
      quantity: n,
      subtotal: subtotal(meal.priceARS, n),
    });
  }
  const n = meal.nutrition;
  const status = date < now ? "closed" : meal.availability;
  return (
    <article className="dish">
      <Image
        src={meal.image}
        alt={meal.imageAlt}
        width={700}
        height={700}
        sizes="(min-width: 900px) 43vw, 90vw"
      />
      <div>
        <div className="flex justify-between flex-wrap gap-2">
          <b>{label(date)}</b>
          <strong>{statuses[status]}</strong>
        </div>
        <h3>{meal.name}</h3>
        <p>{meal.description}</p>
        <p className="my-3 text-sm">
          <b>Ingredientes</b> · {meal.ingredients.join(", ") || "A confirmar"}
          <br />
          <b>Alérgenos</b> · {meal.allergens?.join(", ") || "A confirmar"}
        </p>
        <b>Porción de {display(meal.portionWeightGrams)}</b>
        <dl>
          {[
            ["Proteína", display(n.proteinGrams)],
            ["Energía", display(n.calories, "kcal")],
            ["Carbohidratos", display(n.carbohydratesGrams)],
            ["Grasas totales", display(n.fatGrams)],
            ["Fibra", display(n.fiberGrams)],
          ].map(([key, v]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p>
          Precio por vianda ·{" "}
          {meal.priceARS === null ? "A confirmar" : money(meal.priceARS)}
        </p>
        {orderable(status) ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 my-4">
              <div className="counter">
                <button
                  aria-label="Restar una vianda"
                  disabled={quantity === 1}
                  onClick={() => change(quantity - 1)}
                >
                  <Minus />
                </button>
                <output aria-label="Cantidad">{quantity}</output>
                <button
                  aria-label="Sumar una vianda"
                  onClick={() => change(quantity + 1)}
                >
                  <Plus />
                </button>
              </div>
              <b aria-live="polite">
                Subtotal {total === null ? "a confirmar" : money(total)}
              </b>
            </div>
            <Contact
              location="order"
              demo={meal.isDemo}
              phone={phone}
              properties={properties}
              message={orderMessage(meal, date, quantity)}
            >
              Pedir por WhatsApp
            </Contact>
            <p className="text-sm mt-3">
              Confirmamos tu pedido, envío y total final por WhatsApp.
            </p>
          </>
        ) : (
          <div className="mt-5">
            <Contact phone={phone} location="unavailable" />
          </div>
        )}
      </div>
    </article>
  );
}
export function WeeklyMenu({
  data,
  phone,
}: {
  data: DailyMenu[];
  phone: string | null;
}) {
  const [now, update] = useState("");
  const [selection, select] = useState("");
  const [seen, mark] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tick = () => update(today());
    tick();
    const timer = setInterval(tick, 30000);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track("menu_viewed", {});
        mark(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current!);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);
  const date = selection || (now ? initialDate(data, now) : "");
  const meal = data.find((d) => d.date === date)?.meal;
  useEffect(() => {
    if (seen && meal)
      track("meal_viewed", { meal_id: meal.id, selected_date: date });
  }, [seen, date, meal]);
  return (
    <div ref={ref}>
      {date && (
        <>
          <div className="days" role="group" aria-label="Días del menú">
            {week(date).map((d, i) => {
              const name = [
                "Lunes",
                "Martes",
                "Miércoles",
                "Jueves",
                "Viernes",
              ][i];
              return (
                <button
                  key={d}
                  aria-label={name}
                  aria-pressed={date === d}
                  onClick={() => {
                    select(d);
                    track("menu_day_selected", { selected_date: d });
                  }}
                >
                  <span className="hidden sm:inline">{name}</span>
                  <span className="sm:hidden">{name.slice(0, 3)}</span>{" "}
                  {Number(d.slice(-2))}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {meal ? (
              <>
                {meal.isDemo && (
                  <p className="demo">
                    Plato, foto, macros, precio y disponibilidad ilustrativos.
                    Los pedidos todavía no están habilitados.
                  </p>
                )}
                <Dish key={date} {...{ meal, date, phone, now }} />
              </>
            ) : (
              <div className="text-center py-10">
                <p className="mb-6">
                  Todavía no hay menú publicado para el {label(date)}.
                </p>
                <Contact location="empty" phone={phone} />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

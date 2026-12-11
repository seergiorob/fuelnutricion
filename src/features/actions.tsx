"use client";
import { Menu, X, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import { whatsapp } from "../lib/domain";
type Props = {
  meal_id?: string;
  quantity?: number;
  subtotal?: number | null;
  selected_date?: string;
  location?: string;
};
export function track(
  event:
    | "menu_viewed"
    | "meal_viewed"
    | "menu_day_selected"
    | "quantity_changed"
    | "whatsapp_order_clicked"
    | "whatsapp_contact_clicked"
    | "plan_interest_clicked",
  properties: Props,
) {
  if (process.env.NEXT_PUBLIC_ANALYTICS === "true")
    window.dispatchEvent(
      new CustomEvent("fuel", { detail: { event, properties } }),
    );
}
export function Contact({
  phone,
  location,
  children = "Consultar por WhatsApp",
  message = "¡Hola, Fuel Nutrición! Quiero consultar por los almuerzos.",
  properties = {},
  demo = false,
}: {
  phone: string | null;
  location: string;
  children?: React.ReactNode;
  message?: string;
  properties?: Props;
  demo?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const href = demo ? null : whatsapp(phone, message);
  const content = (
    <>
      <MessageCircle size={20} aria-hidden />
      {children}
    </>
  );
  return href ? (
    <a
      className="contact"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        track(
          location === "order"
            ? "whatsapp_order_clicked"
            : location === "plans"
              ? "plan_interest_clicked"
              : "whatsapp_contact_clicked",
          { ...properties, location },
        )
      }
    >
      {content}
    </a>
  ) : (
    <>
      <button
        className="contact"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {content}
      </button>
      <dialog aria-label="Contacto" ref={dialog}>
        <p>
          {demo
            ? "Este menú es de ejemplo. No se pueden enviar pedidos."
            : "WhatsApp todavía no está habilitado. Volvé a consultar más adelante."}
        </p>
        <form method="dialog">
          <button className="primary mt-5">Cerrar</button>
        </form>
      </dialog>
    </>
  );
}
export function Nav() {
  const [open, toggle] = useState(false);
  return (
    <div
      className="navigation"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        aria-label="Menú de navegación"
        aria-expanded={open}
        className="lg:hidden size-11 grid place-items-center"
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "expanded" : ""}>
        {["Inicio", "Menú", "Nosotros", "Preguntas frecuentes"].map(
          (title, i) => (
            <a
              key={title}
              href={"#" + ["inicio", "menu", "nosotros", "preguntas"][i]}
              onClick={() => toggle(false)}
            >
              {title}
            </a>
          ),
        )}
      </nav>
    </div>
  );
}

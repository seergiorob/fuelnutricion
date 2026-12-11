import Image from "next/image";
import {
  ArrowDown,
  MapPin,
  Beef,
  Sprout,
  ChartNoAxesColumn,
  ChefHat,
  Leaf,
} from "lucide-react";
import { Contact, Nav } from "../features/actions";
import { FAQ } from "../features/faq";
import { WeeklyMenu } from "../features/menu";
import { business, plans } from "../data/business";
import { menu } from "../data/menu";
const { phone, location } = business;
function Logo() {
  return (
    <a href="#inicio" className="logo">
      FUEL<span>NUTRICIÓN</span>
    </a>
  );
}
function Stamp() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="stamp">
      <defs>
        <path
          id="ring"
          d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
        />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" />
      <text>
        <textPath href="#ring" textLength="263">
          REAL FOOD • REAL FUEL •{" "}
        </textPath>
      </text>
      <Leaf x="40" y="40" width="40" height="40" strokeWidth={1.6} />
    </svg>
  );
}
export default function Home() {
  return (
    <div id="inicio">
      <a href="#menu" className="skip">
        Ir al menú
      </a>
      <header>
        <div className="wrap flex justify-between items-center">
          <Logo />
          <Nav />
          <Contact location="header" phone={phone}>
            WhatsApp
          </Contact>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="intro">
            <div className="eyebrow">
              <MapPin size={17} />
              {location}
            </div>
            <h1>
              Comé bien.
              <br />
              <span>Rendí mejor.</span>
            </h1>
            <p>
              Almuerzos frescos, ricos y altos en proteína, preparados para
              acompañar tu estilo de vida.
            </p>
            <div className="actions">
              <a className="primary" href="#menu">
                Ver menú del día <ArrowDown size={19} />
              </a>
              <Contact location="hero" phone={phone} />
            </div>
          </div>
          <div className="photo">
            <Image
              preload
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
              src="/images/chicken.webp"
              alt="Vianda ilustrativa de Fuel con pollo grillado, arroz, brócoli y batatas"
            />
            <Stamp />
          </div>
        </section>
        <div className="band">
          <ul className="wrap">
            {[Beef, Sprout, ChartNoAxesColumn, ChefHat].map((Icon, i) => (
              <li key={i}>
                <Icon aria-hidden />
                {
                  [
                    "Alta proteína",
                    "Ingredientes de calidad",
                    "Macros transparentes",
                    "Preparado en el día",
                  ][i]
                }
              </li>
            ))}
          </ul>
        </div>
        <section id="menu" className="wrap blockSpace">
          <div className="eyebrow">Menú semanal</div>
          <h2>Tu almuerzo, resuelto.</h2>
          <WeeklyMenu data={menu} phone={phone} />
        </section>
        <section className="wrap steps">
          <h2>Cómo funciona</h2>
          <ol>
            {[
              "Elegí tu día.",
              "Hacé tu pedido por WhatsApp.",
              "Recibí tu almuerzo y disfrutalo.",
            ].map((step, i) => (
              <li key={step}>
                <span>0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
        <section id="nosotros">
          <div className="wrap blockSpace split">
            <h2>
              Comida real.
              <br />
              Nutrición inteligente.
            </h2>
            <p>
              Cocinamos en Despeñaderos para quienes entrenan, trabajan y
              quieren comer bien. Cada día preparamos un plato distinto, con
              ingredientes frescos y un equilibrio de sabores y nutrientes. Te
              contamos qué lleva cada porción para que puedas elegir según tu
              rutina y disfrutar del almuerzo sin tener que cocinar.
            </p>
          </div>
        </section>
        {business.showPlans && (
          <section className="wrap blockSpace">
            <h2>Planes Fuel</h2>
            {plans.map((name, i) => (
              <div key={name} className="my-5">
                <h3>{name}</h3>
                <p>
                  {
                    [
                      "Almuerzos individuales",
                      "Packs semanales flexibles · Próximamente",
                      "Planes mensuales · Próximamente",
                    ][i]
                  }
                </p>
                <Contact
                  location="plans"
                  phone={phone}
                  message={"¡Hola! Me interesa " + name}
                >
                  Me interesa {name}
                </Contact>
              </div>
            ))}
          </section>
        )}
        <FAQ />
        <section className="closing blockSpace text-center px-5">
          <h2>Mejor combustible para tu día.</h2>
          <p className="my-6">
            Resolvé tu próximo almuerzo con Fuel Nutrición.
          </p>
          <Contact phone={phone} location="final" />
        </section>
      </main>
      <footer>
        <div className="wrap flex flex-wrap gap-7 items-center justify-between">
          <Logo />
          <p>
            Comé bien. Rendí mejor.
            <br />
            {location}
          </p>
          <Contact phone={phone} location="footer">
            WhatsApp
          </Contact>
          {business.instagram && <a href={business.instagram}>Instagram</a>}
          <small>
            © {new Date().getFullYear()} Fuel Nutrición {business.legal}
          </small>
        </div>
      </footer>
    </div>
  );
}

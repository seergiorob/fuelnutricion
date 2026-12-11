import localFont from "next/font/local";
import { business, indexable, site } from "../data/business";
import "./globals.css";
const heading = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--heading",
  weight: "200 800",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--body",
  weight: "100 900",
});
const title = "Fuel Nutrición | Almuerzos saludables en Despeñaderos";
const description =
  "Almuerzos frescos, altos en proteína y con información nutricional transparente. Comida real para personas activas en Despeñaderos, Córdoba.";
export const metadata = {
  title,
  description,
  metadataBase: site ? new URL(site) : undefined,
  alternates: site ? { canonical: site } : undefined,
  robots: { index: indexable, follow: indexable },
  openGraph: {
    title,
    description,
    locale: "es_AR",
    url: site,
    images: site ? [site + "/images/chicken.webp"] : [],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={heading.variable + " " + body.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FoodEstablishment",
              name: "Fuel Nutrición",
              areaServed: business.location,
              url: site,
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}

import { faq } from "../data/business";
import { Plus } from "lucide-react";
export function FAQ() {
  return (
    <section className="wrap blockSpace faq" id="preguntas">
      <h2>Preguntas frecuentes</h2>
      <div>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus aria-hidden />
            </summary>
            <p>
              {a ??
                "Pendiente de confirmación. Consultanos por WhatsApp antes de pedir."}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

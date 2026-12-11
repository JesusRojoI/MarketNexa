"use client";

import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function CustomPaymentPage() {
  const { t, ta } = useLanguage();
  const steps = ta<string>("quote.steps");

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">{t("quote.eyebrow")}</p>
          <h1>{t("quote.title")}</h1>
          <p className="lede">{t("quote.lead")}</p>
        </div>

        <div className="quote-layout">
          <div>
            <ol className="quote__steps">
              {steps.map((step, i) => (
                <li className="quote__step" key={i}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="quote__step-text">{step}</span>
                </li>
              ))}
            </ol>
            <p className="quote__secure">
              <Icon name="lock" size={15} />
              {t("checkout.secureNote")}
            </p>
          </div>

          <div>
            <p className="quote__ticket-h">{t("quote.ticketH")}</p>
            <h2 className="quote__ticket-title">{t("quote.ticketTitle")}</h2>
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}

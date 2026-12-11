"use client";

import { CheckoutForm } from "@/components/CheckoutForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function CheckoutPage() {
  const { t } = useLanguage();

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">{t("cart.eyebrow")}</p>
          <h1>{t("checkout.title")}</h1>
          <p className="lede">{t("checkout.lead")}</p>
        </div>
        <CheckoutForm />
      </div>
    </section>
  );
}

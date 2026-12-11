"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function ContactForm() {
  const { t, lang } = useLanguage();
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          message: data.get("message"),
          website: data.get("website"),
          lang,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setState("success");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form className="contact__form" onSubmit={onSubmit}>
      <p className="hp-field" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="field">
        <label htmlFor="mnx_name">{t("contact.name")}</label>
        <input id="mnx_name" name="name" type="text" required autoComplete="name" maxLength={90} />
      </div>
      <div className="field">
        <label htmlFor="mnx_email">{t("contact.emailField")}</label>
        <input id="mnx_email" name="email" type="email" required autoComplete="email" maxLength={140} />
      </div>
      <div className="field">
        <label htmlFor="mnx_company">{t("contact.company")}</label>
        <input id="mnx_company" name="company" type="text" autoComplete="organization" maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="mnx_msg">{t("contact.message")}</label>
        <textarea id="mnx_msg" name="message" rows={5} required maxLength={4000} />
      </div>
      <button type="submit" className="btn btn--primary btn--block" disabled={state === "sending"}>
        {state === "sending" ? t("contact.sending") : t("contact.send")}
      </button>
      <p className="checkout__terms">{t("contact.fine")}</p>
      {state === "success" && <p className="form-note form-note--ok">{t("contact.success")}</p>}
      {state === "error" && <p className="form-note form-note--err">{t("contact.error")}</p>}
    </form>
  );
}

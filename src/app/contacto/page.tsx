"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/site";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">{t("contact.eyebrow")}</p>
          <h1>{t("contact.title")}</h1>
        </div>

        <div className="pay-banner">
          <p>
            <strong>{t("contact.quoteStrong")}</strong>
            {t("contact.quoteText")}
          </p>
          <Link href="/personalizado" className="btn btn--dark">
            {t("contact.quoteCta")}
            <Icon name="arrow" size={14} />
          </Link>
        </div>

        <div className="contact">
          <div>
            <p className="lede contact__lead">{t("contact.lead")}</p>

            <h3 className="contact__label">{t("contact.studio")}</h3>
            <ul className="contact__meta">
              <li>
                <Icon name="globe" size={16} />
                <span>
                  {SITE.addressLines[0]}
                  <br />
                  {SITE.addressLines[1]}
                </span>
              </li>
            </ul>

            <h3 className="contact__label contact__label--gap">{t("contact.contact")}</h3>
            <ul className="contact__meta">
              <li>
                <Icon name="mail" size={16} />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <Icon name="phone" size={16} />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

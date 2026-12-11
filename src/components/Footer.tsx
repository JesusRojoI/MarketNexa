"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/site";

function PayBadge({ src, label }: { src: string; label: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="pay-badge pay-badge--text">{label}</span>;
  return (
    <span className="pay-badge-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} className="pay-badge" onError={() => setFailed(true)} />
    </span>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <Logo className="foot__logo" variant="light" />
            <p>{t("footer.description")}</p>
            <address className="foot__addr">
              {SITE.addressLines[0]}
              <br />
              {SITE.addressLines[1]}
              <br />
              Tel. {SITE.phone} · {SITE.email}
            </address>
          </div>

          <div>
            <h4>{t("footer.studio")}</h4>
            <nav className="foot__links">
              <Link href="/">{t("footer.home")}</Link>
              <Link href="/servicios">{t("footer.services")}</Link>
              <Link href="/#estudio">{t("footer.approach")}</Link>
              <Link href="/contacto">{t("footer.contact")}</Link>
            </nav>
          </div>

          <div>
            <h4>{t("footer.legal")}</h4>
            <nav className="foot__links">
              <Link href="/aviso-de-privacidad">{t("footer.privacy")}</Link>
              <Link href="/terminos-y-condiciones">{t("footer.terms")}</Link>
              <Link href="/politica-de-reembolsos">{t("footer.refund")}</Link>
            </nav>
          </div>
        </div>

        <div className="foot__bottom">
          <span className="foot__copy">{t("footer.rights")}</span>
          <div className="pay">
            <span>{t("footer.secure")}</span>
            <PayBadge src="/visa.svg" label="Visa" />
            <PayBadge src="/mastercard.svg" label="Mastercard" />
            <PayBadge src="/etomin.svg" label="Etomin" />
          </div>
        </div>
      </div>
    </footer>
  );
}

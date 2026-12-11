"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export function Header() {
  const { t, lang, setLang } = useLanguage();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { href: "/", label: t("nav.home"), idx: "01" },
    { href: "/servicios", label: t("nav.services"), idx: "02" },
    { href: "/#estudio", label: t("nav.studio"), idx: "03" },
    { href: "/contacto", label: t("nav.contact"), idx: "04" },
  ];

  const changeLang = (next: Lang) => setLang(next);

  const langSwitcher = (
    <div className="rail__lang" aria-label={t("nav.language")}>
      <button
        type="button"
        onClick={() => changeLang("es")}
        className={lang === "es" ? "is-on" : ""}
        aria-pressed={lang === "es"}
      >
        ES
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => changeLang("en")}
        className={lang === "en" ? "is-on" : ""}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );

  return (
    <header className="rail" id="rail-nav">
      <div className="rail__head">
        <Link href="/" className="rail__brand" aria-label="MarketNexa — Inicio">
          <Logo className="rail__logo" variant="light" />
        </Link>
        <button
          type="button"
          className="rail__toggle"
          aria-label={menuOpen ? t("nav.menu") : t("nav.menu")}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>
      </div>

      <span className="rail__tag">{t("brand.tagline")}</span>

      <nav className="rail__nav" aria-label="Principal">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            <span className="idx">{item.idx}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="rail__spacer" />

      {langSwitcher}

      <Link className="rail__cart" href="/carrito" aria-label={t("nav.cart")}>
        <Icon name="cart" size={17} />
        <span>{t("nav.cart")}</span>
        <span className="count">{count}</span>
      </Link>

      <div className="rail__foot">
        Ciudad de México
        <br />
        {SITE.phone}
        <br />
        {SITE.email}
      </div>

      {menuOpen && (
        <div className="rail__drawer">
          <nav aria-label="Móvil">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span className="idx">{item.idx}</span>
                {item.label}
              </Link>
            ))}
            <Link href="/carrito" onClick={() => setMenuOpen(false)}>
              <span className="idx">05</span>
              {t("nav.cart")} ({count})
            </Link>
          </nav>
          {langSwitcher}
          <div className="rail__foot">
            Ciudad de México
            <br />
            {SITE.phone}
            <br />
            {SITE.email}
          </div>
        </div>
      )}
    </header>
  );
}

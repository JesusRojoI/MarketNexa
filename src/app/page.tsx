"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import {
  catalogProducts,
  categoryLabels,
  formatPrice,
  type CategoryKey,
} from "@/lib/products";

const FILTERS: Array<{ key: "all" | CategoryKey; labelKey: string }> = [
  { key: "all", labelKey: "catalog.all" },
  { key: "inicial", labelKey: "catalog.inicial" },
  { key: "campanas", labelKey: "catalog.campanas" },
  { key: "editorial", labelKey: "catalog.editorial" },
  { key: "sistemas", labelKey: "catalog.sistemas" },
];

export default function HomePage() {
  const { t, lang, ta } = useLanguage();
  const { addMany } = useCart();
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | CategoryKey>("all");
  const [selected, setSelected] = useState<number[]>([]);

  const methodItems = ta<{ title: string; text: string }>("method.items");
  const visibleProducts = useMemo(
    () => (filter === "all" ? catalogProducts : catalogProducts.filter((p) => p.category === filter)),
    [filter]
  );

  const selectedProducts = catalogProducts.filter((p) => selected.includes(p.id));
  const subtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const tax = Math.round(subtotal * 0.16 * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  const toggle = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addEstimate = () => {
    if (selected.length === 0) return;
    addMany(selected);
    router.push("/carrito");
  };

  const portfolioItems = catalogProducts.slice(0, 3);
  const layouts = ["a", "b", "c"];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero.jpg" alt="" fetchPriority="high" decoding="async" />
          <div className="hero__scrim" />
          <div className="hero__orb" aria-hidden="true" />
        </div>
        <div className="wrap hero__inner">
          <div className="hero__copy reveal">
            <p className="eyebrow eyebrow--light">{t("hero.eyebrow")}</p>
            <h1 className="display">
              {t("hero.title1")}
              <em>{t("hero.titleAccent")}</em>
              {t("hero.title2")}
            </h1>
            <p className="lede">{t("hero.lead")}</p>
          </div>
        </div>

        <div className="hero__card reveal">
          <div className="k">{t("hero.stat1k")}</div>
          <div className="l">{t("hero.stat1l")}</div>
          <hr />
          <div className="k">{t("hero.stat2k")}</div>
          <div className="l">{t("hero.stat2l")}</div>
        </div>

        <div className="scrollcue">
          <span>{t("hero.scroll")}</span>
          <Icon name="arrow" size={14} />
        </div>
      </section>

      {/* STATEMENT */}
      <section className="section-line">
        <div className="wrap reveal">
          <h2 className="eyebrow">{t("statement.eyebrow")}</h2>
          <p className="statement">
            <b>{t("statement.bold")}</b>, <span className="dim">{t("statement.dim")}</span>{" "}
            {t("statement.rest")}
          </p>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="section-line">
        <div className="wrap">
          <h2 className="eyebrow reveal">{t("portfolio.eyebrow")}</h2>
          <div className="work">
            {portfolioItems.map((product, i) => (
              <Link
                key={product.id}
                href={`/servicio/${product.slug}`}
                className={`work__item work__item--${layouts[i]} reveal`}
              >
                <div className={`work__media work__media--${layouts[i]}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.title[lang]} loading="lazy" decoding="async" />
                  <span className="work__scrim" aria-hidden="true" />
                  <div className="work__cap">
                    <span className="work__cat">
                      {product.category !== "custom" ? categoryLabels[product.category][lang] : ""}
                    </span>
                    <span className="work__title">{product.title[lang]}</span>
                    <span className="work__price">
                      {formatPrice(product.price, lang)} {t("common.vat")}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GALLERY */}
      <section className="section-line" id="servicios">
        <div className="wrap">
          <h2 className="eyebrow reveal">{t("catalog.eyebrow")}</h2>
          <div className="filterbar reveal" role="group" aria-label={t("catalog.eyebrow")}>
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={filter === item.key}
                onClick={() => setFilter(item.key)}
              >
                {t(item.labelKey)}
              </button>
            ))}
          </div>
          <div className="cards">
            {visibleProducts.map((product) => {
              const index = catalogProducts.findIndex((p) => p.id === product.id);
              return (
                <Reveal key={product.id} delay={(index % 3) * 60}>
                  <ProductCard product={product} index={index} showIndex showView />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STUDIO */}
      <section className="section-line" id="estudio">
        <div className="wrap">
          <div className="split">
            <div className="split__media reveal">
              <div className="split__media-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/studio.jpg" alt="Equipo de MarketNexa durante una sesión creativa" loading="lazy" decoding="async" />
              </div>
              <div className="split__badge">
                <span>{t("studio.badge1")}</span>
                <span>{t("studio.badge2")}</span>
                <span>{t("studio.badge3")}</span>
              </div>
            </div>
            <div className="split__body reveal">
              <p className="eyebrow">{t("studio.eyebrow")}</p>
              <h2 className="h2">{t("studio.title")}</h2>
              <p className="lede">{t("studio.lead")}</p>
              <a className="textlink" href="#estimador">
                {t("studio.link")}
                <Icon name="arrow" size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="section-line">
        <div className="wrap">
          <h2 className="eyebrow reveal">{t("method.eyebrow")}</h2>
          <div className="steps">
            {methodItems.map((item, i) => (
              <Reveal key={item.title} className="step" delay={i * 70}>
                <div className="step__no">{String(i + 1).padStart(2, "0")}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ESTIMATOR */}
      <section className="section-line" id="estimador">
        <div className="wrap">
          <h2 className="eyebrow reveal">{t("estimator.eyebrow")}</h2>
          <h2 className="h2 reveal">{t("estimator.title")}</h2>
          <p className="lede reveal">{t("estimator.lead")}</p>
          <div className="estimator reveal">
            <div className="est__list" role="group" aria-label={t("estimator.eyebrow")}>
              {catalogProducts.map((product) => {
                const checked = selected.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="est__item"
                    role="checkbox"
                    aria-checked={checked}
                    tabIndex={0}
                    onClick={() => toggle(product.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggle(product.id);
                      }
                    }}
                  >
                    <span className="est__check">
                      <Icon name="check" size={14} />
                    </span>
                    <span className="est__name">
                      <b>{product.title[lang]}</b>
                    </span>
                    <span className="est__amt">{formatPrice(product.price, lang)}</span>
                  </div>
                );
              })}
            </div>
            <aside className="est__panel">
              <h3>{t("estimator.panelTitle")}</h3>
              {selected.length === 0 ? (
                <div className="est__empty">{t("estimator.empty")}</div>
              ) : (
                <div>
                  <div className="est__line">
                    <span className="muted">
                      {t("estimator.subtotal")} <span className="est__num">{selected.length}</span>{" "}
                      {t("estimator.services")}
                    </span>
                    <span className="est__num">{formatPrice(subtotal, lang)}</span>
                  </div>
                  <div className="est__line">
                    <span className="muted">{t("estimator.iva")}</span>
                    <span className="est__num">{formatPrice(tax, lang)}</span>
                  </div>
                  <div className="est__line total">
                    <span>{t("estimator.total")}</span>
                    <span className="est__num">{formatPrice(total, lang)}</span>
                  </div>
                </div>
              )}
              <button
                type="button"
                className="btn btn--block"
                data-est-add=""
                disabled={selected.length === 0}
                onClick={addEstimate}
              >
                {t("estimator.add")}
                <Icon name="arrow" size={14} />
              </button>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta__bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/texture.jpg" alt="" loading="lazy" decoding="async" />
          <div className="cta__scrim" />
        </div>
        <div className="cta__inner">
          <div className="cta__lead reveal">
            <p className="eyebrow eyebrow--light eyebrow--bare">{t("cta.eyebrow")}</p>
            <h2 className="cta__title">{t("cta.title")}</h2>
            <p className="lede">{t("cta.lead")}</p>
            <div className="hero__actions">
              <Link href="/servicios" className="btn btn--light">
                {t("cta.services")}
                <Icon name="arrow" size={14} />
              </Link>
              <Link href="/contacto" className="textlink textlink--light">
                {t("cta.talk")}
                <Icon name="arrow" size={14} />
              </Link>
            </div>
          </div>
          <span className="cta__mark" aria-hidden="true">
            MarketNexa
          </span>
        </div>
      </section>
    </>
  );
}

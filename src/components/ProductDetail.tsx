"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { categoryLabels, formatPrice, type Product } from "@/lib/products";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { lang, t } = useLanguage();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const category = product.category !== "custom" ? categoryLabels[product.category][lang] : "";

  function addToCart() {
    add(product.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <>
      <section className="page-section">
        <div className="wrap">
          <Link className="crumbs" href="/servicios">
            <Icon name="arrowLeft" size={13} />
            {t("product.back")}
          </Link>

          <div className="product">
            <div className="product__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.title[lang]} decoding="async" />
            </div>

            <div className="product__info">
              <h1>{product.title[lang]}</h1>
              <div className="product__price">
                {formatPrice(product.price, lang)}
                <span>MXN {t("common.vat")}</span>
              </div>
              <p className="product__netnote">{t("product.netNote")}</p>
              <p className="product__desc-label">{t("product.description")}</p>
              <p className="product__desc">{product.description[lang]}</p>

              {product.features[lang].length > 0 && (
                <ul className="product__list">
                  {product.features[lang].map((feature) => (
                    <li key={feature}>
                      <Icon name="check" size={14} />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <div className="product__buy">
                <div className="qty-control" aria-label={t("product.quantity")}>
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="−">
                    <Icon name="minus" size={15} />
                  </button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="+">
                    <Icon name="plus" size={15} />
                  </button>
                </div>
                <button type="button" className="btn btn--primary btn--lg" onClick={addToCart}>
                  {added ? t("product.added") : t("product.add")}
                  <Icon name={added ? "check" : "arrow"} size={15} />
                </button>
              </div>

              <div className="product__meta">
                <span>{t("product.sku")}: {product.sku}</span>
                {category && <span>{t("product.category")}: {category}</span>}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="related">
              <h2>{t("product.related")}</h2>
              <div className="cards cards--related">
                {related.map((item, i) => (
                  <ProductCard key={item.id} product={item} index={i} asHeading />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

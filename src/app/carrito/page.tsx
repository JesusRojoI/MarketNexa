"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { CUSTOM_PRODUCT_ID, formatPrice } from "@/lib/products";

export default function CartPage() {
  const { t, lang } = useLanguage();
  const { lines, subtotal, tax, total, setQty, remove } = useCart();

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">{t("cart.eyebrow")}</p>
          <h1>{t("cart.title")}</h1>
        </div>

        {lines.length === 0 ? (
          <div className="empty-cart">
            <Icon name="cart" size={42} />
            <p>{t("cart.empty")}</p>
            <Link href="/servicios" className="btn btn--primary">{t("cart.back")}</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div>
              <div className="cart-table__head">
                <span>{t("cart.product")}</span>
                <span>{t("cart.price")}</span>
                <span>{t("cart.quantity")}</span>
                <span>{t("cart.line")}</span>
                <span />
              </div>

              {lines.map((line) => (
                <div className="cart-row" key={line.id}>
                  <div className="cart-row__product">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={line.product.image} alt={line.product.title[lang]} />
                    <div>
                      {line.id === CUSTOM_PRODUCT_ID ? (
                        <span>{line.product.title[lang]}</span>
                      ) : (
                        <Link href={`/servicio/${line.product.slug}`}>{line.product.title[lang]}</Link>
                      )}
                      <div className="sum-item__unit">
                        {t("product.sku")}: {line.product.sku}
                      </div>
                    </div>
                  </div>

                  <span>{formatPrice(line.unitPrice, lang, true)}</span>

                  {line.id === CUSTOM_PRODUCT_ID ? (
                    <span className="cart-row__fixed-qty">1</span>
                  ) : (
                    <div className="qty-control qty-control--sm">
                      <button type="button" onClick={() => setQty(line.id, line.qty - 1)} aria-label="−">
                        <Icon name="minus" size={12} />
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => setQty(line.id, line.qty + 1)} aria-label="+">
                        <Icon name="plus" size={12} />
                      </button>
                    </div>
                  )}

                  <b>{formatPrice(line.lineTotal, lang, true)}</b>

                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => remove(line.id)}
                    aria-label={t("cart.remove")}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              ))}

              <Link className="back-link" href="/servicios">
                <Icon name="arrowLeft" size={14} />
                {t("cart.continue")}
              </Link>
            </div>

            <aside className="cart-summary">
              <h3>{t("checkout.summary")}</h3>
              <div className="sum-line"><span>{t("cart.subtotal")}</span><b>{formatPrice(subtotal, lang, true)}</b></div>
              <div className="sum-line"><span>{t("cart.tax")}</span><b>{formatPrice(tax, lang, true)}</b></div>
              <div className="sum-line sum-line--total"><span>{t("cart.total")}</span><b>{formatPrice(total, lang, true)}</b></div>
              <Link href="/checkout" className="btn btn--primary btn--block btn--lg">
                {t("cart.checkout")}
                <Icon name="arrow" size={15} />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

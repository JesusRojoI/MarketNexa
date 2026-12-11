"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { categoryLabels, formatPrice, type Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  index?: number;
  /** Muestra el número de pieza (solo en la galería de la portada). */
  showIndex?: boolean;
  /** Muestra el enlace "Ver" (solo en la galería de la portada). */
  showView?: boolean;
  /** Usa un encabezado h2 para el título (catálogo y relacionados). */
  asHeading?: boolean;
}

export function ProductCard({
  product,
  index = 0,
  showIndex = false,
  showView = false,
  asHeading = false,
}: ProductCardProps) {
  const { lang, t } = useLanguage();
  const isCustom = Boolean(product.custom);
  const href = isCustom ? "/personalizado" : `/servicio/${product.slug}`;
  const category =
    product.category !== "custom" ? categoryLabels[product.category][lang] : "";
  const number = String(index + 1).padStart(2, "0");
  const TitleTag = asHeading ? "h2" : "span";

  return (
    <Link className={`card ${isCustom ? "card--custom" : ""}`} href={href}>
      <div className="card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.title[lang]} loading="lazy" decoding="async" />
        <span className="card__scrim" aria-hidden="true" />
        {!isCustom && <span className="card__cat">{category}</span>}
        {!isCustom && showIndex && <span className="card__no">{number}</span>}
        <div className="card__body">
          <TitleTag className="card__name">{product.title[lang]}</TitleTag>
          <span className="card__foot">
            <span className="card__price">
              {formatPrice(product.price, lang)}
              <span className="suf">MXN {t("common.vat")}</span>
            </span>
            {showView && (
              <span className="card__view">
                {t("common.view")}
                <Icon name="arrow" size={13} />
              </span>
            )}
          </span>
        </div>
      </div>
    </Link>
  );
}

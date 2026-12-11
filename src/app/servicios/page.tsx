"use client";

import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { catalogProducts, getProductById, products, CUSTOM_PRODUCT_ID } from "@/lib/products";

export default function ShopPage() {
  const { t } = useLanguage();
  const custom = getProductById(CUSTOM_PRODUCT_ID);
  const list = custom ? [custom, ...catalogProducts] : products;

  return (
    <section className="page-section">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">{t("shop.eyebrow")}</p>
          <h1>{t("shop.title")}</h1>
          <p className="lede">{t("shop.lead")}</p>
        </div>

        <ul className="cards cards--plain">
          {list.map((product, i) => (
            <li key={product.id}>
              <Reveal delay={(i % 3) * 60}>
                <ProductCard product={product} index={i} asHeading />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import type { LegalDoc } from "@/lib/legal";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { lang } = useLanguage();

  return (
    <section className="page-section legal-page">
      <div className="wrap wrap--narrow">
        <Reveal className="page-head">
          <h1>{doc.title[lang]}</h1>
          <p className="legal__subtitle">{doc.subtitle[lang]}</p>
          <p className="legal__updated">
            <strong>{doc.updated[lang]}</strong>
          </p>
        </Reveal>
        {doc.sections.map((section, i) => (
          <Reveal key={i} className="legal__section" delay={Math.min(i * 30, 240)}>
            <h2>{section.heading[lang]}</h2>
            {section.paragraphs?.map((p, j) => <p key={j}>{p[lang]}</p>)}
            {section.bullets && (
              <ul>
                {section.bullets.map((b, j) => <li key={j}>{b[lang]}</li>)}
              </ul>
            )}
            {section.paragraphsAfter?.map((p, j) => <p key={`after-${j}`}>{p[lang]}</p>)}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

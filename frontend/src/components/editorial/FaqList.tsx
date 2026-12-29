import { useState } from 'react';
import { t } from '../../i18n';

const FIRST = 5;

// As perguntas além das primeiras ficam no HTML, só escondidas: o buscador as alcança.
export function FaqList() {
  const [all, setAll] = useState(false);

  return (
    <div>
      <div className="e-faq-list" id="faq-list">
        {t.faqItems.map((item, index) => (
          <details key={item.question} hidden={!all && index >= FIRST}>
            <summary>
              {item.question}
              <span className="e-plus" aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
      <button className="e-btn e-btn-ghost e-faq-more" type="button" aria-expanded={all} aria-controls="faq-list" onClick={() => setAll((value) => !value)}>
        {all ? t.faqShowLess : t.faqShowAll(t.faqItems.length)}
      </button>
    </div>
  );
}

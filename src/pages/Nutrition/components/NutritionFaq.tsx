import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { nutritionFaqItems } from '../../../data/nutrition';

export function NutritionFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="faq-section">
      <div className="faq-intro">
        <span className="eyebrow">COMMON QUESTIONS</span>
        <h2>Curious is a good place to start.</h2>
        <p>
          Every body and every situation is different. When a personal decision matters, a qualified
          clinician or registered dietitian can help.
        </p>
      </div>

      <div className="faq-list">
        {nutritionFaqItems.map((item, index) => (
          <div className={`faq-item${openFaq === index ? ' faq-open' : ''}`} key={item.q}>
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              aria-expanded={openFaq === index}
            >
              <span>{item.q}</span>
              <ChevronDown size={16} />
            </button>
            {openFaq === index && <p>{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

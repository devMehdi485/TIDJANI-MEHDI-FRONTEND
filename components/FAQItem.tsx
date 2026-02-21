import React from 'react';

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

interface FAQItemProps {
  faq: FAQ;
  isFirst?: boolean;
}

const FAQItem: React.FC<FAQItemProps> = ({ faq, isFirst = false }) => {
  return (
    <div className="collapse collapse-arrow join-item border-base-300 border">
      <input type="radio" name="my-accordion-4" defaultChecked={isFirst} />
      <div className="collapse-title font-semibold">{faq.question}</div>
      <div className="collapse-content text-sm">
        {faq.answer}
      </div>
    </div>
  );
};

export default FAQItem;

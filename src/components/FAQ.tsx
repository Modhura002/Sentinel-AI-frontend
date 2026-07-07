import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How secure is my financial data?',
    a: 'We use military-grade encryption for all data at rest and in transit. Our infrastructure is SOC2 compliant and regularly audited by third parties.'
  },
  {
    q: 'Which payment methods are supported?',
    a: 'We support all major credit cards, ACH transfers, and popular crypto wallets for enterprise billing.'
  },
  {
    q: 'Is Sentinel AI suitable for startups and large enterprises?',
    a: 'Absolutely! Sentinel AI offers a wide range of flexible plans designed to meet the needs of everyone — from startups scaling their operations to large enterprises managing complex fraud networks.'
  },
  {
    q: 'Can I integrate with my existing tech stack?',
    a: 'Yes, our FastAPI-powered backend provides robust REST endpoints and webhooks for seamless integration with your current tools.'
  }
];

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(2); // Default open the third one for demo

  return (
    <section id="faq" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Frequently Asked <br/>Questions</h2>
          <p className="text-textSecondary">Hear how our clients revolutionized their workflows.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className={`glass-card overflow-hidden transition-colors duration-300 ${isOpen ? 'border-white/20 bg-white/5' : 'border-white/5'}`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-textSecondary text-sm w-6">0{idx + 1}</span>
                    <span className={`font-medium ${isOpen ? 'text-white' : 'text-textSecondary'}`}>{faq.q}</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand' : 'text-textSecondary'}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-0 ml-10 text-sm text-textSecondary leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

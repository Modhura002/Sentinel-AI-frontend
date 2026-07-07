import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-[#0d0d0d] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Find the Plan That Works for You</h2>
          <p className="text-textSecondary max-w-2xl mx-auto">
            Explore our adaptable plans, crafted to support every step of your fraud prevention growth.
          </p>
          
          <div className="mt-8 inline-flex items-center gap-2 p-1 rounded-full bg-card border border-white/10">
            <button className="px-6 py-2 rounded-full text-sm font-medium bg-white/10 text-white">Monthly Billing</button>
            <button className="px-6 py-2 rounded-full text-sm font-medium text-textSecondary flex items-center gap-2">
              Yearly Billing
              <span className="bg-brand text-white text-[10px] px-2 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center max-w-5xl mx-auto">
          {/* Starter Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-semibold mb-2">Starter Plan</h3>
            <p className="text-textSecondary text-sm mb-6 h-10">Tailored for innovators and startups ready to streamline their finances.</p>
            <div className="text-4xl font-bold mb-6">Free</div>
            <button className="w-full py-3 rounded-full border border-white/20 hover:bg-white/5 transition-colors mb-8 text-sm font-medium">Start a Project</button>
            
            <ul className="space-y-4 text-sm text-textSecondary">
              {['Simple Invoicing Solutions', 'Comprehensive Dashboard', 'Expense Management', '24/7 Email Assistance', 'Basic Reporting Features'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-white/50" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Basic Plan (Highlighted) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 bg-gradient-to-b from-[#1a1a1a] to-[#2a110a] border-brand/50 shadow-glow-subtle relative transform md:-translate-y-4"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[100px] bg-brand opacity-20 blur-[60px] pointer-events-none" />
            <h3 className="text-xl font-semibold mb-2 relative z-10">Basic Plan</h3>
            <p className="text-textSecondary text-sm mb-6 h-10 relative z-10">Designed for teams scaling up, with the tools to stay agile.</p>
            <div className="text-4xl font-bold mb-6 relative z-10">$120 <span className="text-base text-textSecondary font-normal">/Month</span></div>
            <button className="w-full py-3 rounded-full bg-brand hover:bg-brand-light transition-colors mb-8 text-white text-sm font-medium relative z-10">Start a Project</button>
            
            <ul className="space-y-4 text-sm text-white relative z-10">
              {['All Features at No Cost', 'Endless Dashboard Options', 'Collaborate Seamlessly with Team', 'In-Depth Reporting Tools', 'Expedited Email Assistance'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-brand flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Launch Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-semibold mb-2">Launch Plan</h3>
            <p className="text-textSecondary text-sm mb-6 h-10">Custom-built to meet the needs of enterprises and major teams.</p>
            <div className="text-4xl font-bold mb-6">$450 <span className="text-base text-textSecondary font-normal">/Month</span></div>
            <button className="w-full py-3 rounded-full border border-white/20 hover:bg-white/5 transition-colors mb-8 text-sm font-medium">Start a Project</button>
            
            <ul className="space-y-4 text-sm text-textSecondary">
              {['Custom Pricing', 'Everything in Pro', 'Dedicated Account Manager', 'API Access & Integrations', 'Custom Security & Compliance'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-white/50" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Database, Zap, Network, FileText } from 'lucide-react';

const steps = [
  { icon: Database, title: 'Transaction Data', desc: 'Ingest raw events via API' },
  { icon: Zap, title: 'Risk Scoring', desc: 'XGBoost calibrated probability' },
  { icon: Network, title: 'Graph Intelligence', desc: 'Detect entity relationships' },
  { icon: FileText, title: 'Auto-Case Report', desc: 'Plain-English summaries' },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-textSecondary text-xs mb-4">
            How it works
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">From Data to Decision.</h2>
          <p className="text-textSecondary max-w-2xl mx-auto">
            Our pipeline continuously analyzes every event, scoring risk and building a relational graph to explain exactly why a transaction was flagged.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-brand to-transparent opacity-20" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-card border border-white/10 flex items-center justify-center mb-6 z-10 group-hover:border-brand/50 group-hover:shadow-glow-subtle transition-all duration-300">
                  <step.icon className="w-8 h-8 text-brand" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-textSecondary">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

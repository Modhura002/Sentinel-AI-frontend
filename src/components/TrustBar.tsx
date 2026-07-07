import React from 'react';

export const TrustBar: React.FC = () => {
  return (
    <section className="py-12 border-y border-white/5 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-textSecondary text-sm font-medium mb-8">
          Trusted by 40,000+ investigators and fintechs globally
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
          {/* Placeholder Logos */}
          <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 rounded bg-current"></div>Genixus</div>
          <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 rounded-full bg-current"></div>Outriva</div>
          <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 rotate-45 bg-current"></div>Marbello</div>
          <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 border-[3px] border-current"></div>Starly</div>
        </div>
      </div>
    </section>
  );
};

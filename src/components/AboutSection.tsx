import React from "react";
import * as Icons from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <div className="bg-[#fcfcfc] border-y border-[#e9e9e6] py-16 px-6 md:px-12 font-sans text-[#1e231e]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Story info */}
        <div className="flex flex-col gap-6">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#6d7568] uppercase">
            Our Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-serif tracking-[0.1em] font-light leading-snug">
            Sourced by nature, <br />
            refined by organic alchemy.
          </h2>
          <p className="text-xs md:text-sm text-[#4f594a] leading-relaxed">
            At Velvety, we believe skincare is an intimate ritual of connection and care. 
            All our formulas are handcrafted in limited micro-batches using bio-dynamic chicory extracts, 
            premium squalane, and soothing cold-pressed oils. Our packaging utilizes 100% PCR recyclable matte 
            materials with minimum ecological weight, designed to preserve botanical potencies without synthetic agents.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-[#ebebe5] text-[#4f594a] rounded-lg">
                <Icons.Leaf size={16} />
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#1e231e]">100% Organic</h5>
                <p className="text-[10px] text-[#6d7568] mt-1">Ecocert certified bio-active ingredients only.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-[#ebebe5] text-[#4f594a] rounded-lg">
                <Icons.Sparkles size={16} />
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#1e231e]">Pure Potency</h5>
                <p className="text-[10px] text-[#6d7568] mt-1">Cold pressed to secure high vitamin densities.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive stats dashboard */}
        <div className="bg-[#ebebe5]/50 border border-[#dfdfd7] p-8 rounded-2xl flex flex-col gap-6">
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#1e231e] border-b border-[#dfdfd7] pb-3">
            Boutique Metrics & Standards
          </h4>

          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-[#4f594a] mb-1.5">
                <span>Natural Active Density</span>
                <span className="font-bold font-mono">98.4%</span>
              </div>
              <div className="w-full bg-[#dfdfd7] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#4f594a] h-full w-[98.4%] rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#4f594a] mb-1.5">
                <span>PCR Glass Packaging Weight</span>
                <span className="font-bold font-mono">100% Recyclable</span>
              </div>
              <div className="w-full bg-[#dfdfd7] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#4f594a] h-full w-[100%] rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#4f594a] mb-1.5">
                <span>Cruelty-Free (Vegan Association)</span>
                <span className="font-bold font-mono">Certified</span>
              </div>
              <div className="w-full bg-[#dfdfd7] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#4f594a] h-full w-[100%] rounded-full" />
              </div>
            </div>
          </div>

          <div className="mt-2 text-[11px] italic text-[#6d7568] leading-relaxed border-t border-[#dfdfd7] pt-4 flex gap-2">
            <Icons.Info size={14} className="shrink-0 text-[#8c9486] mt-0.5" />
            <span>
              "We maintain a fully transparent ingredient list. Every single botanical harvest is cataloged and fully traceable."
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

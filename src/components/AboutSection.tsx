import React from "react";
import * as Icons from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <div className="bg-[#fcfcfc] border-y border-[#e9e9e6] py-16 px-6 md:px-12 font-sans text-[#1e231e]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Story info */}
        <div className="flex flex-col gap-6">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#6d7568] uppercase">
            Our Tech Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-snug uppercase">
            Sleek engineering, <br />
            uncompromised fidelity.
          </h2>
          <p className="text-xs md:text-sm text-[#4f594a] leading-relaxed">
            At Phlox, we believe technology is an intimate extension of your lifestyle. 
            All our gadget selections are rigorously curated for premium performance, longevity, 
            and design aesthetic. From state-of-the-art wireless drivers to high-refresh-rate AMOLED smart displays, 
            we focus on delivering flawless engineering that empowers your daily workflows and play states.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-neutral-100 text-[#f42c37] rounded-lg">
                <Icons.Cpu size={16} />
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#1e231e]">Ultra High Spec</h5>
                <p className="text-[10px] text-[#6d7568] mt-1">State-of-the-art fast chipsets and high reliability.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-neutral-100 text-[#f42c37] rounded-lg">
                <Icons.Sparkles size={16} />
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#1e231e]">Prism Aesthetic</h5>
                <p className="text-[10px] text-[#6d7568] mt-1">Award-winning minimalist design profiles and metal frames.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive stats dashboard */}
        <div className="bg-[#ebebe5]/50 border border-[#dfdfd7] p-8 rounded-3xl flex flex-col gap-6">
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#1e231e] border-b border-[#dfdfd7] pb-3">
            Boutique Engineering Standards
          </h4>

          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-[#4f594a] mb-1.5">
                <span>Signal Frequency Stability</span>
                <span className="font-bold font-mono text-[#f42c37]">99.9%</span>
              </div>
              <div className="w-full bg-[#dfdfd7] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#f42c37] h-full w-[99.9%] rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#4f594a] mb-1.5">
                <span>Recycled Magnesium Alloy Frame</span>
                <span className="font-bold font-mono">100% Eco-Certified</span>
              </div>
              <div className="w-full bg-[#dfdfd7] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#f42c37] h-full w-[100%] rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#4f594a] mb-1.5">
                <span>Warranty Claim Processing Speed</span>
                <span className="font-bold font-mono">24 Hours Fast-track</span>
              </div>
              <div className="w-full bg-[#dfdfd7] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#f42c37] h-full w-[100%] rounded-full" />
              </div>
            </div>
          </div>

          <div className="mt-2 text-[11px] italic text-[#6d7568] leading-relaxed border-t border-[#dfdfd7] pt-4 flex gap-2">
            <Icons.Info size={14} className="shrink-0 text-[#f42c37] mt-0.5" />
            <span>
              "We maintain absolute product tracing. Every device is marked with a secure blockchain NFC identifier tag to certify authenticity."
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

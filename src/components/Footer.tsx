import React from "react";
import * as Icons from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#fcfcfc] border-t border-[#e9e9e6] text-[#4f594a]">
      {/* 4-Column layout matching the uploaded image */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
        {/* Column 1: Brand & Schedule */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col select-none">
            <h1 className="text-xl font-serif tracking-[0.2em] text-[#1e231e] font-light leading-none">
              VELVETY
            </h1>
            <span className="text-[8px] tracking-[0.15em] text-[#6d7568] uppercase font-sans mt-1.5 italic">
              Facial & Skincare
            </span>
          </div>

          <div className="text-[11px] leading-relaxed">
            <span className="block font-bold text-[#1e231e] uppercase tracking-wider mb-1 text-[10px]">
              Opening Hours
            </span>
            <span className="block text-[#6d7568]">Monday to Saturday:</span>
            <span className="block font-medium text-[#1e231e]">10:30 a.m. to 7 p.m.</span>
          </div>

          {/* Social Icons row */}
          <div className="flex items-center gap-3 text-[#6d7568] mt-1.5">
            <a href="#" className="p-1.5 hover:text-[#1e231e] hover:bg-[#ebebe5] rounded-full transition-all">
              <Icons.Instagram size={14} />
            </a>
            <a href="#" className="p-1.5 hover:text-[#1e231e] hover:bg-[#ebebe5] rounded-full transition-all">
              <Icons.Twitter size={14} />
            </a>
            <a href="#" className="p-1.5 hover:text-[#1e231e] hover:bg-[#ebebe5] rounded-full transition-all">
              <Icons.Facebook size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Shop Categories */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1e231e] mb-2">
            Shop
          </h4>
          <ul className="flex flex-col gap-2 text-[11px] text-[#6d7568] font-medium">
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Skincare Series</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Facial Wash & Creams</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Organic Soap</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Aromatic Candles</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Auto Fragrances</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Curated Gifts</a></li>
          </ul>
        </div>

        {/* Column 3: Help Desk */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1e231e] mb-2">
            Help Desk
          </h4>
          <ul className="flex flex-col gap-2 text-[11px] text-[#6d7568] font-medium">
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Live Chat Assistance</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">FAQ & Solutions</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Shipping & Returns policy</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Contact Support</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Policies & Security</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">Accessibility Statement</a></li>
            <li><a href="#" className="hover:text-[#1e231e] transition-colors">My Account details</a></li>
          </ul>
        </div>

        {/* Column 4: Stores list */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1e231e] mb-2">
            Stores
          </h4>
          <ul className="flex flex-col gap-2 text-[11px] text-[#6d7568] font-medium">
            <li><span className="hover:text-[#1e231e] cursor-pointer">Manhattan, NY</span></li>
            <li><span className="hover:text-[#1e231e] cursor-pointer">Brooklyn, NY</span></li>
            <li><span className="hover:text-[#1e231e] cursor-pointer">Tokyo, Japan</span></li>
            <li><span className="hover:text-[#1e231e] cursor-pointer">Jakarta, Indonesia</span></li>
            <li><span className="hover:text-[#1e231e] cursor-pointer">Paris, France</span></li>
            <li><span className="hover:text-[#1e231e] cursor-pointer">Buenos Aires, Argentina</span></li>
          </ul>
        </div>
      </div>

      {/* Underbar with fine details */}
      <div className="border-t border-[#e9e9e6] py-6 px-6 md:px-12 bg-[#f6f6f3]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#8c9486] font-bold uppercase tracking-wider">
          <p>© 2026 Velvety Botanical Skincare Boutique. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#1e231e] transition-colors">Licenses</a>
            <a href="#" className="hover:text-[#1e231e] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#1e231e] transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

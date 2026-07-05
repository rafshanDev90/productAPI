import React from "react";
import * as Icons from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1e231e] border-t border-[#343e34] text-gray-400 font-sans">
      {/* 4-Column layout matching the Phlox electronic store layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
        
        {/* Column 1: Brand & Opening hours */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col select-none">
            <h1 className="text-2xl font-black tracking-[-0.05em] text-[#f42c37] font-sans leading-none">
              PHLOX
            </h1>
            <span className="text-[9px] tracking-[0.2em] text-[#8c9486] uppercase font-bold mt-1.5">
              Premium Gadget Store
            </span>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed max-w-[240px]">
            The ultimate boutique experience for high-performance audio, computing, smart wearables, and gaming gear.
          </p>

          <div className="text-[11px] leading-relaxed">
            <span className="block font-bold text-white uppercase tracking-wider mb-1 text-[10px]">
              Customer Service
            </span>
            <span className="block">Monday to Saturday:</span>
            <span className="block font-medium text-white">9:00 a.m. to 9 p.m. EST</span>
          </div>

          {/* Social Icons row */}
          <div className="flex items-center gap-3 mt-1.5">
            <a href="#" className="p-2 text-gray-400 hover:text-white hover:bg-neutral-800 rounded-full transition-all">
              <Icons.Instagram size={14} />
            </a>
            <a href="#" className="p-2 text-gray-400 hover:text-white hover:bg-neutral-800 rounded-full transition-all">
              <Icons.Twitter size={14} />
            </a>
            <a href="#" className="p-2 text-gray-400 hover:text-white hover:bg-neutral-800 rounded-full transition-all">
              <Icons.Facebook size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Shop Categories */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white mb-2">
            Categories
          </h4>
          <ul className="flex flex-col gap-2 text.xs">
            <li><a href="#" className="hover:text-white transition-colors">Over-Ear Headphones</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Slick Laptops & PCs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Smart Watches & Wearables</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gaming Consoles</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Oculus VR Accessories</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Amazon Alexa Speakers</a></li>
          </ul>
        </div>

        {/* Column 3: Help Desk */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white mb-2">
            Help Desk
          </h4>
          <ul className="flex flex-col gap-2 text.xs">
            <li><a href="#" className="hover:text-white transition-colors">24/7 Live Chat Support</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Rates & Speed</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Warranty & Return Portal</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Secure Shopping Guarantee</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Verify Device Serial Number</a></li>
          </ul>
        </div>

        {/* Column 4: Global Stores */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white mb-2">
            Global Hubs
          </h4>
          <ul className="flex flex-col gap-2 text.xs">
            <li><span className="hover:text-white cursor-pointer">New York City, NY</span></li>
            <li><span className="hover:text-white cursor-pointer">London, UK</span></li>
            <li><span className="hover:text-white cursor-pointer">Tokyo, Japan</span></li>
            <li><span className="hover:text-white cursor-pointer">Berlin, Germany</span></li>
            <li><span className="hover:text-white cursor-pointer">Paris, France</span></li>
            <li><span className="hover:text-white cursor-pointer">Sydney, Australia</span></li>
          </ul>
        </div>
      </div>

      {/* Underbar with copyright details */}
      <div className="border-t border-neutral-800 py-6 px-6 md:px-12 bg-neutral-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
          <p>© 2026 Phlox Electronics Boutique Store. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Legal Disclaimers</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

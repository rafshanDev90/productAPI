import React, { useState } from "react";
import * as Icons from "lucide-react";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigateHome: () => void;
  currentView: "home" | "detail";
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onNavigateHome,
  currentView,
}) => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fdfdfc]/90 backdrop-blur-md border-b border-[#e9e9e6] py-4 px-6 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo - PHLOX style */}
        <div 
          className="flex items-center gap-1 select-none cursor-pointer group shrink-0" 
          onClick={onNavigateHome}
        >
          <span className="text-2xl font-black tracking-[-0.05em] text-[#f42c37] uppercase font-sans">
            PHLOX
          </span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#1e231e] uppercase bg-[#ebebe5] px-1.5 py-0.5 rounded ml-1">
            TECH
          </span>
        </div>

        {/* Desktop Navigation Links matching the uploaded image */}
        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-bold tracking-wide text-[#4f594a]">
          <button
            onClick={onNavigateHome}
            className={`hover:text-[#f42c37] transition-colors uppercase py-1 relative ${
              currentView === "home" ? "text-[#f42c37]" : ""
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onSelectCategory("All")}
            className="hover:text-[#f42c37] transition-colors uppercase py-1"
          >
            Shop
          </button>
          <button
            onClick={() => onSelectCategory("About")}
            className="hover:text-[#f42c37] transition-colors uppercase py-1"
          >
            About Us
          </button>
          <button
            onClick={() => {
              // Scroll to bottom or mock blog trigger
              window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
            }}
            className="hover:text-[#f42c37] transition-colors uppercase py-1"
          >
            Blog
          </button>
          <button
            onClick={() => {
              window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
            }}
            className="hover:text-[#f42c37] transition-colors uppercase py-1"
          >
            Contact Us
          </button>
        </nav>

        {/* Action Controls & Real-time Search bar */}
        <div className="flex items-center gap-3 md:gap-5 text-[#4f594a] flex-1 lg:flex-initial justify-end">
          
          {/* Search Bar Input Container */}
          <div className={`relative flex items-center transition-all duration-300 ${isSearchExpanded ? "w-full md:w-64" : "w-10 md:w-44"}`}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchExpanded(true)}
              onBlur={() => {
                if (searchQuery === "") setIsSearchExpanded(false);
              }}
              placeholder="Search products, brands..."
              className="w-full bg-[#f4f4f0] text-xs border border-[#d6d6ce] rounded-full pl-9 pr-4 py-2 focus:outline-none focus:border-[#f42c37] focus:bg-white transition-all text-[#1e231e]"
            />
            <div className="absolute left-3 text-gray-400 pointer-events-none">
              <Icons.Search size={14} strokeWidth={2.5} />
            </div>
            {searchQuery && (
              <button 
                onClick={() => onSearchChange("")}
                className="absolute right-3 text-gray-400 hover:text-red-500"
              >
                <Icons.X size={12} />
              </button>
            )}
          </div>

          {/* Login label */}
          <button className="hidden sm:inline text-xs font-bold tracking-wide uppercase hover:text-[#f42c37] transition-colors">
            login
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-1.5 hover:text-[#f42c37] transition-colors flex items-center justify-center"
            title="Wishlist"
          >
            <Icons.Heart size={18} strokeWidth={1.8} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#f42c37] text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-1.5 hover:text-[#f42c37] transition-colors flex items-center justify-center gap-1.5 border border-[#d6d6ce] hover:border-[#f42c37] px-3.5 py-2 rounded-full shrink-0"
          >
            <Icons.ShoppingBag size={14} strokeWidth={2} />
            <span className="hidden md:inline text-[10px] font-bold tracking-wider uppercase">
              Cart
            </span>
            <span className="bg-[#f42c37] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

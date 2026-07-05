import React from "react";
import * as Icons from "lucide-react";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSelectCategory: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSelectCategory,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#fdfdfc]/90 backdrop-blur-md border-b border-[#e9e9e6] py-3.5 px-6 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Subtitle */}
        <div className="flex flex-col select-none cursor-pointer group" onClick={() => onSelectCategory("All")}>
          <h1 className="text-xl md:text-2xl font-serif tracking-[0.2em] text-[#1e231e] font-light leading-none group-hover:text-[#42503a] transition-colors">
            VELVETY
          </h1>
          <span className="text-[8px] md:text-[9px] tracking-[0.15em] text-[#6d7568] uppercase font-sans mt-1.5 italic">
            Facial & Skincare
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 text-xs font-semibold tracking-[0.15em] text-[#4f594a]">
          <button
            onClick={() => onSelectCategory("All")}
            className="hover:text-[#1e231e] transition-colors uppercase py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#4f594a] hover:after:w-full after:transition-all"
          >
            Shop All
          </button>
          <div className="relative group py-1">
            <button className="hover:text-[#1e231e] transition-colors uppercase flex items-center gap-1">
              Pages <Icons.ChevronDown size={11} className="text-[#8c9486]" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-40 bg-white border border-[#e9e9e6] rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-2">
              <button
                onClick={() => onSelectCategory("Skincare")}
                className="w-full text-left px-4 py-2 hover:bg-[#f6f6f3] text-[11px]"
              >
                Skincare Series
              </button>
              <button
                onClick={() => onSelectCategory("Facial")}
                className="w-full text-left px-4 py-2 hover:bg-[#f6f6f3] text-[11px]"
              >
                Facial Elixirs
              </button>
              <button
                onClick={() => onSelectCategory("Soap")}
                className="w-full text-left px-4 py-2 hover:bg-[#f6f6f3] text-[11px]"
              >
                Organic Soaps
              </button>
            </div>
          </div>
          <button
            onClick={() => onSelectCategory("About")}
            className="hover:text-[#1e231e] transition-colors uppercase py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#4f594a] hover:after:w-full after:transition-all"
          >
            About
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4 md:gap-7 text-[#4f594a]">
          {/* Mock Login button */}
          <button className="text-[11px] font-bold tracking-[0.15em] uppercase hover:text-[#1e231e] transition-colors">
            Login
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-1.5 hover:text-[#1e231e] transition-colors flex items-center justify-center"
            title="Wishlist"
          >
            <Icons.Heart size={18} strokeWidth={1.8} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#b56557] text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-sm animate-pulse">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-1.5 hover:text-[#1e231e] transition-colors flex items-center gap-2 border border-[#d6d6ce] hover:border-[#1e231e] px-3.5 py-1.5 rounded-full"
          >
            <Icons.ShoppingBag size={15} strokeWidth={2} />
            <span className="text-[10px] font-bold tracking-[0.1em] uppercase">
              Cart ({cartCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

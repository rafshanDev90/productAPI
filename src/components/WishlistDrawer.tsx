import React from "react";
import * as Icons from "lucide-react";
import { Product } from "../types";
import { motion } from "motion/react";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveItem: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, isSubscription: boolean) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.35 }}
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full text-[#1e231e]"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#e9e9e6] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icons.Heart size={18} className="text-[#b56557] fill-[#b56557]" />
              <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-[#1e231e]">
                Your Wishlist Favorites ({items.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#f4f4f0] rounded-full text-[#6d7568] hover:text-[#1e231e] transition-all"
            >
              <Icons.X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-[#fcf8f8] rounded-full flex items-center justify-center text-[#b56557]/40 mb-4">
                  <Icons.Heart size={24} />
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1e231e]">
                  Your wishlist is empty
                </h4>
                <p className="text-xs text-[#6d7568] max-w-[240px] mt-2 leading-relaxed">
                  Save products you adore to keep track of your ideal organic skincare combination.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {items.map((p) => {
                  return (
                    <div
                      key={p.id}
                      className="flex items-center gap-4 bg-[#fdfdfc] border border-[#e9e9e6] p-3 rounded-xl relative hover:border-[#b1b8ad] transition-all"
                    >
                      {/* Image */}
                      <div className="w-14 h-14 bg-[#ebebe5] rounded-lg overflow-hidden flex items-center justify-center p-2 shrink-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="max-h-full max-w-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#1e231e] truncate">
                            {p.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(p.id)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            title="Remove from wishlist"
                          >
                            <Icons.X size={13} />
                          </button>
                        </div>
                        <span className="block text-[9px] text-[#6d7568]">{p.subtitle}</span>
                        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#f4f4f0]">
                          <span className="text-xs font-serif font-bold text-[#1e231e]">${p.price}</span>
                          <button
                            onClick={() => {
                              onAddToCart(p, 1, false);
                              onRemoveItem(p.id);
                            }}
                            className="text-[9px] font-bold uppercase tracking-widest bg-[#1e231e] text-white px-3 py-1.5 rounded hover:bg-[#343e34] transition-all"
                          >
                            Add to Basket
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

import React from "react";
import * as Icons from "lucide-react";
import { Product } from "../types";

interface RecommendationGridProps {
  products: Product[];
  activeProductId: string;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, isSubscription: boolean) => void;
}

export const RecommendationGrid: React.FC<RecommendationGridProps> = ({
  products,
  activeProductId,
  onSelectProduct,
  onAddToCart,
}) => {
  // Filter out the active product to recommend the others
  const filteredProducts = products.filter((p) => p.id !== activeProductId).slice(0, 4);

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Grid Header with controls */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-serif tracking-[0.1em] text-[#1e231e] font-light">
          You might also like
        </h3>
        <div className="flex items-center gap-2.5">
          <button className="p-2 border border-[#d6d6ce] hover:border-[#1e231e] text-[#6d7568] hover:text-[#1e231e] rounded-full transition-all">
            <Icons.ArrowLeft size={14} />
          </button>
          <button className="p-2 border border-[#d6d6ce] hover:border-[#1e231e] text-[#6d7568] hover:text-[#1e231e] rounded-full transition-all">
            <Icons.ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Grid list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p) => {
          return (
            <div
              key={p.id}
              className="bg-white border border-[#dfdfd7] hover:border-[#b1b8ad] rounded-2xl overflow-hidden group flex flex-col justify-between transition-all hover:shadow-lg"
            >
              {/* Product preview image frame */}
              <div
                onClick={() => onSelectProduct(p)}
                className="bg-[#ebebe5] aspect-square flex items-center justify-center p-6 relative cursor-pointer overflow-hidden"
              >
                {/* Soft background glow */}
                <div className="absolute inset-0 bg-[#ebebe5] group-hover:bg-[#e2e6df] transition-colors duration-300" />
                <img
                  src={p.image}
                  alt={p.name}
                  className="max-h-[80%] max-w-[80%] object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.06)] group-hover:scale-105 transition-all relative"
                  referrerPolicy="no-referrer"
                />

                {/* Quick actions bar */}
                <div className="absolute inset-x-0 bottom-0 bg-[#1e231e]/90 text-white py-3 text-center text-[10px] font-bold uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform flex items-center justify-center gap-1.5 backdrop-blur-xs">
                  <Icons.Eye size={12} /> View Details
                </div>
              </div>

              {/* Product Info Block */}
              <div className="p-4 flex flex-col gap-2.5">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex flex-col">
                    <h4
                      onClick={() => onSelectProduct(p)}
                      className="text-xs font-bold tracking-[0.1em] text-[#1e231e] hover:text-[#42503a] cursor-pointer uppercase"
                    >
                      {p.name}
                    </h4>
                    <span className="text-[9px] text-[#6d7568] mt-0.5 truncate max-w-[130px]">
                      {p.subtitle}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-serif font-semibold text-[#1e231e]">
                      ${p.price}
                    </span>
                    {p.originalPrice && (
                      <span className="text-[9px] text-gray-400 line-through">
                        ${p.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {/* Rating and Add button */}
                <div className="flex items-center justify-between border-t border-[#f4f4f0] pt-3.5">
                  <div className="flex items-center gap-1">
                    <Icons.Star size={10} className="text-[#9ea899] fill-[#9ea899]" />
                    <span className="text-[10px] font-mono font-bold text-[#4f594a]">
                      {p.rating}
                    </span>
                  </div>
                  <button
                    onClick={() => onAddToCart(p, 1, false)}
                    className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-[#4f594a] hover:text-[#1e231e] bg-[#f4f4f0] hover:bg-[#ebebe5] px-2.5 py-1.5 rounded transition-all"
                  >
                    <Icons.Plus size={10} /> Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* More products direct link */}
      <div className="flex justify-center mt-4">
        <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#4f594a] hover:text-[#1e231e] bg-[#ebebe5]/50 border border-[#d6d6ce] px-6 py-3.5 rounded-full transition-all">
          <span>More products</span>
          <Icons.ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};

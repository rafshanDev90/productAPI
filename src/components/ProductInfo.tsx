import React, { useState } from "react";
import * as Icons from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ProductInfoProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, isSubscription: boolean) => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  onAddToCart,
  isFavorited,
  onToggleFavorite,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [purchaseMode, setPurchaseMode] = useState<"one-time" | "subscription">("one-time");
  const [activeTab, setActiveTab] = useState<"use" | "benefit" | "ingredients" | "policy">("use");

  const oneTimePrice = product.price;
  const subscriptionPrice = Math.round(product.price * 0.8 * 100) / 100; // 20% discount for subscription
  const currentPrice = purchaseMode === "one-time" ? oneTimePrice : subscriptionPrice;

  // Rating Stars calculation
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Icons.Star
            key={i}
            size={12}
            className="text-[#9ea899] fill-[#9ea899]"
          />
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="relative inline-block text-[#c4ccd4]">
            <Icons.Star size={12} className="text-[#9ea899] fill-[#9ea899]" />
            <div className="absolute top-0 left-1/2 right-0 bottom-0 bg-[#fdfdfc] overflow-hidden" />
          </div>
        );
      } else {
        stars.push(
          <Icons.Star key={i} size={12} className="text-[#dfdfd7]" />
        );
      }
    }
    return stars;
  };

  const handleAdd = () => {
    onAddToCart(product, quantity, purchaseMode === "subscription");
  };

  return (
    <div className="flex flex-col gap-6 text-[#1e231e]">
      {/* 1. Header with Badges */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[0.2em] text-[#6d7568] uppercase">
          {product.category}
        </span>
        <span className="inline-flex items-center px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-[#4f594a] bg-[#ebebe5] border border-[#d6d6ce] uppercase rounded">
          Best Seller
        </span>
      </div>

      {/* 2. Title & Specifics */}
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-serif tracking-[0.15em] text-[#1e231e] font-light uppercase">
          {product.name}
        </h2>
        <div className="flex items-center gap-4 text-xs text-[#6d7568] mt-1.5 flex-wrap">
          <span className="font-medium tracking-wide">Protect</span>
          <span className="text-[#c1c6bf]">•</span>
          <span className="tracking-wide">Size: {product.size}</span>
          <span className="text-[#c1c6bf]">•</span>
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">{renderStars(product.rating)}</div>
            <span className="text-[10px] font-bold font-mono text-[#4f594a] pl-1">
              {product.rating}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Pricing Display */}
      <div className="flex items-baseline gap-2 pb-1.5 border-b border-[#e9e9e6]">
        <span className="text-3xl font-serif font-light text-[#1e231e]">
          ${currentPrice.toFixed(2)}
        </span>
        <span className="text-[10px] text-[#6d7568] font-medium tracking-wide">
          Or 4 interest-free payments of ${(currentPrice / 4).toFixed(2)} with Afterpay
        </span>
      </div>

      {/* 4. Social Proof Tag */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#f4f4f0] border border-[#e5e5de] rounded-lg text-[11px] text-[#4f594a] font-medium">
        <Icons.Tag size={13} className="text-[#8c9486]" />
        <span>89 discerning people have purchased this product this week</span>
      </div>

      {/* 5. Amount & Method Selector */}
      <div className="flex flex-col gap-3.5 mt-2">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6d7568]">
          Amount & Method
        </span>

        {/* Quantity Controls & Current Stock info */}
        <div className="flex items-center justify-between bg-white border border-[#d6d6ce] rounded-lg p-2.5 shadow-xs">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-1 hover:bg-[#f6f6f3] text-[#4f594a] rounded transition-colors"
            >
              <Icons.Minus size={13} strokeWidth={2.5} />
            </button>
            <span className="w-6 text-center text-xs font-bold font-mono text-[#1e231e]">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              className="p-1 hover:bg-[#f6f6f3] text-[#4f594a] rounded transition-colors"
            >
              <Icons.Plus size={13} strokeWidth={2.5} />
            </button>
          </div>
          <span className="text-[10px] font-bold font-mono text-[#8c9486] uppercase tracking-wider">
            Current Stock: {product.stock} units
          </span>
        </div>

        {/* Purchase Mode Selectors (One-time vs Subscription) */}
        <div className="flex flex-col gap-2">
          {/* One Time Option */}
          <button
            onClick={() => setPurchaseMode("one-time")}
            className={`flex items-center justify-between p-3.5 border rounded-lg transition-all text-left ${
              purchaseMode === "one-time"
                ? "border-[#4f594a] bg-[#ebebe5]/40"
                : "border-[#e5e5de] hover:border-[#b1b8ad]"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                  purchaseMode === "one-time"
                    ? "border-[#4f594a] bg-[#4f594a]"
                    : "border-[#b1b8ad]"
                }`}
              >
                {purchaseMode === "one-time" && (
                  <div className="w-1 h-1 bg-white rounded-full" />
                )}
              </div>
              <span className="text-xs font-bold tracking-wide text-[#1e231e]">
                One time purchase
              </span>
            </div>
            <span className="text-xs font-bold font-mono text-[#4f594a]">
              ${oneTimePrice.toFixed(2)}
            </span>
          </button>

          {/* Subscription Option */}
          <button
            onClick={() => setPurchaseMode("subscription")}
            className={`flex items-center justify-between p-3.5 border rounded-lg transition-all text-left ${
              purchaseMode === "subscription"
                ? "border-[#4f594a] bg-[#ebebe5]/40"
                : "border-[#e5e5de] hover:border-[#b1b8ad]"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                  purchaseMode === "subscription"
                    ? "border-[#4f594a] bg-[#4f594a]"
                    : "border-[#b1b8ad]"
                }`}
              >
                {purchaseMode === "subscription" && (
                  <div className="w-1 h-1 bg-white rounded-full" />
                )}
              </div>
              <div>
                <span className="text-xs font-bold tracking-wide text-[#1e231e]">
                  Subscribe 30 days
                </span>
                <span className="block text-[9px] text-[#6d7568] mt-0.5">
                  Save 20% + Free delivery on auto-orders
                </span>
              </div>
            </div>
            <span className="text-xs font-bold font-mono text-[#4f594a]">
              ${subscriptionPrice.toFixed(2)}
            </span>
          </button>
        </div>
      </div>

      {/* 6. Purchase CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-1.5">
        <button
          onClick={handleAdd}
          className="flex-1 bg-[#1e231e] hover:bg-[#343e34] active:bg-[#121512] text-white text-xs font-bold tracking-[0.2em] uppercase py-4 rounded transition-all shadow-md shadow-neutral-900/10 hover:-translate-y-0.5 active:translate-y-0"
        >
          Add to cart
        </button>
        <button
          onClick={onToggleFavorite}
          className={`px-6 py-4 border rounded transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider ${
            isFavorited
              ? "border-[#b56557] bg-[#b56557]/10 text-[#b56557]"
              : "border-[#d6d6ce] hover:border-[#4f594a] hover:text-[#4f594a] text-[#6d7568]"
          }`}
        >
          {isFavorited ? (
            <Icons.Heart size={14} className="fill-[#b56557]" />
          ) : (
            <Icons.Heart size={14} />
          )}
          <span>Favorite</span>
        </button>
      </div>

      {/* 7. Accordion Setting and Specs (How to use, Benefit, Ingredients, Return Policy) */}
      <div className="mt-4 border-t border-[#e9e9e6] pt-5">
        {/* Tab Buttons row */}
        <div className="flex border-b border-[#e9e9e6] text-[10px] font-bold tracking-[0.15em] text-[#8c9486] uppercase">
          <button
            onClick={() => setActiveTab("use")}
            className={`flex-1 pb-3 text-center transition-all border-b-2 ${
              activeTab === "use"
                ? "border-[#4f594a] text-[#1e231e]"
                : "border-transparent hover:text-[#4f594a]"
            }`}
          >
            How to use
          </button>
          <button
            onClick={() => setActiveTab("benefit")}
            className={`flex-1 pb-3 text-center transition-all border-b-2 ${
              activeTab === "benefit"
                ? "border-[#4f594a] text-[#1e231e]"
                : "border-transparent hover:text-[#4f594a]"
            }`}
          >
            Benefit
          </button>
          <button
            onClick={() => setActiveTab("ingredients")}
            className={`flex-1 pb-3 text-center transition-all border-b-2 ${
              activeTab === "ingredients"
                ? "border-[#4f594a] text-[#1e231e]"
                : "border-transparent hover:text-[#4f594a]"
            }`}
          >
            Ingredients
          </button>
          <button
            onClick={() => setActiveTab("policy")}
            className={`flex-1 pb-3 text-center transition-all border-b-2 ${
              activeTab === "policy"
                ? "border-[#4f594a] text-[#1e231e]"
                : "border-transparent hover:text-[#4f594a]"
            }`}
          >
            Return Policy
          </button>
        </div>

        {/* Tab content display with Framer Motion fade-in */}
        <div className="py-4 text-[11px] leading-relaxed text-[#4f594a] min-h-[100px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "use" && (
                <div className="space-y-3">
                  <p className="font-semibold text-[#1e231e]">{product.howToUse}</p>
                  <p>{product.description}</p>
                </div>
              )}
              {activeTab === "benefit" && (
                <div className="space-y-3">
                  <p className="font-semibold text-[#1e231e]">{product.benefits}</p>
                  <p>Our research focuses on providing safe barrier matrices that protect epidermal cellular bonds from reactive free radicals caused by standard micro-dust exposure.</p>
                </div>
              )}
              {activeTab === "ingredients" && (
                <div className="space-y-3">
                  <p className="font-semibold text-[#1e231e]">{product.ingredients}</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8c9486] font-bold">100% Vegan & cruelty free</p>
                </div>
              )}
              {activeTab === "policy" && (
                <div className="space-y-3">
                  <p className="font-semibold text-[#1e231e]">{product.returnPolicy}</p>
                  <p>Products returned outside of the 30-day window are only eligible for store credit at our discretion. If you experience skin irritation or allergic reactions, please reach out directly to our help desk team immediately.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

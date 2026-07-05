import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";

interface ProductGalleryProps {
  product: Product;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ product }) => {
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);

  // Generate 5 slightly different variants (using CSS filter effects/brightness or cropping)
  // to simulate the 5 matching skincare bottles in the gallery row.
  const galleryThumbnails = [
    { id: 0, label: "Front View", style: {} },
    { id: 1, label: "Warm Accent", style: { filter: "sepia(0.1) brightness(1.02)" } },
    { id: 2, label: "Cool Atmosphere", style: { filter: "hue-rotate(15deg) contrast(0.98)" } },
    { id: 3, label: "Vibrant Shade", style: { filter: "saturate(1.2)" } },
    { id: 4, label: "High Contrast", style: { filter: "contrast(1.05) brightness(0.95)" } },
  ];

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Large Featured Image Wrapper */}
      <div className="relative bg-[#ebebe5] aspect-[4/5] rounded-2xl overflow-hidden border border-[#dfdfd7] shadow-sm flex items-center justify-center p-8 group">
        {/* Soft background glow decoration */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ecefe9] via-[#e2e6df]/50 to-[#ebebe5] opacity-80" />
        
        {/* Active Product Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeThumbIndex}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            src={product.image}
            alt={product.name}
            className="relative max-h-full max-w-full object-contain transition-all duration-300 drop-shadow-[0_25px_30px_rgba(30,35,30,0.18)] group-hover:scale-105"
            style={galleryThumbnails[activeThumbIndex].style}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Hover zoom indicator overlay */}
        <div className="absolute bottom-4 left-4 bg-white/75 backdrop-blur-md text-[9px] font-bold tracking-[0.1em] text-[#4f594a] px-2.5 py-1.5 rounded uppercase opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Click Thumbnails to inspect angles
        </div>
      </div>

      {/* Row of 5 Small Gallery Thumbnails */}
      <div className="grid grid-cols-5 gap-3.5">
        {galleryThumbnails.map((thumb) => {
          const isActive = thumb.id === activeThumbIndex;
          return (
            <button
              key={thumb.id}
              onClick={() => setActiveThumbIndex(thumb.id)}
              className={`aspect-square bg-[#ebebe5] rounded-xl overflow-hidden border flex items-center justify-center p-2.5 transition-all relative ${
                isActive
                  ? "border-[#4f594a] ring-1 ring-[#4f594a]"
                  : "border-[#dfdfd7] hover:border-[#b1b8ad]"
              }`}
            >
              {/* Product icon variant */}
              <img
                src={product.image}
                alt={`${product.name} thumbnail ${thumb.id}`}
                className="max-h-full max-w-full object-contain drop-shadow-[0_5px_8px_rgba(0,0,0,0.06)]"
                style={thumb.style}
                referrerPolicy="no-referrer"
              />
              {/* Small dot indicating active selection */}
              {isActive && (
                <div className="absolute bottom-1 w-1 h-1 bg-[#4f594a] rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

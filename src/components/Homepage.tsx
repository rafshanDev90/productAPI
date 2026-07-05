import React from "react";
import * as Icons from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";

interface HomepageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, isSubscription: boolean) => void;
  searchQuery: string;
}

export const Homepage: React.FC<HomepageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  searchQuery,
}) => {
  // Find specific products to display in the Bento grid / Hero / Summer banner
  const beatsSolo = products.find((p) => p.id === "beats-solo") || products[0];
  const yellowWatch = products.find((p) => p.id === "smart-watch") || products[1];
  const laptop = products.find((p) => p.id === "premium-laptop") || products[2];
  const consoleItem = products.find((p) => p.id === "gaming-console") || products[3];
  const oculusItem = products.find((p) => p.id === "vr-headset") || products[4];
  const speakerItem = products.find((p) => p.id === "smart-speaker") || products[5];
  const earphoneItem = products.find((p) => p.id === "wireless-earphones") || products[6];
  const redBeats = products.find((p) => p.id === "beats-solo-red") || products[7];

  // Filter products based on search query
  const filteredProducts = products.filter((p) => {
    const matchName = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchSubtitle = p.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchName || matchSubtitle || matchCategory;
  });

  const features = [
    {
      icon: <Icons.Truck size={30} className="text-[#f42c37]" />,
      title: "Free Shipping",
      desc: "Free Shipping On All Orders",
    },
    {
      icon: <Icons.CircleDollarSign size={30} className="text-[#f42c37]" />,
      title: "Money Guarantee",
      desc: "30 Day Money Back",
    },
    {
      icon: <Icons.Headphones size={30} className="text-[#f42c37]" />,
      title: "Online Support 24/7",
      desc: "Technical Support 24/7",
    },
    {
      icon: <Icons.CreditCard size={30} className="text-[#f42c37]" />,
      title: "Secure Payment",
      desc: "All Major Cards Accepted",
    },
  ];

  return (
    <div className="flex flex-col gap-16 pb-16">
      
      {/* 1. HERO SECTION matching Phlox Image layout exactly */}
      <section className="relative w-full bg-gradient-to-r from-[#ececec] to-[#f4f4f4] rounded-3xl overflow-hidden min-h-[480px] lg:min-h-[550px] p-8 md:p-16 flex flex-col justify-between border border-[#e5e5de]">
        
        {/* Massive Backdrop text: "HEADPHONE" */}
        <div className="absolute inset-0 flex items-center justify-center select-none overflow-hidden pointer-events-none">
          <span className="text-[12vw] font-black tracking-widest text-[#ffffff]/70 uppercase font-sans select-none leading-none">
            HEADPHONE
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
          {/* Hero Left: Title and shop CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center items-start gap-4">
            <span className="text-xs md:text-sm font-semibold tracking-[0.25em] text-[#1e231e] uppercase">
              Beats Solo
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-[#1e231e] leading-none">
              Wireless
            </h2>
            <button
              onClick={() => onSelectProduct(beatsSolo)}
              className="mt-4 bg-[#f42c37] hover:bg-[#d8222d] active:bg-[#ba1c25] text-white text-[11px] font-bold tracking-widest uppercase px-8 py-4 rounded-full shadow-lg shadow-red-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Shop By Category
            </button>
          </div>

          {/* Hero Center: Huge floating black Beats Headphones */}
          <div className="lg:col-span-4 flex justify-center items-center relative py-6 lg:py-0">
            <motion.img
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src={beatsSolo.image}
              alt="Beats Solo Black"
              className="max-h-[300px] md:max-h-[420px] object-contain drop-shadow-[0_35px_45px_rgba(30,35,30,0.25)] hover:scale-105 transition-all cursor-pointer relative z-10"
              onClick={() => onSelectProduct(beatsSolo)}
              referrerPolicy="no-referrer"
            />
            {/* Background blur circle decorative */}
            <div className="absolute w-[220px] h-[220px] bg-neutral-300/30 blur-3xl rounded-full" />
          </div>

          {/* Hero Right: Description */}
          <div className="lg:col-span-3 flex flex-col justify-center items-end text-right gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1e231e]">
              Description
            </span>
            <p className="text-[12px] md:text-xs text-[#6d7568] leading-relaxed max-w-[250px]">
              There are many variations passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.
            </p>
          </div>
        </div>
      </section>

      {/* 2. BENTO CATEGORIES GRID */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Card 1: Enjoy with EARPHONE (Black Card, width 1) */}
        <div className="bg-[#1e231e] rounded-3xl p-8 relative overflow-hidden h-[300px] flex flex-col justify-end border border-neutral-800 group hover:shadow-xl transition-all">
          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Enjoy</span>
            <h4 className="text-lg font-bold text-white leading-tight uppercase mt-1">With</h4>
            <span className="text-2xl font-black text-white/20 tracking-wider font-sans block leading-none -mt-1">EARPHONE</span>
          </div>
          <button
            onClick={() => onSelectProduct(earphoneItem)}
            className="self-start bg-[#f42c37] text-white hover:bg-[#d8222d] text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full z-10 transition-colors"
          >
            Browse
          </button>
          <img
            src={earphoneItem.image}
            alt="Earphones"
            className="absolute -right-4 -bottom-4 w-44 h-44 object-contain drop-shadow-xl group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Card 2: Wear SMART GADGETS (Yellow Card, width 1) */}
        <div className="bg-[#fec62d] rounded-3xl p-8 relative overflow-hidden h-[300px] flex flex-col justify-end border border-amber-300 group hover:shadow-xl transition-all">
          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] text-[#1e231e]/60 font-bold uppercase tracking-widest">Wear</span>
            <h4 className="text-lg font-bold text-[#1e231e] leading-tight uppercase mt-1">Smart</h4>
            <span className="text-2xl font-black text-[#1e231e]/20 tracking-wider font-sans block leading-none -mt-1">GADGETS</span>
          </div>
          <button
            onClick={() => onSelectProduct(yellowWatch)}
            className="self-start bg-white text-[#1e231e] hover:bg-neutral-100 text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full z-10 transition-colors"
          >
            Browse
          </button>
          <img
            src={yellowWatch.image}
            alt="Smart Watch"
            className="absolute -right-6 -bottom-6 w-44 h-44 object-contain drop-shadow-xl group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Card 3: Trend Devices LAPTOP (Red Card, width 2) */}
        <div className="md:col-span-2 bg-[#f42c37] rounded-3xl p-8 relative overflow-hidden h-[300px] flex flex-col justify-end border border-red-500 group hover:shadow-xl transition-all">
          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Trend</span>
            <h4 className="text-lg font-bold text-white leading-tight uppercase mt-1">Devices</h4>
            <span className="text-2xl font-black text-white/20 tracking-wider font-sans block leading-none -mt-1">LAPTOP</span>
          </div>
          <button
            onClick={() => onSelectProduct(laptop)}
            className="self-start bg-white text-[#f42c37] hover:bg-neutral-100 text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full z-10 transition-colors"
          >
            Browse
          </button>
          <img
            src={laptop.image}
            alt="Laptop"
            className="absolute -right-8 -bottom-4 w-72 h-48 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Card 4: Best Gaming CONSOLE (Light Grey Card, width 2) */}
        <div className="md:col-span-2 bg-[#ececec] rounded-3xl p-8 relative overflow-hidden h-[300px] flex flex-col justify-end border border-[#dfdfd7] group hover:shadow-xl transition-all">
          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] text-[#1e231e]/60 font-bold uppercase tracking-widest">Best</span>
            <h4 className="text-lg font-bold text-[#1e231e] leading-tight uppercase mt-1">Gaming</h4>
            <span className="text-2xl font-black text-[#1e231e]/15 tracking-wider font-sans block leading-none -mt-1">CONSOLE</span>
          </div>
          <button
            onClick={() => onSelectProduct(consoleItem)}
            className="self-start bg-[#f42c37] text-white hover:bg-[#d8222d] text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full z-10 transition-colors"
          >
            Browse
          </button>
          <img
            src={consoleItem.image}
            alt="Gaming Console"
            className="absolute -right-6 -bottom-6 w-64 h-52 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Card 5: Play Game OCULUS (Green Card, width 1) */}
        <div className="bg-[#2dd4bf] rounded-3xl p-8 relative overflow-hidden h-[300px] flex flex-col justify-end border border-teal-300 group hover:shadow-xl transition-all">
          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] text-[#1e231e]/60 font-bold uppercase tracking-widest">Play</span>
            <h4 className="text-lg font-bold text-[#1e231e] leading-tight uppercase mt-1">Game</h4>
            <span className="text-2xl font-black text-[#1e231e]/20 tracking-wider font-sans block leading-none -mt-1">OCULUS</span>
          </div>
          <button
            onClick={() => onSelectProduct(oculusItem)}
            className="self-start bg-white text-[#1e231e] hover:bg-neutral-100 text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full z-10 transition-colors"
          >
            Browse
          </button>
          <img
            src={oculusItem.image}
            alt="Oculus Quest"
            className="absolute -right-6 -bottom-6 w-44 h-44 object-contain drop-shadow-xl group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Card 6: New Amazon SPEAKER (Blue Card, width 1) */}
        <div className="bg-[#3b82f6] rounded-3xl p-8 relative overflow-hidden h-[300px] flex flex-col justify-end border border-blue-400 group hover:shadow-xl transition-all">
          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">New</span>
            <h4 className="text-lg font-bold text-white leading-tight uppercase mt-1">Amazon</h4>
            <span className="text-2xl font-black text-white/20 tracking-wider font-sans block leading-none -mt-1">SPEAKER</span>
          </div>
          <button
            onClick={() => onSelectProduct(speakerItem)}
            className="self-start bg-white text-[#3b82f6] hover:bg-neutral-100 text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full z-10 transition-colors"
          >
            Browse
          </button>
          <img
            src={speakerItem.image}
            alt="Smart Speaker"
            className="absolute -right-6 -bottom-6 w-40 h-44 object-contain drop-shadow-xl group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </div>

      </section>

      {/* 3. CORE FEATURES ROW */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-4 border-y border-[#e9e9e6]">
        {features.map((f, i) => (
          <div key={i} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 p-2">
            <div className="p-3 bg-neutral-100 rounded-2xl shrink-0">
              {f.icon}
            </div>
            <div>
              <h5 className="text-sm font-black text-[#1e231e] uppercase tracking-wide">
                {f.title}
              </h5>
              <p className="text-[11px] text-[#6d7568] mt-1">
                {f.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* 4. SUMMER SALE BANNER (Deep Red with headphones overlay) */}
      <section className="relative w-full bg-[#f42c37] rounded-3xl overflow-hidden min-h-[320px] p-8 md:p-12 flex items-center border border-red-600">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full relative z-10">
          
          {/* Banner Left */}
          <div className="md:col-span-4 flex flex-col gap-1 text-white">
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">
              20% OFF
            </span>
            <h3 className="text-5xl font-black tracking-tighter leading-none">
              FINE <br /> SMILE
            </h3>
            <span className="text-[10px] font-mono tracking-wider mt-2 opacity-80">
              15 Nov To 7 Dec
            </span>
          </div>

          {/* Banner Center: Overlapping red Beats headphones */}
          <div className="md:col-span-4 flex justify-center py-4 md:py-0 relative">
            <img
              src={redBeats.image}
              alt="Beats Solo Air Red"
              className="max-h-[220px] md:max-h-[280px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform cursor-pointer"
              onClick={() => onSelectProduct(redBeats)}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Banner Right */}
          <div className="md:col-span-4 flex flex-col items-start gap-3 text-white">
            <span className="text-xs font-semibold tracking-widest opacity-90">
              Beats Solo Air
            </span>
            <h4 className="text-3xl font-black tracking-tight leading-tight uppercase">
              Summer Sale
            </h4>
            <p className="text-xs opacity-80 leading-relaxed max-w-[280px]">
              Our most advanced lightweight headphones have arrived. Featuring custom spatial audio engine with active noise cancel.
            </p>
            <button
              onClick={() => onSelectProduct(redBeats)}
              className="bg-white text-[#f42c37] hover:bg-neutral-100 active:bg-neutral-200 text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-colors mt-2"
            >
              Shop Now
            </button>
          </div>

        </div>
        {/* Subtle decorative ring behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full pointer-events-none" />
      </section>

      {/* 5. BEST SELLER PRODUCTS GRID */}
      <section className="flex flex-col gap-8">
        
        {/* Header Title */}
        <div className="text-center flex flex-col gap-2">
          <h3 className="text-3xl md:text-4xl font-black tracking-tight text-[#1e231e] uppercase">
            Best Seller Products
          </h3>
          <p className="text-xs text-[#6d7568] max-w-[400px] mx-auto leading-relaxed">
            There are many variations passages of Lorem Ipsum available, but the majority have suffered alteration in some form.
          </p>
        </div>

        {/* Real-time search feedback block */}
        {searchQuery && (
          <div className="bg-[#f4f4f0] border border-[#d6d6ce] rounded-xl px-4 py-2.5 self-center text-xs text-[#4f594a]">
            Showing <strong className="text-[#1e231e]">{filteredProducts.length}</strong> matching results for "{searchQuery}"
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#d6d6ce] rounded-3xl bg-neutral-50/50">
            <Icons.Inbox size={40} className="text-[#8c9486] mx-auto mb-3" />
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#1e231e]">
              No products match your search
            </h4>
            <p className="text-xs text-[#6d7568] mt-1.5">
              Try modifying your search query or browse our classic categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((p) => {
              const hasDiscount = p.originalPrice && p.originalPrice > p.price;
              return (
                <div
                  key={p.id}
                  className="bg-white border border-[#dfdfd7] hover:border-neutral-400 rounded-3xl overflow-hidden group flex flex-col justify-between transition-all hover:shadow-xl relative"
                >
                  {/* Image container frame */}
                  <div
                    onClick={() => onSelectProduct(p)}
                    className="bg-gradient-to-tr from-[#ececec] to-[#f4f4f4] aspect-square flex items-center justify-center p-8 relative cursor-pointer overflow-hidden"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="max-h-[85%] max-w-[85%] object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.08)] group-hover:scale-110 transition-all relative z-10"
                      referrerPolicy="no-referrer"
                    />

                    {/* Sale Badge */}
                    {hasDiscount && (
                      <span className="absolute top-4 left-4 bg-[#f42c37] text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-md z-20 shadow-md">
                        Sale
                      </span>
                    )}

                    {/* Overlay Action Bar */}
                    <div className="absolute inset-x-0 bottom-0 bg-[#1e231e]/90 text-white py-3.5 text-center text-[10px] font-bold uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform flex items-center justify-center gap-2 backdrop-blur-xs z-20">
                      <Icons.Eye size={12} /> View Details
                    </div>
                  </div>

                  {/* Info block */}
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex flex-col">
                        <h4
                          onClick={() => onSelectProduct(p)}
                          className="text-xs font-black tracking-[0.1em] text-[#1e231e] hover:text-[#f42c37] cursor-pointer uppercase truncate max-w-[170px]"
                        >
                          {p.name}
                        </h4>
                        <span className="text-[10px] text-[#6d7568] mt-0.5 truncate max-w-[170px]">
                          {p.subtitle}
                        </span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-xs font-black font-mono text-[#1e231e]">
                          ${p.price}
                        </span>
                        {hasDiscount && (
                          <span className="text-[9px] text-gray-400 line-through">
                            ${p.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer Row (Rating & Fast Add Button) */}
                    <div className="flex items-center justify-between border-t border-[#f4f4f0] pt-4 mt-1">
                      <div className="flex items-center gap-1 text-[#fec62d]">
                        <Icons.Star size={12} className="fill-current" />
                        <span className="text-[10px] font-mono font-bold text-[#4f594a]">
                          {p.rating}
                        </span>
                      </div>
                      <button
                        onClick={() => onAddToCart(p, 1, false)}
                        className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-white bg-[#f42c37] hover:bg-[#d8222d] active:bg-[#ba1c25] px-3.5 py-2 rounded-full transition-colors shadow-sm shadow-red-500/10"
                      >
                        <Icons.Plus size={10} strokeWidth={3} /> Add To Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
};

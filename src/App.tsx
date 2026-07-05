import React, { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { Product, CartItem } from "./types";
import { PRODUCTS } from "./data";

// Components
import { Navbar } from "./components/Navbar";
import { Homepage } from "./components/Homepage";
import { ProductGallery } from "./components/ProductGallery";
import { ProductInfo } from "./components/ProductInfo";
import { RecommendationGrid } from "./components/RecommendationGrid";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { Footer } from "./components/Footer";
import { AboutSection } from "./components/AboutSection";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "detail">("home");
  const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS[0]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Custom interactive system alert toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("phlox_cart");
    const savedWishlist = localStorage.getItem("phlox_wishlist");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save cart changes
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("phlox_cart", JSON.stringify(newCart));
  };

  // Save wishlist changes
  const saveWishlist = (newWishlist: Product[]) => {
    setWishlist(newWishlist);
    localStorage.setItem("phlox_wishlist", JSON.stringify(newWishlist));
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddToCart = (product: Product, quantity: number, isSubscription: boolean) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.isSubscription === isSubscription
    );

    let updatedCart = [...cart];
    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart.push({
        product,
        quantity,
        isSubscription,
      });
    }
    saveCart(updatedCart);
    showToast(`Added ${quantity}x ${product.name} to your Cart!`);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (index: number, newQty: number) => {
    let updatedCart = [...cart];
    updatedCart[index].quantity = newQty;
    saveCart(updatedCart);
  };

  const handleRemoveCartItem = (index: number) => {
    const item = cart[index];
    let updatedCart = cart.filter((_, i) => i !== index);
    saveCart(updatedCart);
    showToast(`Removed ${item.product.name} from Cart.`);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  const handleToggleFavorite = (product: Product) => {
    const isFav = wishlist.some((p) => p.id === product.id);
    let updatedWishlist = [...wishlist];

    if (isFav) {
      updatedWishlist = wishlist.filter((p) => p.id !== product.id);
      showToast(`Removed ${product.name} from Wishlist.`);
    } else {
      updatedWishlist.push(product);
      showToast(`Added ${product.name} to Wishlist.`);
    }
    saveWishlist(updatedWishlist);
  };

  const handleRemoveWishlistItem = (id: string) => {
    const updatedWishlist = wishlist.filter((p) => p.id !== id);
    saveWishlist(updatedWishlist);
  };

  const handleSelectProduct = (product: Product) => {
    setActiveProduct(product);
    setCurrentView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectCategory = (category: string) => {
    if (category === "About") {
      setCurrentView("home");
      setTimeout(() => {
        const element = document.getElementById("philosophy-section");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else if (category === "All") {
      setCurrentView("home");
      setSearchQuery("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setCurrentView("home");
      setSearchQuery(category);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfc] text-[#1e231e] font-sans flex flex-col selection:bg-[#f42c37]/10 selection:text-[#f42c37]">
      
      {/* Dynamic Ambient Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 bg-[#1e231e] text-white border border-[#4f594a]/30 px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3 text-xs tracking-wider uppercase font-semibold"
          >
            <Icons.Sparkles size={14} className="text-[#f42c37]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner Message */}
      <div className="w-full bg-[#1e231e] text-[#fcfcfc] text-[9px] font-bold tracking-[0.25em] text-center py-2.5 px-4 uppercase select-none flex items-center justify-center gap-2">
        <Icons.Zap size={10} className="text-[#fec62d] animate-pulse" />
        <span>Summer promotion event: Free global shipping on electronics above $150 • 1-year store warranty</span>
      </div>

      {/* Elegant Header & Navigation */}
      <Navbar
        cartCount={cart.reduce((tot, item) => tot + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (currentView !== "home") {
            setCurrentView("home");
          }
        }}
        onNavigateHome={() => {
          setCurrentView("home");
          setSearchQuery("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        currentView={currentView}
      />

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-16 w-full flex flex-col gap-16">
        
        {currentView === "home" ? (
          /* HOMEPAGE VIEW: Shows premium sliders, grids, banners */
          <Homepage
            products={PRODUCTS}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
          />
        ) : (
          /* PRODUCT DETAIL VIEW: Serves as detail layout with quick back link */
          <div className="flex flex-col gap-10">
            
            {/* Breadcrumb Navigation back CTA */}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6d7568] border-b border-neutral-100 pb-4">
              <button 
                onClick={() => setCurrentView("home")} 
                className="hover:text-[#f42c37] transition-colors flex items-center gap-1"
              >
                Home
              </button>
              <Icons.ChevronRight size={12} />
              <button 
                onClick={() => handleSelectCategory(activeProduct.category)} 
                className="hover:text-[#f42c37] transition-colors"
              >
                {activeProduct.category}
              </button>
              <Icons.ChevronRight size={12} />
              <span className="text-[#1e231e]">{activeProduct.name}</span>
            </div>

            {/* Main Product Showcase Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              
              {/* Left Column: Premium Active Bottle Gallery */}
              <div className="lg:col-span-6 xl:col-span-7">
                <ProductGallery product={activeProduct} />
              </div>

              {/* Right Column: Customizer Details & Buy options */}
              <div className="lg:col-span-6 xl:col-span-5">
                <ProductInfo
                  product={activeProduct}
                  onAddToCart={handleAddToCart}
                  isFavorited={wishlist.some((p) => p.id === activeProduct.id)}
                  onToggleFavorite={() => handleToggleFavorite(activeProduct)}
                />
              </div>

            </div>

            {/* Grid of complementary items "You might also like" */}
            <RecommendationGrid
              products={PRODUCTS}
              activeProductId={activeProduct.id}
              onSelectProduct={handleSelectProduct}
              onAddToCart={handleAddToCart}
            />
          </div>
        )}

        {/* Philosophy Story Block */}
        <div id="philosophy-section">
          <AboutSection />
        </div>

      </main>

      {/* Side drawers for cart checkout and wishlist */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isWishlistOpen && (
          <WishlistDrawer
            isOpen={isWishlistOpen}
            onClose={() => setIsWishlistOpen(false)}
            items={wishlist}
            onRemoveItem={handleRemoveWishlistItem}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* Footer layout with rich columns */}
      <Footer />
    </div>
  );
}

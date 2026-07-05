import { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, CartItem } from "./types";
import { PRODUCTS } from "./data";
import { Navbar } from "./components/Navbar";
import { ProductGallery } from "./components/ProductGallery";
import { ProductInfo } from "./components/ProductInfo";
import { RecommendationGrid } from "./components/RecommendationGrid";
import { AboutSection } from "./components/AboutSection";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS[0]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("All");
  
  // Custom interactive system alert toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("velvety_cart");
    const savedWishlist = localStorage.getItem("velvety_wishlist");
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
    localStorage.setItem("velvety_cart", JSON.stringify(newCart));
  };

  // Save wishlist changes
  const saveWishlist = (newWishlist: Product[]) => {
    setWishlist(newWishlist);
    localStorage.setItem("velvety_wishlist", JSON.stringify(newWishlist));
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
    showToast(`Added ${quantity}x ${product.name} to your Basket!`);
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
    showToast(`Removed ${item.product.name} from basket.`);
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
      showToast(`Added ${product.name} to Wishlist favorites.`);
    }
    saveWishlist(updatedWishlist);
  };

  const handleRemoveWishlistItem = (id: string) => {
    const updatedWishlist = wishlist.filter((p) => p.id !== id);
    saveWishlist(updatedWishlist);
  };

  const handleSelectProduct = (product: Product) => {
    setActiveProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectCategory = (category: string) => {
    if (category === "About") {
      const element = document.getElementById("philosophy-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setCategoryFilter(category);
      if (category !== "All") {
        const found = PRODUCTS.find((p) => p.category === category);
        if (found) {
          setActiveProduct(found);
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfc] text-[#1e231e] font-sans flex flex-col selection:bg-[#4f594a]/10 selection:text-[#1e231e]">
      
      {/* Dynamic Ambient Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-6 z-50 bg-[#1e231e] text-white border border-[#4f594a] px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3 text-xs tracking-wider uppercase font-semibold"
          >
            <Icons.Sparkles size={14} className="text-[#a1a89d]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner Message */}
      <div className="w-full bg-[#1e231e] text-[#fcfcfc] text-[9px] font-bold tracking-[0.25em] text-center py-2.5 px-4 uppercase select-none flex items-center justify-center gap-2">
        <Icons.Leaf size={10} className="text-[#8c9486] animate-pulse" />
        <span>Free shipping on all order selections above $35 • Auto-Order discount: Save 20%</span>
      </div>

      {/* Elegant Header & Navigation */}
      <Navbar
        cartCount={cart.reduce((tot, item) => tot + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-16 w-full flex flex-col gap-16">
        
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

        {/* Philosophy Story Block */}
        <div id="philosophy-section">
          <AboutSection />
        </div>

        {/* Grid of complementary items "You might also like" */}
        <RecommendationGrid
          products={PRODUCTS}
          activeProductId={activeProduct.id}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
        />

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

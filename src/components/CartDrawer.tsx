import React, { useState } from "react";
import * as Icons from "lucide-react";
import { CartItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "payment" | "success">("cart");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [cardNo, setCardNo] = useState("");

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.isSubscription ? item.product.price * 0.8 : item.product.price;
      return total + price * item.quantity;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const shipping = subtotal > 35 ? 0 : 4.99;
  const grandTotal = subtotal + shipping;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep("success");
    setTimeout(() => {
      onClearCart();
      setCheckoutStep("cart");
      onClose();
    }, 3500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop overlay */}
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
              <Icons.ShoppingBag size={18} className="text-[#4f594a]" />
              <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-[#1e231e]">
                Your Skincare Basket ({cartItems.length})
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
            {checkoutStep === "cart" && (
              <>
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 bg-[#ebebe5] rounded-full flex items-center justify-center text-[#8c9486] mb-4">
                      <Icons.ShoppingBag size={24} />
                    </div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#1e231e]">
                      Your basket is empty
                    </h4>
                    <p className="text-xs text-[#6d7568] max-w-[240px] mt-2 leading-relaxed">
                      Begin your luxurious beauty ritual by adding some pure botanical extracts to your routine.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 text-xs font-bold tracking-[0.15em] uppercase border border-[#d6d6ce] hover:border-[#1e231e] px-5 py-3 rounded-full transition-all text-[#4f594a]"
                    >
                      Browse Boutique
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {cartItems.map((item, index) => {
                      const itemPrice = item.isSubscription ? item.product.price * 0.8 : item.product.price;
                      return (
                        <div
                          key={index}
                          className="flex items-center gap-4 bg-[#fdfdfc] border border-[#e9e9e6] p-3 rounded-xl hover:border-[#b1b8ad] transition-all relative group"
                        >
                          {/* Image container */}
                          <div className="w-16 h-16 bg-[#ebebe5] rounded-lg overflow-hidden flex items-center justify-center p-2 shrink-0">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="max-h-full max-w-full object-contain"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Info block */}
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between">
                              <h4 className="text-xs font-bold tracking-wide uppercase text-[#1e231e] truncate">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => onRemoveItem(index)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                title="Remove item"
                              >
                                <Icons.Trash2 size={13} />
                              </button>
                            </div>
                            <span className="block text-[9px] text-[#6d7568] italic">
                              Size: {item.product.size}
                            </span>
                            {item.isSubscription && (
                              <span className="inline-flex items-center gap-1 text-[8px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">
                                <Icons.RefreshCw size={8} /> Auto-ship 30 days (Save 20%)
                              </span>
                            )}

                            {/* Quantity Control Row */}
                            <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-[#f4f4f0]">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => onUpdateQty(index, Math.max(1, item.quantity - 1))}
                                  className="p-1 hover:bg-[#ebebe5] text-[#4f594a] rounded"
                                >
                                  <Icons.Minus size={10} />
                                </button>
                                <span className="text-[10px] font-bold font-mono text-center w-4 text-[#1e231e]">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQty(index, Math.min(item.product.stock, item.quantity + 1))}
                                  className="p-1 hover:bg-[#ebebe5] text-[#4f594a] rounded"
                                >
                                  <Icons.Plus size={10} />
                                </button>
                              </div>
                              <span className="text-xs font-bold font-mono text-[#1e231e]">
                                ${(itemPrice * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {checkoutStep === "payment" && (
              <form onSubmit={handlePay} className="flex flex-col gap-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1e231e] border-b border-[#e9e9e6] pb-2">
                  Shipping & Payment
                </h4>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#6d7568]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-[#fcfcfc] text-xs border border-[#d6d6ce] rounded px-3 py-2 focus:outline-none focus:border-[#4f594a]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#6d7568]">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="123 Serene Botanical Blvd, Paris"
                    className="w-full bg-[#fcfcfc] text-xs border border-[#d6d6ce] rounded px-3 py-2 focus:outline-none focus:border-[#4f594a]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#6d7568]">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={19}
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    placeholder="4000 1234 5678 9010"
                    className="w-full bg-[#fcfcfc] text-xs border border-[#d6d6ce] rounded px-3 py-2 focus:outline-none focus:border-[#4f594a] font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase font-bold text-[#6d7568]">
                      Expiry
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      className="w-full bg-[#fcfcfc] text-xs border border-[#d6d6ce] rounded px-3 py-2 focus:outline-none focus:border-[#4f594a]"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase font-bold text-[#6d7568]">
                      CVC
                    </label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      placeholder="•••"
                      className="w-full bg-[#fcfcfc] text-xs border border-[#d6d6ce] rounded px-3 py-2 focus:outline-none focus:border-[#4f594a]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full py-4 rounded bg-[#1e231e] hover:bg-[#343e34] text-white text-xs font-bold tracking-widest uppercase transition-colors"
                >
                  Pay ${grandTotal.toFixed(2)}
                </button>
              </form>
            )}

            {checkoutStep === "success" && (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mb-6">
                  <Icons.CheckCircle size={24} />
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1e231e]">
                  Order Placed Successfully!
                </h4>
                <p className="text-xs text-[#6d7568] max-w-[260px] mt-2.5 leading-relaxed">
                  Thank you for shopping with Velvety. Your skin will thank you! Shipping confirmations have been dispatched.
                </p>
                <div className="w-12 h-1 border-t-2 border-emerald-400 border-dashed animate-pulse mt-8" />
              </div>
            )}
          </div>

          {/* Footer summary */}
          {cartItems.length > 0 && checkoutStep === "cart" && (
            <div className="p-6 bg-[#fbfbfa] border-t border-[#e9e9e6] flex flex-col gap-4">
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex justify-between text-[#6d7568]">
                  <span>Subtotal</span>
                  <span className="font-bold font-mono">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#6d7568]">
                  <span>Shipping</span>
                  <span className="font-bold font-mono">
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {subtotal < 35 && (
                  <span className="text-[9px] text-[#8c9486] italic text-right">
                    Spend ${(35 - subtotal).toFixed(2)} more for FREE shipping
                  </span>
                )}
                <div className="h-[1px] bg-[#e9e9e6] my-1" />
                <div className="flex justify-between text-sm font-bold text-[#1e231e]">
                  <span>Grand Total</span>
                  <span className="font-mono">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={onClearCart}
                  className="px-3.5 py-4 border border-[#d6d6ce] hover:border-red-500 hover:text-red-500 rounded text-xs font-bold uppercase tracking-wider text-[#6d7568] transition-colors"
                  title="Clear basket"
                >
                  <Icons.Trash2 size={14} />
                </button>
                <button
                  onClick={() => setCheckoutStep("payment")}
                  className="flex-1 py-4 bg-[#1e231e] hover:bg-[#343e34] text-white text-xs font-bold tracking-widest uppercase rounded text-center transition-colors shadow-sm"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

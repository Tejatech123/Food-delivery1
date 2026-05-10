"use client";

import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { CreditCard, ShieldCheck, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";


export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });
  const [nameOnCard, setNameOnCard] = useState("");
  const [phone, setPhone] = useState("");
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (cartItems.length === 0) {
        router.push("/dashboard");
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [cartItems, router]);

  const total = totalPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (card.number.length < 16) {
      toast.error("Please enter a valid card number");
      return;
    }
    
    setIsProcessing(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardLast4: card.number.slice(-4),
          nameOnCard: nameOnCard,
          phone: phone,
          total: total,
          cartItems: cartItems,
        }),
      });

      if (res.ok) {
        toast.success("Payment Successful!");
        clearCart();
        router.push("/success");
      } else {
        toast.error("Checkout failed. Please try again.");
      }
    } catch {
      toast.error("An error occurred during checkout");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) return <div className="text-center py-20 text-zinc-500">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-white mb-8">Secure Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Payment Form */}
        <div className="space-y-8">
          <div className="glass rounded-3xl p-8 border-amber-500/20">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-amber-500/10 rounded-2xl">
                <CreditCard className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Payment Method</h2>
                <p className="text-zinc-500 text-sm">Secure encrypted payment</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Name on Card</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  value={nameOnCard}
                  onChange={e => setNameOnCard(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Card Number</label>
                <input
                  type="text"
                  maxLength={16}
                  required
                  placeholder="0000 0000 0000 0000"
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  value={card.number}
                  onChange={e => setCard({ ...card, number: e.target.value.replace(/\D/g, "") })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Expiry Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    value={card.expiry}
                    onChange={e => setCard({ ...card, expiry: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">CVV</label>
                  <input
                    type="password"
                    maxLength={3}
                    required
                    placeholder="***"
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    value={card.cvv}
                    onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })}
                  />
                </div>
              </div>

              <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <p className="text-xs text-emerald-500/80">
                  Your payment information is never stored. We only save the last 4 digits for order history.
                </p>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full btn-primary py-4 text-lg mt-4 shadow-lg shadow-amber-500/20"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                  </span>
                ) : (
                  `Pay ${formatCurrency(total)}`
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="glass rounded-3xl p-8 h-fit bg-zinc-900/30">
          <h2 className="text-xl font-bold text-white mb-6">Review Order</h2>
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar mb-8">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-amber-500 font-bold">{item.quantity}x</span>
                  <span className="text-zinc-300">{item.food_items.name}</span>
                </div>
                <span className="text-white">{formatCurrency(item.quantity * item.food_items.price)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-6 border-t border-white/5">
            <div className="flex justify-between text-zinc-400 text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between text-zinc-400 text-sm">
              <span>Tax (included)</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-white text-xl font-bold pt-2">
              <span>Amount Due</span>
              <span className="text-amber-500">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

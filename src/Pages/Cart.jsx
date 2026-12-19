import { useState } from "react";
import { useCart, parsePrice } from "../context/CartContext";
import { formatINR, useStore } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
  } = useCart();
  const { createOrder } = useStore();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [checkout, setCheckout] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "UPI",
  });
  const [orderPlaced, setOrderPlaced] = useState(null);

  const shipping = cartSubtotal === 0 || cartSubtotal >= 1999 ? 0 : 99;
  const discount = Math.round(cartSubtotal * discountRate);
  const total = Math.max(0, cartSubtotal - discount + shipping);

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "CRAZY10") {
      setDiscountRate(0.1);
      setPromoMessage("CRAZY10 applied: 10% off!");
    } else if (code === "STREET20") {
      setDiscountRate(0.2);
      setPromoMessage("STREET20 applied: 20% off!");
    } else {
      setDiscountRate(0);
      setPromoMessage("Invalid code. Try CRAZY10 or STREET20.");
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkout.name.trim() || !checkout.phone.trim() || !checkout.address.trim()) {
      return;
    }
    const created = createOrder({
      customerName: checkout.name.trim(),
      phone: checkout.phone.trim(),
      address: checkout.address.trim(),
      payment: checkout.payment,
      total,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        size: item.size || "M",
        quantity: item.quantity,
        price: parsePrice(item.price),
      })),
    });
    setOrderPlaced(created);
    clearCart();
  };

  const whatsappOrderText = `Hi Crazy Design! I'd like to order:\n${cartItems
    .map(
      (i) =>
        `• ${i.name} (${i.size || "M"}) x${i.quantity} — ${formatINR(
          parsePrice(i.price) * i.quantity,
        )}`,
    )
    .join("\n")}\nTotal: ${formatINR(total)}`;

  if (orderPlaced) {
    return (
      <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32 pb-20 flex items-center justify-center">
        <div className="max-w-lg w-full bg-black/50 border border-white/10 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h1 className="text-3xl font-extrabold mb-2">
            Order <span className="text-rose-500">Confirmed!</span>
          </h1>
          <p className="text-gray-400 text-sm mb-6">
            Thank you, <span className="text-white font-semibold">{orderPlaced.customerName}</span>.
            Your order is now live in our tracker and Admin Panel.
          </p>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left space-y-2 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-gray-400">Order ID</span>
              <span className="font-semibold">{orderPlaced.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Status</span>
              <span className="text-emerald-400 font-semibold">{orderPlaced.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total</span>
              <span className="text-rose-500 font-bold">
                {formatINR(orderPlaced.total)}
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate("/track")}
              className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold transition cursor-pointer"
            >
              Track Order Live
            </button>
            <button
              onClick={() => navigate("/shop")}
              className="flex-1 py-3 border border-white/20 hover:border-rose-500 rounded-xl font-semibold transition cursor-pointer"
            >
              Keep Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10">
          YOUR <span className="text-rose-500">CART</span>
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-black/30 border border-white/10 rounded-2xl p-10 text-center max-w-xl">
            <p className="text-gray-400 mb-6">Your cart is empty.</p>
            <button
              onClick={() => navigate("/shop")}
              className="px-6 py-3 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold transition cursor-pointer"
            >
              Browse Streetwear
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => {
                const unitPrice = parsePrice(item.price);
                return (
                  <div
                    key={`${item.id}-${item.size || "M"}`}
                    className="flex flex-col sm:flex-row sm:items-center gap-5 bg-black/40 border border-white/10 p-4 rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-28 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-gray-300">
                          Size {item.size || "M"}
                        </span>
                      </div>
                      <p className="text-rose-500 font-bold mt-1">
                        {formatINR(unitPrice)}
                      </p>

                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size || "M", -1)
                          }
                          className="w-8 h-8 rounded-lg border border-white/20 hover:border-rose-500 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size || "M", 1)
                          }
                          className="w-8 h-8 rounded-lg border border-white/20 hover:border-rose-500 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3">
                      <span className="font-bold">
                        {formatINR(unitPrice * item.quantity)}
                      </span>
                      <button
                        onClick={() =>
                          removeFromCart(item.id, item.size || "M")
                        }
                        className="text-xs px-3 py-1.5 border border-red-500/60 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-6 space-y-5">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <form onSubmit={applyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo (CRAZY10 / STREET20)"
                  className="flex-1 bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 border border-white/20 rounded-lg text-sm hover:border-rose-500 cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {promoMessage && (
                <p className="text-xs text-rose-400">{promoMessage}</p>
              )}

              <div className="space-y-2 text-sm border-t border-white/10 pt-4">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-white/10 pt-3">
                  <span>Total</span>
                  <span className="text-rose-500">{formatINR(total)}</span>
                </div>
              </div>

              <form
                onSubmit={handlePlaceOrder}
                className="space-y-3 border-t border-white/10 pt-4"
              >
                <h3 className="font-semibold text-sm">Delivery Details</h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={checkout.name}
                  onChange={(e) =>
                    setCheckout({ ...checkout, name: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={checkout.phone}
                  onChange={(e) =>
                    setCheckout({ ...checkout, phone: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                />
                <textarea
                  rows="2"
                  required
                  placeholder="Shipping Address"
                  value={checkout.address}
                  onChange={(e) =>
                    setCheckout({ ...checkout, address: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500 resize-none"
                />
                <select
                  value={checkout.payment}
                  onChange={(e) =>
                    setCheckout({ ...checkout, payment: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="UPI">UPI / GPay / PhonePe</option>
                  <option value="COD">Cash on Delivery</option>
                  <option value="Card">Credit / Debit Card</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-3 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold transition cursor-pointer"
                >
                  Place Order — {formatINR(total)}
                </button>
                <a
                  href={`https://wa.me/916354278060?text=${encodeURIComponent(
                    whatsappOrderText,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-2.5 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500 hover:text-black rounded-xl font-semibold text-sm text-center transition"
                >
                  Order via WhatsApp
                </a>
              </form>
            </div>
          </div>
        )}

        <button
          onClick={() => navigate("/shop")}
          className="mt-10 text-rose-500 underline cursor-pointer"
        >
          ← Continue Shopping
        </button>
      </div>
    </section>
  );
}

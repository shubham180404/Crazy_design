import { useState } from "react";
import { motion } from "framer-motion";
import { formatINR, useStore } from "../context/StoreContext";

const STEPS = ["Placed", "Packing", "Shipped", "Delivered"];

export default function TrackOrder() {
  const { orders } = useStore();
  const [query, setQuery] = useState(orders[0]?.id || "CD-104820");
  const [searchedId, setSearchedId] = useState(orders[0]?.id || "CD-104820");

  const activeOrder = orders.find(
    (o) => o.id.toLowerCase() === searchedId.trim().toLowerCase(),
  );

  const currentStepIndex = activeOrder
    ? Math.max(0, STEPS.indexOf(activeOrder.status))
    : 0;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchedId(query);
  };

  return (
    <section className="min-h-screen bg-[#0b1120] text-white px-6 pt-32 pb-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-xs uppercase tracking-widest text-rose-500 font-bold">
            Live Order Tracker
          </span>
          <h1 className="text-4xl font-extrabold mt-2 mb-3">
            TRACK YOUR <span className="text-rose-500">ORDER</span>
          </h1>
          <p className="text-gray-400 mb-8">
            Enter your Crazy Design Order ID (updates made in the Admin Panel
            reflect here immediately).
          </p>
        </motion.div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order ID (e.g. CD-104820)"
            className="flex-1 bg-black/50 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500"
          />
          <button
            type="submit"
            className="px-7 py-3 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold transition cursor-pointer"
          >
            Track Order
          </button>
        </form>

        {/* QUICK SAMPLE / RECENT ORDER CHIPS */}
        <div className="flex flex-wrap items-center gap-2 mb-10 text-xs">
          <span className="text-gray-400">Recent Orders:</span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setQuery(o.id);
                setSearchedId(o.id);
              }}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/15 hover:border-rose-500 cursor-pointer"
            >
              {o.id} ({o.status})
            </button>
          ))}
        </div>

        {!activeOrder ? (
          <div className="bg-black/40 border border-white/10 rounded-2xl p-8 text-center text-gray-400">
            No order found with ID <strong>{searchedId}</strong>. Try one of the
            recent Order IDs above or place a new order in your Cart.
          </div>
        ) : (
          <div className="bg-black/40 border border-white/10 rounded-2xl p-6 md:p-8 space-y-8">
            <div className="flex flex-wrap justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="text-xs text-gray-400">Order ID</div>
                <div className="text-2xl font-bold">{activeOrder.id}</div>
                <div className="text-xs text-gray-400 mt-1">
                  Placed on {activeOrder.createdAt} · {activeOrder.customerName}
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  {activeOrder.status}
                </span>
                <div className="text-xl font-bold text-rose-500 mt-2">
                  {formatINR(activeOrder.total)}
                </div>
              </div>
            </div>

            {/* PROGRESS BAR */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STEPS.map((step, idx) => {
                const done = idx <= currentStepIndex;
                return (
                  <div
                    key={step}
                    className={`p-4 rounded-xl border ${
                      done
                        ? "border-rose-500 bg-rose-500/10"
                        : "border-white/10 bg-black/30 opacity-50"
                    }`}
                  >
                    <div className="text-xs font-mono text-gray-400">
                      0{idx + 1}
                    </div>
                    <div className="font-semibold mt-1">{step}</div>
                  </div>
                );
              })}
            </div>

            {/* ITEMS */}
            <div>
              <h3 className="font-semibold mb-3 text-sm text-gray-300">
                Items in this shipment
              </h3>
              <div className="space-y-2">
                {activeOrder.items.map((item, i) => (
                  <div
                    key={`${item.id}-${i}`}
                    className="flex justify-between text-sm bg-white/5 px-4 py-3 rounded-xl"
                  >
                    <span>
                      {item.name} ({item.size || "M"}) × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      {formatINR((Number(item.price) || 0) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

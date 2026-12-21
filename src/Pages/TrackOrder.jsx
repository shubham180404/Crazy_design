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
    <section className="min-h-screen bg-[#f6f3ec] text-[#141414] px-6 pt-32 pb-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
            Live Order Tracker
          </span>
          <h1 className="text-4xl font-extrabold mt-2 mb-3">
            TRACK YOUR{" "}
            <span className="font-serif-editorial italic font-normal text-[#c8372d]">
              Order
            </span>
          </h1>
          <p className="text-gray-600 mb-8">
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
            className="flex-1 bg-white border border-black/15 rounded-xl px-4 py-3 text-[#141414] focus:outline-none focus:border-[#c8372d]"
          />
          <button
            type="submit"
            className="px-7 py-3 bg-[#141414] hover:bg-[#c8372d] text-white rounded-xl font-semibold transition cursor-pointer"
          >
            Track Order
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 mb-10 text-xs">
          <span className="text-gray-600">Recent Orders:</span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setQuery(o.id);
                setSearchedId(o.id);
              }}
              className="px-3 py-1 rounded-full bg-white border border-black/15 hover:border-[#c8372d] cursor-pointer"
            >
              {o.id} ({o.status})
            </button>
          ))}
        </div>

        {!activeOrder ? (
          <div className="bg-white border border-black/10 rounded-2xl p-8 text-center text-gray-600">
            No order found with ID <strong>{searchedId}</strong>. Try one of the
            recent Order IDs above or place a new order in your Cart.
          </div>
        ) : (
          <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 space-y-8 shadow-sm">
            <div className="flex flex-wrap justify-between gap-4 border-b border-black/10 pb-5">
              <div>
                <div className="text-xs text-gray-500">Order ID</div>
                <div className="text-2xl font-bold">{activeOrder.id}</div>
                <div className="text-xs text-gray-500 mt-1">
                  Placed on {activeOrder.createdAt} · {activeOrder.customerName}
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#c8372d]/10 text-[#c8372d] border border-[#c8372d]/30">
                  {activeOrder.status}
                </span>
                <div className="text-xl font-bold text-[#c8372d] mt-2">
                  {formatINR(activeOrder.total)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STEPS.map((step, idx) => {
                const done = idx <= currentStepIndex;
                return (
                  <div
                    key={step}
                    className={`p-4 rounded-xl border ${
                      done
                        ? "border-[#c8372d] bg-[#c8372d]/10"
                        : "border-black/10 bg-[#f6f3ec] opacity-55"
                    }`}
                  >
                    <div className="text-xs font-mono-tech text-gray-500">
                      0{idx + 1}
                    </div>
                    <div className="font-semibold mt-1">{step}</div>
                  </div>
                );
              })}
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-sm text-gray-700">
                Items in this shipment
              </h3>
              <div className="space-y-2">
                {activeOrder.items.map((item, i) => (
                  <div
                    key={`${item.id}-${i}`}
                    className="flex justify-between text-sm bg-[#f6f3ec] px-4 py-3 rounded-xl"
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

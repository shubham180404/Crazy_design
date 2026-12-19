import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatINR } from "../context/StoreContext";

const GARMENTS = [
  { id: "tee", name: "Oversized Drop-Shoulder Tee", basePrice: 899 },
  { id: "hoodie", name: "Heavyweight Boxy Hoodie", basePrice: 1699 },
  { id: "jacket", name: "Varsity Street Jacket", basePrice: 2299 },
];

const COLORS = [
  { name: "Obsidian Black", hex: "#111827", text: "#ffffff" },
  { name: "Crimson Rose", hex: "#e11d48", text: "#ffffff" },
  { name: "Chalk Cream", hex: "#f5f0e6", text: "#111827" },
  { name: "Slate Navy", hex: "#1e293b", text: "#ffffff" },
  { name: "Forest Olive", hex: "#2d3a2f", text: "#ffffff" },
];

const GSMS = [
  { label: "240 GSM", extra: 0, note: "Breathable everyday" },
  { label: "280 GSM", extra: 200, note: "Signature structured" },
  { label: "340 GSM", extra: 400, note: "Ultra-heavy luxury" },
];

const SIZES = ["S", "M", "L", "XL"];

export default function CustomStudio() {
  const { addToCart } = useCart();
  const [garment, setGarment] = useState(GARMENTS[1]);
  const [color, setColor] = useState(COLORS[0]);
  const [gsm, setGsm] = useState(GSMS[1]);
  const [size, setSize] = useState("L");
  const [printText, setPrintText] = useState("CRAZY DESIGN");
  const [printPlacement, setPrintPlacement] = useState("Back Print");
  const [qty, setQty] = useState(1);

  const unitPrice = garment.basePrice + gsm.extra + (printText.trim() ? 150 : 0);
  const totalPrice = unitPrice * qty;

  const handleAddCustom = () => {
    addToCart(
      {
        id: `studio-${garment.id}-${color.name}-${gsm.label}-${printText}`,
        name: `Custom ${garment.name} (${color.name}, ${gsm.label})`,
        price: unitPrice,
        image:
          "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
      },
      size,
    );
  };

  const whatsappUrl = `https://wa.me/916354278060?text=${encodeURIComponent(
    `Hi Crazy Design! I'd like a custom piece:\n• Garment: ${garment.name}\n• Color: ${color.name}\n• Fabric: ${gsm.label}\n• Size: ${size}\n• Placement: ${printPlacement}\n• Print Text: "${printText || "None"}"\n• Qty: ${qty}\n• Est. Total: ${formatINR(totalPrice)}`,
  )}`;

  return (
    <section className="min-h-screen bg-[#0b1120] text-white px-6 pt-32 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <span className="text-xs uppercase tracking-widest text-rose-500 font-bold">
            Interactive Custom Studio
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mt-2">
            BUILD YOUR <span className="text-rose-500">CUSTOM FIT</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mt-3">
            Pick your silhouette, fabric weight, colorway, and custom typography
            with live pricing—order directly or request bulk quotes on WhatsApp.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LIVE GARMENT PREVIEW */}
          <div className="lg:col-span-6 bg-black/50 border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center min-h-[460px] relative overflow-hidden">
            <div className="absolute top-4 left-5 text-xs font-mono text-gray-400 uppercase tracking-widest">
              Live Studio Preview · {printPlacement}
            </div>
            <div className="absolute top-4 right-5 text-xs px-3 py-1 rounded-full bg-white/10 text-gray-200">
              {gsm.label}
            </div>

            {/* STYLIZED GARMENT SILHOUETTE */}
            <div
              className="w-72 h-80 rounded-3xl shadow-2xl border border-white/15 flex flex-col items-center justify-center p-6 transition-colors duration-300 relative"
              style={{ backgroundColor: color.hex, color: color.text }}
            >
              {/* Collar / Hood accent */}
              <div
                className="w-20 h-4 rounded-b-full opacity-30 absolute top-0"
                style={{ backgroundColor: color.text }}
              />
              <span className="text-[10px] uppercase tracking-[0.25em] opacity-60 mb-3">
                {garment.name}
              </span>
              <div className="text-center font-extrabold text-2xl tracking-widest break-words max-w-full px-2">
                {printText || "MINIMAL BLANK"}
              </div>
              <span className="mt-4 text-[11px] font-mono opacity-60">
                SIZE {size} · EST. 2026
              </span>
            </div>

            <div className="mt-6 flex items-center gap-6 text-sm text-gray-400">
              <span>Color: <strong className="text-white">{color.name}</strong></span>
              <span>Unit: <strong className="text-rose-500">{formatINR(unitPrice)}</strong></span>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="lg:col-span-6 bg-black/40 border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                1. Choose Silhouette
              </label>
              <div className="grid sm:grid-cols-3 gap-2">
                {GARMENTS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGarment(g)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      garment.id === g.id
                        ? "border-rose-500 bg-rose-500/15"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="text-sm font-semibold">{g.name}</div>
                    <div className="text-xs text-rose-400 mt-1">
                      From {formatINR(g.basePrice)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                2. Base Colorway
              </label>
              <div className="flex flex-wrap gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-full border text-xs font-medium cursor-pointer transition ${
                      color.name === c.name
                        ? "border-rose-500 bg-white/10"
                        : "border-white/15 hover:border-white/30"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/30"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                3. Fabric Weight (GSM)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {GSMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setGsm(item)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                      gsm.label === item.label
                        ? "border-rose-500 bg-rose-500/15"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className="text-[11px] text-gray-400">{item.note}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                  4. Custom Print Text (+₹150)
                </label>
                <input
                  type="text"
                  maxLength={24}
                  value={printText}
                  onChange={(e) => setPrintText(e.target.value)}
                  placeholder="Enter back print text..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                  Placement
                </label>
                <select
                  value={printPlacement}
                  onChange={(e) => setPrintPlacement(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="Back Print">Oversized Back Print</option>
                  <option value="Chest Center">Chest Center Print</option>
                  <option value="Left Chest">Minimal Left Chest</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                  Size
                </label>
                <div className="flex gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`w-10 h-10 rounded-lg border text-sm font-semibold cursor-pointer ${
                        size === s
                          ? "bg-rose-500 border-rose-500 text-white"
                          : "border-white/15 text-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-lg border border-white/20 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-bold w-6 text-center">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 rounded-lg border border-white/20 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAddCustom}
                className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold transition cursor-pointer"
              >
                Add to Cart — {formatINR(unitPrice)}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 border border-emerald-500/60 text-emerald-400 hover:bg-emerald-500 hover:text-black rounded-xl font-semibold text-center transition"
              >
                Quote on WhatsApp ({formatINR(totalPrice)})
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

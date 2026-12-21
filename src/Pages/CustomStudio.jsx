import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatINR } from "../context/StoreContext";
import Garment3DViewer from "../Components/Garment3DViewer";

const GARMENTS = [
  { id: "tshirt", name: "Boxy T-Shirt", basePrice: 999 },
  { id: "shirt", name: "Atelier Overshirt", basePrice: 1399 },
  { id: "pants", name: "Cargo / Parachute Pant", basePrice: 1799 },
  { id: "hoodie", name: "Monolith Hoodie", basePrice: 1899 },
  { id: "jacket", name: "Moto / Varsity Jacket", basePrice: 2399 },
];

const PALETTE = [
  { name: "Obsidian", hex: "#141418" },
  { name: "Crimson", hex: "#b91c1c" },
  { name: "Alabaster", hex: "#e7e2d8" },
  { name: "Midnight", hex: "#1e293b" },
  { name: "Moss", hex: "#263329" },
  { name: "Espresso", hex: "#38251e" },
  { name: "Cobalt", hex: "#1d4ed8" },
  { name: "Rose", hex: "#ff2e4c" },
];

const FABRICS = [
  { id: "cotton", label: "280 GSM Cotton", extra: 0, roughness: 0.85, metalness: 0.04 },
  { id: "fleece", label: "360 GSM Fleece", extra: 250, roughness: 0.95, metalness: 0.02 },
  { id: "ripstop", label: "Ripstop Nylon", extra: 200, roughness: 0.55, metalness: 0.15 },
  { id: "satin", label: "Liquid Satin", extra: 350, roughness: 0.28, metalness: 0.35 },
];

const EMBLEMS = ["AURA", "BOLT", "GRID", "CREST", "NONE"];
const SIZES = ["S", "M", "L", "XL"];

export default function CustomStudio() {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();

  const paramType = searchParams.get("type");
  const paramColor = searchParams.get("color");
  const paramName = searchParams.get("name");

  const [garment, setGarment] = useState(
    () => GARMENTS.find((g) => g.id === paramType) || GARMENTS[0],
  );
  const [bodyColor, setBodyColor] = useState(paramColor || "#141418");
  const [sleeveColor, setSleeveColor] = useState(paramColor || "#1e293b");
  const [accentColor, setAccentColor] = useState("#ff2e4c");
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [emblem, setEmblem] = useState("AURA");
  const [printSide, setPrintSide] = useState("Front");
  const [printText, setPrintText] = useState(paramName ? paramName.slice(0, 18) : "CRAZY DESIGN");
  const [textColor, setTextColor] = useState("#f5f2eb");
  const [size, setSize] = useState("L");
  const [qty, setQty] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (paramType) {
      const found = GARMENTS.find((g) => g.id === paramType);
      if (found) setGarment(found);
    }
    if (paramColor) {
      setBodyColor(paramColor);
      setSleeveColor(paramColor);
    }
  }, [paramType, paramColor]);

  const unitPrice = garment.basePrice + fabric.extra + (printText.trim() || emblem !== "NONE" ? 150 : 0);
  const totalPrice = unitPrice * qty;

  const handleAddCustom = () => {
    addToCart(
      {
        id: `3d-${garment.id}-${bodyColor}-${sleeveColor}-${fabric.id}-${emblem}-${printText}`,
        name: `3D Custom ${garment.name} (${fabric.label})`,
        price: unitPrice,
        image:
          "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
      },
      size,
    );
  };

  const whatsappUrl = `https://wa.me/916354278060?text=${encodeURIComponent(
    `Hi Crazy Design Atelier! Custom 3D Order:\n• Garment: ${garment.name}\n• Body: ${bodyColor} | Sleeves/Pockets: ${sleeveColor} | Accent: ${accentColor}\n• Fabric: ${fabric.label}\n• Emblem: ${emblem} (${printSide})\n• Text: "${printText || "None"}"\n• Size: ${size} × ${qty}\n• Total: ${formatINR(totalPrice)}`,
  )}`;

  return (
    <section className="min-h-screen bg-[#050507] bg-editorial-grid text-[#f5f2eb] px-6 pt-28 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-end gap-4 mb-8"
        >
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#ff2e4c]">
              01 // Interactive 3D Atelier
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2">
              CUSTOMIZE IN <span className="font-serif-editorial italic font-normal text-[#ff2e4c]">3D</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            className={`px-4 py-2 rounded-full font-mono-tech text-xs border transition cursor-pointer ${
              autoRotate
                ? "border-[#ff2e4c] text-[#ff2e4c] bg-[#ff2e4c]/10"
                : "border-white/15 text-gray-400"
            }`}
          >
            {autoRotate ? "⟳ AUTO-ROTATE: ON" : "⟳ AUTO-ROTATE: OFF"}
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* 3D CANVAS */}
          <div className="lg:col-span-7 h-[520px] lg:h-[640px] sticky top-24">
            <Garment3DViewer
              garmentType={garment.id}
              bodyColor={bodyColor}
              sleeveColor={sleeveColor}
              accentColor={accentColor}
              roughness={fabric.roughness}
              metalness={fabric.metalness}
              printText={printText}
              textColor={textColor}
              emblem={emblem}
              printSide={printSide}
              autoRotate={autoRotate}
            />
          </div>

          {/* CUSTOMIZER CONTROLS */}
          <div className="lg:col-span-5 bg-[#0c0d12]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-6">
            {/* 1. GARMENT TYPE */}
            <div>
              <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-400 block mb-2.5">
                1. Silhouette (T-Shirt / Shirt / Pant / Hoodie / Jacket)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {GARMENTS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGarment(g)}
                    className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                      garment.id === g.id
                        ? "border-[#ff2e4c] bg-[#ff2e4c]/15"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="text-xs font-bold">{g.name}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                      {formatINR(g.basePrice)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. ZONE COLORS */}
            <div className="space-y-4">
              <div>
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-400 block mb-2">
                  2. Body / Base Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {PALETTE.map((c) => (
                    <button
                      key={`body-${c.hex}`}
                      type="button"
                      title={c.name}
                      onClick={() => setBodyColor(c.hex)}
                      className={`w-7 h-7 rounded-full border-2 cursor-pointer transition ${
                        bodyColor === c.hex ? "border-[#ff2e4c] scale-110" : "border-white/20"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-400 block mb-2">
                    {garment.id === "pants" ? "Cargo Pockets" : "Sleeves / Panels"}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PALETTE.slice(0, 6).map((c) => (
                      <button
                        key={`slv-${c.hex}`}
                        type="button"
                        onClick={() => setSleeveColor(c.hex)}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                          sleeveColor === c.hex ? "border-[#ff2e4c] scale-110" : "border-white/20"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-400 block mb-2">
                    Collar / Trim Accent
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PALETTE.slice(2, 8).map((c) => (
                      <button
                        key={`acc-${c.hex}`}
                        type="button"
                        onClick={() => setAccentColor(c.hex)}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                          accentColor === c.hex ? "border-white scale-110" : "border-white/20"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. FABRIC MATERIAL */}
            <div>
              <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-400 block mb-2">
                3. Fabric Texture &amp; Weight
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FABRICS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFabric(f)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${
                      fabric.id === f.id
                        ? "border-[#ff2e4c] bg-[#ff2e4c]/15"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="text-xs font-bold">{f.label}</div>
                    <div className="text-[11px] text-gray-400">
                      {f.extra === 0 ? "Included" : `+${formatINR(f.extra)}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. 3D GRAPHIC & TYPOGRAPHY */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-400">
                  4. 3D Graphic Emblem &amp; Print
                </label>
                {garment.id !== "pants" && (
                  <div className="flex gap-1">
                    {["Front", "Back"].map((side) => (
                      <button
                        key={side}
                        type="button"
                        onClick={() => setPrintSide(side)}
                        className={`px-2.5 py-0.5 rounded text-[11px] font-mono-tech cursor-pointer ${
                          printSide === side
                            ? "bg-[#ff2e4c] text-white"
                            : "bg-white/5 text-gray-400"
                        }`}
                      >
                        {side}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {EMBLEMS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setEmblem(em)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono-tech border cursor-pointer ${
                      emblem === em
                        ? "border-[#ff2e4c] bg-[#ff2e4c] text-white"
                        : "border-white/15 text-gray-300"
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={20}
                  value={printText}
                  onChange={(e) => setPrintText(e.target.value)}
                  placeholder="Custom 3D print text..."
                  className="flex-1 bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#ff2e4c]"
                />
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  title="Print Text Color"
                  className="w-11 h-10 rounded-xl bg-black border border-white/15 cursor-pointer"
                />
              </div>
            </div>

            {/* 5. SIZE & QTY */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-1.5">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`w-9 h-9 rounded-lg border text-xs font-bold cursor-pointer ${
                      size === s
                        ? "bg-[#ff2e4c] border-[#ff2e4c] text-white"
                        : "border-white/15 text-gray-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg border border-white/20 cursor-pointer"
                >
                  -
                </button>
                <span className="font-bold text-sm w-5 text-center">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 rounded-lg border border-white/20 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="border-t border-white/10 pt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleAddCustom}
                className="w-full py-3.5 bg-[#ff2e4c] hover:bg-[#e11d48] rounded-xl font-bold tracking-wide transition cursor-pointer"
              >
                Add Custom Piece to Cart — {formatINR(unitPrice)}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500 hover:text-black rounded-xl font-semibold text-sm text-center transition"
              >
                Request Bulk / Studio Quote on WhatsApp ({formatINR(totalPrice)})
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

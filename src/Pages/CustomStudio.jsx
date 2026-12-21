import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatINR } from "../context/StoreContext";
import GarmentStudioPreview from "../Components/GarmentStudioPreview";

const GARMENTS = [
  { id: "tshirt", name: "Boxy T-Shirt", basePrice: 999 },
  { id: "shirt", name: "Atelier Overshirt", basePrice: 1399 },
  { id: "pants", name: "Cargo / Parachute Pant", basePrice: 1799 },
  { id: "hoodie", name: "Monolith Hoodie", basePrice: 1899 },
  { id: "jacket", name: "Moto / Varsity Jacket", basePrice: 2399 },
];

const PALETTE = [
  { name: "Obsidian", hex: "#141418" },
  { name: "Crimson", hex: "#c8372d" },
  { name: "Sand", hex: "#d6cbb8" },
  { name: "Navy", hex: "#1e293b" },
  { name: "Olive", hex: "#37473a" },
  { name: "Espresso", hex: "#4a3228" },
  { name: "Cobalt", hex: "#1d4ed8" },
  { name: "Charcoal", hex: "#3f3f46" },
];

const FABRICS = [
  { id: "cotton", label: "280 GSM Cotton", extra: 0 },
  { id: "fleece", label: "360 GSM Fleece", extra: 250 },
  { id: "ripstop", label: "Ripstop Nylon", extra: 200 },
  { id: "satin", label: "Brushed Twill", extra: 300 },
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
  const [accentColor, setAccentColor] = useState("#c8372d");
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [emblem, setEmblem] = useState("AURA");
  const [printSide, setPrintSide] = useState("Front");
  const [printText, setPrintText] = useState(
    paramName ? paramName.slice(0, 18) : "CRAZY DESIGN",
  );
  const [textColor, setTextColor] = useState("#ffffff");
  const [size, setSize] = useState("L");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (paramType) {
      const found = GARMENTS.find((g) => g.id === paramType);
      if (found) setGarment(found);
    }
    if (paramColor) {
      setBodyColor(paramColor);
    }
  }, [paramType, paramColor]);

  const unitPrice =
    garment.basePrice +
    fabric.extra +
    (printText.trim() || emblem !== "NONE" ? 150 : 0);
  const totalPrice = unitPrice * qty;

  const handleAddCustom = () => {
    addToCart(
      {
        id: `studio-${garment.id}-${bodyColor}-${fabric.id}-${emblem}-${printText}`,
        name: `Custom ${garment.name} (${fabric.label})`,
        price: unitPrice,
        image:
          "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
      },
      size,
    );
  };

  const whatsappUrl = `https://wa.me/916354278060?text=${encodeURIComponent(
    `Hi Crazy Design Atelier! Custom Order:\n• Garment: ${garment.name}\n• Shade: ${bodyColor} | Accent: ${accentColor}\n• Fabric: ${fabric.label}\n• Emblem: ${emblem} (${printSide})\n• Text: "${printText || "None"}"\n• Size: ${size} × ${qty}\n• Total: ${formatINR(totalPrice)}`,
  )}`;

  return (
    <section className="min-h-screen bg-[#f6f3ec] text-[#141414] px-6 pt-28 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-end gap-4 mb-8"
        >
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
              01 // Interactive Clothing Atelier
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2">
              CUSTOMIZE{" "}
              <span className="font-serif-editorial italic font-normal text-[#c8372d]">
                Your Garment
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() =>
              setPrintSide((s) => (s === "Front" ? "Back" : "Front"))
            }
            className="px-5 py-2.5 rounded-full font-mono-tech text-xs border border-[#141414] bg-white hover:bg-[#141414] hover:text-white transition cursor-pointer font-bold"
          >
            ⟳ SWITCH VIEW: {printSide.toUpperCase()}
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* REAL GARMENT PHOTO PREVIEW */}
          <div className="lg:col-span-6 h-[520px] lg:h-[640px] sticky top-24">
            <GarmentStudioPreview
              garmentType={garment.id}
              bodyColor={bodyColor}
              accentColor={accentColor}
              fabricLabel={fabric.label}
              printText={printText}
              textColor={textColor}
              emblem={emblem}
              printSide={printSide}
            />
          </div>

          {/* CUSTOMIZER CONTROLS */}
          <div className="lg:col-span-6 bg-white border border-black/10 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            <div>
              <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 block mb-2.5">
                1. Choose Clothing Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {GARMENTS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGarment(g)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      garment.id === g.id
                        ? "border-[#c8372d] bg-[#c8372d]/10"
                        : "border-black/10 hover:border-black/30 bg-[#f6f3ec]/50"
                    }`}
                  >
                    <div className="text-xs font-bold">{g.name}</div>
                    <div className="text-[11px] text-gray-600 mt-0.5">
                      {formatINR(g.basePrice)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 block mb-2">
                  2. Garment Shade
                </label>
                <div className="flex flex-wrap gap-2">
                  {PALETTE.map((c) => (
                    <button
                      key={`body-${c.hex}`}
                      type="button"
                      title={c.name}
                      onClick={() => setBodyColor(c.hex)}
                      className={`w-7 h-7 rounded-full border-2 cursor-pointer transition ${
                        bodyColor === c.hex
                          ? "border-[#c8372d] scale-110"
                          : "border-black/20"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 block mb-2">
                  Badge / Stitch Accent
                </label>
                <div className="flex flex-wrap gap-2">
                  {PALETTE.slice(0, 6).map((c) => (
                    <button
                      key={`acc-${c.hex}`}
                      type="button"
                      onClick={() => setAccentColor(c.hex)}
                      className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                        accentColor === c.hex
                          ? "border-black scale-110"
                          : "border-black/20"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 block mb-2">
                3. Fabric Weight &amp; Finish
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {FABRICS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFabric(f)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                      fabric.id === f.id
                        ? "border-[#c8372d] bg-[#c8372d]/10"
                        : "border-black/10 hover:border-black/30 bg-[#f6f3ec]/50"
                    }`}
                  >
                    <div className="text-xs font-bold">{f.label}</div>
                    <div className="text-[11px] text-gray-600">
                      {f.extra === 0 ? "Included" : `+${formatINR(f.extra)}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 block">
                4. Custom Print / Embroidery
              </label>

              <div className="flex flex-wrap gap-1.5">
                {EMBLEMS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setEmblem(em)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono-tech border cursor-pointer ${
                      emblem === em
                        ? "border-[#c8372d] bg-[#c8372d] text-white"
                        : "border-black/15 text-gray-700"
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
                  placeholder="Custom print text..."
                  className="flex-1 bg-[#f6f3ec] border border-black/15 rounded-xl px-3.5 py-2.5 text-sm text-[#141414] focus:outline-none focus:border-[#c8372d]"
                />
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  title="Print Text Color"
                  className="w-11 h-10 rounded-xl bg-white border border-black/15 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-1.5">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`w-10 h-10 rounded-lg border text-xs font-bold cursor-pointer ${
                      size === s
                        ? "bg-[#141414] border-[#141414] text-white"
                        : "border-black/15 text-gray-700 hover:border-black"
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
                  className="w-9 h-9 rounded-lg border border-black/20 cursor-pointer"
                >
                  -
                </button>
                <span className="font-bold text-sm w-5 text-center">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-9 h-9 rounded-lg border border-black/20 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="border-t border-black/10 pt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleAddCustom}
                className="w-full py-3.5 bg-[#141414] hover:bg-[#c8372d] text-white rounded-xl font-bold tracking-wide transition cursor-pointer"
              >
                Add Custom Piece to Cart — {formatINR(unitPrice)}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 border border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white rounded-xl font-semibold text-sm text-center transition"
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

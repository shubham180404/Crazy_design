import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { formatINR, useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";
import GarmentStudioPreview from "../Components/GarmentStudioPreview";

const HERO_PRESETS = [
  { id: "tshirt", label: "Boxy Tee", body: "#141418", accent: "#c8372d", text: "KINETIC 04" },
  { id: "shirt", label: "Overshirt", body: "#4a3228", accent: "#d4af37", text: "ATELIER" },
  { id: "pants", label: "Cargo Pant", body: "#37473a", accent: "#c8372d", text: "TACTICAL" },
  { id: "hoodie", label: "Hoodie", body: "#1e293b", accent: "#c8372d", text: "MONOLITH" },
];

const CRAFT_STEPS = [
  {
    num: "01",
    title: "Real Garment Customizer",
    desc: "Preview real T-shirts, overshirts, cargo pants, and hoodies. Switch shades, fabric GSM, and custom chest/back typography before ordering.",
  },
  {
    num: "02",
    title: "Architectural Cuts & 280–360 GSM",
    desc: "Boxy drop-shoulder silhouettes, articulated 8-pocket ripstop cargos, and pre-shrunk combed cotton engineered to hold sculptural drape.",
  },
  {
    num: "03",
    title: "Live Order Tracking & Admin Control",
    desc: "Every order flows directly into our live tracker and Admin Dashboard—with instant WhatsApp studio quotes for custom drops.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const { products } = useStore();
  const { addToCart } = useCart();
  const [heroPreset, setHeroPreset] = useState(HERO_PRESETS[0]);
  const [activeStep, setActiveStep] = useState(0);

  const featured = products.slice(0, 6);

  return (
    <div className="bg-[#f6f3ec] text-[#141414]">
      {/* EDITORIAL SPLIT HERO WITH REAL CLOTHING PREVIEW */}
      <section className="relative min-h-screen pt-28 pb-16 px-6 flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/15 bg-white font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#c8372d] font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#c8372d]" />
              Issue 04 · Modern Streetwear Atelier
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[0.95] tracking-tight">
              WEARABLE <br />
              <span className="font-serif-editorial italic font-normal text-[#c8372d]">
                Architecture
              </span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg max-w-xl leading-relaxed">
              Tailored heavyweight tees, camp-collar overshirts, and 8-pocket
              cargo trousers. Click any garment to customize its shade, fabric
              weight, and print.
            </p>

            {/* HERO QUICK GARMENT SWITCHER */}
            <div className="pt-1">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 mb-2.5">
                Switch Garment Preview:
              </div>
              <div className="flex flex-wrap gap-2">
                {HERO_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setHeroPreset(p)}
                    className={`px-4 py-2 rounded-full text-xs font-mono-tech border transition cursor-pointer ${
                      heroPreset.id === p.id
                        ? "bg-[#141414] text-white border-[#141414] font-bold"
                        : "bg-white border-black/15 text-[#141414] hover:border-[#c8372d]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() =>
                  navigate(
                    `/studio?type=${heroPreset.id}&color=${encodeURIComponent(heroPreset.body)}`,
                  )
                }
                className="px-7 py-3.5 bg-[#c8372d] hover:bg-[#a82b22] text-white rounded-full font-bold text-sm tracking-wide transition cursor-pointer shadow-md"
              >
                Customize {heroPreset.label} →
              </button>
              <button
                onClick={() => navigate("/shop")}
                className="px-7 py-3.5 border border-[#141414] bg-white hover:bg-[#141414] hover:text-white rounded-full font-semibold text-sm transition cursor-pointer"
              >
                Explore Catalog
              </button>
            </div>
          </motion.div>

          {/* REAL GARMENT PHOTO PREVIEW */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 h-[480px] sm:h-[560px]"
          >
            <GarmentStudioPreview
              garmentType={heroPreset.id}
              bodyColor={heroPreset.body}
              accentColor={heroPreset.accent}
              fabricLabel="280 GSM Cotton"
              printText={heroPreset.text}
              textColor="#ffffff"
              emblem="AURA"
              printSide="Front"
            />
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#141414] text-[#f6f3ec] py-3.5 overflow-hidden">
        <div className="animate-marquee font-mono-tech text-xs md:text-sm tracking-[0.25em] uppercase font-bold gap-12">
          <span>CRAZY DESIGN ATELIER</span>
          <span>✦</span>
          <span>T-SHIRTS · OVERSHIRTS · CARGO PANTS · HOODIES</span>
          <span>✦</span>
          <span>CODE CRAZY10 FOR 10% OFF</span>
          <span>✦</span>
          <span>CODE STREET20 FOR 20% OFF</span>
          <span>✦</span>
          <span>CRAZY DESIGN ATELIER</span>
          <span>✦</span>
          <span>T-SHIRTS · OVERSHIRTS · CARGO PANTS · HOODIES</span>
        </div>
      </div>

      {/* EDITORIAL CRAFT STORY */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
            02 // The Atelier Standard
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2 mb-6">
            Designed to be{" "}
            <span className="font-serif-editorial italic font-normal text-[#c8372d]">
              Tailored
            </span>
          </h2>
          <div className="space-y-4">
            {CRAFT_STEPS.map((step, i) => (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-5 rounded-2xl border transition cursor-pointer ${
                  activeStep === i
                    ? "bg-white border-[#c8372d] shadow-sm"
                    : "bg-white/50 border-black/10 hover:border-black/25"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs text-[#c8372d] font-bold">
                    {step.num}
                  </span>
                  <h3 className="font-bold text-lg">{step.title}</h3>
                </div>
                <p className="text-sm text-gray-600 mt-2">{step.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-black/10 rounded-3xl p-8 md:p-10 shadow-sm">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-gray-500 mb-3">
            Atelier Highlight · {CRAFT_STEPS[activeStep].num}
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
            {CRAFT_STEPS[activeStep].title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-8">
            {CRAFT_STEPS[activeStep].desc}
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
            <div>
              <div className="text-2xl font-extrabold text-[#c8372d]">280+</div>
              <div className="text-xs text-gray-500">GSM Cotton</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold">48h</div>
              <div className="text-xs text-gray-500">Dispatch</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-emerald-700">4.9★</div>
              <div className="text-xs text-gray-500">Client Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CLOTHING */}
      <section className="bg-[#efeae0] py-20 px-6 border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
                03 // Curated Archive
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-1">
                FEATURED{" "}
                <span className="font-serif-editorial italic font-normal text-[#c8372d]">
                  Garments
                </span>
              </h2>
            </div>
            <button
              onClick={() => navigate("/shop")}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#c8372d] font-bold hover:underline cursor-pointer"
            >
              View Full Catalog →
            </button>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-black/10 rounded-2xl overflow-hidden hover:border-[#c8372d] transition flex flex-col shadow-sm"
              >
                <div
                  className="aspect-[3/4] overflow-hidden cursor-pointer relative"
                  onClick={() =>
                    navigate(
                      `/studio?type=${item.studioType}&color=${encodeURIComponent(
                        item.defaultColor || "#141418",
                      )}&name=${encodeURIComponent(item.name)}`,
                    )
                  }
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-[#141414] text-[10px] font-mono-tech font-bold px-3 py-1 rounded-full shadow-sm">
                    {item.category} · {item.tag}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="text-[#c8372d] font-bold">
                        {formatINR(item.price)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        navigate(
                          `/studio?type=${item.studioType}&color=${encodeURIComponent(
                            item.defaultColor || "#141418",
                          )}&name=${encodeURIComponent(item.name)}`,
                        )
                      }
                      className="flex-1 text-xs py-2.5 border border-black/20 rounded-full hover:border-[#c8372d] hover:text-[#c8372d] transition cursor-pointer font-semibold"
                    >
                      Customize
                    </button>
                    <button
                      onClick={() => addToCart(item, "M")}
                      className="flex-1 text-xs py-2.5 bg-[#141414] hover:bg-[#c8372d] text-white rounded-full transition cursor-pointer font-semibold"
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

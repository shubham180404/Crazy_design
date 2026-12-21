import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { formatINR, useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";
import Garment3DViewer from "../Components/Garment3DViewer";

const HERO_PRESETS = [
  { id: "tshirt", label: "Boxy Tee", body: "#141418", sleeve: "#1e293b", accent: "#ff2e4c", text: "KINETIC 04" },
  { id: "shirt", label: "Overshirt", body: "#2c221e", sleeve: "#2c221e", accent: "#d4af37", text: "ATELIER" },
  { id: "pants", label: "Cargo Pant", body: "#1d2420", sleeve: "#141418", accent: "#ff2e4c", text: "TACTICAL" },
  { id: "hoodie", label: "Hoodie", body: "#1f1419", sleeve: "#141418", accent: "#ff2e4c", text: "MONOLITH" },
];

const CRAFT_STEPS = [
  {
    num: "01",
    title: "Real-Time 3D WebGL Atelier",
    desc: "Rotate every T-shirt, overshirt, and cargo pant 360° in real time. Customize body panels, pockets, fabric GSM, and typography before ordering.",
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
    <div className="bg-[#050507] bg-editorial-grid text-[#f5f2eb]">
      {/* EDITORIAL SPLIT HERO WITH LIVE 3D GARMENT */}
      <section className="relative min-h-screen pt-28 pb-16 px-6 flex items-center overflow-hidden">
        <div className="absolute -top-40 left-1/3 w-[600px] h-[600px] bg-[#ff2e4c]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#ff2e4c]">
              <span className="w-2 h-2 rounded-full bg-[#ff2e4c] animate-pulse" />
              Issue 04 · Interactive 3D Streetwear Atelier
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[0.95] tracking-tight">
              WEARABLE <br />
              <span className="font-serif-editorial italic font-normal text-[#ff2e4c]">
                Architecture
              </span>
            </h1>

            <p className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed">
              Not just clothing — a 3D interactive fashion studio. Click any
              T-shirt, overshirt, or cargo pant to customize colors, fabric
              weight, and graphics in real time.
            </p>

            {/* HERO QUICK GARMENT SWITCHER */}
            <div className="pt-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-gray-500 mb-2.5">
                Preview Live 3D Silhouette:
              </div>
              <div className="flex flex-wrap gap-2">
                {HERO_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setHeroPreset(p)}
                    className={`px-4 py-2 rounded-full text-xs font-mono-tech border transition cursor-pointer ${
                      heroPreset.id === p.id
                        ? "bg-[#f5f2eb] text-[#050507] border-[#f5f2eb] font-bold"
                        : "border-white/15 text-gray-300 hover:border-[#ff2e4c]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-3">
              <button
                onClick={() =>
                  navigate(`/studio?type=${heroPreset.id}&color=${encodeURIComponent(heroPreset.body)}`)
                }
                className="px-7 py-3.5 bg-[#ff2e4c] hover:bg-[#e11d48] text-white rounded-full font-bold text-sm tracking-wide transition cursor-pointer shadow-lg shadow-[#ff2e4c]/25"
              >
                Customize {heroPreset.label} in 3D →
              </button>
              <button
                onClick={() => navigate("/shop")}
                className="px-7 py-3.5 border border-white/20 hover:border-[#f5f2eb] rounded-full font-semibold text-sm transition cursor-pointer"
              >
                Explore Catalog
              </button>
            </div>
          </motion.div>

          {/* LIVE INTERACTIVE 3D STAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 h-[480px] sm:h-[560px]"
          >
            <Garment3DViewer
              garmentType={heroPreset.id}
              bodyColor={heroPreset.body}
              sleeveColor={heroPreset.sleeve}
              accentColor={heroPreset.accent}
              roughness={0.82}
              metalness={0.08}
              printText={heroPreset.text}
              textColor="#f5f2eb"
              emblem="AURA"
              printSide="Front"
              autoRotate={true}
            />
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#ff2e4c] text-white py-3.5 overflow-hidden border-y border-white/10">
        <div className="animate-marquee font-mono-tech text-xs md:text-sm tracking-[0.25em] uppercase font-bold gap-12">
          <span>3D GARMENT ATELIER</span>
          <span>✦</span>
          <span>T-SHIRTS · OVERSHIRTS · CARGO PANTS · HOODIES</span>
          <span>✦</span>
          <span>CODE CRAZY10 FOR 10% OFF</span>
          <span>✦</span>
          <span>CODE STREET20 FOR 20% OFF</span>
          <span>✦</span>
          <span>3D GARMENT ATELIER</span>
          <span>✦</span>
          <span>T-SHIRTS · OVERSHIRTS · CARGO PANTS · HOODIES</span>
        </div>
      </div>

      {/* EDITORIAL CRAFT STORY */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#ff2e4c]">
            02 // The Atelier Standard
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2 mb-6">
            Designed to be{" "}
            <span className="font-serif-editorial italic font-normal text-[#ff2e4c]">
              Customized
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
                    ? "bg-white/5 border-[#ff2e4c]"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs text-[#ff2e4c] font-bold">
                    {step.num}
                  </span>
                  <h3 className="font-bold text-lg">{step.title}</h3>
                </div>
                <p className="text-sm text-gray-400 mt-2">{step.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0c0d12] border border-white/10 rounded-3xl p-8 md:p-10">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-gray-400 mb-3">
            Atelier Highlight · {CRAFT_STEPS[activeStep].num}
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
            {CRAFT_STEPS[activeStep].title}
          </h3>
          <p className="text-gray-300 leading-relaxed mb-8">
            {CRAFT_STEPS[activeStep].desc}
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <div className="text-2xl font-extrabold text-[#ff2e4c]">5</div>
              <div className="text-xs text-gray-400">3D Silhouettes</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold">360°</div>
              <div className="text-xs text-gray-400">Live WebGL</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-emerald-400">48h</div>
              <div className="text-xs text-gray-400">Studio Dispatch</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED UNIQUE PRODUCTS */}
      <section className="bg-[#090a0f] py-20 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#ff2e4c]">
                03 // Curated Archive
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-1">
                UNIQUE <span className="font-serif-editorial italic font-normal text-[#ff2e4c]">Silhouettes</span>
              </h2>
            </div>
            <button
              onClick={() => navigate("/shop")}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#ff2e4c] hover:underline cursor-pointer"
            >
              View Full Catalog →
            </button>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <div
                key={item.id}
                className="bg-[#0c0d12] border border-white/10 rounded-2xl overflow-hidden hover:border-[#ff2e4c] transition flex flex-col"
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
                  <span className="absolute top-3 left-3 bg-[#ff2e4c] text-white text-[10px] font-mono-tech font-bold px-3 py-1 rounded-full">
                    {item.category} · {item.tag}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="text-[#ff2e4c] font-bold">
                        {formatINR(item.price)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">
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
                      className="flex-1 text-xs py-2.5 bg-white/5 border border-white/15 rounded-full hover:border-[#ff2e4c] hover:text-[#ff2e4c] transition cursor-pointer font-semibold"
                    >
                      Customize 3D
                    </button>
                    <button
                      onClick={() => addToCart(item, "M")}
                      className="flex-1 text-xs py-2.5 bg-[#ff2e4c] hover:bg-[#e11d48] text-white rounded-full transition cursor-pointer font-semibold"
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

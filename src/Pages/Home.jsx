import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { formatINR, useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";
import GarmentStudioPreview from "../Components/GarmentStudioPreview";

const HERO_PRESETS = [
  { id: "tshirt", label: "Boxy Tee", body: "#141418" },
  { id: "shirt", label: "Overshirt", body: "#4a3228" },
  { id: "pants", label: "Cargo Pant", body: "#37473a" },
  { id: "hoodie", label: "Hoodie", body: "#1e293b" },
  { id: "jacket", label: "Bomber Jacket", body: "#101014" },
];

const MODEL_LOOKBOOK = [
  {
    id: "look-1",
    title: "Urban Action Fit",
    subtitle: "Athletic Varsity Bomber + Stealth Cargo",
    type: "jacket",
    color: "#141418",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "look-2",
    title: "Studio Monochrome",
    subtitle: "Kinetic Boxy Tee + Wide-Leg Trouser",
    type: "tshirt",
    color: "#141418",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "look-3",
    title: "Runway Street Editorial",
    subtitle: "Atelier Overshirt + Carpenter Denim",
    type: "shirt",
    color: "#2c221e",
    image:
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=900&q=80",
  },
];

function Lookbook3DCard({ look, onCustomize }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        className="group relative rounded-3xl overflow-hidden bg-white border border-black/10 shadow-lg aspect-[3/4]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <img
          src={look.image}
          alt={look.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#ff6b60]">
            Model Editorial
          </div>
          <h3 className="text-xl font-bold mt-0.5">{look.title}</h3>
          <p className="text-xs text-gray-300 mt-1 mb-3">{look.subtitle}</p>
          <button
            type="button"
            onClick={() => onCustomize(look)}
            className="px-4 py-2 rounded-full bg-white text-[#141414] hover:bg-[#c8372d] hover:text-white text-xs font-bold transition cursor-pointer"
          >
            Customize This Look →
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { products } = useStore();
  const { addToCart } = useCart();
  const [heroPreset, setHeroPreset] = useState(HERO_PRESETS[0]);

  const featured = products.slice(0, 6);

  return (
    <div className="bg-[#f6f3ec] text-[#141414]">
      {/* EDITORIAL SPLIT HERO WITH 3D TILT GARMENT PREVIEW */}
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
              Tailored heavyweight tees, camp-collar overshirts, carpenter
              denim, and 8-pocket cargo trousers. Click any garment to customize
              its shade, fabric weight, and print.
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
                Explore Catalog ({products.length})
              </button>
            </div>
          </motion.div>

          {/* 3D-TILT REAL GARMENT PHOTO PREVIEW */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 h-[480px] sm:h-[560px]"
          >
            <GarmentStudioPreview
              garmentType={heroPreset.id}
              bodyColor={heroPreset.body}
              fabricLabel="280 GSM Cotton"
              printText=""
              textColor="#ffffff"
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
          <span>T-SHIRTS · OVERSHIRTS · CARGO PANTS · CARPENTER DENIM · BOMBERS</span>
          <span>✦</span>
          <span>CODE CRAZY10 FOR 10% OFF</span>
          <span>✦</span>
          <span>CODE STREET20 FOR 20% OFF</span>
          <span>✦</span>
          <span>CRAZY DESIGN ATELIER</span>
          <span>✦</span>
          <span>T-SHIRTS · OVERSHIRTS · CARGO PANTS · CARPENTER DENIM · BOMBERS</span>
        </div>
      </div>

      {/* 3D ATHLETIC MODEL LOOKBOOK */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
              02 // 3D Model Lookbook
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-1">
              ATHLETIC{" "}
              <span className="font-serif-editorial italic font-normal text-[#c8372d]">
                Streetwear
              </span>
            </h2>
          </div>
          <p className="text-sm text-gray-600 max-w-md">
            Hover over any lookbook frame for 3D depth tilt, or click to
            customize the exact silhouette in our Studio.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {MODEL_LOOKBOOK.map((look) => (
            <Lookbook3DCard
              key={look.id}
              look={look}
              onCustomize={(l) =>
                navigate(
                  `/studio?type=${l.type}&color=${encodeURIComponent(l.color)}`,
                )
              }
            />
          ))}
        </div>
      </section>

      {/* FEATURED CLOTHING & PANTS */}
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
                  Garments &amp; Pants
                </span>
              </h2>
            </div>
            <button
              onClick={() => navigate("/shop")}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#c8372d] font-bold hover:underline cursor-pointer"
            >
              View All {products.length} Pieces →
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

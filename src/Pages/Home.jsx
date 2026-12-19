import { useState } from "react";
import { motion } from "framer-motion";
import FabricLightBackground from "../Components/FabricLightBackground";
import { useNavigate } from "react-router-dom";
import { formatINR, useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";

const CRAFT_STEPS = [
  {
    num: "01",
    title: "Heavyweight 280–340 GSM Cotton",
    desc: "Pre-shrunk combed organic cotton milled for structured boxy drapes that hold their shape wash after wash.",
  },
  {
    num: "02",
    title: "Custom Studio & Small-Batch Drops",
    desc: "Design your own colorway and back print in our interactive studio, or grab numbered seasonal drops before they sell out.",
  },
  {
    num: "03",
    title: "Pan-India Express & Live Tracking",
    desc: "Free shipping above ₹1,999, instant WhatsApp support, and real-time order tracking from studio to doorstep.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const { products } = useStore();
  const { addToCart } = useCart();
  const [activeStep, setActiveStep] = useState(0);

  const featured = products.slice(0, 3);

  return (
    <div className="bg-black text-white">
      {/* HERO */}
      <section className="relative h-screen overflow-hidden bg-black">
        <FabricLightBackground />
        <div className="absolute inset-0 bg-black/55 z-[1]" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-[2] flex h-full items-center justify-center px-6"
        >
          <div className="max-w-4xl text-center">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/20 bg-black/40 text-xs font-mono tracking-widest uppercase text-rose-400">
              Drop 04 · Interactive Streetwear Studio
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-widest">
              CRAZY <span className="text-rose-500 block md:inline">DESIGN</span>
            </h1>

            <p className="mt-6 text-xl md:text-2xl text-gray-200">
              Not just clothing — It’s an attitude.
            </p>

            <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base text-gray-400 leading-relaxed">
              Premium streetwear made for bold minds. Shop limited drops,
              build your custom piece in our Studio, and track your order live.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate("/shop")}
                className="px-8 py-3 bg-rose-500 hover:bg-rose-600 transition rounded-lg font-medium cursor-pointer"
              >
                Shop Collection
              </button>

              <button
                onClick={() => navigate("/studio")}
                className="px-8 py-3 border border-white/30 hover:border-rose-500 transition rounded-lg font-medium cursor-pointer"
              >
                Build Custom Fit
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="bg-rose-500 text-white py-3 overflow-hidden border-y border-white/10">
        <div className="animate-marquee font-mono text-xs md:text-sm tracking-[0.25em] uppercase font-bold gap-12">
          <span>CRAZY DESIGN STUDIO</span>
          <span>•</span>
          <span>HEAVYWEIGHT 280 GSM</span>
          <span>•</span>
          <span>CUSTOM FIT BUILDER</span>
          <span>•</span>
          <span>FREE SHIPPING ABOVE ₹1,999</span>
          <span>•</span>
          <span>USE CODE CRAZY10 FOR 10% OFF</span>
          <span>•</span>
          <span>CRAZY DESIGN STUDIO</span>
          <span>•</span>
          <span>HEAVYWEIGHT 280 GSM</span>
          <span>•</span>
          <span>CUSTOM FIT BUILDER</span>
          <span>•</span>
          <span>FREE SHIPPING ABOVE ₹1,999</span>
        </div>
      </div>

      {/* EDITORIAL CRAFT STORY */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-rose-500">
            Why Crazy Design
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2 mb-6">
            Crafted for <span className="text-rose-500">Everyday Icons</span>
          </h2>
          <div className="space-y-4">
            {CRAFT_STEPS.map((step, i) => (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-5 rounded-2xl border transition cursor-pointer ${
                  activeStep === i
                    ? "bg-white/5 border-rose-500"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-rose-500 font-bold">
                    {step.num}
                  </span>
                  <h3 className="font-bold text-lg">{step.title}</h3>
                </div>
                <p className="text-sm text-gray-400 mt-2">{step.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0f172a] to-black border border-white/10 rounded-3xl p-8 md:p-10">
          <div className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
            Studio Highlight · Step {CRAFT_STEPS[activeStep].num}
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
            {CRAFT_STEPS[activeStep].title}
          </h3>
          <p className="text-gray-300 leading-relaxed mb-8">
            {CRAFT_STEPS[activeStep].desc}
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <div className="text-2xl font-extrabold text-rose-500">280+</div>
              <div className="text-xs text-gray-400">GSM Cotton</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold">48h</div>
              <div className="text-xs text-gray-400">Dispatch</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-emerald-400">4.9★</div>
              <div className="text-xs text-gray-400">Client Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED DROPS */}
      <section className="bg-[#0b1120] py-20 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-rose-500">
                Curated Picks
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-1">
                FEATURED <span className="text-rose-500">DROPS</span>
              </h2>
            </div>
            <button
              onClick={() => navigate("/shop")}
              className="text-sm text-rose-500 hover:underline cursor-pointer"
            >
              View All Products →
            </button>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
            {featured.map((item) => (
              <div
                key={item.id}
                className="bg-black/50 border border-white/10 rounded-2xl overflow-hidden hover:border-rose-500 transition flex flex-col"
              >
                <div
                  className="aspect-[3/4] overflow-hidden cursor-pointer relative"
                  onClick={() => navigate("/shop")}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-rose-500 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-rose-500 font-bold">
                      {formatINR(item.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => addToCart(item, "M")}
                    className="text-xs px-4 py-2 border border-white/20 rounded-full hover:bg-rose-500 hover:border-rose-500 transition cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

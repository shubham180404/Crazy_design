import { motion } from "framer-motion";
import FabricLightBackground from "../Components/FabricLightBackground";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* PREMIUM BACKGROUND */}
      <FabricLightBackground />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50 z-[1]" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-[2] flex h-full items-center justify-center px-6">
        <div className="max-w-4xl text-center ">
          {/* BRAND NAME */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-widest">
            CRAZY <span className="text-rose-500 block md:inline ">DESIGN</span>
          </h1>

          {/* TAGLINE */}
          <p className="mt-6 text-xl md:text-2xl text-gray-200">
            Not just clothing — It’s an attitude.
          </p>

          {/* DESCRIPTION */}
          <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base text-gray-400 leading-relaxed">
            Premium streetwear made for bold minds. Designed for those who don’t
            follow trends, but create them.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex justify-center gap-6">
            <button
              onClick={() => navigate("/shop")}
              className="px-8 py-3 bg-rose-500 hover:bg-rose-600 transition rounded-lg font-medium cursor-pointer">
              Shop Now
            </button>

            <button
              onClick={() => navigate("/NewCollection")}
              className="px-8 py-3 border border-white/30 hover:border-rose-500 transition rounded-lg font-medium cursor-pointer ">
              New Collection
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

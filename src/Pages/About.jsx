import { motion } from "framer-motion";
import FabricLightBackground from "../Components/FabricLightBackground";

export default function About() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* BACKGROUND */}
      <FabricLightBackground />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60 `z-[1]`" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative `z-[2]` px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* TITLE */}
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-6 text-center">
            ABOUT <span className="text-rose-500">CRAZY DESIGN</span>
          </h1>

          <p className="text-gray-400 max-w-3xl mx-auto text-center leading-relaxed mb-16">
            Crazy Design is more than a clothing brand. It’s a mindset, a
            movement, and a bold expression of individuality crafted through
            premium streetwear.
          </p>

          {/* BRAND STORY */}
          <div className="mb-20">
            <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              Crazy Design was born from the streets — inspired by youth
              culture, creativity, and fearless self-expression. We believe
              fashion is not about following trends, but about creating your own
              identity. Every piece we design reflects confidence, attitude, and
              originality.
            </p>
          </div>

          {/* MISSION + VISION */}
          <div className="grid gap-8 md:grid-cols-2 mb-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black/50 border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-rose-500">
                Our Mission
              </h3>
              <p className="text-gray-300 leading-relaxed">
                To empower individuals through bold, premium streetwear that
                represents confidence, creativity, and authenticity.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black/50 border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-rose-500">
                Our Vision
              </h3>
              <p className="text-gray-300 leading-relaxed">
                To become a globally recognized streetwear brand that inspires
                people to wear their attitude proudly.
              </p>
            </motion.div>
          </div>

          {/* WHY CRAZY DESIGN */}
          <div>
            <h2 className="text-3xl font-semibold mb-10 text-center">
              Why Choose <span className="text-rose-500">Crazy Design</span>
            </h2>

            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
              {[
                {
                  title: "Premium Quality",
                  desc: "High-quality fabrics crafted for comfort and durability.",
                },
                {
                  title: "Bold Identity",
                  desc: "Designs that stand out and represent fearless attitude.",
                },
                {
                  title: "Streetwear Culture",
                  desc: "Inspired by real street culture and modern fashion.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="bg-black/50 border border-white/10 rounded-xl p-6 text-center cursor-pointer transition">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

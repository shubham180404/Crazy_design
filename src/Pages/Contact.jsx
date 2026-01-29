import { motion } from "framer-motion";
import FabricLightBackground from "../Components/FabricLightBackground";

export default function Contact() {
  return (
    <section className="relative min-h-screen bg-black text-white px-6 pt-32 pb-20 overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <FabricLightBackground />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-6xl mx-auto">
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-4">
          CONTACT <span className="text-rose-500">US</span>
        </h1>

        <p className="text-gray-400 max-w-xl mb-12">
          Have a question, feedback, or collaboration idea? We’d love to hear
          from you.
        </p>

        {/* CONTENT GRID */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* CONTACT FORM */}
          <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black/60 border border-white/20 rounded-lg px-4 py-3 text-sm text-white caret-rose-500 focus:outline-none focus:border-rose-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black/60 border border-white/20 rounded-lg px-4 py-3 text-sm text-white caret-rose-500 focus:outline-none focus:border-rose-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full bg-black/60 border border-white/20 rounded-lg px-4 py-3 text-sm text-white caret-rose-500 focus:outline-none focus:border-rose-500 resize-none "
              />

              <button
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 transition rounded-lg py-3 font-medium cursor-pointer">
                Send Message
              </button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="flex flex-col justify-center gap-6">
            <div>
              <h3 className="font-semibold mb-2">Email:</h3>
              <p className="text-gray-400">shubhamshah1844@gmail.com</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Phone:</h3>
              <p className="text-gray-400">+91 6354278060</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Address:</h3>
              <p className="text-gray-400 leading-relaxed">
                Crazy Design Studio <br />
                Piplag Near Samay Elegance, Nadiad <br />
                India
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

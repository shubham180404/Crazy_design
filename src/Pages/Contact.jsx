import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "../context/StoreContext";

export default function Contact() {
  const { addInquiry } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="min-h-screen bg-[#f6f3ec] text-[#141414] px-6 pt-32 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
          Atelier Concierge
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mt-2 mb-4">
          CONTACT{" "}
          <span className="font-serif-editorial italic font-normal text-[#c8372d]">
            Us
          </span>
        </h1>

        <p className="text-gray-600 max-w-xl mb-12">
          Have a question, bulk custom order, or collaboration idea? Messages
          submitted here also appear in the Admin Panel.
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#f6f3ec] border border-black/15 rounded-lg px-4 py-3 text-sm text-[#141414] focus:outline-none focus:border-[#c8372d]"
              />

              <input
                type="email"
                required
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#f6f3ec] border border-black/15 rounded-lg px-4 py-3 text-sm text-[#141414] focus:outline-none focus:border-[#c8372d]"
              />

              <textarea
                rows="5"
                required
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#f6f3ec] border border-black/15 rounded-lg px-4 py-3 text-sm text-[#141414] focus:outline-none focus:border-[#c8372d] resize-none"
              />

              <button
                type="submit"
                className="w-full bg-[#141414] hover:bg-[#c8372d] text-white transition rounded-lg py-3 font-medium cursor-pointer"
              >
                Send Message
              </button>

              {sent && (
                <p className="text-emerald-700 text-sm font-medium">
                  Message sent and logged in Admin Dashboard!
                </p>
              )}
            </form>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <div>
              <h3 className="font-semibold mb-1">Email:</h3>
              <p className="text-gray-600">shubhamshah1844@gmail.com</p>
            </div>

            <div>
              <h3 className="font-semibold mb-1">Phone / WhatsApp:</h3>
              <p className="text-gray-600">+91 6354278060</p>
            </div>

            <div>
              <h3 className="font-semibold mb-1">Address:</h3>
              <p className="text-gray-600 leading-relaxed">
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

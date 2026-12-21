import { motion } from "framer-motion";

const GARMENT_PHOTOS = {
  tshirt: {
    Front: "https://i.pinimg.com/736x/60/e0/75/60e075920f86f2ef3b56c84a177a78ae.jpg",
    Back: "https://i.pinimg.com/1200x/68/5b/21/685b21a84d67fcad17db13a967e37af1.jpg",
    label: "Boxy Heavyweight Tee",
  },
  shirt: {
    Front: "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
    Back: "https://i.pinimg.com/736x/45/2a/79/452a7931329b004bc8f5b290bc1c2aed.jpg",
    label: "Atelier Overshirt",
  },
  pants: {
    Front: "https://i.pinimg.com/1200x/05/9f/0f/059f0fc25247f6e545ed713686b501d6.jpg",
    Back: "https://i.pinimg.com/736x/2b/46/66/2b4666b4cdb78d4a7e29854b000ba55f.jpg",
    label: "Tactical Cargo Pant",
  },
  hoodie: {
    Front: "https://raejeans.com/cdn/shop/products/H9487729f74c440f58ff46da209ecc3835_clipped_rev_2.jpg?v=1692246649",
    Back: "https://i.pinimg.com/1200x/b9/af/ae/b9afaee91057cff1bf7b7ead17368b2c.jpg",
    label: "Monolith 360 GSM Hoodie",
  },
  jacket: {
    Front: "https://i.pinimg.com/736x/f0/c6/07/f0c607ba6bfacc57bf275a5c474f05bf.jpg",
    Back: "https://img.fantaskycdn.com/14ee0cbe5717c8fa117b88a6c4dcabc3_900x.jpeg",
    label: "Obsidian Moto Jacket",
  },
};

export default function GarmentStudioPreview({
  garmentType = "tshirt",
  bodyColor = "#141418",
  accentColor = "#c8372d",
  fabricLabel = "280 GSM Cotton",
  printText = "CRAZY DESIGN",
  textColor = "#ffffff",
  emblem = "AURA",
  printSide = "Front",
}) {
  const item = GARMENT_PHOTOS[garmentType] || GARMENT_PHOTOS.tshirt;
  const photoUrl = printSide === "Back" ? item.Back : item.Front;

  return (
    <div className="w-full h-full min-h-[480px] rounded-3xl overflow-hidden bg-white border border-black/10 shadow-xl relative flex items-center justify-center">
      {/* Real Garment Photograph */}
      <motion.img
        key={`${garmentType}-${printSide}`}
        initial={{ opacity: 0.6, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        src={photoUrl}
        alt={item.label}
        className="w-full h-full object-cover"
      />

      {/* Subtle Fabric Color Tint */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-300"
        style={{
          backgroundColor: bodyColor,
          mixBlendMode: "color",
          opacity: 0.42,
        }}
      />

      {/* Soft Gradient for Legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none" />

      {/* Top Studio Tags */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur text-[#141414] font-mono-tech text-[11px] font-bold shadow-sm">
          {item.label.toUpperCase()} · {printSide.toUpperCase()}
        </span>
        <span className="px-3.5 py-1.5 rounded-full bg-[#141414]/85 backdrop-blur text-white font-mono-tech text-[11px]">
          {fabricLabel}
        </span>
      </div>

      {/* Custom Print / Embroidery Preview Badge */}
      {(printText || emblem !== "NONE") && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-8"
          style={{ color: textColor }}
        >
          <div
            className="px-5 py-3 rounded-2xl backdrop-blur-[2px] border text-center shadow-lg"
            style={{
              borderColor: accentColor,
              backgroundColor: "rgba(15, 15, 18, 0.35)",
            }}
          >
            {emblem !== "NONE" && (
              <div className="text-xl mb-1" style={{ color: accentColor }}>
                {emblem === "AURA" && "◎"}
                {emblem === "BOLT" && "⚡"}
                {emblem === "GRID" && "⊞"}
                {emblem === "CREST" && "❖"}
              </div>
            )}
            {printText && (
              <div className="font-display font-extrabold text-base sm:text-xl tracking-widest uppercase">
                {printText}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Swatch Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white text-xs z-10">
        <div className="flex items-center gap-2 bg-black/55 backdrop-blur px-3 py-1.5 rounded-full">
          <span
            className="w-3.5 h-3.5 rounded-full border border-white/60"
            style={{ backgroundColor: bodyColor }}
          />
          <span className="font-mono-tech text-[11px]">Selected Shade</span>
        </div>
        <span className="font-mono-tech text-[11px] bg-black/55 backdrop-blur px-3 py-1.5 rounded-full">
          REAL GARMENT PREVIEW
        </span>
      </div>
    </div>
  );
}

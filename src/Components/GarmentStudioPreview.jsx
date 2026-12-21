import { useState } from "react";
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
    Front: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80",
    Back: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    label: "Tactical Cargo Pant",
  },
  hoodie: {
    Front: "https://raejeans.com/cdn/shop/products/H9487729f74c440f58ff46da209ecc3835_clipped_rev_2.jpg?v=1692246649",
    Back: "https://i.pinimg.com/1200x/b9/af/ae/b9afaee91057cff1bf7b7ead17368b2c.jpg",
    label: "Monolith 360 GSM Hoodie",
  },
  jacket: {
    Front: "https://i.pinimg.com/736x/f0/c6/07/f0c607ba6bfacc57bf275a5c474f05bf.jpg",
    Back: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
    label: "Obsidian Moto Jacket",
  },
};

export default function GarmentStudioPreview({
  garmentType = "tshirt",
  bodyColor = "#141418",
  fabricLabel = "280 GSM Cotton",
  printText = "",
  textColor = "#ffffff",
  printSide = "Front",
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, shineX: 50, shineY: 50 });

  const item = GARMENT_PHOTOS[garmentType] || GARMENT_PHOTOS.tshirt;
  const photoUrl = printSide === "Back" ? item.Back : item.Front;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: -(py - 0.5) * 12,
      y: (px - 0.5) * 14,
      shineX: px * 100,
      shineY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0, shineX: 50, shineY: 50 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="w-full h-full min-h-[480px]"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        className="w-full h-full rounded-3xl overflow-hidden bg-white border border-black/10 shadow-2xl relative flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.img
          key={`${garmentType}-${printSide}`}
          initial={{ opacity: 0.65, scale: 1.04 }}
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
            opacity: 0.38,
          }}
        />

        {/* Dynamic 3D Specular Sheen */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.shineX}% ${tilt.shineY}%, rgba(255,255,255,0.22), transparent 55%)`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

        {/* Top Studio Tags */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur text-[#141414] font-mono-tech text-[11px] font-bold shadow-sm">
            {item.label.toUpperCase()} · {printSide.toUpperCase()}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#141414]/85 backdrop-blur text-white font-mono-tech text-[11px]">
            {fabricLabel}
          </span>
        </div>

        {/* Clean Custom Text Overlay (only when user types text) */}
        {printText && printText.trim() && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none px-10"
            style={{ color: textColor }}
          >
            <div className="font-display font-extrabold text-lg sm:text-2xl tracking-widest uppercase text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              {printText}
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
            3D TILT PREVIEW
          </span>
        </div>
      </motion.div>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";

function TShirtSVG({ bodyColor, sleeveColor, accentColor }) {
  return (
    <svg viewBox="0 0 420 440" className="w-full h-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]">
      <defs>
        <linearGradient id="teeShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
      </defs>
      {/* Left Sleeve */}
      <path
        d="M115 78 L36 142 L74 202 L124 164 Z"
        fill={sleeveColor}
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1.5"
      />
      {/* Right Sleeve */}
      <path
        d="M305 78 L384 142 L346 202 L296 164 Z"
        fill={sleeveColor}
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1.5"
      />
      {/* Torso */}
      <path
        d="M115 78 Q165 62 210 62 Q255 62 305 78 L296 164 L296 392 Q210 402 124 392 L124 164 Z"
        fill={bodyColor}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      {/* Shading & Folds */}
      <path
        d="M115 78 Q165 62 210 62 Q255 62 305 78 L296 164 L296 392 Q210 402 124 392 L124 164 Z"
        fill="url(#teeShade)"
      />
      {/* Ribbed Crew Neck */}
      <path
        d="M162 66 Q210 108 258 66 Q235 56 210 56 Q185 56 162 66 Z"
        fill="#08090c"
        stroke={accentColor}
        strokeWidth="7"
      />
      {/* Subtle Seam Stitching */}
      <path d="M128 378 Q210 386 292 378" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 4" fill="none" />
      <path d="M124 164 L115 78 M296 164 L305 78" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
    </svg>
  );
}

function OvershirtSVG({ bodyColor, sleeveColor, accentColor }) {
  return (
    <svg viewBox="0 0 420 440" className="w-full h-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]">
      <defs>
        <linearGradient id="shirtShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
      </defs>
      {/* Long Sleeves */}
      <path d="M112 80 L30 245 L72 264 L126 162 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      <path d="M308 80 L390 245 L348 264 L294 162 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      {/* Cuffs */}
      <path d="M30 245 L72 264 L64 282 L22 263 Z" fill={accentColor} />
      <path d="M390 245 L348 264 L356 282 L398 263 Z" fill={accentColor} />
      {/* Body */}
      <path
        d="M112 80 L165 62 L255 62 L308 80 L294 162 L296 394 Q210 404 124 394 L126 162 Z"
        fill={bodyColor}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      <path
        d="M112 80 L165 62 L255 62 L308 80 L294 162 L296 394 Q210 404 124 394 L126 162 Z"
        fill="url(#shirtShade)"
      />
      {/* Camp Collar */}
      <path d="M165 62 L210 112 L152 104 Z" fill={accentColor} opacity="0.92" />
      <path d="M255 62 L210 112 L268 104 Z" fill={accentColor} opacity="0.92" />
      {/* Placket & Buttons */}
      <line x1="210" y1="112" x2="210" y2="396" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
      {[145, 195, 245, 295, 345].map((y) => (
        <circle key={y} cx="210" cy={y} r="4.5" fill={accentColor} stroke="#050507" strokeWidth="1.5" />
      ))}
      {/* Twin Utility Pockets */}
      <rect x="140" y="148" width="48" height="54" rx="4" fill={sleeveColor} stroke="rgba(255,255,255,0.2)" />
      <rect x="232" y="148" width="48" height="54" rx="4" fill={sleeveColor} stroke="rgba(255,255,255,0.2)" />
    </svg>
  );
}

function CargoPantsSVG({ bodyColor, sleeveColor, accentColor }) {
  return (
    <svg viewBox="0 0 420 440" className="w-full h-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]">
      <defs>
        <linearGradient id="pantShade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="50%" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {/* Waistband */}
      <rect x="122" y="34" width="176" height="30" rx="5" fill={accentColor} />
      <rect x="195" y="38" width="30" height="22" rx="3" fill="#d4af37" />
      {/* Left & Right Wide Cargo Legs */}
      <path
        d="M122 64 L298 64 L326 404 L236 404 L210 186 L184 404 L94 404 Z"
        fill={bodyColor}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      <path
        d="M122 64 L298 64 L326 404 L236 404 L210 186 L184 404 L94 404 Z"
        fill="url(#pantShade)"
      />
      {/* Fly Seam */}
      <path d="M210 64 L210 148 Q210 165 198 170" stroke="rgba(255,255,255,0.22)" strokeWidth="2" fill="none" />
      {/* Side Cargo Pockets */}
      <rect x="92" y="168" width="44" height="86" rx="6" fill={sleeveColor} stroke="rgba(255,255,255,0.22)" />
      <rect x="284" y="168" width="44" height="86" rx="6" fill={sleeveColor} stroke="rgba(255,255,255,0.22)" />
      {/* Pocket Flaps */}
      <rect x="92" y="168" width="44" height="18" rx="4" fill={accentColor} opacity="0.85" />
      <rect x="284" y="168" width="44" height="18" rx="4" fill={accentColor} opacity="0.85" />
      {/* Knee Pleats & Ankle Cuffs */}
      <line x1="106" y1="275" x2="188" y2="275" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      <line x1="232" y1="275" x2="314" y2="275" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      <rect x="94" y="388" width="90" height="16" rx="4" fill={accentColor} />
      <rect x="236" y="388" width="90" height="16" rx="4" fill={accentColor} />
    </svg>
  );
}

function HoodieSVG({ bodyColor, sleeveColor, accentColor }) {
  return (
    <svg viewBox="0 0 420 440" className="w-full h-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]">
      <defs>
        <linearGradient id="hoodShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
      </defs>
      {/* Hood */}
      <path
        d="M152 84 Q158 22 210 22 Q262 22 268 84 Q210 105 152 84 Z"
        fill={accentColor}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />
      {/* Sleeves */}
      <path d="M114 86 L28 242 L70 264 L126 168 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      <path d="M306 86 L392 242 L350 264 L294 168 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      {/* Body */}
      <path
        d="M114 86 L152 84 Q210 105 268 84 L306 86 L294 168 L294 388 L126 388 L126 168 Z"
        fill={bodyColor}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      <path
        d="M114 86 L152 84 Q210 105 268 84 L306 86 L294 168 L294 388 L126 388 L126 168 Z"
        fill="url(#hoodShade)"
      />
      {/* Kangaroo Pocket */}
      <path d="M154 272 L266 272 L280 342 L140 342 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.18)" />
      {/* Ribbed Hem & Cuffs */}
      <rect x="126" y="372" width="168" height="20" rx="4" fill={accentColor} />
      <path d="M28 242 L70 264 L62 280 L20 258 Z" fill={accentColor} />
      <path d="M392 242 L350 264 L358 280 L400 258 Z" fill={accentColor} />
    </svg>
  );
}

function JacketSVG({ bodyColor, sleeveColor, accentColor }) {
  return (
    <svg viewBox="0 0 420 440" className="w-full h-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]">
      <defs>
        <linearGradient id="jktShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
        </linearGradient>
      </defs>
      {/* Contrast Varsity/Moto Sleeves */}
      <path d="M110 82 L26 242 L68 264 L126 168 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <path d="M310 82 L394 242 L352 264 L294 168 Z" fill={sleeveColor} stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      {/* Body */}
      <path
        d="M110 82 L166 64 L254 64 L310 82 L294 168 L294 388 L126 388 L126 168 Z"
        fill={bodyColor}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />
      <path
        d="M110 82 L166 64 L254 64 L310 82 L294 168 L294 388 L126 388 L126 168 Z"
        fill="url(#jktShade)"
      />
      {/* Stand Collar */}
      <rect x="166" y="48" width="88" height="22" rx="6" fill={accentColor} />
      {/* Metallic Center Zip */}
      <line x1="210" y1="70" x2="210" y2="388" stroke="#d4af37" strokeWidth="4" />
      {/* Ribbed Hem & Cuffs */}
      <rect x="126" y="370" width="168" height="22" rx="4" fill={accentColor} />
      <path d="M26 242 L68 264 L60 282 L18 260 Z" fill={accentColor} />
      <path d="M394 242 L352 264 L360 282 L402 260 Z" fill={accentColor} />
    </svg>
  );
}

export default function GarmentStudioPreview({
  garmentType,
  bodyColor,
  sleeveColor,
  accentColor,
  fabricLabel = "280 GSM Cotton",
  printText,
  textColor,
  emblem,
  printSide = "Front",
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 16, y: px * 20 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const renderGarment = () => {
    const props = { bodyColor, sleeveColor, accentColor };
    if (garmentType === "shirt") return <OvershirtSVG {...props} />;
    if (garmentType === "pants") return <CargoPantsSVG {...props} />;
    if (garmentType === "hoodie") return <HoodieSVG {...props} />;
    if (garmentType === "jacket") return <JacketSVG {...props} />;
    return <TShirtSVG {...props} />;
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="w-full h-full min-h-[480px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#13141c] via-[#0a0b10] to-[#050507] border border-white/10 relative flex items-center justify-center p-6 select-none"
      style={{ perspective: "1100px" }}
    >
      {/* Studio Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,46,76,0.22), transparent 62%)",
        }}
      />

      {/* Top HUD */}
      <div className="absolute top-4 left-5 right-5 flex justify-between items-center text-[11px] font-mono-tech text-gray-400 z-10">
        <span className="px-3 py-1 rounded-full bg-black/50 border border-white/10">
          VIEW: {printSide.toUpperCase()}
        </span>
        <span className="px-3 py-1 rounded-full bg-black/50 border border-white/10 text-gray-200">
          {fabricLabel}
        </span>
      </div>

      {/* Interactive 3D-Tilting Garment */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y + (printSide === "Back" ? 180 : 0),
        }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
        className="relative w-[330px] h-[360px] sm:w-[390px] sm:h-[410px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {renderGarment()}

        {/* Live Custom Graphic & Typography Overlay */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-12"
          style={{
            color: textColor,
            transform: printSide === "Back" ? "rotateY(180deg)" : "none",
          }}
        >
          {emblem !== "NONE" && (
            <div className="mb-1.5 text-2xl opacity-90">
              {emblem === "AURA" && "◎"}
              {emblem === "BOLT" && "⚡"}
              {emblem === "GRID" && "⊞"}
              {emblem === "CREST" && "❖"}
            </div>
          )}
          {printText && (
            <div
              className={`font-display font-extrabold text-center tracking-widest uppercase leading-tight max-w-[155px] break-words ${
                garmentType === "pants" ? "text-xs mt-10 ml-14" : "text-base sm:text-lg -mt-4"
              }`}
            >
              {printText}
            </div>
          )}
        </div>
      </motion.div>

      {/* Bottom HUD */}
      <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center pointer-events-none text-[11px] font-mono-tech text-gray-400">
        <span>MOVE CURSOR FOR 3D TILT</span>
        <span className="text-[#ff2e4c]">CRAZY DESIGN ATELIER</span>
      </div>
    </div>
  );
}

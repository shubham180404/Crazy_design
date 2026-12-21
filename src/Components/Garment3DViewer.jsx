import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function createGraphicTexture(text, textColor, emblem) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 512, 512);

  // Subtle emblem motif
  ctx.strokeStyle = textColor;
  ctx.fillStyle = textColor;
  ctx.lineWidth = 5;

  if (emblem === "AURA") {
    ctx.beginPath();
    ctx.arc(256, 200, 74, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 200, 48, 0, Math.PI * 2);
    ctx.stroke();
  } else if (emblem === "BOLT") {
    ctx.beginPath();
    ctx.moveTo(270, 125);
    ctx.lineTo(220, 210);
    ctx.lineTo(260, 210);
    ctx.lineTo(235, 285);
    ctx.lineTo(295, 195);
    ctx.lineTo(255, 195);
    ctx.closePath();
    ctx.fill();
  } else if (emblem === "GRID") {
    for (let x = 186; x <= 326; x += 35) {
      ctx.beginPath();
      ctx.moveTo(x, 140);
      ctx.lineTo(x, 260);
      ctx.stroke();
    }
    for (let y = 140; y <= 260; y += 30) {
      ctx.beginPath();
      ctx.moveTo(186, y);
      ctx.lineTo(326, y);
      ctx.stroke();
    }
  } else if (emblem === "CREST") {
    ctx.strokeRect(190, 145, 132, 110);
    ctx.beginPath();
    ctx.moveTo(190, 145);
    ctx.lineTo(322, 255);
    ctx.moveTo(322, 145);
    ctx.lineTo(190, 255);
    ctx.stroke();
  }

  // Custom typography
  if (text && text.trim()) {
    ctx.fillStyle = textColor;
    ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lines = text.toUpperCase().slice(0, 24).split(" ");
    if (lines.length <= 2) {
      ctx.fillText(text.toUpperCase().slice(0, 20), 256, 330);
    } else {
      const mid = Math.ceil(lines.length / 2);
      ctx.fillText(lines.slice(0, mid).join(" "), 256, 315);
      ctx.fillText(lines.slice(mid).join(" "), 256, 365);
    }
    ctx.font = "600 16px monospace";
    ctx.globalAlpha = 0.75;
    ctx.fillText("CRAZY DESIGN ATELIER // 04", 256, 408);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function GarmentMesh({
  garmentType,
  bodyColor,
  sleeveColor,
  accentColor,
  roughness,
  metalness,
  printText,
  textColor,
  emblem,
  printSide,
  autoRotate,
}) {
  const groupRef = useRef();

  const graphicTexture = useMemo(
    () => createGraphicTexture(printText, textColor, emblem),
    [printText, textColor, emblem],
  );

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  const bodyMat = {
    color: bodyColor,
    roughness,
    metalness,
  };

  const sleeveMat = {
    color: sleeveColor,
    roughness,
    metalness,
  };

  const accentMat = {
    color: accentColor,
    roughness: Math.max(0.25, roughness - 0.15),
    metalness: Math.min(0.6, metalness + 0.15),
  };

  const decalZ = printSide === "Back" ? -0.24 : 0.24;
  const decalRotY = printSide === "Back" ? Math.PI : 0;

  if (garmentType === "pants") {
    return (
      <group ref={groupRef} position={[0, -0.1, 0]}>
        {/* Waistband */}
        <mesh position={[0, 1.05, 0]} castShadow>
          <boxGeometry args={[1.28, 0.2, 0.46]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>
        {/* Belt Buckle */}
        <mesh position={[0, 1.05, 0.25]} castShadow>
          <boxGeometry args={[0.2, 0.12, 0.04]} />
          <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Hip / Pelvis block */}
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[1.26, 0.5, 0.45]} />
          <meshStandardMaterial {...bodyMat} />
        </mesh>

        {/* Left Leg */}
        <mesh position={[-0.35, -0.35, 0]} rotation={[0, 0, -0.04]} castShadow>
          <cylinderGeometry args={[0.27, 0.25, 1.85, 20]} />
          <meshStandardMaterial {...bodyMat} />
        </mesh>
        {/* Right Leg */}
        <mesh position={[0.35, -0.35, 0]} rotation={[0, 0, 0.04]} castShadow>
          <cylinderGeometry args={[0.27, 0.25, 1.85, 20]} />
          <meshStandardMaterial {...bodyMat} />
        </mesh>

        {/* Left & Right Cargo Pockets */}
        <mesh position={[-0.63, -0.05, 0.05]} castShadow>
          <boxGeometry args={[0.14, 0.45, 0.34]} />
          <meshStandardMaterial {...sleeveMat} />
        </mesh>
        <mesh position={[0.63, -0.05, 0.05]} castShadow>
          <boxGeometry args={[0.14, 0.45, 0.34]} />
          <meshStandardMaterial {...sleeveMat} />
        </mesh>

        {/* Knee Pleat Bands */}
        <mesh position={[-0.36, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.1, 20]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>
        <mesh position={[0.36, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.1, 20]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>

        {/* Ankle Cuffs */}
        <mesh position={[-0.39, -1.25, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.24, 0.1, 20]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>
        <mesh position={[0.39, -1.25, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.24, 0.1, 20]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>

        {/* Custom Graphic on Cargo Thigh */}
        <mesh position={[0.35, 0.28, 0.27]}>
          <planeGeometry args={[0.42, 0.42]} />
          <meshBasicMaterial map={graphicTexture} transparent />
        </mesh>
      </group>
    );
  }

  const isLongSleeve = garmentType !== "tshirt";

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      {/* Main Torso */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.38, 1.72, 0.45]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>

      {/* Shoulders */}
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[1.56, 0.24, 0.44]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>

      {/* Left Sleeve */}
      <mesh
        position={isLongSleeve ? [-1.02, 0.18, 0] : [-0.95, 0.46, 0]}
        rotation={[0, 0, isLongSleeve ? 0.34 : 0.48]}
        castShadow
      >
        <cylinderGeometry
          args={[0.22, isLongSleeve ? 0.17 : 0.21, isLongSleeve ? 1.28 : 0.72, 20]}
        />
        <meshStandardMaterial {...sleeveMat} />
      </mesh>

      {/* Right Sleeve */}
      <mesh
        position={isLongSleeve ? [1.02, 0.18, 0] : [0.95, 0.46, 0]}
        rotation={[0, 0, isLongSleeve ? -0.34 : -0.48]}
        castShadow
      >
        <cylinderGeometry
          args={[0.22, isLongSleeve ? 0.17 : 0.21, isLongSleeve ? 1.28 : 0.72, 20]}
        />
        <meshStandardMaterial {...sleeveMat} />
      </mesh>

      {/* Collar / Hood */}
      {garmentType === "hoodie" ? (
        <mesh position={[0, 1.06, -0.06]} castShadow>
          <sphereGeometry args={[0.38, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
          <meshStandardMaterial {...accentMat} side={THREE.DoubleSide} />
        </mesh>
      ) : (
        <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.28, 0.06, 12, 28]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>
      )}

      {/* Shirt Placket + Twin Chest Pockets */}
      {garmentType === "shirt" && (
        <>
          <mesh position={[0, 0, 0.235]}>
            <boxGeometry args={[0.08, 1.68, 0.02]} />
            <meshStandardMaterial {...accentMat} />
          </mesh>
          <mesh position={[-0.36, 0.28, 0.24]}>
            <boxGeometry args={[0.3, 0.34, 0.04]} />
            <meshStandardMaterial {...sleeveMat} />
          </mesh>
          <mesh position={[0.36, 0.28, 0.24]}>
            <boxGeometry args={[0.3, 0.34, 0.04]} />
            <meshStandardMaterial {...sleeveMat} />
          </mesh>
        </>
      )}

      {/* Jacket Center Zip + Ribbed Hem */}
      {garmentType === "jacket" && (
        <>
          <mesh position={[0, 0, 0.235]}>
            <boxGeometry args={[0.05, 1.7, 0.03]} />
            <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.82, 0]}>
            <boxGeometry args={[1.4, 0.14, 0.47]} />
            <meshStandardMaterial {...accentMat} />
          </mesh>
        </>
      )}

      {/* Hoodie Kangaroo Pocket */}
      {garmentType === "hoodie" && (
        <mesh position={[0, -0.45, 0.24]}>
          <boxGeometry args={[0.82, 0.36, 0.05]} />
          <meshStandardMaterial {...accentMat} />
        </mesh>
      )}

      {/* Live 3D Graphic Print */}
      <mesh position={[0, 0.12, decalZ]} rotation={[0, decalRotY, 0]}>
        <planeGeometry args={[1.05, 1.05]} />
        <meshBasicMaterial map={graphicTexture} transparent />
      </mesh>
    </group>
  );
}

export default function Garment3DViewer(props) {
  return (
    <div className="w-full h-full min-h-[460px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#111218] via-[#090a0f] to-[#050507] border border-white/10 relative">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 4.1], fov: 42 }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} castShadow />
        <directionalLight position={[-4, 3, -4]} intensity={0.9} color="#ff2e4c" />
        <pointLight position={[0, -2, 3]} intensity={0.5} color="#ffffff" />

        <GarmentMesh {...props} />

        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.55}
          scale={5}
          blur={2.4}
          far={4}
        />
        <OrbitControls
          enablePan={false}
          minDistance={2.6}
          maxDistance={6.2}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.65}
        />
      </Canvas>

      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none text-[11px] font-mono-tech text-gray-400">
        <span>DRAG TO ROTATE 360° · SCROLL TO ZOOM</span>
        <span className="text-[#ff2e4c]">REALTIME WEBGL ATELIER</span>
      </div>
    </div>
  );
}

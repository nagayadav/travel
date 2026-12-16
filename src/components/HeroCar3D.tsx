"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

function createBodyGeometry() {
  // Sleek executive sedan silhouette (Length: -2.32 rear to +2.35 front)
  const shape = new THREE.Shape();
  shape.moveTo(-2.18, 0.24);
  shape.lineTo(-2.3, 0.34);
  shape.quadraticCurveTo(-2.34, 0.62, -2.23, 0.85);
  // Subtle trunk deck
  shape.quadraticCurveTo(-2.02, 0.94, -1.52, 0.95);
  // Beltline
  shape.lineTo(0.84, 0.93);
  // Long low luxury hood
  shape.quadraticCurveTo(1.52, 0.89, 2.15, 0.69);
  shape.quadraticCurveTo(2.38, 0.58, 2.36, 0.32);
  shape.lineTo(2.2, 0.22);
  // Wheel arch clearances
  shape.lineTo(1.85, 0.22);
  shape.absarc(1.42, 0.355, 0.425, 0, Math.PI, false);
  shape.lineTo(0.96, 0.2);
  shape.lineTo(-0.98, 0.2);
  shape.absarc(-1.42, 0.355, 0.425, 0, Math.PI, false);
  shape.lineTo(-2.18, 0.24);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 1.56,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.09,
    bevelSegments: 10,
    curveSegments: 28,
  });
  geom.translate(0, 0, -0.78);
  geom.computeVertexNormals();
  return geom;
}

function createCabinGeometry() {
  // Fastback executive greenhouse
  const shape = new THREE.Shape();
  shape.moveTo(-1.44, 0.9);
  shape.quadraticCurveTo(-0.94, 1.35, -0.32, 1.43);
  shape.quadraticCurveTo(0.12, 1.45, 0.46, 1.37);
  shape.quadraticCurveTo(0.92, 1.12, 1.16, 0.88);
  shape.lineTo(-1.44, 0.9);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 1.24,
    bevelEnabled: true,
    bevelThickness: 0.13,
    bevelSize: 0.07,
    bevelSegments: 8,
    curveSegments: 28,
  });
  geom.translate(0, 0, -0.62);
  geom.computeVertexNormals();
  return geom;
}

function createRoofCapGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.05, 1.28);
  shape.quadraticCurveTo(-0.42, 1.45, 0.06, 1.46);
  shape.quadraticCurveTo(0.38, 1.44, 0.62, 1.3);
  shape.lineTo(0.55, 1.27);
  shape.quadraticCurveTo(0.06, 1.41, -0.98, 1.25);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 1.18,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.03,
    bevelSegments: 6,
    curveSegments: 22,
  });
  geom.translate(0, 0, -0.59);
  geom.computeVertexNormals();
  return geom;
}

function createPlatformGlowTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.18,
      size / 2,
      size / 2,
      size * 0.49
    );
    grad.addColorStop(0, "rgba(251, 191, 36, 0.55)");
    grad.addColorStop(0.58, "rgba(251, 191, 36, 0.28)");
    grad.addColorStop(0.8, "rgba(251, 191, 36, 0.08)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function WheelAssembly({
  position,
  side,
}: {
  position: [number, number, number];
  side: "left" | "right";
}) {
  const zSign = side === "right" ? 1 : -1;
  const spokes = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);

  return (
    <group position={position}>
      {/* Tire */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.355, 0.355, 0.24, 36]} />
        <meshStandardMaterial color="#16181d" roughness={0.78} metalness={0.14} />
      </mesh>

      {/* Tire Shoulder */}
      <mesh position={[0, 0, zSign * 0.11]}>
        <torusGeometry args={[0.29, 0.068, 16, 36]} />
        <meshStandardMaterial color="#1a1d24" roughness={0.75} metalness={0.12} />
      </mesh>

      {/* Brake Rotor & Caliper */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, zSign * 0.04]}>
        <cylinderGeometry args={[0.21, 0.21, 0.03, 24]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[-0.1, 0.06, zSign * 0.06]}>
        <boxGeometry args={[0.08, 0.11, 0.045]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.65} roughness={0.3} />
      </mesh>

      {/* Gunmetal Alloy Rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, zSign * 0.08]}>
        <cylinderGeometry args={[0.245, 0.245, 0.08, 32]} />
        <meshStandardMaterial color="#272e3b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Outer Alloy Lip */}
      <mesh position={[0, 0, zSign * 0.122]}>
        <torusGeometry args={[0.245, 0.012, 12, 36]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} />
      </mesh>

      {/* 10 Spokes */}
      {spokes.map((idx) => (
        <mesh
          key={idx}
          position={[0, 0, zSign * 0.118]}
          rotation={[0, 0, (idx * Math.PI) / 5]}
        >
          <boxGeometry args={[0.022, 0.45, 0.02]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.15} />
        </mesh>
      ))}

      {/* Center Cap */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, zSign * 0.128]}>
        <cylinderGeometry args={[0.052, 0.052, 0.02, 20]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function LuxurySedanModel() {
  const bodyGeom = useMemo(() => createBodyGeometry(), []);
  const cabinGeom = useMemo(() => createCabinGeometry(), []);
  const roofCapGeom = useMemo(() => createRoofCapGeometry(), []);

  useEffect(() => {
    return () => {
      bodyGeom.dispose();
      cabinGeom.dispose();
      roofCapGeom.dispose();
    };
  }, [bodyGeom, cabinGeom, roofCapGeom]);

  // Brighter rich metallic blue so car shines against dark surroundings
  const paintProps = {
    color: "#1b448a",
    metalness: 0.85,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.9,
  };

  const glassProps = {
    color: "#0e1a2d",
    metalness: 0.35,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 2.1,
  };

  const chromeProps = {
    color: "#f1f5f9",
    metalness: 0.96,
    roughness: 0.1,
  };

  return (
    <group position={[0, 0, 0]}>
      {/* Main Metallic Blue Body */}
      <mesh geometry={bodyGeom} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintProps} />
      </mesh>

      {/* Wheel Well Dark Inner Liners */}
      {[-1.42, 1.42].map((wx) =>
        [-0.79, 0.79].map((wz) => (
          <mesh
            key={`well-${wx}-${wz}`}
            position={[wx, 0.355, wz]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.415, 0.415, 0.28, 24]} />
            <meshStandardMaterial color="#050608" roughness={0.95} />
          </mesh>
        ))
      )}

      {/* Tinted Greenhouse Cabin */}
      <mesh geometry={cabinGeom} castShadow>
        <meshPhysicalMaterial {...glassProps} />
      </mesh>

      {/* Metallic Blue Roof Cap */}
      <mesh geometry={roofCapGeom} castShadow>
        <meshPhysicalMaterial {...paintProps} />
      </mesh>

      {/* Side Chrome Trim, Pillars, Mirrors & Handles */}
      {[-0.75, 0.75].map((zSide) => (
        <group key={`trim-${zSide}`}>
          {/* Lower Chrome Window Sill */}
          <mesh position={[-0.16, 0.93, zSide]}>
            <boxGeometry args={[2.38, 0.025, 0.022]} />
            <meshStandardMaterial {...chromeProps} />
          </mesh>
          {/* Upper Chrome Window Arch */}
          <mesh position={[-0.22, 1.32, zSide * 0.92]}>
            <boxGeometry args={[1.4, 0.022, 0.02]} />
            <meshStandardMaterial {...chromeProps} />
          </mesh>
          {/* Slim B-Pillar */}
          <mesh position={[-0.12, 1.14, zSide * 0.97]}>
            <boxGeometry args={[0.085, 0.42, 0.028]} />
            <meshStandardMaterial color="#0b0f17" roughness={0.28} metalness={0.65} />
          </mesh>
          {/* Wing Mirror */}
          <mesh position={[0.76, 0.98, zSide * 1.22]}>
            <boxGeometry args={[0.17, 0.085, 0.14]} />
            <meshPhysicalMaterial {...paintProps} />
          </mesh>
          {/* Chrome Door Handles */}
          <mesh position={[0.25, 0.78, zSide * 1.18]}>
            <boxGeometry args={[0.15, 0.028, 0.028]} />
            <meshStandardMaterial {...chromeProps} />
          </mesh>
          <mesh position={[-0.56, 0.79, zSide * 1.18]}>
            <boxGeometry args={[0.15, 0.028, 0.028]} />
            <meshStandardMaterial {...chromeProps} />
          </mesh>
          {/* Lower Side Rocker Chrome Trim */}
          <mesh position={[0, 0.24, zSide * 1.16]}>
            <boxGeometry args={[1.78, 0.032, 0.028]} />
            <meshStandardMaterial {...chromeProps} />
          </mesh>
        </group>
      ))}

      {/* Front Luxury Grille & Lower Bumper */}
      <group position={[2.41, 0.49, 0]}>
        <mesh>
          <boxGeometry args={[0.05, 0.34, 0.9]} />
          <meshStandardMaterial {...chromeProps} />
        </mesh>
        <mesh position={[0.015, 0, 0]}>
          <boxGeometry args={[0.04, 0.29, 0.83]} />
          <meshStandardMaterial color="#090d14" metalness={0.7} roughness={0.3} />
        </mesh>
        {[-0.08, 0, 0.08].map((sy) => (
          <mesh key={`slat-${sy}`} position={[0.03, sy, 0]}>
            <boxGeometry args={[0.025, 0.02, 0.8]} />
            <meshStandardMaterial {...chromeProps} />
          </mesh>
        ))}
        <mesh position={[-0.04, -0.22, 0]}>
          <boxGeometry args={[0.14, 0.06, 1.5]} />
          <meshStandardMaterial color="#0b0e14" metalness={0.55} roughness={0.35} />
        </mesh>
      </group>

      {/* Glowing Twin-LED Headlights */}
      {[-0.62, 0.62].map((hz) => (
        <group key={`headlight-${hz}`} position={[2.32, 0.62, hz]}>
          <mesh rotation={[0, hz > 0 ? -0.22 : 0.22, 0]}>
            <boxGeometry args={[0.14, 0.11, 0.34]} />
            <meshStandardMaterial color="#0b111c" roughness={0.2} metalness={0.8} />
          </mesh>
          <mesh position={[0.05, -0.02, 0]} rotation={[0, hz > 0 ? -0.22 : 0.22, 0]}>
            <boxGeometry args={[0.05, 0.024, 0.3]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#f0f9ff"
              emissiveIntensity={3.4}
            />
          </mesh>
          <mesh position={[0.05, 0.02, hz > 0 ? -0.06 : 0.06]}>
            <boxGeometry args={[0.05, 0.045, 0.08]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#bae6fd"
              emissiveIntensity={3.6}
            />
          </mesh>
          <mesh position={[0.04, 0.02, hz > 0 ? 0.06 : -0.06]}>
            <boxGeometry args={[0.05, 0.045, 0.08]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#bae6fd"
              emissiveIntensity={3.2}
            />
          </mesh>
        </group>
      ))}

      {/* Rear Wrap-Around Red LED Taillights (flush, no protruding blocks) */}
      {[-0.58, 0.58].map((tz) => (
        <mesh key={`taillight-${tz}`} position={[-2.35, 0.72, tz]}>
          <boxGeometry args={[0.08, 0.095, 0.4]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#ef4444"
            emissiveIntensity={2.5}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Flush Rear Diffuser & Recessed Chrome Exhaust Trims */}
      <mesh position={[-2.31, 0.27, 0]}>
        <boxGeometry args={[0.08, 0.07, 1.38]} />
        <meshStandardMaterial color="#0b0e14" metalness={0.5} roughness={0.4} />
      </mesh>
      {[-0.48, 0.48].map((ez) => (
        <mesh key={`exhaust-${ez}`} position={[-2.33, 0.27, ez]}>
          <boxGeometry args={[0.06, 0.045, 0.18]} />
          <meshStandardMaterial {...chromeProps} />
        </mesh>
      ))}

      {/* Rear Trunk Chrome Strip */}
      <mesh position={[-2.38, 0.76, 0]}>
        <boxGeometry args={[0.03, 0.024, 0.88]} />
        <meshStandardMaterial {...chromeProps} />
      </mesh>

      {/* 4 High-Detail Wheels Flush at y = 0.00 */}
      <WheelAssembly position={[1.42, 0.355, 0.83]} side="right" />
      <WheelAssembly position={[1.42, 0.355, -0.83]} side="left" />
      <WheelAssembly position={[-1.42, 0.355, 0.83]} side="right" />
      <WheelAssembly position={[-1.42, 0.355, -0.83]} side="left" />
    </group>
  );
}

function TurntablePlatform() {
  const glowTexture = useMemo(() => createPlatformGlowTexture(), []);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
    };
  }, [glowTexture]);

  return (
    <group position={[0, 0, 0]}>
      {/* Bright Golden-Yellow Top Disc (Top at y = 0.00) */}
      <mesh position={[0, -0.045, 0]} receiveShadow>
        <cylinderGeometry args={[2.76, 2.86, 0.09, 80]} />
        <meshStandardMaterial
          color="#eab308"
          emissive="#ca8a04"
          emissiveIntensity={0.48}
          metalness={0.62}
          roughness={0.24}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Luminous Inner Golden Ring */}
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[2.46, 2.74, 80]} />
        <meshStandardMaterial
          color="#fde047"
          emissive="#fbbf24"
          emissiveIntensity={0.95}
          metalness={0.45}
          roughness={0.2}
        />
      </mesh>

      {/* Intense Glowing Outer Neon Rim */}
      <mesh position={[0, 0.008, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.76, 0.038, 20, 100]} />
        <meshStandardMaterial
          color="#fef9c3"
          emissive="#fde047"
          emissiveIntensity={3.4}
          roughness={0.14}
        />
      </mesh>

      {/* Soft Radial Floor Halo (stays well inside canvas so zero box edges) */}
      <mesh position={[0, -0.088, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.4, 7.4]} />
        <meshBasicMaterial
          map={glowTexture}
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    if (aspect < 0.95) {
      // Mobile portrait: pull far enough back so full circular platform is 100% visible
      camera.position.set(6.4, 3.05, 7.2);
    } else if (aspect < 1.55) {
      camera.position.set(5.3, 2.55, 6.0);
    } else {
      // Wide desktop: full circular platform completely visible top-to-bottom and left-to-right
      camera.position.set(4.85, 2.38, 5.45);
    }
    camera.lookAt(0, 0.1, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function CarShowroomScene({
  isDragging,
  onDragChange,
}: {
  isDragging: boolean;
  onDragChange: (dragging: boolean) => void;
}) {
  const carStageRef = useRef<THREE.Group>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((_, delta) => {
    if (!carStageRef.current || isDragging || prefersReducedMotion) return;
    // Complete exactly 1 full 360° rotation every 12 seconds
    const radiansPerSecond = (Math.PI * 2) / 12;
    carStageRef.current.rotation.y += radiansPerSecond * Math.min(delta, 0.1);
  });

  return (
    <>
      <ResponsiveCamera />

      {/* Dark surroundings, bright spotlight focused onto car + yellow platform */}
      <ambientLight intensity={0.4} color="#fffbeb" />
      <spotLight
        position={[0, 8.5, 4.5]}
        angle={0.44}
        penumbra={0.85}
        intensity={155}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight
        position={[-5.5, 5.5, -4]}
        angle={0.48}
        penumbra={0.9}
        intensity={90}
        color="#fde047"
      />
      <directionalLight position={[4.5, 3.5, 5.5]} intensity={1.8} color="#e0f2fe" />
      <directionalLight position={[-4.5, 3.0, 4.5]} intensity={1.5} color="#fef3c7" />
      <pointLight position={[0, 0.8, 0]} intensity={14} distance={6.5} color="#fde047" />

      {/* Bright Automotive Studio Reflections on the Car */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#ffffff"
          position={[0, 5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#e0f2fe"
          position={[5, 2.2, 4]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[7, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#fde047"
          position={[-5.5, 2.2, -2]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[8, 2.2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#facc15"
          position={[0, -1.2, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[5.5, 5.5, 1]}
        />
      </Environment>

      {/* Grounded Car + Full Circular Golden Platform */}
      <group position={[0, -0.42, 0]}>
        <TurntablePlatform />
        <group ref={carStageRef} rotation={[0, -0.58, 0]}>
          <LuxurySedanModel />
        </group>

        <ContactShadows
          position={[0, 0.005, 0]}
          opacity={0.78}
          scale={6.4}
          blur={1.7}
          far={1.6}
          resolution={512}
          color="#000000"
        />
      </group>

      {/* Locked Polar Angle Horizontal 360° Drag Orbit */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.85}
        target={[0, 0.1, 0]}
        minPolarAngle={Math.PI / 2.65}
        maxPolarAngle={Math.PI / 2.65}
        onStart={() => onDragChange(true)}
        onEnd={() => onDragChange(false)}
      />
    </>
  );
}

export function HeroCar3D() {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div
      className={`relative w-full h-[330px] sm:h-[420px] lg:h-[470px] select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-44 w-72 rounded-full border border-amber-400/30 bg-amber-500/5 blur-sm animate-pulse" />
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [4.85, 2.38, 5.45], fov: 34, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.25,
          }}
        >
          <CarShowroomScene
            isDragging={isDragging}
            onDragChange={setIsDragging}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/CarConcept.glb";
const DRACO_PATH = "/draco/";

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
      size * 0.16,
      size / 2,
      size / 2,
      size * 0.44
    );
    grad.addColorStop(0, "rgba(251, 191, 36, 0.55)");
    grad.addColorStop(0.55, "rgba(251, 191, 36, 0.25)");
    grad.addColorStop(0.82, "rgba(251, 191, 36, 0.05)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function RealCarModel() {
  const { scene } = useGLTF(MODEL_PATH, DRACO_PATH);

  const preparedScene = useMemo(() => {
    const clone = scene.clone(true);
    const matCache = new Map<string, THREE.Material>();

    const getPreparedMaterial = (mat: THREE.Material) => {
      const cached = matCache.get(mat.uuid);
      if (cached) return cached;

      const m = mat.clone();
      const name = (m.name || "").toLowerCase();

      if (m instanceof THREE.MeshPhysicalMaterial || m instanceof THREE.MeshStandardMaterial) {
        if (name.includes("paint 1")) {
          // Deep metallic blue luxury paint
          m.color.set("#163e84");
          m.metalness = 0.88;
          m.roughness = 0.16;
          m.envMapIntensity = 2.2;
          if (m instanceof THREE.MeshPhysicalMaterial) {
            m.clearcoat = 1.0;
            m.clearcoatRoughness = 0.05;
          }
        } else if (name.includes("paint 2")) {
          m.color.set("#0b1830");
          m.metalness = 0.85;
          m.roughness = 0.22;
          m.envMapIntensity = 1.8;
        } else if (name.includes("interior 3")) {
          // Sleek dark slate interior trim
          m.color.set("#1e293b");
          m.roughness = 0.65;
        } else if (name.includes("brake")) {
          // Golden brake calipers
          m.color.set("#eab308");
          m.metalness = 0.7;
          m.roughness = 0.28;
        } else if (name.includes("headlight")) {
          m.emissive.set("#e0f2fe");
          m.emissiveIntensity = 3.5;
        } else if (name.includes("brakelight")) {
          m.emissive.set("#ef4444");
          m.emissiveIntensity = 2.6;
        } else if (name.includes("license")) {
          // Clean dark plate without sample logo texture
          m.map = null;
          m.color.set("#0a0f1a");
          m.metalness = 0.5;
          m.roughness = 0.35;
        } else if (name.includes("glass")) {
          m.envMapIntensity = 2.2;
        } else if (name.includes("rim")) {
          m.envMapIntensity = 2.0;
        }
        m.needsUpdate = true;
      }

      matCache.set(mat.uuid, m);
      return m;
    };

    clone.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = true;
      obj.receiveShadow = true;

      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((mat) => (mat ? getPreparedMaterial(mat) : mat));
      } else if (obj.material) {
        obj.material = getPreparedMaterial(obj.material);
      }
    });

    // Normalize scale & snap car bottom cleanly onto y = 0.00
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxHorizontal = Math.max(size.x, size.z, 1);
    const targetLength = 4.3;
    const scaleFactor = targetLength / maxHorizontal;

    clone.scale.setScalar(scaleFactor);
    clone.updateMatrixWorld(true);

    const scaledBox = new THREE.Box3().setFromObject(clone);
    const scaledCenter = new THREE.Vector3();
    scaledBox.getCenter(scaledCenter);

    clone.position.x -= scaledCenter.x;
    clone.position.z -= scaledCenter.z;
    clone.position.y -= scaledBox.min.y;

    return clone;
  }, [scene]);

  return <primitive object={preparedScene} />;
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
      {/* Bright Golden-Yellow Top Disc (Top surface at y = 0.00) */}
      <mesh position={[0, -0.045, 0]} receiveShadow>
        <cylinderGeometry args={[2.46, 2.54, 0.09, 96]} />
        <meshStandardMaterial
          color="#eab308"
          emissive="#ca8a04"
          emissiveIntensity={0.5}
          metalness={0.62}
          roughness={0.22}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Luminous Golden Rim Surface */}
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[2.18, 2.44, 96]} />
        <meshStandardMaterial
          color="#fde047"
          emissive="#fbbf24"
          emissiveIntensity={0.95}
          metalness={0.45}
          roughness={0.18}
        />
      </mesh>

      {/* Glowing Golden-Yellow Outer Neon Ring */}
      <mesh position={[0, 0.008, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.46, 0.038, 24, 120]} />
        <meshStandardMaterial
          color="#fef9c3"
          emissive="#fde047"
          emissiveIntensity={3.4}
          roughness={0.14}
        />
      </mesh>

      {/* Compact Radial Glow Pool (zero canvas edge clipping) */}
      <mesh position={[0, -0.088, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.5, 5.5]} />
        <meshBasicMaterial
          map={glowTexture}
          transparent
          opacity={0.75}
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
    if (size.width < 640) {
      // Mobile: keep exact existing framing unchanged
      if (aspect < 0.95) {
        camera.position.set(6.6, 3.25, 7.4);
      } else {
        camera.position.set(5.35, 2.65, 6.0);
      }
    } else if (size.width < 1024) {
      // Tablet / small laptop: larger car & full unclipped circular platform
      camera.position.set(4.35, 2.2, 4.9);
    } else {
      // Desktop: larger, bold car & full unclipped circular platform
      camera.position.set(4.15, 2.1, 4.65);
    }
    camera.lookAt(0, -0.08, 0);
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

  useFrame((_, delta) => {
    if (!carStageRef.current || isDragging) return;
    // Continuous clockwise 360-degree rotation around vertical axis: 1 full turn every 12 seconds
    const radiansPerSecond = (Math.PI * 2) / 12;
    carStageRef.current.rotation.y -= radiansPerSecond * Math.min(delta, 0.1);
  });

  return (
    <>
      <ResponsiveCamera />

      {/* Dark surroundings, bright spotlight onto car & yellow round platform */}
      <ambientLight intensity={0.45} color="#fffbeb" />
      <spotLight
        position={[0, 8.5, 4.5]}
        angle={0.44}
        penumbra={0.85}
        intensity={165}
        color="#ffffff"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <spotLight
        position={[-5.5, 5.5, -4]}
        angle={0.48}
        penumbra={0.9}
        intensity={95}
        color="#fde047"
      />
      <directionalLight position={[4.5, 3.5, 5.5]} intensity={1.9} color="#e0f2fe" />
      <directionalLight position={[-4.5, 3.0, 4.5]} intensity={1.6} color="#fef3c7" />
      <pointLight position={[0, 0.9, 0]} intensity={15} distance={6.5} color="#fde047" />

      {/* Studio Softbox Reflections */}
      <Environment resolution={128}>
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
          intensity={2.5}
          color="#facc15"
          position={[0, -1.2, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[5.5, 5.5, 1]}
        />
      </Environment>

      {/* Grounded Real 3D Car + Full Circular Golden Platform */}
      <group position={[0, -0.1, 0]}>
        <TurntablePlatform />
        <group ref={carStageRef} rotation={[0, -0.55, 0]}>
          <RealCarModel />
          <ContactShadows
            frames={1}
            position={[0, 0.005, 0]}
            opacity={0.8}
            scale={6.4}
            blur={1.7}
            far={1.6}
            resolution={256}
            color="#000000"
          />
        </group>
      </group>

      {/* Horizontal 360° Drag Orbit (Mouse + Mobile Touch) */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.85}
        target={[0, -0.08, 0]}
        minPolarAngle={Math.PI / 2.65}
        maxPolarAngle={Math.PI / 2.65}
        onStart={() => onDragChange(true)}
        onEnd={() => onDragChange(false)}
      />
    </>
  );
}

useGLTF.preload(MODEL_PATH, DRACO_PATH);

export function HeroCar3D() {
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isDragging) return;
    const stopDrag = () => setIsDragging(false);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
    window.addEventListener("blur", stopDrag);
    return () => {
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
      window.removeEventListener("blur", stopDrag);
    };
  }, [isDragging]);

  return (
    <div
      className={`relative w-full h-[300px] sm:h-[450px] md:h-[490px] lg:h-[540px] xl:h-[580px] select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
    >
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-44 w-72 rounded-full border border-amber-400/35 bg-amber-500/10 blur-md animate-pulse" />
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [4.15, 2.1, 4.65], fov: 36, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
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

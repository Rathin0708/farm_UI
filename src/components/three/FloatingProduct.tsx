"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  RoundedBox,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/useMediaQuery";

/** Mouse-reactive rotation for premium interactivity */
function usePointerTilt(intensity = 0.3) {
  const groupRef = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    const { pointer } = state;
    target.current.x = pointer.y * intensity;
    target.current.y = pointer.x * intensity;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      target.current.x,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      target.current.y + state.clock.elapsedTime * 0.25,
      0.05
    );
  });

  return groupRef;
}

/** CropTab™ tablet — rounded box with transmission glass material */
function CropTabTablet() {
  const groupRef = usePointerTilt(0.35);

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.8}>
        <RoundedBox args={[1.4, 2.4, 0.35]} radius={0.12} smoothness={8}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={256}
            transmission={0.92}
            thickness={0.5}
            roughness={0.15}
            ior={1.5}
            chromaticAberration={0.04}
            anisotropy={0.3}
            distortion={0.1}
            distortionScale={0.2}
            temporalDistortion={0.1}
            color="#C4A574"
            attenuationColor="#5C7A6B"
            attenuationDistance={2}
          />
        </RoundedBox>
      </Float>
    </group>
  );
}

/** Inner carbon capsule core visible through the tablet */
function CarbonCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.5;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <capsuleGeometry args={[0.18, 0.6, 8, 16]} />
      <meshStandardMaterial
        color="#D4A853"
        emissive="#D4A853"
        emissiveIntensity={0.4}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

/** Ambient glow sphere behind product */
function GlowHalo() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const scale = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
    ref.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={ref} position={[0, 0, -1.5]}>
      <sphereGeometry args={[2.8, 32, 32]} />
      <meshBasicMaterial
        color="#5C7A6B"
        transparent
        opacity={0.06}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

/** Multiple orbital rings for depth */
function OrbitRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.12;
      ring1.current.rotation.x = Math.PI / 2.8;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.08;
      ring2.current.rotation.x = Math.PI / 4;
    }
  });

  return (
    <>
      <mesh ref={ring1}>
        <torusGeometry args={[3, 0.015, 8, 120]} />
        <meshStandardMaterial
          color="#D4A853"
          emissive="#D4A853"
          emissiveIntensity={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[3.5, 0.008, 8, 120]} />
        <meshStandardMaterial
          color="#5C7A6B"
          emissive="#5C7A6B"
          emissiveIntensity={0.3}
          transparent
          opacity={0.3}
        />
      </mesh>
    </>
  );
}

function Scene({ reducedQuality }: { reducedQuality?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} />
      <pointLight position={[-4, 2, 4]} intensity={1} color="#5C7A6B" />
      <pointLight position={[4, -3, -2]} intensity={0.6} color="#D4A853" />
      <spotLight
        position={[0, 5, 2]}
        angle={0.4}
        penumbra={1}
        intensity={0.8}
        color="#E8C47A"
      />
      <GlowHalo />
      <CropTabTablet />
      <CarbonCore />
      <OrbitRings />
      {!reducedQuality && <Environment preset="city" />}
    </>
  );
}

interface FloatingProductProps {
  className?: string;
}

/**
 * Premium 3D CropTab render — glass tablet, carbon core, mouse-reactive tilt.
 */
export function FloatingProduct({ className }: FloatingProductProps) {
  const isMobile = useIsMobile();
  const dpr = useMemo(
    () => (isMobile ? 1 : ([1, 1.75] as [number, number])),
    [isMobile]
  );

  return (
    <div className={className}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 7], fov: 40 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene reducedQuality={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}

'use client';

import { Component, Suspense, useRef, useEffect, useState, type ErrorInfo, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  Float,
  MeshReflectorMaterial,
  Box,
  Sphere,
  Cylinder,
  Torus,
} from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// Brand colors sampled from visiting card
const BRAND_GREEN = '#2c6040';
const BRAND_GREEN_DARK = '#183825';
const BRAND_GOLD = '#e9c43f';
const BRAND_CHARCOAL = '#4b504c';

// ─── Animated Ceiling Light ──────────────────────────────────
function CeilingLight({
  position,
  color = BRAND_GOLD,
  intensity = 2,
  flickerSpeed = 0,
}: {
  position: [number, number, number];
  color?: string;
  intensity?: number;
  flickerSpeed?: number;
}) {
  const lightRef = useRef<THREE.PointLight>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    time.current += delta;
    if (flickerSpeed > 0) {
      const flicker = Math.sin(time.current * flickerSpeed) * 0.25 + 0.75;
      lightRef.current.intensity = intensity * flicker;
    }
  });

  return (
    <group position={position}>
      {/* Fixture */}
      <Cylinder args={[0.08, 0.12, 0.3, 12]} position={[0, 0.15, 0]}>
        <meshStandardMaterial color={BRAND_GREEN_DARK} metalness={0.6} roughness={0.25} />
      </Cylinder>
      {/* Bulb glow */}
      <Sphere args={[0.065, 12, 12]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.2}
        />
      </Sphere>
      {/* Light source */}
      <pointLight ref={lightRef} color={color} intensity={intensity} distance={10} />
    </group>
  );
}

// ─── LED Panel ───────────────────────────────────────────────
function LEDPanel({
  position,
  size = [1.2, 0.05, 0.6],
}: {
  position: [number, number, number];
  size?: [number, number, number];
}) {
  const panelRef = useRef<THREE.Mesh>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (panelRef.current) {
      const mat = panelRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.2 + Math.sin(time.current * 0.5) * 0.15;
    }
  });

  return (
    <group position={position}>
      <Box args={size}>
        <meshStandardMaterial color={BRAND_GREEN} metalness={0.35} roughness={0.4} />
      </Box>
      <Box ref={panelRef} args={[size[0] - 0.06, 0.015, size[2] - 0.06]} position={[0, -0.025, 0]}>
        <meshStandardMaterial
          color="#fffdf2"
          emissive={BRAND_GOLD}
          emissiveIntensity={1.2}
        />
      </Box>
    </group>
  );
}

// ─── MCB Box ─────────────────────────────────────────────────
function MCBBox({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.45}>
      <group ref={groupRef} position={position}>
        {/* Main enclosure */}
        <Box args={[0.65, 0.92, 0.16]}>
          <meshStandardMaterial color={BRAND_GREEN} metalness={0.3} roughness={0.4} />
        </Box>
        {/* Inner recess */}
        <Box args={[0.52, 0.72, 0.04]} position={[0, 0, 0.08]}>
          <meshStandardMaterial color="#f4f7f5" metalness={0.1} roughness={0.6} />
        </Box>
        {/* MCB switches */}
        {[-1, 0, 1].map((x) => (
          <group key={x} position={[x * 0.14, 0, 0.1]}>
            <Box args={[0.09, 0.32, 0.05]}>
              <meshStandardMaterial color={BRAND_CHARCOAL} metalness={0.25} roughness={0.45} />
            </Box>
            <Box args={[0.055, 0.1, 0.045]} position={[0, 0.05, 0.045]}>
              <meshStandardMaterial
                color={BRAND_GOLD}
                emissive={BRAND_GOLD}
                emissiveIntensity={0.55}
              />
            </Box>
          </group>
        ))}
      </group>
    </Float>
  );
}

// ─── Cable Spool ─────────────────────────────────────────────
function CableSpool({ position, color = BRAND_GREEN }: { position: [number, number, number]; color?: string }) {
  const spoolRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (spoolRef.current) {
      spoolRef.current.rotation.z += delta * 0.35;
    }
  });

  return (
    <Float speed={1} floatIntensity={0.28}>
      <group ref={spoolRef} position={position} rotation={[Math.PI / 2, 0, 0]}>
        <Cylinder args={[0.3, 0.3, 0.1, 20]}>
          <meshStandardMaterial color={BRAND_GREEN_DARK} metalness={0.4} roughness={0.4} />
        </Cylinder>
        {/* Cable coils */}
        {[0, 1, 2, 3, 4].map((i) => (
          <Torus
            key={i}
            args={[0.22 + i * 0.015, 0.013, 8, 32]}
            position={[0, 0, 0.005 * i]}
          >
            <meshStandardMaterial color={color} metalness={0.25} roughness={0.45} />
          </Torus>
        ))}
        {/* Side flanges */}
        <Cylinder args={[0.35, 0.35, 0.03, 24]} position={[0, 0, 0.065]}>
          <meshStandardMaterial color="#d7e1da" metalness={0.55} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[0.35, 0.35, 0.03, 24]} position={[0, 0, -0.065]}>
          <meshStandardMaterial color="#d7e1da" metalness={0.55} roughness={0.3} />
        </Cylinder>
      </group>
    </Float>
  );
}

// ─── Electrical Switch ───────────────────────────────────────
function SwitchPanel({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.38}>
      <group position={position}>
        <Box args={[0.42, 0.52, 0.06]}>
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.35} />
        </Box>
        <Box args={[0.44, 0.03, 0.07]} position={[0, 0.25, 0]}>
          <meshStandardMaterial color={BRAND_GREEN} metalness={0.3} roughness={0.4} />
        </Box>
        {[[-0.1, 0.1], [0.1, 0.1], [-0.1, -0.1], [0.1, -0.1]].map(([x, y], i) => (
          <Box key={i} args={[0.1, 0.12, 0.04]} position={[x, y, 0.045]}>
            <meshStandardMaterial
              color={i < 2 ? BRAND_GOLD : BRAND_GREEN}
              emissive={i < 2 ? BRAND_GOLD : '#000000'}
              emissiveIntensity={i < 2 ? 0.5 : 0}
              roughness={0.35}
            />
          </Box>
        ))}
      </group>
    </Float>
  );
}

// ─── Motor Display ───────────────────────────────────────────
function IndustrialMotor({ position }: { position: [number, number, number] }) {
  const motorRef = useRef<THREE.Group>(null);
  const shaftRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (shaftRef.current) {
      shaftRef.current.rotation.z += delta * 2.6;
    }
  });

  return (
    <Float speed={0.9} floatIntensity={0.3}>
      <group ref={motorRef} position={position}>
        {/* Motor body */}
        <Cylinder args={[0.25, 0.25, 0.5, 20]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color={BRAND_GREEN} metalness={0.55} roughness={0.3} />
        </Cylinder>
        {/* Cooling fins */}
        {[-3, -1, 1, 3].map((x) => (
          <Box key={x} args={[0.022, 0.58, 0.58]} position={[x * 0.055, 0, 0]}>
            <meshStandardMaterial color={BRAND_GREEN_DARK} metalness={0.5} roughness={0.35} />
          </Box>
        ))}
        {/* Shaft */}
        <mesh ref={shaftRef} position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.22, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Terminal box */}
        <Box args={[0.16, 0.14, 0.12]} position={[0, 0.29, 0]}>
          <meshStandardMaterial color={BRAND_GOLD} metalness={0.35} roughness={0.35} />
        </Box>
      </group>
    </Float>
  );
}

// ─── Showroom Floor & Walls (Crisp Architectural Card Theme) ──
function ShowroomEnvironment() {
  return (
    <group>
      {/* Reflective Light Architectural Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[34, 34]} />
        <MeshReflectorMaterial
          blur={[320, 90]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={14}
          roughness={0.85}
          depthScale={0.8}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#e4ede7"
          metalness={0.18}
          mirror={0}
        />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2, -8]}>
        <planeGeometry args={[34, 12]} />
        <meshStandardMaterial color="#f2f6f3" metalness={0.05} roughness={0.9} />
      </mesh>

      {/* Side wall */}
      <mesh position={[-8, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[18, 12]} />
        <meshStandardMaterial color="#ebf1ed" metalness={0.05} roughness={0.9} />
      </mesh>

      {/* Subtle architectural floor grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.49, 0]}>
        <planeGeometry args={[30, 30, 16, 16]} />
        <meshStandardMaterial
          color={BRAND_GREEN}
          transparent
          opacity={0.08}
          wireframe
        />
      </mesh>
    </group>
  );
}

// ─── Prakash Architectural Accent Panel ──────────────────────
function PrakashAccentPanel() {
  const signRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (signRef.current) {
      signRef.current.position.y = 0.65 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <group ref={signRef} position={[2.2, 0.65, -5.8]}>
      {/* Forest green architectural board */}
      <Box args={[4.4, 1.0, 0.12]}>
        <meshStandardMaterial color={BRAND_GREEN} metalness={0.25} roughness={0.4} />
      </Box>
      {/* Golden accent strips matching card */}
      <Box args={[4.4, 0.06, 0.14]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color={BRAND_GOLD} emissive={BRAND_GOLD} emissiveIntensity={0.6} />
      </Box>
      <Box args={[4.4, 0.06, 0.14]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color={BRAND_GOLD} emissive={BRAND_GOLD} emissiveIntensity={0.6} />
      </Box>
      {/* Soft warm accent light */}
      <pointLight color={BRAND_GOLD} intensity={1.5} distance={7} position={[0, 0, 1]} />
    </group>
  );
}

// ─── Camera Rig ──────────────────────────────────────────────
function CameraRig({ mouse }: { mouse: React.MutableRefObject<[number, number]> }) {
  const { camera } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0.5, 5.2));

  useFrame((_, delta) => {
    const [mx, my] = mouse.current;
    targetRef.current.x = THREE.MathUtils.lerp(targetRef.current.x, mx * 1.1, 0.05);
    targetRef.current.y = THREE.MathUtils.lerp(targetRef.current.y, 0.5 + my * 0.4, 0.05);
    camera.position.lerp(targetRef.current, Math.min(delta * 2, 0.1));
    camera.lookAt(0.6, 0.3, 0);
  });

  return null;
}

// ─── Main Scene ──────────────────────────────────────────────
function ShowroomScene({ mouse }: { mouse: React.MutableRefObject<[number, number]> }) {
  return (
    <>
      <color attach="background" args={['#eef3f0']} />
      <fog attach="fog" args={['#eef3f0', 10, 26]} />

      {/* Crisp daylight architectural lighting */}
      <ambientLight intensity={0.75} color="#ffffff" />
      <directionalLight position={[6, 8, 6]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-6, 4, 2]} intensity={0.45} color="#dce8df" />

      {/* Procedural Environment (no runtime remote HDR fetches) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.7}>
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#ffffff"
          position={[0, 8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[22, 22, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color={BRAND_GOLD}
          position={[-3, 5, -2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 1.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color={BRAND_GOLD}
          position={[3, 5, -2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 1.5, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.2}
          color="#d7e8dc"
          position={[-8, 3, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={6}
        />
        <Lightformer
          form="rect"
          intensity={1.0}
          color="#f4f7f5"
          position={[8, 3, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[14, 8, 1]}
        />
      </Environment>

      {/* Main showroom lights */}
      <CeilingLight position={[-1, 3.6, -4]} intensity={1.8} />
      <CeilingLight position={[2, 3.6, -4]} intensity={1.8} />
      <CeilingLight position={[4.5, 3.6, -3]} intensity={1.8} />
      <CeilingLight position={[1.5, 3.6, 0]} intensity={1.6} flickerSpeed={2.2} />
      <CeilingLight position={[4.2, 3.6, 0]} intensity={1.6} />

      {/* LED Panels on ceiling */}
      <LEDPanel position={[0.2, 3.9, -2.5]} />
      <LEDPanel position={[3.2, 3.9, -2.5]} />
      <LEDPanel position={[1.8, 3.9, 1]} size={[1.5, 0.05, 0.55]} />

      {/* Showroom Environment */}
      <ShowroomEnvironment />

      {/* Prakash Brand Accent Panel */}
      <PrakashAccentPanel />

      {/* Product Displays positioned gracefully on the right side */}
      <MCBBox position={[1.1, -0.35, -2.8]} />
      <MCBBox position={[4.1, -0.25, -2.4]} />

      <CableSpool position={[1.8, -0.75, -0.8]} color={BRAND_GREEN} />
      <CableSpool position={[2.4, -0.75, -1.4]} color={BRAND_GOLD} />
      <CableSpool position={[1.1, -0.75, -0.4]} color={BRAND_CHARCOAL} />

      <SwitchPanel position={[3.1, 0.35, -1.6]} />
      <SwitchPanel position={[3.7, 0.15, -0.7]} />

      <IndustrialMotor position={[2.6, -0.45, 0.9]} />

      {/* Camera Control */}
      <CameraRig mouse={mouse} />
    </>
  );
}

// ─── Loading Fallback ────────────────────────────────────────
function ShowroomFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#f4f7f5] to-[#e4ede7]">
      <div className="text-center px-4">
        <div className="w-14 h-14 border-2 border-[#2c6040]/20 border-t-[#2c6040] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#4b504c] text-sm font-medium">Loading 3D Showroom…</p>
      </div>
    </div>
  );
}

// ─── Static Fallback Background ─────────────────────────────
function StaticShowroomBackground() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f4f7f5] to-[#e3ece6]">
      <div className="absolute inset-0 grid-overlay opacity-70" />
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="w-72 h-72 border border-[#2c6040]/15 rounded-full"
        />
      </div>
    </div>
  );
}

// ─── Canvas Error Boundary ───────────────────────────────────
class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D Showroom error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// ─── Hero3DShowroom (exported) ────────────────────────────────
export default function Hero3DShowroom() {
  const mouse = useRef<[number, number]>([0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!ctx) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
    setLoaded(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouse.current = [
      ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      -((e.clientY - rect.top) / rect.height - 0.5) * 2,
    ];
  };

  if (!loaded) return <ShowroomFallback />;

  if (!webglSupported) return <StaticShowroomBackground />;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      onMouseMove={handleMouseMove}
    >
      <CanvasErrorBoundary fallback={<StaticShowroomBackground />}>
        <Canvas
          camera={{ position: [0, 0.5, 5.2], fov: 58, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          shadows
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <ShowroomScene mouse={mouse} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}

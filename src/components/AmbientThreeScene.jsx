import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField({ count = 420 }) {
  const ref = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 16;
      arr[i3 + 1] = (Math.random() - 0.5) * 10;
      arr[i3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.025;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      state.pointer.y * 0.08,
      0.03
    );
    ref.current.rotation.z = THREE.MathUtils.lerp(
      ref.current.rotation.z,
      -state.pointer.x * 0.06,
      0.03
    );
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#7dd3fc"
        size={0.032}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
}

function GeometricAccents() {
  const icoRef = useRef(null);
  const torusRef = useRef(null);

  useFrame((state, delta) => {
    if (icoRef.current) {
      icoRef.current.rotation.x += delta * 0.08;
      icoRef.current.rotation.y += delta * 0.11;
      icoRef.current.position.x = THREE.MathUtils.lerp(
        icoRef.current.position.x,
        3.4 + state.pointer.x * 0.35,
        0.04
      );
      icoRef.current.position.y = THREE.MathUtils.lerp(
        icoRef.current.position.y,
        0.9 + state.pointer.y * 0.25,
        0.04
      );
    }
    if (torusRef.current) {
      torusRef.current.rotation.x -= delta * 0.07;
      torusRef.current.rotation.z += delta * 0.09;
    }
  });

  return (
    <>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh ref={icoRef} position={[3.4, 0.9, -2.5]} scale={1.15}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </Float>

      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.4}>
        <mesh ref={torusRef} position={[-3.6, -1.2, -3.2]} scale={1.0}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.3}
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      </Float>
    </>
  );
}

export default function AmbientThreeScene({ isMobile }) {
  const particleCount = isMobile ? 160 : 420;

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 4]} intensity={0.7} color="#93c5fd" />
      <pointLight position={[-4, -3, 2]} intensity={0.5} color="#a78bfa" />
      <ParticleField count={particleCount} />
      {!isMobile && <GeometricAccents />}
    </Canvas>
  );
}

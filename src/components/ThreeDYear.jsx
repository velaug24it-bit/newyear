import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createDigitGeometry(digit) {
  const shape = new THREE.Shape();

  if (digit === '2') {
    shape.moveTo(-0.42, -0.72);
    shape.lineTo(0.42, -0.72);
    shape.lineTo(0.42, -0.52);
    shape.lineTo(-0.14, -0.52);
    shape.bezierCurveTo(0.12, -0.2, 0.4, 0.05, 0.4, 0.34);
    shape.bezierCurveTo(0.4, 0.62, 0.2, 0.74, 0.0, 0.74);
    shape.bezierCurveTo(-0.24, 0.74, -0.4, 0.56, -0.4, 0.34);
    shape.lineTo(-0.2, 0.34);
    shape.bezierCurveTo(-0.2, 0.48, -0.1, 0.56, 0.0, 0.56);
    shape.bezierCurveTo(0.12, 0.56, 0.2, 0.48, 0.2, 0.34);
    shape.bezierCurveTo(0.2, 0.12, -0.05, -0.08, -0.42, -0.54);
    shape.closePath();
  } else if (digit === '0') {
    shape.absellipse(0, 0, 0.44, 0.73, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path();
    hole.absellipse(0, 0, 0.22, 0.5, 0, Math.PI * 2, true, 0);
    shape.holes.push(hole);
  } else if (digit === '7') {
    shape.moveTo(-0.42, 0.72);
    shape.lineTo(0.42, 0.72);
    shape.lineTo(0.42, 0.56);
    shape.bezierCurveTo(0.24, 0.2, 0.06, -0.25, -0.04, -0.72);
    shape.lineTo(-0.26, -0.72);
    shape.bezierCurveTo(-0.14, -0.2, 0.02, 0.22, 0.17, 0.52);
    shape.lineTo(-0.42, 0.52);
    shape.closePath();
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.038,
    bevelOffset: 0,
    bevelSegments: 5,
    curveSegments: 28,
  });

  geometry.center();
  return geometry;
}

function GoldYearMesh({ scale = 1, reducedMotion = false, celebratory = false }) {
  const groupRef = useRef();
  const ringRef = useRef();

  const geometries = useMemo(() => {
    return {
      two: createDigitGeometry('2'),
      zero: createDigitGeometry('0'),
      seven: createDigitGeometry('7'),
    };
  }, []);

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D6AD60'),
        emissive: new THREE.Color('#4a320d'),
        emissiveIntensity: celebratory ? 0.55 : 0.28,
        metalness: 0.92,
        roughness: 0.16,
        envMapIntensity: 1.75,
      }),
    [celebratory]
  );

  const champagneTrimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#F5E5BE'),
        emissive: new THREE.Color('#D6AD60'),
        emissiveIntensity: 0.25,
        metalness: 0.95,
        roughness: 0.12,
      }),
    []
  );

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const pointerX = state.pointer.x * 0.25;
    const pointerY = state.pointer.y * 0.12;

    groupRef.current.rotation.y =
      Math.sin(t * 0.45) * 0.22 + pointerX;
    groupRef.current.rotation.x =
      Math.cos(t * 0.35) * 0.06 - pointerY;

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.4) * 0.12;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group ref={groupRef} scale={scale}>
        {/* 2 0 2 7 */}
        <mesh
          geometry={geometries.two}
          material={goldMaterial}
          position={[-1.62, 0, 0]}
          castShadow
        />
        <mesh
          geometry={geometries.zero}
          material={goldMaterial}
          position={[-0.54, 0, 0.06]}
          castShadow
        />
        <mesh
          geometry={geometries.two}
          material={goldMaterial}
          position={[0.54, 0, 0]}
          castShadow
        />
        <mesh
          geometry={geometries.seven}
          material={goldMaterial}
          position={[1.62, 0, 0.06]}
          castShadow
        />

        {/* Orbital celestial golden ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.15, 0]}>
          <torusGeometry args={[2.55, 0.018, 16, 120]} />
          <primitive object={champagneTrimMaterial} attach="material" />
        </mesh>
      </group>
    </Float>
  );
}

export default function ThreeDYear({
  className = 'h-[260px] sm:h-[320px] md:h-[360px] w-full',
  scale = 1,
  isMobile = false,
  reducedMotion = false,
  celebratory = false,
}) {
  const effectiveScale = isMobile ? scale * 0.72 : scale;

  return (
    <div className={className} aria-label="3D Golden 2027 Sculpture">
      <Canvas
        camera={{ position: [0, 0.15, 5.4], fov: 42 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} color="#A7C7E7" />
        <directionalLight
          position={[4, 5, 6]}
          intensity={2.4}
          color="#F5E5BE"
        />
        <directionalLight
          position={[-5, -3, 4]}
          intensity={1.1}
          color="#A7C7E7"
        />
        <pointLight
          position={[0, 0.4, 3.2]}
          intensity={celebratory ? 4.2 : 2.6}
          distance={12}
          color="#D6AD60"
        />

        {/* Procedural Studio Reflection Environment (zero external network fetches) */}
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#F5E5BE"
              scale={[8, 3, 1]}
              position={[0, 4, 4]}
            />
            <Lightformer
              form="circle"
              intensity={2.5}
              color="#D6AD60"
              scale={4}
              position={[-5, 1, 2]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#A7C7E7"
              scale={[6, 4, 1]}
              position={[5, -2, 3]}
            />
          </group>
        </Environment>

        <GoldYearMesh
          scale={effectiveScale}
          reducedMotion={reducedMotion}
          celebratory={celebratory}
        />

        <Sparkles
          count={isMobile ? 28 : celebratory ? 95 : 55}
          scale={[6.5, 3.2, 2.5]}
          size={celebratory ? 3.2 : 2.1}
          speed={reducedMotion ? 0 : 0.45}
          color="#F5E5BE"
          opacity={0.85}
        />
      </Canvas>
    </div>
  );
}

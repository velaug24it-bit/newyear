import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PALETTE = [
  new THREE.Color('#D6AD60'),
  new THREE.Color('#F5E5BE'),
  new THREE.Color('#FFFFFF'),
  new THREE.Color('#A7C7E7'),
  new THREE.Color('#FFD98E'),
];

function FireworkBursts({ countPerBurst = 72, burstSlots = 5, reducedMotion = false }) {
  const totalPoints = countPerBurst * burstSlots;
  const pointsRef = useRef();

  const stateRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(totalPoints * 3);
    const col = new Float32Array(totalPoints * 3);
    const vel = new Float32Array(totalPoints * 3);
    const life = new Float32Array(burstSlots);
    const maxLife = new Float32Array(burstSlots);
    const burstColors = new Array(burstSlots);

    const initBurst = (slot, stagger = false) => {
      const originX = (Math.random() - 0.5) * 9.5;
      const originY = (Math.random() - 0.2) * 3.8;
      const originZ = (Math.random() - 0.5) * 3.5;
      const mainColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      burstColors[slot] = mainColor;
      maxLife[slot] = 1.9 + Math.random() * 0.9;
      life[slot] = stagger ? Math.random() * maxLife[slot] : 0;

      for (let i = 0; i < countPerBurst; i++) {
        const idx = slot * countPerBurst + i;
        const i3 = idx * 3;
        pos[i3] = originX;
        pos[i3 + 1] = originY;
        pos[i3 + 2] = originZ;

        // Spherical burst distribution
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 1.8 + Math.random() * 2.6;

        vel[i3] = Math.sin(phi) * Math.cos(theta) * speed;
        vel[i3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
        vel[i3 + 2] = Math.cos(phi) * speed;

        const c = Math.random() > 0.3 ? mainColor : PALETTE[1];
        col[i3] = c.r;
        col[i3 + 1] = c.g;
        col[i3 + 2] = c.b;
      }
    };

    for (let s = 0; s < burstSlots; s++) {
      initBurst(s, true);
    }

    stateRef.current = { pos, col, vel, life, maxLife, initBurst };
    return { positions: pos, colors: col };
  }, [countPerBurst, burstSlots, totalPoints]);

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion || !stateRef.current) return;
    const dt = Math.min(delta, 0.05);
    const { pos, col, vel, life, maxLife, initBurst } = stateRef.current;

    for (let s = 0; s < burstSlots; s++) {
      life[s] += dt;
      if (life[s] >= maxLife[s]) {
        initBurst(s, false);
        continue;
      }

      const progress = life[s] / maxLife[s];
      const fade = Math.max(0, 1 - progress * progress);

      for (let i = 0; i < countPerBurst; i++) {
        const idx = s * countPerBurst + i;
        const i3 = idx * 3;

        vel[i3] *= 0.982;
        vel[i3 + 1] = vel[i3 + 1] * 0.982 - 1.45 * dt;
        vel[i3 + 2] *= 0.982;

        pos[i3] += vel[i3] * dt;
        pos[i3 + 1] += vel[i3 + 1] * dt;
        pos[i3 + 2] += vel[i3 + 2] * dt;

        // Dim vertex colors over burst lifetime
        col[i3] *= 0.992 + fade * 0.008;
        col[i3 + 1] *= 0.992 + fade * 0.008;
        col[i3 + 2] *= 0.992 + fade * 0.008;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.geometry.attributes.color.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={totalPoints}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={totalPoints}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        vertexColors
        transparent
        opacity={0.92}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Confetti3D({ count = 90, reducedMotion = false }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 14,
      y: (Math.random() - 0.5) * 9,
      z: (Math.random() - 0.5) * 5,
      vy: 0.45 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.35,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      vrx: (Math.random() - 0.5) * 2.2,
      vry: (Math.random() - 0.5) * 2.2,
      scale: 0.05 + Math.random() * 0.06,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    }));
  }, [count]);

  useFrame((state, delta) => {
    if (!meshRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    particles.forEach((p, i) => {
      p.y -= p.vy * dt;
      p.x += (p.vx + Math.sin(t + i) * 0.15) * dt;
      p.rx += p.vrx * dt;
      p.ry += p.vry * dt;

      if (p.y < -5) {
        p.y = 5;
        p.x = (Math.random() - 0.5) * 14;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, 0);
      dummy.scale.set(p.scale, p.scale * 0.55, p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, p.color);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial side={THREE.DoubleSide} transparent opacity={0.85} />
    </instancedMesh>
  );
}

export default function ThreeFireworks({
  active = true,
  withConfetti = true,
  isMobile = false,
  reducedMotion = false,
}) {
  if (!active || reducedMotion) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <FireworkBursts
          countPerBurst={isMobile ? 42 : 76}
          burstSlots={isMobile ? 4 : 6}
          reducedMotion={reducedMotion}
        />
        {withConfetti && (
          <Confetti3D
            count={isMobile ? 45 : 95}
            reducedMotion={reducedMotion}
          />
        )}
      </Canvas>
    </div>
  );
}

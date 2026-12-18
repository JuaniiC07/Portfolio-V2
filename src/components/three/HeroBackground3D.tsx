import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_COUNT = 250;

const Particles: React.FC = () => {
  const ref = useRef<THREE.Points>(null!);
  const targetRotation = useRef({ x: 0, y: 0 });

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const radius = 2.5 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = radius * Math.cos(phi);
      
      // Color verde neón con variación sutil
      col[i3] = 0.0;
      col[i3 + 1] = 0.86 + Math.random() * 0.14;
      col[i3 + 2] = 0.51;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    
    const { x, y } = state.mouse;
    
    // Suavizar el movimiento hacia la posición del cursor (Lerp)
    targetRotation.current.x = THREE.MathUtils.lerp(targetRotation.current.x, y * 0.5, 0.05);
    targetRotation.current.y = THREE.MathUtils.lerp(targetRotation.current.y, x * 0.5, 0.05);
    
    ref.current.rotation.x = targetRotation.current.x + state.clock.getElapsedTime() * 0.05;
    ref.current.rotation.y = targetRotation.current.y + state.clock.getElapsedTime() * 0.08;
  });

  return (
    <Points ref={ref} positions={positions} colors={colors}>
      <PointMaterial 
        size={0.06} 
        sizeAttenuation={true}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

export const HeroBackground3D: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas 
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <Particles />
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  );
};

export default HeroBackground3D;
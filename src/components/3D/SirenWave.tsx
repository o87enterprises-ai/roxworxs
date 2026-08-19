import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function SirenWave({ visible = false }) {
  const meshRef = useRef<any>(null);   // <-- fixed

  useFrame(({ clock }) => {
    if (meshRef.current && visible) {
      const scale = 1 + Math.sin(clock.elapsedTime * 2) * 0.2;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  if (!visible) return null;

  return (
    <mesh ref={meshRef} position={[-2, 0.5, -2]}>
      <torusGeometry args={[0.5, 0.05, 16, 32]} />
      <meshStandardMaterial color="#FF4444" emissive="#FF4444" emissiveIntensity={0.5} transparent opacity={0.8} />
    </mesh>
  );
}
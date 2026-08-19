import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Compass() {
  const meshRef = useRef<any>(null);   // <-- fixed

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.elapsedTime * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, 0, -3]}>
      <ringGeometry args={[0.2, 0.3, 32]} />
      <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} transparent opacity={0.6} />
    </mesh>
  );
}
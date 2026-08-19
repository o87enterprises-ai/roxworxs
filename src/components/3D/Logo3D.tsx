import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';  // <-- import texture loader

export default function Logo3D() {
  const meshRef = useRef<any>(null);  // <-- fixed
  const texture = useTexture('/images/rox_logo.png'); // load the image

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.position.y = 0.1 + Math.sin(clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[2.5, 2.5]} />  {/* same scale as before */}
      <meshStandardMaterial
        map={texture}
        transparent
        toneMapped={false}
        emissive="#FFD700"          // gold emissive glow
        emissiveIntensity={0.8}
        side={2}                    // DoubleSide to see from any angle (optional)
      />
    </mesh>
  );
}
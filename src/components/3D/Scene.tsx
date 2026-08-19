import { Canvas } from '@react-three/fiber';
import Logo3D from './Logo3D';
import Compass from './Compass';
import SirenWave from './SirenWave';

const Scene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} style={{ width: '100vw', height: '100vh', background: '#0a0a0a' }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
      <pointLight position={[0, 5, 5]} intensity={1.0} color="#FFD700" />
      
      <gridHelper args={[30, 30, '#FFD700', '#333']} position={[0, -1.5, 0]} />
      
      <Logo3D />
      <Compass />
      <SirenWave visible={false} />
      
      <fog attach="fog" args={['#0a0a0a', 10, 30]} />
    </Canvas>
  );
};

export default Scene;

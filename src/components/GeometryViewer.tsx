import { Canvas } from '@react-three/fiber';
import { OrbitControls, Edges, ContactShadows } from '@react-three/drei';

export default function GeometryViewer({ topicId }: { topicId?: string }) {
  
  const renderGeometry = () => {
    switch (topicId) {
      case 'revolution':
        return (
          <mesh>
            <cylinderGeometry args={[1.5, 1.5, 3, 32]} />
            <meshStandardMaterial color="#60a5fa" transparent opacity={0.6} />
            <Edges scale={1} threshold={15} color="#1e3a8a" />
          </mesh>
        );
      case 'polyhedra':
        return (
          <mesh>
            <boxGeometry args={[2.5, 2.5, 2.5]} />
            <meshStandardMaterial color="#34d399" transparent opacity={0.6} />
            <Edges scale={1} threshold={15} color="#064e3b" />
          </mesh>
        );
      case 'liquid':
        return (
          <mesh>
            <coneGeometry args={[1.5, 3, 32]} />
            <meshStandardMaterial color="#a78bfa" transparent opacity={0.6} />
            <Edges scale={1} threshold={15} color="#4c1d95" />
          </mesh>
        );
      case 'ratios':
        return (
          <group>
            <mesh position={[-2.5, 0, 0]}>
              <boxGeometry args={[1.8, 1.8, 1.8]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>

            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.9, 0.9, 2, 32]} />
              <meshStandardMaterial color="#60a5fa" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#1e3a8a" />
            </mesh>
            
            <mesh position={[2.5, -0.33, 0]}>
              <coneGeometry args={[0.9, 2, 32]} />
              <meshStandardMaterial color="#a78bfa" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#4c1d95" />
            </mesh>
          </group>
        );
      default:
        return (
          <mesh>
            <cylinderGeometry args={[1.5, 1.5, 3, 32]} />
            <meshStandardMaterial color="#60a5fa" transparent opacity={0.6} />
            <Edges scale={1} threshold={15} color="#1e3a8a" />
          </mesh>
        );
    }
  };

  return (
    <div className="w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-gray-200">
      <Canvas camera={{ position: [7, 7, 7], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        
        {renderGeometry()}

        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={15} />
      </Canvas>
    </div>
  );
}
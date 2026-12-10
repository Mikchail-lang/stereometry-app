import { Canvas } from '@react-three/fiber';
import { OrbitControls, Edges, ContactShadows, Line, Text } from '@react-three/drei';

export default function GeometryViewer({ shapeId, highlight }: { shapeId?: string; highlight?: string | null }) {
  const renderGeometry = () => {
    switch (shapeId) {
      case 'cylinder':
        return (
          <group>
            <mesh>
              <cylinderGeometry args={[1.5, 1.5, 3, 32]} />
              <meshStandardMaterial color="#60a5fa" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#1e3a8a" />
            </mesh>
            <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
            <Line points={[[0, -1.5, 0], [1.5, -1.5, 0]]} color="orange" lineWidth={3} visible={highlight === 'radius'} />
          </group>
        );
      case 'sphere':
        return (
          <group>
            <mesh>
              <sphereGeometry args={[1.6, 32, 32]} />
              <meshStandardMaterial color="#f472b6" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#831843" />
            </mesh>
            <Line points={[[0, 0, 0], [1.6, 0, 0]]} color="orange" lineWidth={3} visible={highlight === 'radius'} />
          </group>
        );
      case 'cube':
        return (
          <group>
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            <Text position={[-1.4, -1.4, 1.4]} fontSize={0.3} color="black">A</Text>
            <Text position={[1.4, -1.4, 1.4]} fontSize={0.3} color="black">B</Text>
            <Text position={[1.4, -1.4, -1.4]} fontSize={0.3} color="black">C</Text>
            <Text position={[-1.4, -1.4, -1.4]} fontSize={0.3} color="black">D</Text>
            <Text position={[-1.4, 1.4, 1.4]} fontSize={0.3} color="black">A1</Text>
            <Text position={[1.4, 1.4, 1.4]} fontSize={0.3} color="black">B1</Text>
            <Text position={[1.4, 1.4, -1.4]} fontSize={0.3} color="black">C1</Text>
            <Text position={[-1.4, 1.4, -1.4]} fontSize={0.3} color="black">D1</Text>
            <Line points={[[-1.25, -1.25, -1.25], [1.25, 1.25, 1.25]]} color="red" lineWidth={3} visible={highlight === 'diagonal'} />
          </group>
        );
      case 'parallelepiped':
        return (
          <group>
            <mesh>
              <boxGeometry args={[3, 2, 1.5]} />
              <meshStandardMaterial color="#818cf8" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#312e81" />
            </mesh>
            <Text position={[-1.6, -1.1, 0.9]} fontSize={0.25} color="black">A</Text>
            <Text position={[1.6, -1.1, 0.9]} fontSize={0.25} color="black">B</Text>
            <Text position={[1.6, -1.1, -0.9]} fontSize={0.25} color="black">C</Text>
            <Text position={[-1.6, -1.1, -0.9]} fontSize={0.25} color="black">D</Text>
            <Text position={[-1.6, 1.1, 0.9]} fontSize={0.25} color="black">A1</Text>
            <Text position={[1.6, 1.1, 0.9]} fontSize={0.25} color="black">B1</Text>
            <Text position={[1.6, 1.1, -0.9]} fontSize={0.25} color="black">C1</Text>
            <Text position={[-1.6, 1.1, -0.9]} fontSize={0.25} color="black">D1</Text>
            <Line points={[[-1.5, -1, -0.75], [1.5, 1, 0.75]]} color="red" lineWidth={3} visible={highlight === 'diagonal'} />
          </group>
        );
      case 'pyramid':
        return (
          <group>
            <mesh rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[2, 2.8, 4]} />
              <meshStandardMaterial color="#fbbf24" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#78350f" />
            </mesh>
            <Line points={[[0, -1.4, 0], [0, 1.4, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
            <Line points={[[0, 1.4, 0], [1.4, -1.4, 0]]} color="#10b981" lineWidth={3} visible={highlight === 'apothem'} />
          </group>
        );
      case 'cone':
        return (
          <group>
            <mesh>
              <coneGeometry args={[1.5, 3, 32]} />
              <meshStandardMaterial color="#a78bfa" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#4c1d95" />
            </mesh>
            <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
            <Line points={[[0, -1.5, 0], [1.5, -1.5, 0]]} color="orange" lineWidth={3} visible={highlight === 'radius'} />
          </group>
        );
      case 'ratio-group':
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
      case 'cube-with-sphere':
        return (
          <group>
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            <mesh>
              <sphereGeometry args={[1.2, 32, 32]} />
              <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={0.5} />
            </mesh>
            <Text position={[-1.4, -1.4, 1.4]} fontSize={0.25} color="black">A</Text>
            <Text position={[1.4, -1.4, 1.4]} fontSize={0.25} color="black">B</Text>
            <Text position={[1.4, -1.4, -1.4]} fontSize={0.25} color="black">C</Text>
            <Text position={[-1.4, -1.4, -1.4]} fontSize={0.25} color="black">D</Text>
            <Text position={[-1.4, 1.4, 1.4]} fontSize={0.25} color="black">A1</Text>
            <Text position={[1.4, 1.4, 1.4]} fontSize={0.25} color="black">B1</Text>
            <Text position={[1.4, 1.4, -1.4]} fontSize={0.25} color="black">C1</Text>
            <Text position={[-1.4, 1.4, -1.4]} fontSize={0.25} color="black">D1</Text>
          </group>
        );
      case 'cube-section':
        return (
          <group>
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.2} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            <Line 
              points={[
                [-1.25, -1.25, 1.25], [1.25, -1.25, 1.25], [1.25, 1.25, -1.25], [-1.25, 1.25, -1.25], [-1.25, -1.25, 1.25]
              ]} 
              color="orange" 
              lineWidth={4} 
            />
            <Text position={[-1.4, -1.4, 1.4]} fontSize={0.25} color="black">A</Text>
            <Text position={[1.4, -1.4, 1.4]} fontSize={0.25} color="black">B</Text>
            <Text position={[1.4, -1.4, -1.4]} fontSize={0.25} color="black">C</Text>
            <Text position={[-1.4, -1.4, -1.4]} fontSize={0.25} color="black">D</Text>
            <Text position={[-1.4, 1.4, 1.4]} fontSize={0.25} color="black">A1</Text>
            <Text position={[1.4, 1.4, 1.4]} fontSize={0.25} color="black">B1</Text>
            <Text position={[1.4, 1.4, -1.4]} fontSize={0.25} color="black">C1</Text>
            <Text position={[-1.4, 1.4, -1.4]} fontSize={0.25} color="black">D1</Text>
          </group>
        );
      case 'prism':
        return (
          <group>
            <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 6, 0]}>
              <cylinderGeometry args={[1.5, 1.5, 2.5, 3]} />
              <meshStandardMaterial color="#f87171" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#7f1d1d" />
            </mesh>
            <Text position={[-1.3, -1.3, 0.75]} fontSize={0.2} color="black">A</Text>
            <Text position={[1.3, -1.3, 0.75]} fontSize={0.2} color="black">B</Text>
            <Text position={[0, -1.3, -1.5]} fontSize={0.2} color="black">C</Text>
            <Text position={[-1.3, 1.3, 0.75]} fontSize={0.2} color="black">A1</Text>
            <Text position={[1.3, 1.3, 0.75]} fontSize={0.2} color="black">B1</Text>
            <Text position={[0, 1.3, -1.5]} fontSize={0.2} color="black">C1</Text>
            <Line points={[[0, -1.25, 0], [0, 1.25, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
          </group>
        );
      case 'cube-angle':
        return (
          <group>
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.2} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            <Line points={[[-1.25, -1.25, -1.25], [1.25, 1.25, 1.25]]} color="red" lineWidth={3} />
            <Line points={[[-1.25, -1.25, -1.25], [1.25, -1.25, 1.25]]} color="blue" lineWidth={2} />
            <Line points={[[1.25, 1.25, 1.25], [1.25, -1.25, 1.25]]} color="#fbbf24" lineWidth={3} />
            <Text position={[-1.4, -1.4, 1.4]} fontSize={0.25} color="black">A</Text>
            <Text position={[1.4, -1.4, 1.4]} fontSize={0.25} color="black">B</Text>
            <Text position={[1.4, -1.4, -1.4]} fontSize={0.25} color="black">C</Text>
            <Text position={[-1.4, -1.4, -1.4]} fontSize={0.25} color="black">D</Text>
            <Text position={[-1.4, 1.4, 1.4]} fontSize={0.25} color="black">A1</Text>
            <Text position={[1.4, 1.4, 1.4]} fontSize={0.25} color="black">B1</Text>
            <Text position={[1.4, 1.4, -1.4]} fontSize={0.25} color="black">C1</Text>
            <Text position={[-1.4, 1.4, -1.4]} fontSize={0.25} color="black">D1</Text>
          </group>
        );
      case 'cylinder-with-sphere':
        return (
          <group>
            <mesh>
              <cylinderGeometry args={[1.5, 1.5, 3, 32]} />
              <meshStandardMaterial color="#60a5fa" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#1e3a8a" />
            </mesh>
            <mesh>
              <sphereGeometry args={[1.5, 32, 32]} />
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.3} />
            </mesh>
            <Text position={[0, 1.8, 0]} fontSize={0.2} color="black">h = 2R</Text>
            <Text position={[1.8, 0, 0]} fontSize={0.2} color="black">R</Text>
          </group>
        );
      case 'parallelepiped-with-sphere':
        return (
          <group>
            <mesh>
              <boxGeometry args={[2, 2, 2]} />
              <meshStandardMaterial color="#818cf8" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#312e81" />
            </mesh>
            <mesh>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.3} />
            </mesh>
            <Text position={[-1.1, -1.1, 1.1]} fontSize={0.25} color="black">A</Text>
            <Text position={[1.1, -1.1, 1.1]} fontSize={0.25} color="black">B</Text>
            <Text position={[1.1, -1.1, -1.1]} fontSize={0.25} color="black">C</Text>
            <Text position={[-1.1, -1.1, -1.1]} fontSize={0.25} color="black">D</Text>
            <Text position={[-1.1, 1.1, 1.1]} fontSize={0.25} color="black">A1</Text>
            <Text position={[1.1, 1.1, 1.1]} fontSize={0.25} color="black">B1</Text>
            <Text position={[1.1, 1.1, -1.1]} fontSize={0.25} color="black">C1</Text>
            <Text position={[-1.1, 1.1, -1.1]} fontSize={0.25} color="black">D1</Text>
          </group>
        );
                case 'cone-with-sphere':
        return (
          <group>
            {/* Конус */}
            <mesh>
              <coneGeometry args={[1.5, 3, 32]} />
              <meshStandardMaterial color="#a78bfa" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#4c1d95" />
            </mesh>
            
            {/* Вписанный шар */}
            <mesh position={[0, -0.5, 0]}>
              <sphereGeometry args={[0.9, 32, 32]} />
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.3} />
            </mesh>

            {/* Линия высоты (h) */}
            <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="red" lineWidth={2} dashed />
            <Text position={[0.2, 1.6, 0]} fontSize={0.2} color="black">h</Text>

            {/* Линия радиуса основания (R) */}
            <Line points={[[0, -1.5, 0], [1.5, -1.5, 0]]} color="orange" lineWidth={2} dashed />
            <Text position={[1.6, -1.6, 0]} fontSize={0.2} color="black">R</Text>

            {/* Линия радиуса шара (r) — выносим за пределы шара */}
            <Line points={[[0.9, -0.5, 0], [1.4, -0.5, 0]]} color="#fbbf24" lineWidth={3} />
            <Text position={[1.5, -0.6, 0]} fontSize={0.2} color="black">r</Text>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-gray-200">
      <Canvas camera={{ position: [7, 7, 7], fov: 45 }}>
        <color attach="background" args={['#f8fafc']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        {renderGeometry()}
        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={15} />
      </Canvas>
    </div>
  );
}
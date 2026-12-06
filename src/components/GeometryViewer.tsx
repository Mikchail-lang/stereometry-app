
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
            {/* Линия высоты (h) */}
            <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
            {/* Линия радиуса (r) */}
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
            {/* Линия радиуса (r) */}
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
            {/* Метки вершин для куба (обычные буквы и цифры) */}
            <Text position={[-1.4, -1.4, 1.4]} fontSize={0.3} color="black">A</Text>
            <Text position={[1.4, -1.4, 1.4]} fontSize={0.3} color="black">B</Text>
            <Text position={[1.4, -1.4, -1.4]} fontSize={0.3} color="black">C</Text>
            <Text position={[-1.4, -1.4, -1.4]} fontSize={0.3} color="black">D</Text>
            
            <Text position={[-1.4, 1.4, 1.4]} fontSize={0.3} color="black">A1</Text>
            <Text position={[1.4, 1.4, 1.4]} fontSize={0.3} color="black">B1</Text>
            <Text position={[1.4, 1.4, -1.4]} fontSize={0.3} color="black">C1</Text>
            <Text position={[-1.4, 1.4, -1.4]} fontSize={0.3} color="black">D1</Text>
            {/* Диагональ куба */}
            <Line points={[[-1.25, -1.25, -1.25], [1.25, 1.25, 1.25]]} color="red" lineWidth={3} visible={highlight === 'diagonal'} />
          </group>
        );
            case 'parallelepiped':
        return (
          <group>
            <mesh>
              {/* Размеры: 3 в ширину, 2 в высоту, 1.5 в глубину (вытянутая коробка) */}
              <boxGeometry args={[3, 2, 1.5]} />
              <meshStandardMaterial color="#818cf8" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#312e81" />
            </mesh>
            
            {/* Метки вершин (без индексов, чтобы не было квадратиков) */}
            <Text position={[-1.6, -1.1, 0.9]} fontSize={0.25} color="black">A</Text>
            <Text position={[1.6, -1.1, 0.9]} fontSize={0.25} color="black">B</Text>
            <Text position={[1.6, -1.1, -0.9]} fontSize={0.25} color="black">C</Text>
            <Text position={[-1.6, -1.1, -0.9]} fontSize={0.25} color="black">D</Text>
            
            <Text position={[-1.6, 1.1, 0.9]} fontSize={0.25} color="black">A1</Text>
            <Text position={[1.6, 1.1, 0.9]} fontSize={0.25} color="black">B1</Text>
            <Text position={[1.6, 1.1, -0.9]} fontSize={0.25} color="black">C1</Text>
            <Text position={[-1.6, 1.1, -0.9]} fontSize={0.25} color="black">D1</Text>
            
            {/* Диагональ параллелепипеда (из левого нижнего угла в правый верхний) */}
            <Line points={[[-1.5, -1, -0.75], [1.5, 1, 0.75]]} color="red" lineWidth={3} visible={highlight === 'diagonal'} />
          </group>
        );
            case 'pyramid':
        return (
          <group>
            {/* Пирамида */}
            <mesh rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[2, 2.8, 4]} />
              <meshStandardMaterial color="#fbbf24" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#78350f" />
            </mesh>
            
            {/* Высота пирамиды (красная линия) */}
            <Line points={[[0, -1.4, 0], [0, 1.4, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
            
            {/* Апофема (зеленая линия от вершины к середине ребра основания) */}
            {/* Вершина пирамиды: [0, 1.4, 0]. Середина правого ребра основания: [1.4, -1.4, 0] */}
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
            {/* Высота конуса */}
            <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
            {/* Радиус конуса */}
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
            {/* Куб (грани почти прозрачные) */}
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            
            {/* Вписанная сфера (яркая, непрозрачная, чуть меньше куба) */}
            <mesh>
              {/* Уменьшили радиус до 1.2 (вместо 1.25), чтобы был зазор */}
              <sphereGeometry args={[1.2, 32, 32]} />
              {/* Сделали непрозрачной и добавили эффект свечения */}
              <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={0.5} />
            </mesh>

            {/* Метки вершин */}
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
            {/* Куб (грани полупрозрачные, ребра четкие) */}
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.2} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            
            {/* Диагональное сечение (рисуем линии, соединяющие вершины) */}
            {/* Сечение проходит через вершины A, B, C1, D1 (или аналогичные) */}
            <Line 
              points={[
                [-1.25, -1.25, 1.25], // Точка A (левый нижний передний)
                [1.25, -1.25, 1.25],  // Точка B (правый нижний передний)
                [1.25, 1.25, -1.25],  // Точка C1 (правый верхний задний)
                [-1.25, 1.25, -1.25], // Точка D1 (левый верхний задний)
                [-1.25, -1.25, 1.25]  // Возврат к A (замыкаем прямоугольник)
              ]} 
              color="orange" 
              lineWidth={4} 
            />

            {/* Метки вершин */}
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
            {/* Прямая треугольная призма (стоит вертикально) */}
            {/* Убираем поворот, просто цилиндр с 3 гранями */}
            <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 6, 0]}>
              <cylinderGeometry args={[1.5, 1.5, 2.5, 3]} />
              <meshStandardMaterial color="#f87171" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#7f1d1d" />
            </mesh>
            
            {/* Метки вершин (подбираем координаты под вертикальную призму) */}
            {/* Нижнее основание */}
            <Text position={[-1.3, -1.25, 0.75]} fontSize={0.2} color="black">A</Text>
            <Text position={[1.3, -1.25, 0.75]} fontSize={0.2} color="black">B</Text>
            <Text position={[0, -1.25, -1.5]} fontSize={0.2} color="black">C</Text>
            
            {/* Верхнее основание */}
            <Text position={[-1.3, 1.25, 0.75]} fontSize={0.2} color="black">A1</Text>
            <Text position={[1.3, 1.25, 0.75]} fontSize={0.2} color="black">B1</Text>
            <Text position={[0, 1.25, -1.5]} fontSize={0.2} color="black">C1</Text>

            {/* Высота призмы */}
            <Line points={[[0, -1.25, 0], [0, 1.25, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
          </group>
        );     
        case 'prism':
        return (
          <group>
            {/* Прямая треугольная призма (стоит вертикально) */}
            <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 6, 0]}>
              <cylinderGeometry args={[1.5, 1.5, 2.5, 3]} />
              <meshStandardMaterial color="#f87171" transparent opacity={0.6} />
              <Edges scale={1} threshold={15} color="#7f1d1d" />
            </mesh>
            
            {/* Метки вершин (точные координаты для равностороннего треугольника) */}
            {/* Нижнее основание */}
            <Text position={[-1.3, -1.3, 0.75]} fontSize={0.2} color="black">A</Text>
            <Text position={[1.3, -1.3, 0.75]} fontSize={0.2} color="black">B</Text>
            <Text position={[0, -1.3, -1.5]} fontSize={0.2} color="black">C</Text>
            
            {/* Верхнее основание */}
            <Text position={[-1.3, 1.3, 0.75]} fontSize={0.2} color="black">A1</Text>
            <Text position={[1.3, 1.3, 0.75]} fontSize={0.2} color="black">B1</Text>
            <Text position={[0, 1.3, -1.5]} fontSize={0.2} color="black">C1</Text>

            {/* Высота призмы */}
            <Line points={[[0, -1.25, 0], [0, 1.25, 0]]} color="red" lineWidth={3} visible={highlight === 'height'} />
          </group>
        );
                    case 'cube-angle':
        return (
          <group>
            {/* Куб */}
            <mesh>
              <boxGeometry args={[2.5, 2.5, 2.5]} />
              <meshStandardMaterial color="#34d399" transparent opacity={0.2} />
              <Edges scale={1} threshold={15} color="#064e3b" />
            </mesh>
            
            {/* Диагональ куба (красная линия) - от нижней левой к верхней правой */}
            <Line points={[[-1.25, -1.25, -1.25], [1.25, 1.25, 1.25]]} color="red" lineWidth={3} />
            
            {/* Проекция диагонали на основание (синяя линия) - от нижней левой к нижней правой */}
            <Line points={[[-1.25, -1.25, -1.25], [1.25, -1.25, 1.25]]} color="blue" lineWidth={2} />

            {/* Вторая сторона угла (желтая линия) - от верхней точки диагонали к концу синей линии */}
            <Line points={[[1.25, 1.25, 1.25], [1.25, -1.25, 1.25]]} color="#fbbf24" lineWidth={3} />

            {/* Метки вершин */}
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
            {/* Цилиндр (высота = 2R, радиус = R) */}
            <mesh>
              <cylinderGeometry args={[1.5, 1.5, 3, 32]} />
              <meshStandardMaterial color="#60a5fa" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#1e3a8a" />
            </mesh>
            
            {/* Вписанный шар (радиус = 1.5) */}
            <mesh>
              <sphereGeometry args={[1.5, 32, 32]} />
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.3} />
            </mesh>

            {/* Метки для наглядности (опционально) */}
            <Text position={[0, 1.8, 0]} fontSize={0.2} color="black">h = 2R</Text>
            <Text position={[1.8, 0, 0]} fontSize={0.2} color="black">R</Text>
          </group>
        );
                    case 'parallelepiped-with-sphere':
        return (
          <group>
            {/* Коробка (куб 2x2x2) */}
            <mesh>
              <boxGeometry args={[2, 2, 2]} />
              <meshStandardMaterial color="#818cf8" transparent opacity={0.15} />
              <Edges scale={1} threshold={15} color="#312e81" />
            </mesh>
            
            {/* Вписанная сфера (радиус = 1) */}
            <mesh>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.3} />
            </mesh>
            
            {/* Метки вершин */}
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
      default:
        return null;
    }
  };

    return (
    <div className="w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-gray-200">
      <Canvas camera={{ position: [7, 7, 7], fov: 45 }}>
        {/* Принудительно задаем светлый фон для 3D-сцены */}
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
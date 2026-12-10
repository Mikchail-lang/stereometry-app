export default function SectionViewer() {
  return (
    <div className="w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center">
      <svg viewBox="0 0 400 400" className="w-full h-full max-w-[350px]">
        {/* Куб (изометрическая проекция) */}
        <g stroke="#1e3a8a" strokeWidth="2" fill="none">
          {/* Передняя грань */}
          <polygon points="120,180 260,180 260,320 120,320" fill="#34d399" fillOpacity="0.1" />
          {/* Верхняя грань */}
          <polygon points="120,180 180,100 320,100 260,180" fill="#34d399" fillOpacity="0.1" />
          {/* Боковая грань */}
          <polygon points="260,180 320,100 320,240 260,320" fill="#34d399" fillOpacity="0.1" />
        </g>
        
        {/* Сечение (диагональная плоскость) */}
        {/* Соединяем точки: D1 (180,240) -> B1 (320,100) -> B (260,320) -> D (120,180) */}
        <polygon 
          points="180,240 320,100 260,320 120,180" 
          fill="#fbbf24" 
          fillOpacity="0.6" 
          stroke="#f59e0b" 
          strokeWidth="3" 
        />
        
        {/* Линии невидимых ребер (пунктир) */}
        <g stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="5,5" fill="none">
          <line x1="180" y1="100" x2="180" y2="240" />
          <line x1="180" y1="240" x2="120" y2="320" />
        </g>

        {/* Буквы вершин */}
        <text x="110" y="335" fontSize="18" fill="black" fontWeight="bold">A</text>
        <text x="260" y="335" fontSize="18" fill="black" fontWeight="bold">B</text>
        <text x="260" y="175" fontSize="18" fill="black" fontWeight="bold">C</text>
        <text x="110" y="175" fontSize="18" fill="black" fontWeight="bold">D</text>
        
        <text x="180" y="90" fontSize="18" fill="black" fontWeight="bold">A₁</text>
        <text x="320" y="90" fontSize="18" fill="black" fontWeight="bold">B₁</text>
        <text x="320" y="245" fontSize="18" fill="black" fontWeight="bold">C₁</text>
        <text x="180" y="255" fontSize="18" fill="black" fontWeight="bold">D₁</text>
      </svg>
    </div>
  );
}
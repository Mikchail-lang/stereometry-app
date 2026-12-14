export default function SkewLinesViewer() {
  return (
    <div className="w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center">
      <svg viewBox="0 0 400 400" className="w-full h-full max-w-[350px]">
        {/* Куб */}
        <g stroke="#1e3a8a" strokeWidth="2" fill="none">
          <polygon
            points="120,180 260,180 260,320 120,320"
            fill="#34d399"
            fillOpacity="0.1"
          />
          <polygon
            points="120,180 180,100 320,100 260,180"
            fill="#34d399"
            fillOpacity="0.1"
          />
          <polygon
            points="260,180 320,100 320,240 260,320"
            fill="#34d399"
            fillOpacity="0.1"
          />
        </g>

        {/* Красная линия: A1B1 (верхнее переднее ребро) */}
        <line
          x1="180"
          y1="100"
          x2="320"
          y2="100"
          stroke="#ef4444"
          strokeWidth="4"
        />

       {/* Синяя линия: BC1 (диагональ боковой грани) */}
<line x1="260" y1="320" x2="320" y2="240" stroke="#3b82f6" strokeWidth="4" />

        {/* Невидимые ребра (пунктир) */}
        <g stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="5,5" fill="none">
          <line x1="180" y1="100" x2="180" y2="240" />
          <line x1="180" y1="240" x2="120" y2="320" />
        </g>

        {/* Буквы вершин */}
        <text x="110" y="335" fontSize="18" fill="black" fontWeight="bold">
          A
        </text>
        <text x="260" y="335" fontSize="18" fill="black" fontWeight="bold">
          B
        </text>
        <text x="260" y="175" fontSize="18" fill="black" fontWeight="bold">
          C
        </text>
        <text x="110" y="175" fontSize="18" fill="black" fontWeight="bold">
          D
        </text>
        <text x="180" y="90" fontSize="18" fill="black" fontWeight="bold">
          A₁
        </text>
        <text x="320" y="90" fontSize="18" fill="black" fontWeight="bold">
          B₁
        </text>
        <text x="320" y="245" fontSize="18" fill="black" fontWeight="bold">
          C₁
        </text>
        <text x="180" y="255" fontSize="18" fill="black" fontWeight="bold">
          D₁
        </text>
      </svg>
    </div>
  );
}
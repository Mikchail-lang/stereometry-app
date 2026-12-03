export default function NetViewer({ shapeId }: { shapeId?: string }) {
  const renderSVG = () => {
    switch (shapeId) {
      case 'cube':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full max-h-[300px]">
            <g fill="#34d399" stroke="#064e3b" strokeWidth="2" fillOpacity="0.6">
              {/* Крест из 6 квадратов */}
              <rect x="50" y="50" width="40" height="40" />
              <rect x="90" y="50" width="40" height="40" />
              <rect x="130" y="50" width="40" height="40" />
              <rect x="50" y="90" width="40" height="40" />
              <rect x="90" y="90" width="40" height="40" />
              <rect x="90" y="130" width="40" height="40" />
            </g>
          </svg>
        );
      case 'cylinder':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full max-h-[300px]">
            <g fill="#60a5fa" stroke="#1e3a8a" strokeWidth="2" fillOpacity="0.6">
              {/* Прямоугольник (боковая поверхность) */}
              <rect x="40" y="60" width="120" height="80" />
              {/* Два круга (основания) */}
              <circle cx="100" cy="40" r="20" />
              <circle cx="100" cy="160" r="20" />
            </g>
          </svg>
        );
      case 'pyramid':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full max-h-[300px]">
            <g fill="#fbbf24" stroke="#78350f" strokeWidth="2" fillOpacity="0.6">
              {/* Основание (квадрат) */}
              <rect x="60" y="80" width="80" height="80" />
              {/* 4 треугольника */}
              <polygon points="60,80 100,80 80,30" />
              <polygon points="140,80 140,120 190,100" />
              <polygon points="60,160 100,160 80,210" />
              <polygon points="60,80 60,120 10,100" />
            </g>
          </svg>
        );
      case 'cone':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full max-h-[300px]">
            <g fill="#a78bfa" stroke="#4c1d95" strokeWidth="2" fillOpacity="0.6">
              {/* Основание (круг) */}
              <circle cx="100" cy="150" r="40" />
              {/* Сектор (боковая поверхность) */}
              <path d="M 100 150 L 40 50 A 60 60 0 0 1 160 50 Z" />
            </g>
          </svg>
        );
      default:
        return <div className="text-gray-400 text-center py-10">Развертка для этой фигуры не требуется (или это шар).</div>;
    }
  };

  return (
    <div className="w-full h-[300px] bg-white rounded-xl flex items-center justify-center p-4">
      {renderSVG()}
    </div>
  );
}
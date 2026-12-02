import { useState } from 'react';

export default function FormulaReference() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-8">
      {/* Кнопка открытия */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-center gap-2 bg-indigo-50 text-indigo-700 py-3 rounded-xl font-medium border border-indigo-100 hover:bg-indigo-100 transition"
      >
        📖 {isOpen ? 'Скрыть справочник' : 'Открыть справочник формул (как на ЕГЭ)'}
      </button>

      {/* Сам справочник (появляется при клике) */}
      {isOpen && (
        <div className="mt-4 bg-white border border-gray-200 rounded-xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Колонка 1: Многогранники */}
          <div>
            <h4 className="font-bold text-gray-800 border-b pb-2 mb-3">Многогранники</h4>
            <ul className="space-y-3 text-sm text-gray-700">
              <li><strong>Куб (ребро a):</strong> <br/> V = a³, S<sub>полн</sub> = 6a²</li>
              <li><strong>Прямоуг. параллелепипед:</strong> <br/> V = a · b · c</li>
              <li><strong>Призма (S<sub>осн</sub>, h):</strong> <br/> V = S<sub>осн</sub> · h</li>
              <li><strong>Пирамида (S<sub>осн</sub>, h):</strong> <br/> V = ⅓ · S<sub>осн</sub> · h</li>
            </ul>
          </div>

          {/* Колонка 2: Тела вращения */}
          <div>
            <h4 className="font-bold text-gray-800 border-b pb-2 mb-3">Тела вращения</h4>
            <ul className="space-y-3 text-sm text-gray-700">
              <li><strong>Цилиндр (r, h):</strong> <br/> V = π · r² · h <br/> S<sub>бок</sub> = 2πrh</li>
              <li><strong>Конус (r, h, l):</strong> <br/> V = ⅓ · π · r² · h <br/> S<sub>бок</sub> = πrl</li>
              <li><strong>Шар (радиус r):</strong> <br/> V = ⁴⁄₃ · π · r³ <br/> S = 4πr²</li>
            </ul>
          </div>

        </div>
      )}
    </div>
  );
}
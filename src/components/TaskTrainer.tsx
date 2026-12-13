import SkewLinesViewer from './SkewLinesViewer';
import SectionViewer from './SectionViewer';
import { useState, useEffect } from 'react';
import { addSolvedTask } from '../utils/storage';
import { generateTask } from '../utils/taskGenerator';
import type { Task } from '../utils/taskGenerator';
import GeometryViewer from './GeometryViewer';
import NetViewer from './NetViewer';

export default function TaskTrainer({ topicId }: { topicId?: string }) {
  const [task, setTask] = useState<Task>({ text: '', answer: 0, hints: [], shapeId: 'cube' });
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'error'>('idle');
  const [hintsShown, setHintsShown] = useState(0);
  
  // Состояния для новых фич
  const [viewMode, setViewMode] = useState<'3d' | 'net'>('3d');
  const [highlight, setHighlight] = useState<string | null>(null);

  const handleNext = () => {
    setTask(generateTask(topicId));
    setInput('');
    setStatus('idle');
    setHintsShown(0);
    setViewMode('3d');
    setHighlight(null);
  };

  useEffect(() => {
    handleNext();
  }, [topicId]);

  const handleCheck = () => {
    const numericInput = parseFloat(input.replace(',', '.'));
    if (numericInput === task.answer) {
      setStatus('correct');
      addSolvedTask();
    } else {
      setStatus('error');
    }
  };

  const availableHighlights = () => {
    if (task.shapeId === 'section-2d' || task.shapeId === 'skew-lines') return [];
    if (task.shapeId === 'cube') return [{ id: 'diagonal', label: 'Диагональ' }];
    if (task.shapeId === 'parallelepiped') return [{ id: 'diagonal', label: 'Диагональ' }];
    if (task.shapeId === 'cylinder' || task.shapeId === 'cone') return [{ id: 'height', label: 'Высота (h)' }, { id: 'radius', label: 'Радиус (r)' }];
    if (task.shapeId === 'pyramid') return [{ id: 'height', label: 'Высота (h)' }, { id: 'apothem', label: 'Апофема' }];
    if (task.shapeId === 'sphere') return [{ id: 'radius', label: 'Радиус (r)' }];
    return [];
  };

  return (
    <div>
      {/* Панель управления 3D/Развертка */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('3d')} 
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition ${viewMode === '3d' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            3D Модель
          </button>
          <button 
            onClick={() => setViewMode('net')} 
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition ${viewMode === 'net' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Развертка
          </button>
        </div>
      </div>

      {/* Отрисовка либо 3D, либо Развертки */}
      <div className="mb-4 relative">
        {viewMode === '3d' ? (
          task.shapeId === 'section-2d' ? (
            <SectionViewer />
          ) : task.shapeId === 'skew-lines' ? (
            <SkewLinesViewer />
          ) : (
            <GeometryViewer shapeId={task.shapeId} highlight={highlight} />
          )
        ) : (
          <div className="w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center">
            <NetViewer shapeId={task.shapeId} />
          </div>
        )}

        {/* Кнопки подсветки элементов (только в 3D режиме) */}
        {viewMode === '3d' && availableHighlights().length > 0 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white/80 backdrop-blur-sm p-2 rounded-xl shadow-sm border border-gray-200">
            {availableHighlights().map((btn) => (
              <button
                key={btn.id}
                onClick={() => setHighlight(highlight === btn.id ? null : btn.id)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition ${highlight === btn.id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Сама задача */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Задача</h3>
          {hintsShown < task.hints.length && (
            <button 
              onClick={() => setHintsShown(prev => prev + 1)}
              className="text-md bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg hover:bg-yellow-200 transition-all duration-200 transform hover:scale-105 font-medium shadow-sm"
            >
              💡 Подсказка {hintsShown + 1}
            </button>
          )}
        </div>
        
        <p className="text-gray-600 mb-4 text-lg">{task.text}</p>

        {hintsShown > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-sm text-gray-700 space-y-2">
            {task.hints.slice(0, hintsShown).map((hint, idx) => (
              <div key={idx} className="flex gap-2">
                <span className="font-bold text-yellow-600">{idx + 1}.</span>
                <span>{hint}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); setStatus('idle'); }}
            placeholder="Ваш ответ..."
            className="border-2 border-gray-200 rounded-lg px-4 py-3 text-lg w-full sm:w-40 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          />
          <button 
            onClick={handleCheck} 
            className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md w-full sm:w-auto"
          >
            Проверить
          </button>
        </div>

        {status === 'correct' && (
          <div className="mt-4 flex items-center justify-between bg-green-50 text-green-700 p-4 rounded-lg border border-green-200">
            <span className="font-medium">✅ Верно! Молодец!</span>
            <button onClick={handleNext} className="text-sm bg-green-600 text-white px-4 py-1 rounded-md hover:bg-green-700">Следующая задача</button>
          </div>
        )}

        {status === 'error' && (
          <div className="mt-4 bg-red-50 text-red-700 p-4 rounded-lg border border-red-200">
            <span className="font-medium">❌ Неверно. Попробуй еще раз или нажми на подсказку.</span>
          </div>
        )}
      </div>
    </div>
  );
}
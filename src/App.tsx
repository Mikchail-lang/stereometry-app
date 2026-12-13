import { useState, useEffect } from 'react'; 
import { registerVisit } from './utils/storage';
import type { Stats } from './utils/storage';
import { BrowserRouter, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import TaskTrainer from './components/TaskTrainer';
import ExamMode from './components/ExamMode';
import FormulaReference from './components/FormulaReference';
import Flashcards from './components/Flashcards'; // <-- Новый импорт

const topics = [
  { id: 'polyhedra', title: 'Многогранники', desc: 'Куб, призма, пирамида', icon: '📦' },
  { id: 'revolution', title: 'Тела вращения', desc: 'Цилиндр, конус, шар', icon: '🔄' },
  { id: 'ratios', title: 'Отношения объемов', desc: 'Площади и объемы фигур', icon: '⚖️' },
  { id: 'liquid', title: 'Жидкость и составные', desc: 'Переливание, вырезы', icon: '💧' },
];

function MainMenu() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({ totalSolved: 0, streak: 0, lastDate: '', bestExam: 0 });

  useEffect(() => {
    const updatedStats = registerVisit();
    setStats(updatedStats);
  }, []);

  return (
    <div className="min-h-screen p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Задание №3 (Стереометрия)</h1>
        <p className="text-gray-500 text-center mb-6">Выберите тему для тренировки</p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-orange-100 flex items-center gap-3">
            <span className="text-3xl">🔥</span>
            <div>
              <div className="text-xs text-gray-500 font-medium uppercase">Ударный режим</div>
              <div className="text-lg font-bold text-gray-800">{stats.streak} {stats.streak === 1 ? 'день' : (stats.streak > 1 && stats.streak < 5 ? 'дня' : 'дней')} подряд</div>
            </div>
          </div>
          
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-blue-100 flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            <div>
              <div className="text-xs text-gray-500 font-medium uppercase">Всего решено</div>
              <div className="text-lg font-bold text-gray-800">{stats.totalSolved} задач</div>
            </div>
          </div>

          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-purple-100 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            <div>
              <div className="text-xs text-gray-500 font-medium uppercase">Лучший экзамен</div>
              <div className="text-lg font-bold text-gray-800">{stats.bestExam} / 10</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic) => (
            <div 
              key={topic.id}
              onClick={() => navigate(`/trainer/${topic.id}`)}
              className="bg-white p-5 md:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-100 flex items-center gap-4 md:gap-6 group"
            >
              <div className="text-4xl md:text-5xl bg-gray-50 p-3 md:p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 shrink-0">{topic.icon}</div>
              <div className="min-w-0">
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800 break-words">{topic.title}</h2>
                <p className="text-sm md:text-md text-gray-500 break-words">{topic.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center flex flex-col md:flex-row justify-center gap-4">
          <button 
            onClick={() => navigate('/exam')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-bold py-5 px-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            🎓 Пройти режим Экзамена (10 задач)
          </button>
          <button 
            onClick={() => navigate('/flashcards')}
            className="bg-teal-600 hover:bg-teal-700 text-white text-xl font-bold py-5 px-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            🃏 Флешкарты (формулы)
          </button>
        </div>
      </div>
    </div>
  );
}

function Trainer() {
  const { topicId } = useParams();
  const topic = topics.find(t => t.id === topicId);

  return (
    <div className="min-h-screen p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <Link to="/" className="text-blue-500 hover:underline mb-6 inline-block font-medium">
          ← Назад в меню
        </Link>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Тренажер: {topic?.title || 'Неизвестная тема'}
          </h1>
          
          <TaskTrainer topicId={topicId} />
          <FormulaReference />
          
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const isVercel = window.location.hostname.includes('vercel.app');
  const baseName = isVercel ? '/' : '/stereometry-app/';

  return (
    <BrowserRouter basename={baseName}>
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/trainer/:topicId" element={<Trainer />} />
        <Route path="/exam" element={<ExamMode />} />
        <Route path="/flashcards" element={<Flashcards />} /> {/* <-- Новый маршрут */}
      </Routes>
    </BrowserRouter>
  );
}
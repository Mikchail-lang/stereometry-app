import FormulaReference from './components/FormulaReference';
import { BrowserRouter, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import GeometryViewer from './components/GeometryViewer';
import TaskTrainer from './components/TaskTrainer'; // <-- Убедитесь, что эта строка есть!

const topics = [
  { id: 'polyhedra', title: 'Многогранники', desc: 'Куб, призма, пирамида', icon: '📦' },
  { id: 'revolution', title: 'Тела вращения', desc: 'Цилиндр, конус, шар', icon: '🔄' },
  { id: 'ratios', title: 'Отношения объемов', desc: 'Площади и объемы фигур', icon: '⚖️' },
  { id: 'liquid', title: 'Жидкость и составные', desc: 'Переливание, вырезы', icon: '💧' },
];

function MainMenu() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Задание №3 (Стереометрия)</h1>
        <p className="text-gray-500 text-center mb-10">Выберите тему для тренировки</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic) => (
            <div 
              key={topic.id}
              onClick={() => navigate(`/trainer/${topic.id}`)}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 flex items-center gap-4"
            >
              <div className="text-4xl bg-gray-50 p-3 rounded-xl">{topic.icon}</div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{topic.title}</h2>
                <p className="text-sm text-gray-500">{topic.desc}</p>
              </div>
            </div>
          ))}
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
          
          {/* 3D-сцена */}
          <GeometryViewer topicId={topicId} />
          
          {/* Блок с задачей */}
          <TaskTrainer topicId={topicId} />
          
          {/* Добавляем справочник в самый низ */}
          <FormulaReference />
          
        </div>
      </div>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/trainer/:topicId" element={<Trainer />} />
      </Routes>
    </BrowserRouter>
  );
}
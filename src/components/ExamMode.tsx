import { useState, useEffect } from 'react';
import { addSolvedTask, updateBestExam } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
import { generateTask } from '../utils/taskGenerator';
import type { Task } from '../utils/taskGenerator';
export default function ExamMode() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15 * 60); 
  const [isFinished, setIsFinished] = useState(false);

  // Генерируем 10 случайных задач из всех тем
  useEffect(() => {
    const newTasks = Array.from({ length: 10 }).map(() => generateTask());
    setTasks(newTasks);
  }, []);

  useEffect(() => {
    if (isFinished) return;
    if (timeLeft === 0) { setIsFinished(true); return; }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

    const handleNext = () => {
    if (!input) return; 
    const numericInput = parseFloat(input.replace(',', '.'));
    
    let newScore = score;
    if (numericInput === tasks[currentIndex].answer) {
      newScore += 1;
      setScore(newScore);
      addSolvedTask(); // <-- Сохраняем решенную задачу
    }
    
    setInput('');
    
    if (currentIndex === 9) {
      setIsFinished(true);
      updateBestExam(newScore); // <-- Сохраняем рекорд экзамена
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  if (tasks.length === 0) return null;

  if (isFinished) {
    return (
      <div className="min-h-screen p-8 flex flex-col items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Экзамен завершен!</h1>
          <div className="text-5xl font-bold text-blue-600 mb-4">{score} / 10</div>
          <p className="text-gray-500 mb-8">
            {score >= 8 ? 'Отличный результат!' : score >= 5 ? 'Хорошо, но есть над чем работать.' : 'Нужно еще потренироваться.'}
          </p>
          <button onClick={() => navigate('/')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition">
            Вернуться в меню
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = (currentIndex / 10) * 100;

  return (
    <div className="min-h-screen p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        {/* Верхняя панель с таймером и прогрессом */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="text-lg font-semibold text-gray-700">
              Вопрос <span className="text-blue-600">{currentIndex + 1}</span> из 10
            </div>
            <div className={`text-lg font-mono font-bold ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-gray-700'}`}>
              ⏱ {formatTime(timeLeft)}
            </div>
          </div>
          
          {/* Полоса прогресса */}
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-blue-600 h-3 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Карточка с задачей */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl text-gray-800 mb-8 min-h-[60px] leading-relaxed">
            {tasks[currentIndex].text}
          </h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ответ..."
              className="border-2 border-gray-200 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-blue-500"
              onKeyDown={(e) => e.key === 'Enter' && handleNext()}
            />
            <button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition">
              {currentIndex === 9 ? 'Завершить' : 'Далее →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
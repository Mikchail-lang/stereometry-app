import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const cards = [
  { question: 'Объем куба', answer: 'V = a³' },
  { question: 'Площадь поверхности куба', answer: 'S = 6a²' },
  { question: 'Объем параллелепипеда', answer: 'V = a × b × c' },
  { question: 'Объем призмы', answer: 'V = S_осн × h' },
  { question: 'Объем пирамиды', answer: 'V = (1/3) × S_осн × h' },
  { question: 'Объем цилиндра', answer: 'V = πr²h' },
  { question: 'Объем конуса', answer: 'V = (1/3)πr²h' },
  { question: 'Объем шара', answer: 'V = (4/3)πr³' },
  { question: 'Площадь поверхности шара', answer: 'S = 4πr²' },
  { question: 'Площадь боковой поверхности цилиндра', answer: 'S = 2πrh' },
  { question: 'Площадь боковой поверхности конуса', answer: 'S = πrl' },
  { question: 'Квадрат диагонали параллелепипеда', answer: 'd² = a² + b² + c²' },
  { question: 'Квадрат диагонали куба', answer: 'd² = 3a²' },
];

export default function Flashcards() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="min-h-screen p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        <button onClick={() => navigate('/')} className="text-blue-500 hover:underline mb-6 inline-block font-medium">
          ← Назад в меню
        </button>
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Флешкарты: Формулы</h1>

        {/* Карточка */}
        <div 
          className="relative w-full h-[300px] cursor-pointer perspective-1000"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            {/* Лицевая сторона (вопрос) */}
            <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-lg border border-gray-100 flex items-center justify-center p-6">
              <h2 className="text-2xl font-semibold text-gray-800 text-center">{cards[currentIndex].question}</h2>
            </div>
            {/* Обратная сторона (ответ) */}
            <div className="absolute w-full h-full backface-hidden bg-indigo-50 rounded-2xl shadow-lg border border-indigo-100 flex items-center justify-center p-6 rotate-y-180">
              <h2 className="text-3xl font-bold text-indigo-700 text-center">{cards[currentIndex].answer}</h2>
            </div>
          </div>
        </div>

        {/* Кнопки навигации */}
        <div className="flex justify-between items-center mt-8">
          <button onClick={handlePrev} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-xl transition">
            ← Назад
          </button>
          <span className="text-gray-500 font-medium">{currentIndex + 1} / {cards.length}</span>
          <button onClick={handleNext} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-xl transition">
            Вперед →
          </button>
        </div>
      </div>
    </div>
  );
}
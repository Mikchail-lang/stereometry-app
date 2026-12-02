import { useState, useEffect } from 'react';

// Тип для нашей задачи, чтобы TypeScript не ругался
type TaskType = {
  text: string;
  answer: number;
  hints: string[];
};

export default function TaskTrainer({ topicId }: { topicId?: string }) {
  const [task, setTask] = useState<TaskType>({ text: '', answer: 0, hints: [] });
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'error'>('idle');
  const [hintsShown, setHintsShown] = useState(0);

   const generateTask = (): TaskType => {
    if (topicId === 'polyhedra') {
      const a = Math.floor(Math.random() * 5) + 2;
      return {
        text: `Ребро куба равно ${a}. Найдите его объем (V).`,
        answer: a * a * a,
        hints: [
          "Формула объема куба: V = a³",
          `Подставь значение в формулу: V = ${a} × ${a} × ${a}`,
          `Решение: ${a} × ${a} = ${a*a}, затем ${a*a} × ${a} = ${a*a*a}`
        ]
      };
    } 
    else if (topicId === 'liquid') {
      const r = Math.floor(Math.random() * 3) + 2;
      const h = Math.floor(Math.random() * 4) + 3;
      let r2 = r * r * h;
      let currentH = h;
      // Подбор высоты для красивого ответа
      if (r2 % 3 !== 0) {
         currentH = h + 1;
         r2 = r * r * currentH;
      }
      const answer = r2 / 3;
      return {
        text: `Конус имеет радиус основания ${r} и высоту ${currentH}. Найдите объем конуса, деленный на π (V/π).`,
        answer: answer,
        hints: [
          "Формула объема конуса: V = (1/3) × π × r² × h",
          `Так как нужно найти V/π, делим обе части на π: V/π = (1/3) × r² × h. Подставь числа: (1/3) × ${r}² × ${currentH}`,
          `Решение: ${r}² = ${r*r}. Умножаем на ${currentH}: ${r*r} × ${currentH} = ${r2}. Делим на 3: ${r2} / 3 = ${answer}`
        ]
      };
    } 
    // НОВЫЙ БЛОК ДЛЯ ТЕМЫ ОТНОШЕНИЙ
    else if (topicId === 'ratios') {
      const type = Math.floor(Math.random() * 2); // 0 или 1
      
      if (type === 0) {
        // Задача на увеличение размеров
        const k = Math.floor(Math.random() * 3) + 2; // k от 2 до 4
        return {
          text: `Все ребра куба увеличили в ${k} раза. Во сколько раз увеличится его объем?`,
          answer: k * k * k,
          hints: [
            "При увеличении линейных размеров в k раз, объем увеличивается в k³ раз.",
            `Формула: k³. Подставь k = ${k}`,
            `Решение: ${k} × ${k} × ${k} = ${k*k*k}`
          ]
        };
      } else {
        // Задача на сравнение цилиндра и конуса
        return {
          text: `Цилиндр и конус имеют общее основание и общую высоту. Во сколько раз объем цилиндра больше объема конуса?`,
          answer: 3,
          hints: [
            "Вспомни формулы: V цилиндра = πr²h, V конуса = ⅓πr²h.",
            "Раздели объем цилиндра на объем конуса.",
            "Решение: (πr²h) / (⅓πr²h) = 3. Ответ всегда 3."
          ]
        };
      }
    }
    else {
      // По умолчанию (тела вращения) - цилиндр
      const r = Math.floor(Math.random() * 4) + 2;
      const h = Math.floor(Math.random() * 4) + 2;
      const answer = r * r * h;
      return {
        text: `Цилиндр имеет радиус основания ${r} и высоту ${h}. Найдите объем цилиндра, деленный на π (V/π).`,
        answer: answer,
        hints: [
          "Формула объема цилиндра: V = π × r² × h",
          `Так как нужно найти V/π, делим обе части на π: V/π = r² × h. Подставь числа: ${r}² × ${h}`,
          `Решение: ${r}² = ${r*r}. Умножаем на ${h}: ${r*r} × ${h} = ${answer}`
        ]
      };
    }
  };

  useEffect(() => {
    setTask(generateTask());
    setInput('');
    setStatus('idle');
    setHintsShown(0);
  }, [topicId]);

  const handleCheck = () => {
    const numericInput = parseFloat(input.replace(',', '.'));
    if (numericInput === task.answer) setStatus('correct');
    else setStatus('error');
  };

  const handleNext = () => {
    setTask(generateTask());
    setInput('');
    setStatus('idle');
    setHintsShown(0);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 mt-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Задача</h3>
        {/* Кнопка подсказки, скрывается, если все подсказки показаны */}
        {hintsShown < task.hints.length && (
          <button 
            onClick={() => setHintsShown(prev => prev + 1)}
            className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg hover:bg-yellow-200 transition font-medium"
          >
            💡 Подсказка {hintsShown + 1}
          </button>
        )}
      </div>
      
      <p className="text-gray-600 mb-4 text-lg">{task.text}</p>

      {/* Блок с подсказками */}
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

      <div className="flex items-center gap-4">
        <input
          type="text"
          value={input}
          onChange={(e) => { setInput(e.target.value); setStatus('idle'); }}
          placeholder="Ваш ответ..."
          className="border-2 border-gray-200 rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-blue-500"
        />
        <button onClick={handleCheck} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition">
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
  );
}
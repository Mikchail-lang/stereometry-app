export type Task = {
  text: string;
  answer: number;
  hints: string[];
  shapeId: string;
};

export const generateTask = (topicId?: string): Task => {
  // 1. МНОГОГРАННИКИ (Куб или Пирамида)
  if (topicId === 'polyhedra') {
    const type = Math.floor(Math.random() * 3);
    
    if (type === 0) {
      const a = Math.floor(Math.random() * 5) + 2;
      return { text: `Ребро куба равно ${a}. Найдите его объем (V).`, answer: a * a * a, shapeId: 'cube', hints: ["Формула: V = a³", `V = ${a} × ${a} × ${a}`, `V = ${a*a*a}`] };
    } else if (type === 1) {
      const a = Math.floor(Math.random() * 5) + 2;
      return { text: `Ребро куба равно ${a}. Найдите площадь его полной поверхности (S).`, answer: 6 * a * a, shapeId: 'cube', hints: ["Формула: S = 6 × a²", `S = 6 × ${a}² = 6 × ${a*a}`, `S = ${6 * a * a}`] };
    } else {
      const a = Math.floor(Math.random() * 4) + 2;
      const h = [3, 6, 9][Math.floor(Math.random() * 3)];
      return { text: `В основании правильной четырехугольной пирамиды лежит квадрат со стороной ${a}. Высота пирамиды равна ${h}. Найдите ее объем (V).`, answer: (1 / 3) * a * a * h, shapeId: 'pyramid', hints: ["Формула: V = (1/3) × S_осн × h", `Площадь основания: S = ${a} × ${a} = ${a*a}`, `V = (1/3) × ${a*a} × ${h} = ${(1/3)*a*a*h}`] };
    }
  }

  // 2. ТЕЛА ВРАЩЕНИЯ (Ловушки на диаметр!)
  if (topicId === 'revolution') {
    const type = Math.floor(Math.random() * 5); // Увеличили разброс до 5 типов задач
    
    if (type === 0) {
      // Цилиндр (дан радиус)
      const r = Math.floor(Math.random() * 4) + 2;
      const h = Math.floor(Math.random() * 4) + 2;
      return { text: `Цилиндр: радиус основания ${r}, высота ${h}. Найдите V/π.`, answer: r * r * h, shapeId: 'cylinder', hints: ["Формула: V = πr²h", `V/π = ${r}² × ${h}`, `V/π = ${r*r*h}`] };
    } else if (type === 1) {
      // Цилиндр (ЛОВУШКА: дан диаметр)
      const d = (Math.floor(Math.random() * 3) + 2) * 2; // Четный диаметр (4, 6, 8)
      const r = d / 2;
      const h = Math.floor(Math.random() * 4) + 2;
      return { 
        text: `Диаметр основания цилиндра равен ${d}, высота ${h}. Найдите объем, деленный на π (V/π).`, 
        answer: r * r * h, 
        shapeId: 'cylinder', 
        hints: [
          "⚠️ Внимание! В условии дан диаметр, а в формуле нужен радиус. Радиус = диаметр / 2.",
          `Радиус r = ${d} / 2 = ${r}. Формула: V/π = r² × h`,
          `Решение: ${r}² × ${h} = ${r*r} × ${h} = ${r*r*h}`
        ] 
      };
    } else if (type === 2) {
      // Шар (дан радиус)
      const isVolume = Math.random() > 0.5;
      const r = [3, 6, 9][Math.floor(Math.random() * 3)];
      if (isVolume) {
        return { text: `Радиус шара равен ${r}. Найдите его объем, деленный на π (V/π).`, answer: (4 / 3) * r * r * r, shapeId: 'sphere', hints: ["Формула: V = (4/3)πr³", `V/π = (4/3) × ${r}³`, `V/π = (4 × ${r*r*r}) / 3 = ${(4/3)*r*r*r}`] };
      } else {
        return { text: `Радиус шара равен ${r}. Найдите площадь его поверхности, деленную на π (S/π).`, answer: 4 * r * r, shapeId: 'sphere', hints: ["Формула: S = 4πr²", `S/π = 4 × ${r}²`, `S/π = 4 × ${r*r} = ${4*r*r}`] };
      }
    } else if (type === 3) {
      // Шар (ЛОВУШКА: дан диаметр)
      const d = [6, 12, 18][Math.floor(Math.random() * 3)];
      const r = d / 2;
      return { 
        text: `Диаметр шара равен ${d}. Найдите его объем, деленный на π (V/π).`, 
        answer: (4 / 3) * r * r * r, 
        shapeId: 'sphere', 
        hints: [
          "⚠️ Внимание! Сначала найди радиус. Радиус = диаметр / 2.",
          `r = ${d} / 2 = ${r}. Формула: V/π = (4/3) × r³`,
          `Решение: (4/3) × ${r}³ = (4 × ${r*r*r}) / 3 = ${(4/3)*r*r*r}`
        ] 
      };
    } else {
      // Конус (ЛОВУШКА: дан диаметр)
      const d = (Math.floor(Math.random() * 3) + 2) * 2; 
      const r = d / 2;
      const h = [3, 6, 9][Math.floor(Math.random() * 3)]; // Кратно 3 для красивого ответа
      return { 
        text: `Диаметр основания конуса равен ${d}, высота ${h}. Найдите объем, деленный на π (V/π).`, 
        answer: (1 / 3) * r * r * h, 
        shapeId: 'cone', 
        hints: [
          "⚠️ В условии диаметр! Радиус = диаметр / 2.",
          `r = ${d} / 2 = ${r}. Формула: V/π = (1/3) × r² × h`,
          `Решение: (1/3) × ${r}² × ${h} = (1/3) × ${r*r} × ${h} = ${(1/3)*r*r*h}`
        ] 
      };
    }
  }

  // 3. ЖИДКОСТЬ (Погружение детали)
  if (topicId === 'liquid') {
    const r = Math.floor(Math.random() * 3) + 2;
    const hDiff = Math.floor(Math.random() * 3) + 1; 
    return { text: `В цилиндрический сосуд налили воду. Радиус сосуда ${r}. При полном погружении детали уровень воды поднялся на ${hDiff}. Найдите объем детали, деленный на π (V/π).`, answer: r * r * hDiff, shapeId: 'cone', hints: ["Объем детали равен объему вытесненной воды.", "Формула объема цилиндра: V = πr²h", `V/π = ${r}² × ${hDiff} = ${r*r*hDiff}`] };
  }

  // 4. ОТНОШЕНИЯ
  if (topicId === 'ratios') {
    const type = Math.floor(Math.random() * 2);
    if (type === 0) {
      const k = Math.floor(Math.random() * 3) + 2;
      return { text: `Все ребра куба увеличили в ${k} раза. Во сколько раз увеличится площадь его поверхности?`, answer: k * k, shapeId: 'ratio-group', hints: ["Площадь измеряется в квадратах (k²).", `Формула: k²`, `Решение: ${k}² = ${k*k}`] };
    } else {
      return { text: `Цилиндр и конус имеют общее основание и общую высоту. Во сколько раз объем цилиндра больше объема конуса?`, answer: 3, shapeId: 'ratio-group', hints: ["Вспомни формулы: V цил = πr²h, V кон = ⅓πr²h.", "Раздели объем цилиндра на объем конуса.", "Ответ: 3"] };
    }
  }

  // Для экзамена (случайная тема)
  const randomTopics = ['polyhedra', 'revolution', 'liquid', 'ratios'];
  return generateTask(randomTopics[Math.floor(Math.random() * randomTopics.length)]);
};
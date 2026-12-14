export type Task = {
  text: string;
  answer: number;
  hints: string[];
  shapeId:
    | 'cube'
    | 'parallelepiped'
    | 'pyramid'
    | 'cylinder'
    | 'cone'
    | 'sphere'
    | 'ratio-group'
    | 'cube-with-sphere'
    | 'cube-section'
    | 'prism'
    | 'cube-angle'
    | 'cylinder-with-sphere'
    | 'parallelepiped-with-sphere'
    | 'section-2d'
    | 'cone-with-sphere'
    | 'skew-lines';
};

export const generateTask = (topicId?: string): Task => {
  // 1. МНОГОГРАННИКИ
  if (topicId === 'polyhedra') {
    const type = Math.floor(Math.random() * 18);

    if (type === 0) {
      const a = Math.floor(Math.random() * 5) + 2;
      return {
        text: `Ребро куба равно ${a}. Найдите его объем (V).`,
        answer: a * a * a,
        shapeId: 'cube',
        hints: ['Формула: V = a³', `V = ${a} × ${a} × ${a}`, `V = ${a * a * a}`],
      };
    } else if (type === 1) {
      const a = Math.floor(Math.random() * 5) + 2;
      return {
        text: `Ребро куба равно ${a}. Найдите площадь его полной поверхности (S).`,
        answer: 6 * a * a,
        shapeId: 'cube',
        hints: [
          'Формула: S = 6 × a²',
          `S = 6 × ${a}² = 6 × ${a * a}`,
          `S = ${6 * a * a}`,
        ],
      };
    } else if (type === 2) {
      const a = Math.floor(Math.random() * 4) + 2;
      const v = a * a * a;
      const d = a * Math.sqrt(3);
      return {
        text: `Объем куба равен ${v}. Найдите его диагональ.`,
        answer: Number(d.toFixed(2)),
        shapeId: 'cube',
        hints: [
          'Объем куба: V = a³. Отсюда ребро a = ∛V.',
          `Ребро: a = ∛${v} = ${a}. Формула диагонали: d = a√3.`,
          `d = ${a}√3 ≈ ${Number(d.toFixed(2))}`,
        ],
      };
    } else if (type === 3) {
      const a = Math.floor(Math.random() * 3) + 2;
      const s = 6 * a * a;
      return {
        text: `Площадь поверхности куба равна ${s}. Найдите его объем.`,
        answer: a * a * a,
        shapeId: 'cube',
        hints: [
          'Площадь поверхности: S = 6a². Отсюда a² = S/6.',
          `a² = ${s} / 6 = ${a * a}. Значит, ребро a = ${a}.`,
          `Объем: V = a³ = ${a}³ = ${a * a * a}`,
        ],
      };
    } else if (type === 4) {
      const a = Math.floor(Math.random() * 5) + 2;
      const b = Math.floor(Math.random() * 5) + 2;
      const c = Math.floor(Math.random() * 5) + 2;
      const d2 = a * a + b * b + c * c;
      return {
        text: `В прямоугольном параллелепипеде ребра, выходящие из одной вершины, равны ${a}, ${b} и ${c}. Найдите квадрат диагонали параллелепипеда.`,
        answer: d2,
        shapeId: 'parallelepiped',
        hints: [
          'Формула квадрата диагонали: d² = a² + b² + c²',
          `d² = ${a}² + ${b}² + ${c}²`,
          `d² = ${a * a} + ${b * b} + ${c * c} = ${d2}`,
        ],
      };
    } else if (type === 5) {
      const a = Math.floor(Math.random() * 3) + 2;
      const b = Math.floor(Math.random() * 3) + 2;
      const c = Math.floor(Math.random() * 5) + 2;
      const s = 2 * (a * b + a * c + b * c);
      return {
        text: `Два ребра прямоугольного параллелепипеда, выходящие из одной вершины, равны ${a} и ${b}. Площадь поверхности этого параллелепипеда равна ${s}. Найдите третье ребро.`,
        answer: c,
        shapeId: 'parallelepiped',
        hints: [
          'Формула площади поверхности: S = 2(ab + ac + bc)',
          `Подставь известные: ${s} = 2(${a * b} + ${a}·c + ${b}·c)`,
          `Упрости и найди c: c = ${c}`,
        ],
      };
    } else if (type === 6) {
      const a = Math.floor(Math.random() * 5) + 2;
      const b = Math.floor(Math.random() * 5) + 2;
      const c = Math.floor(Math.random() * 5) + 2;
      return {
        text: `Ребра прямоугольного параллелепипеда, выходящие из одной вершины, равны ${a}, ${b}, ${c}. Найдите его объем (V).`,
        answer: a * b * c,
        shapeId: 'parallelepiped',
        hints: [
          'Формула объема параллелепипеда: V = a × b × c',
          `V = ${a} × ${b} × ${c}`,
          `V = ${a * b * c}`,
        ],
      };
    } else if (type === 7) {
      const d = Math.floor(Math.random() * 3) + 2;
      const v = d * d * d;
      return {
        text: `В куб вписана сфера с диаметром ${d}. Найдите объем куба.`,
        answer: v,
        shapeId: 'cube-with-sphere',
        hints: [
          'Если сфера вписана в куб, то её диаметр равен ребру куба.',
          `Значит, ребро куба a = ${d}. Формула объема: V = a³.`,
          `V = ${d}³ = ${v}`,
        ],
      };
    } else if (type === 8) {
      const a = Math.floor(Math.random() * 3) + 2;
      const s = a * a * Math.sqrt(2);
      return {
        text: `Ребро куба равно ${a}. Найдите площадь диагонального сечения куба.`,
        answer: Number(s.toFixed(2)),
        shapeId: 'cube-section',
        hints: [
          'Диагональное сечение куба — это прямоугольник со сторонами a и a√2.',
          `Площадь: S = a × a√2 = ${a} × ${a}√2 = ${a * a}√2.`,
          `S ≈ ${Number(s.toFixed(2))}`,
        ],
      };
    } else if (type === 9) {
      const s_osn = Math.floor(Math.random() * 5) + 2;
      const h = Math.floor(Math.random() * 4) + 2;
      const v = s_osn * h;
      return {
        text: `В основании прямой призмы лежит треугольник площадью ${s_osn}. Высота призмы равна ${h}. Найдите объем призмы.`,
        answer: v,
        shapeId: 'prism',
        hints: ['Формула объема призмы: V = S_осн × h', `V = ${s_osn} × ${h}`, `V = ${v}`],
      };
    } else if (type === 10) {
      const a = Math.floor(Math.random() * 4) + 2;
      const ap = Math.floor(Math.random() * 4) + 3;
      const s = 0.5 * 4 * a * ap;
      return {
        text: `В правильной четырехугольной пирамиде сторона основания равна ${a}, апофема равна ${ap}. Найдите площадь боковой поверхности.`,
        answer: s,
        shapeId: 'pyramid',
        hints: [
          'Формула площади боковой поверхности пирамиды: S_бок = (1/2) × P_осн × ap',
          `Периметр основания (квадрата): P = 4 × ${a} = ${4 * a}`,
          `S_бок = (1/2) × ${4 * a} × ${ap} = ${s}`,
        ],
      };
    } else if (type === 11) {
      const a = Math.floor(Math.random() * 5) + 2;
      const b = Math.floor(Math.random() * 5) + 2;
      const c = Math.floor(Math.random() * 5) + 2;
      const d2 = a * a + b * b + c * c;
      return {
        text: `В прямоугольном параллелепипеде ребра, выходящие из одной вершины, равны ${a}, ${b} и ${c}. Найдите квадрат расстояния между противоположными вершинами (квадрат диагонали).`,
        answer: d2,
        shapeId: 'parallelepiped',
        hints: [
          'Расстояние между противоположными вершинами — это диагональ параллелепипеда.',
          'Формула квадрата диагонали: d² = a² + b² + c²',
          `d² = ${a}² + ${b}² + ${c}² = ${a * a} + ${b * b} + ${c * c} = ${d2}`,
        ],
      };
    } else if (type === 12) {
      return {
        text: `Найдите угол между диагональю куба и плоскостью его основания. Ответ дайте в градусах.`,
        answer: 30,
        shapeId: 'cube-angle',
        hints: [
          'В кубе диагональ образует с плоскостью основания угол 30°.',
          'Это можно доказать через прямоугольный треугольник: диагональ куба, диагональ основания и ребро.',
          'Ответ: 30°',
        ],
      };
    } else if (type === 13) {
      const d = [4, 6, 8, 10][Math.floor(Math.random() * 4)];
      const s = 2 * d * d;
      return {
        text: `Диагональ куба равна ${d}. Найдите площадь его поверхности.`,
        answer: s,
        shapeId: 'cube',
        hints: [
          'Диагональ куба связана с ребром: d = a√3, отсюда a = d/√3.',
          'Площадь поверхности: S = 6a² = 6(d/√3)² = 6(d²/3) = 2d².',
          `S = 2 × ${d}² = 2 × ${d * d} = ${s}`,
        ],
      };
    } else if (type === 14) {
      const r = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
      const v = 2 * r * 2 * r * 2 * r;
      return {
        text: `В прямоугольный параллелепипед вписана сфера с радиусом ${r}. Найдите объем параллелепипеда.`,
        answer: v,
        shapeId: 'parallelepiped-with-sphere',
        hints: [
          'Если сфера вписана в прямоугольный параллелепипед, то это куб с ребром 2r.',
          `Объем куба: V = (2r)³ = (2 × ${r})³ = ${2 * r}³.`,
          `V = ${v}`,
        ],
      };
    } else if (type === 15) {
      const h1 = [20, 30, 40][Math.floor(Math.random() * 3)];
      const h2 = h1 + [3, 5, 7][Math.floor(Math.random() * 3)];
      const hDiff = h2 - h1;
      const s_osn = 10;
      const v = s_osn * hDiff;
      return {
        text: `В сосуд, имеющий форму правильной треугольной призмы, налили воду. Уровень воды поднялся с отметки ${h1} см до отметки ${h2} см. Найдите объем детали, если площадь основания сосуда равна ${s_osn} см².`,
        answer: v,
        shapeId: 'prism',
        hints: [
          'Объем детали равен объему вытесненной воды.',
          'Объем вытесненной воды — это объем призмы с площадью основания S и высотой, равной разнице уровней.',
          `h = ${h2} - ${h1} = ${hDiff}. V = S × h = ${s_osn} × ${hDiff} = ${v}`,
        ],
      };
    } else if (type === 16) {
      const k = Math.floor(Math.random() * 3) + 2;
      const s = 70 * k * k;
      return {
        text: `Площадь поверхности правильной треугольной призмы равна 70. Какой станет площадь поверхности призмы, если все её ребра увеличить в ${k} раза?`,
        answer: s,
        shapeId: 'prism',
        hints: [
          'При увеличении всех ребер в k раз площадь поверхности увеличивается в k² раз.',
          `k = ${k}, значит k² = ${k * k}.`,
          `Новая площадь = 70 × ${k * k} = ${s}`,
        ],
      };
    } else {
      // Скрещивающиеся прямые (2D-чертеж)
      return {
        text: `В кубе найдите угол между скрещивающимися прямыми A₁B₁ и BC₁. Ответ дайте в градусах.`,
        answer: 90,
        shapeId: 'skew-lines',
        hints: [
          'Скрещивающиеся прямые — это прямые, которые не лежат в одной плоскости и не пересекаются.',
          'Параллельно перенесите A₁B₁ в точку B — она совпадёт с ребром AB.',
          'Угол между AB и BC₁ равен 90°, так как ребро AB перпендикулярно всей грани BB₁C₁C.',
        ],
      };
    }
  }

  // 2. ТЕЛА ВРАЩЕНИЯ
  if (topicId === 'revolution') {
    const type = Math.floor(Math.random() * 7);

    if (type === 0) {
      const r = Math.floor(Math.random() * 4) + 2;
      const h = Math.floor(Math.random() * 4) + 2;
      return {
        text: `Цилиндр: радиус основания ${r}, высота ${h}. Найдите V/π.`,
        answer: r * r * h,
        shapeId: 'cylinder',
        hints: ['Формула: V = πr²h', `V/π = ${r}² × ${h}`, `V/π = ${r * r * h}`],
      };
    } else if (type === 1) {
      const d = (Math.floor(Math.random() * 3) + 2) * 2;
      const r = d / 2;
      const h = Math.floor(Math.random() * 4) + 2;
      return {
        text: `Диаметр основания цилиндра равен ${d}, высота ${h}. Найдите объем, деленный на π (V/π).`,
        answer: r * r * h,
        shapeId: 'cylinder',
        hints: [
          '⚠️ Внимание! В условии дан диаметр, а в формуле нужен радиус. Радиус = диаметр / 2.',
          `Радиус r = ${d} / 2 = ${r}. Формула: V/π = r² × h`,
          `Решение: ${r}² × ${h} = ${r * r} × ${h} = ${r * r * h}`,
        ],
      };
    } else if (type === 2) {
      const isVolume = Math.random() > 0.5;
      const r = [3, 6, 9][Math.floor(Math.random() * 3)];
      if (isVolume) {
        return {
          text: `Радиус шара равен ${r}. Найдите его объем, деленный на π (V/π).`,
          answer: (4 / 3) * r * r * r,
          shapeId: 'sphere',
          hints: [
            'Формула: V = (4/3)πr³',
            `V/π = (4/3) × ${r}³`,
            `V/π = (4 × ${r * r * r}) / 3 = ${(4 / 3) * r * r * r}`,
          ],
        };
      } else {
        return {
          text: `Радиус шара равен ${r}. Найдите площадь его поверхности, деленную на π (S/π).`,
          answer: 4 * r * r,
          shapeId: 'sphere',
          hints: [
            'Формула: S = 4πr²',
            `S/π = 4 × ${r}²`,
            `S/π = 4 × ${r * r} = ${4 * r * r}`,
          ],
        };
      }
    } else if (type === 3) {
      const d = [6, 12, 18][Math.floor(Math.random() * 3)];
      const r = d / 2;
      return {
        text: `Диаметр шара равен ${d}. Найдите его объем, деленный на π (V/π).`,
        answer: (4 / 3) * r * r * r,
        shapeId: 'sphere',
        hints: [
          '⚠️ Внимание! Сначала найди радиус. Радиус = диаметр / 2.',
          `r = ${d} / 2 = ${r}. Формула: V/π = (4/3) × r³`,
          `Решение: (4/3) × ${r}³ = (4 × ${r * r * r}) / 3 = ${(4 / 3) * r * r * r}`,
        ],
      };
    } else if (type === 4) {
      const d = (Math.floor(Math.random() * 3) + 2) * 2;
      const r = d / 2;
      const h = [3, 6, 9][Math.floor(Math.random() * 3)];
      return {
        text: `Диаметр основания конуса равен ${d}, высота ${h}. Найдите объем, деленный на π (V/π).`,
        answer: (1 / 3) * r * r * h,
        shapeId: 'cone',
        hints: [
          '⚠️ В условии диаметр! Радиус = диаметр / 2.',
          `r = ${d} / 2 = ${r}. Формула: V/π = (1/3) × r² × h`,
          `Решение: (1/3) × ${r}² × ${h} = (1/3) × ${r * r} × ${h} = ${(1 / 3) * r * r * h}`,
        ],
      };
    } else if (type === 5) {
      const r = [2, 3, 4][Math.floor(Math.random() * 3)];
      const v_cyl = 2 * r * r * r;
      return {
        text: `Шар вписан в цилиндр. Радиус шара равен ${r}. Найдите объем цилиндра, деленный на π (V/π).`,
        answer: v_cyl,
        shapeId: 'cylinder-with-sphere',
        hints: [
          'Если шар вписан в цилиндр, то высота цилиндра равна диаметру шара: h = 2R.',
          'Формула объема цилиндра: V = πR²h. Подставляем h = 2R: V = 2πR³.',
          `V/π = 2 × ${r}³ = 2 × ${r * r * r} = ${v_cyl}`,
        ],
      };
    } else {
      const r = [2, 3, 4][Math.floor(Math.random() * 3)];
      const v = (4 / 3) * r * r * r;
      return {
        text: `Шар вписан в конус. Радиус шара равен ${r}. Найдите объем шара, деленный на π (V/π).`,
        answer: v,
        shapeId: 'cone-with-sphere',
        hints: [
          'Формула объема шара: V = (4/3)πr³',
          `V/π = (4/3) × ${r}³ = (4 × ${r * r * r}) / 3`,
          `V/π = ${v}`,
        ],
      };
    }
  }

  // 3. ЖИДКОСТЬ
  if (topicId === 'liquid') {
    const r = Math.floor(Math.random() * 3) + 2;
    const hDiff = Math.floor(Math.random() * 3) + 1;
    return {
      text: `В цилиндрический сосуд налили воду. Радиус сосуда ${r}. При полном погружении детали уровень воды поднялся на ${hDiff}. Найдите объем детали, деленный на π (V/π).`,
      answer: r * r * hDiff,
      shapeId: 'cone',
      hints: [
        'Объем детали равен объему вытесненной воды.',
        'Формула объема цилиндра: V = πr²h',
        `V/π = ${r}² × ${hDiff} = ${r * r * hDiff}`,
      ],
    };
  }

  // 4. ОТНОШЕНИЯ
  if (topicId === 'ratios') {
    const type = Math.floor(Math.random() * 2);
    if (type === 0) {
      const k = Math.floor(Math.random() * 3) + 2;
      return {
        text: `Все ребра куба увеличили в ${k} раза. Во сколько раз увеличится площадь его поверхности?`,
        answer: k * k,
        shapeId: 'ratio-group',
        hints: ['Площадь измеряется в квадратах (k²).', `Формула: k²`, `Решение: ${k}² = ${k * k}`],
      };
    } else {
      return {
        text: `Цилиндр и конус имеют общее основание и общую высоту. Во сколько раз объем цилиндра больше объема конуса?`,
        answer: 3,
        shapeId: 'ratio-group',
        hints: [
          'Вспомни формулы: V цил = πr²h, V кон = ⅓πr²h.',
          'Раздели объем цилиндра на объем конуса.',
          'Ответ: 3',
        ],
      };
    }
  }

  // Для экзамена (случайная тема)
  const randomTopics = ['polyhedra', 'revolution', 'liquid', 'ratios'];
  return generateTask(randomTopics[Math.floor(Math.random() * randomTopics.length)]);
};
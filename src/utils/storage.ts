// Тип для статистики
export type Stats = {
  totalSolved: number;
  streak: number;
  lastDate: string;
  bestExam: number;
};

// Получаем текущую статистику из памяти браузера
export const getStats = (): Stats => {
  const data = localStorage.getItem('stereometry_stats');
  if (data) return JSON.parse(data);
  return { totalSolved: 0, streak: 0, lastDate: '', bestExam: 0 };
};

// Сохраняем обновленную статистику
const saveStats = (stats: Stats) => {
  localStorage.setItem('stereometry_stats', JSON.stringify(stats));
};

// Вызывается при загрузке главного экрана (считает дни подряд)
export const registerVisit = (): Stats => {
  const stats = getStats();
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (stats.lastDate !== today) {
    if (stats.lastDate === yesterday) {
      stats.streak += 1; // Зашел вчера и сегодня - режим продолжается
    } else {
      stats.streak = 1; // Зашел сегодня впервые или пропустил день
    }
    stats.lastDate = today;
    saveStats(stats);
  }
  return stats;
};

// Вызывается, когда ученик решает задачу верно
export const addSolvedTask = () => {
  const stats = getStats();
  stats.totalSolved += 1;
  saveStats(stats);
};

// Вызывается в конце экзамена
export const updateBestExam = (score: number) => {
  const stats = getStats();
  if (score > stats.bestExam) {
    stats.bestExam = score;
    saveStats(stats);
  }
};
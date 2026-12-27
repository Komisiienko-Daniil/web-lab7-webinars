/**
 * Набір навчальних вебінарів для каталогу (Лабораторна робота № 7, Варіант 10).
 * Містить 9 записів у 5 тематичних напрямах.
 */
export const webinars = [
  {
    id: 1,
    title: 'Сучасна верстка на CSS Grid та Flexbox',
    topic: 'Frontend',
    speaker: 'Олена Коваленко',
    date: '2026-10-14',
    durationMinutes: 60,
    level: 'Початковий',
    format: 'Запис'
  },
  {
    id: 2,
    title: 'Оптимізація продуктивності веб-інтерфейсів та доступність (a11y)',
    topic: 'Frontend',
    speaker: 'Ігор Бондаренко',
    date: '2026-11-05',
    durationMinutes: 75,
    level: 'Середній',
    format: 'Онлайн'
  },
  {
    id: 3,
    title: 'Автоматизоване модульне тестування JavaScript із node:test',
    topic: 'Frontend',
    speaker: 'Максим Кравченко',
    date: '2026-12-10',
    durationMinutes: 65,
    level: 'Початковий',
    format: 'Запис'
  },
  {
    id: 4,
    title: 'Побудова REST API на Node.js та Express: валідація і помилки',
    topic: 'Backend',
    speaker: 'Андрій Савченко',
    date: '2026-10-21',
    durationMinutes: 90,
    level: 'Середній',
    format: 'Запис'
  },
  {
    id: 5,
    title: 'Автоматизація CI/CD у GitHub Actions з нуля',
    topic: 'DevOps',
    speaker: 'Марія Ткаченко',
    date: '2026-11-12',
    durationMinutes: 80,
    level: 'Початковий',
    format: 'Онлайн'
  },
  {
    id: 6,
    title: 'Багатоетапне збирання Docker-образів (Multi-stage builds)',
    topic: 'DevOps',
    speaker: 'Дмитро Мельник',
    date: '2026-11-19',
    durationMinutes: 70,
    level: 'Середній',
    format: 'Онлайн'
  },
  {
    id: 7,
    title: 'Реляційне моделювання та безпечні параметризовані SQL-запити',
    topic: 'Бази даних',
    speaker: 'Наталія Лисенко',
    date: '2026-10-28',
    durationMinutes: 85,
    level: 'Початковий',
    format: 'Запис'
  },
  {
    id: 8,
    title: 'Індекси, транзакції та ACID у SQLite і PostgreSQL',
    topic: 'Бази даних',
    speaker: 'Сергій Петренко',
    date: '2026-11-26',
    durationMinutes: 95,
    level: 'Просунутий',
    format: 'Онлайн'
  },
  {
    id: 9,
    title: 'Захист вебзастосунків від XSS, CSRF та SQL-ін’єкцій',
    topic: 'Кібербезпека',
    speaker: 'Ірина Шевчук',
    date: '2026-12-03',
    durationMinutes: 80,
    level: 'Середній',
    format: 'Онлайн'
  }
];

/**
 * Повертає відсортований список унікальних тематик вебінарів без мутації вхідного масиву.
 * @param {Array<{topic: string}>} items
 * @returns {string[]}
 */
export function getTopics(items) {
  const unique = new Set(items.map(item => item.topic.trim()));
  return [...unique].sort((a, b) => a.localeCompare(b, 'uk'));
}

/**
 * Фільтрує вебінари за пошуковим запитом (назва, спікер, тематика, рівень)
 * та вибраною тематикою ('all' або порожнє значення — без обмеження).
 * @param {Array<object>} items
 * @param {string} [query='']
 * @param {string} [topic='all']
 * @returns {Array<object>}
 */
export function filterWebinars(items, query = '', topic = 'all') {
  const normalizedQuery = String(query ?? '').trim().toLowerCase();
  const normalizedTopic = String(topic ?? 'all').trim().toLowerCase();

  return items.filter(item => {
    const matchesTopic =
      !normalizedTopic ||
      normalizedTopic === 'all' ||
      item.topic.toLowerCase() === normalizedTopic;

    if (!matchesTopic) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.title,
      item.speaker,
      item.topic,
      item.level,
      item.format
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Форматує дату YYYY-MM-DD у формат DD.MM.YYYY для відображення в інтерфейсі.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatDateUk(isoDate) {
  const parts = String(isoDate ?? '').split('-');
  if (parts.length !== 3) {
    return String(isoDate ?? '');
  }
  const [year, month, day] = parts;
  return `${day}.${month}.${year}`;
}

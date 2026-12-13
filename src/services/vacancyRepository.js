const VACANCIES_STORAGE_KEY = 'hr-module-vacancies';
const CANDIDATES_STORAGE_KEY = 'hr-module-candidates';
const TEST_DATA_STORAGE_KEY = 'hr-module-test-data-added';

const readArray = (key) => {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeArray = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The UI state remains available if storage is unavailable.
  }
};

const DEFAULT_VACANCIES = [
  {
    id: 'vac-test-1',
    title: 'Главный бухгалтер',
    department: 'Бухгалтерия',
    status: 'open',
    salaryFrom: '18 000 000',
    salaryTo: '25 000 000',
    currency: 'сум',
    startDate: '13.12.2026',
    deadline: '31.12.2026',
    daysLeft: 18,
    createdAt: '13.12.2026',
    hhPublished: true,
    adsStatus: 'Активна (HeadHunter)',
    description: 'Ведение бухгалтерского и налогового учета, подготовка отчетности и контроль финансовых процессов.',
    interviewers: [
      { name: 'Азиз Одилов', role: 'Начальник отдела', initials: 'АО', color: 'bg-indigo-600' },
      { name: 'Нилуфар Садыкова', role: 'Финансовый директор', initials: 'НС', color: 'bg-slate-700' },
    ],
    formFields: [
      { id: 'f1', label: 'Имя', type: 'text', required: true, enabled: true },
      { id: 'f2', label: 'Фамилия', type: 'text', required: true, enabled: true },
      { id: 'f3', label: 'Номер телефона', type: 'tel', required: true, enabled: true },
      { id: 'f4', label: 'Дополнительные контакты', type: 'text', required: false, enabled: true },
      { id: 'f5', label: 'Резюме', type: 'url', required: false, enabled: true },
    ],
  },
  {
    id: 'vac-test-2',
    title: 'Юрист по корпоративному праву',
    department: 'Юридический блок',
    status: 'open',
    salaryFrom: '15 000 000',
    salaryTo: '22 000 000',
    currency: 'сум',
    startDate: '13.12.2026',
    deadline: '28.12.2026',
    daysLeft: 15,
    createdAt: '13.12.2026',
    hhPublished: true,
    adsStatus: 'Активна (HeadHunter)',
    description: 'Сопровождение договорной работы, корпоративных сделок и юридических рисков компании.',
    interviewers: [
      { name: 'Азиз Одилов', role: 'Начальник отдела', initials: 'АО', color: 'bg-indigo-600' },
      { name: 'Олег Мирзаев', role: 'Юридический директор', initials: 'ОМ', color: 'bg-slate-700' },
    ],
    formFields: [
      { id: 'f1', label: 'Имя', type: 'text', required: true, enabled: true },
      { id: 'f2', label: 'Фамилия', type: 'text', required: true, enabled: true },
      { id: 'f3', label: 'Номер телефона', type: 'tel', required: true, enabled: true },
      { id: 'f4', label: 'Портфолио', type: 'url', required: false, enabled: true },
    ],
  },
];

const DEFAULT_CANDIDATES = [
  {
    id: 'cand-test-1',
    vacancyId: 'vac-test-1',
    fullName: 'Дилноза Рахимова',
    sourceTitle: 'Отклик с HeadHunter',
    appliedDate: '13.12.2026',
    phone: '+998 90 123-45-67',
    telegram: '@dilnoza_buh',
    portfolio: '—',
    desiredSalary: '22 000 000 сум',
    stage: 'interview1_done',
    rejected: false,
    pdfFile: 'Rahimova_Dilnoza.pdf',
    interviewer2: 'Нилуфар Садыкова',
    interview2Date: '—',
    interview2Status: 'pending',
    stageHistory: [{ stageId: 'interview1_done', date: '13.12.2026', author: 'Азиз Одилов', comment: 'Первое собеседование успешно пройдено.' }],
    resumePreview: {
      position: 'Главный бухгалтер',
      age: '31 год',
      experience: '7 лет',
      education: 'Ташкентский финансовый институт',
      skills: ['1С 8.3', 'Налоговая отчетность', 'МСФО'],
      jobs: [{ company: 'ООО «Нексус»', role: 'Главный бухгалтер', period: '2021 — н.в.', desc: 'Полное бухгалтерское сопровождение.' }],
    },
  },
  {
    id: 'cand-test-2',
    vacancyId: 'vac-test-1',
    fullName: 'Сардор Усманов',
    sourceTitle: 'Ручное добавление',
    appliedDate: '12.12.2026',
    phone: '+998 90 555-10-20',
    telegram: '@sardor_finance',
    portfolio: '—',
    desiredSalary: '20 000 000 сум',
    stage: 'review',
    rejected: false,
    pdfFile: 'Usmanov_Sardor.pdf',
    interviewer2: 'Не назначен',
    interview2Date: '—',
    interview2Status: 'pending',
    stageHistory: [{ stageId: 'review', date: '13.12.2026', author: 'Азиз Одилов', comment: 'Резюме передано на рассмотрение.' }],
    resumePreview: {
      position: 'Старший бухгалтер',
      age: '29 лет',
      experience: '5 лет',
      education: 'Восточный университет',
      skills: ['1С 8.3', 'РКК', 'НДС'],
      jobs: [{ company: 'АО «Орион»', role: 'Старший бухгалтер', period: '2022 — н.в.', desc: 'Налоговый учет и отчетность.' }],
    },
  },
  {
    id: 'cand-test-3',
    vacancyId: 'vac-test-2',
    fullName: 'Малика Хакимова',
    sourceTitle: 'Отклик с HeadHunter',
    appliedDate: '13.12.2026',
    phone: '+998 93 222-33-44',
    telegram: '@malika_law',
    portfolio: 'https://example.com/malika-hakimova',
    desiredSalary: '21 000 000 сум',
    stage: 'interview1_inv',
    rejected: false,
    pdfFile: 'Hakimova_Malika.pdf',
    interviewer2: 'Олег Мирзаев',
    interview2Date: '—',
    interview2Status: 'pending',
    stageHistory: [{ stageId: 'interview1_inv', date: '13.12.2026', author: 'Олег Мирзаев', comment: 'Кандидат приглашен на собеседование.' }],
    resumePreview: {
      position: 'Юрист',
      age: '32 года',
      experience: '8 лет',
      education: 'Ташкентский государственный юридический университет',
      skills: ['Корпоративное право', 'Договорная работа', 'Due diligence'],
      jobs: [{ company: 'Юридическая компания «Lex»', role: 'Юрист по корпоративным вопросам', period: '2020 — н.в.', desc: 'Сопровождение сделок и договоров.' }],
    },
  },
];

const mergeDefaultsOnce = (key, defaults) => {
  if (localStorage.getItem(TEST_DATA_STORAGE_KEY) === 'true') {
    return readArray(key);
  }

  const current = readArray(key);
  const merged = [...current];

  defaults.forEach((item) => {
    if (!merged.some((entry) => entry.id === item.id)) {
      merged.push(item);
    }
  });

  writeArray(key, merged);
  return merged;
};

export const vacancyRepository = {
  getVacancies: () => mergeDefaultsOnce(VACANCIES_STORAGE_KEY, DEFAULT_VACANCIES),
  saveVacancies: (vacancies) => writeArray(VACANCIES_STORAGE_KEY, vacancies),
  getCandidates: () => {
    const candidates = mergeDefaultsOnce(CANDIDATES_STORAGE_KEY, DEFAULT_CANDIDATES);
    localStorage.setItem(TEST_DATA_STORAGE_KEY, 'true');
    return candidates;
  },
  saveCandidates: (candidates) => writeArray(CANDIDATES_STORAGE_KEY, candidates),
};

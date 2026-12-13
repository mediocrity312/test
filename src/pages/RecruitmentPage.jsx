import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader.jsx';
import AppSidebar from '../components/AppSidebar.jsx';
import { vacancyRepository } from '../services/vacancyRepository.js';
import { THEMES } from '../config/themes.js';
import { STAGES } from '../data/stages.js';
import {
  Briefcase,
  Calendar as CalendarIcon,
  Plus,
  Search,
  Archive,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Upload,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  Sliders,
  Eye,
  Download,
  Phone,
  DollarSign,
  Users,
  Building2,
  Sparkles,
  LayoutGrid,
  Check,
  X,
  ZoomIn,
  ZoomOut,
  Send,
  ExternalLink,
  Copy,
  Trash2,
  Edit3,
  BarChart3,
  Share2,
  AlertCircle
} from 'lucide-react';

/* Демоданные вакансий сохранены ниже только как справочный пример.
const DEMO_VACANCIES = [
  {
    id: 'vac-1',
    title: 'Гл. бухгалтер по РКК',
    department: 'Бухгалтерия',
    status: 'open',
    salaryFrom: '16 000 000',
    salaryTo: '20 000 000',
    currency: 'сум',
    startDate: '26.11.2026',
    deadline: '11.12.2026',
    daysLeft: 6,
    createdAt: '03.12.2026',
    hhPublished: true,
    adsStatus: 'Активна (HeadHunter)',
    description: 'Найти гл. буха на 5-ый сектор. Опыт работы от 5 лет в корпоративном секторе, знание МСФО и налогового кодекса РУз.',
    interviewers: [
      { name: 'Азиз Одилов', role: 'Начальник HR/IT', initials: 'АО', color: 'bg-indigo-600' },
      { name: 'Рустам Каримов', role: 'Финансовый директор', initials: 'РК', color: 'bg-emerald-600' },
      { name: 'Дилноза Саидова', role: 'HR-менеджер', initials: 'ДС', color: 'bg-amber-600' },
    ],
    formFields: [
      { id: 'f1', label: 'Имя', type: 'text', required: true, enabled: true },
      { id: 'f2', label: 'Фамилия', type: 'text', required: true, enabled: true },
      { id: 'f3', label: 'Номер телефона', type: 'tel', required: true, enabled: true },
      { id: 'f4', label: 'Дополнительные контакты (Telegram)', type: 'text', required: false, enabled: true },
      { id: 'f5', label: 'Ссылка на портфолио / резюме', type: 'url', required: false, enabled: true },
      { id: 'f6', label: 'Ожидаемая заработная плата', type: 'text', required: true, enabled: true },
    ]
  },
  {
    id: 'vac-2',
    title: 'Руководитель отдела контроля качества',
    department: 'Отдел качества',
    status: 'open',
    salaryFrom: '12 000 000',
    salaryTo: '15 000 000',
    currency: 'сум',
    startDate: '01.12.2026',
    deadline: '20.12.2026',
    daysLeft: 15,
    createdAt: '01.12.2026',
    hhPublished: true,
    adsStatus: 'Активна (HeadHunter)',
    description: 'Построение регламентов проверки качества обслуживания, проведение аудитов и обучение сотрудников.',
    interviewers: [
      { name: 'Азиз Одилов', role: 'Начальник отдела', initials: 'АО', color: 'bg-indigo-600' },
      { name: 'Тимур Алиев', role: 'Операционный директор', initials: 'ТА', color: 'bg-sky-600' },
    ],
    formFields: [
      { id: 'f1', label: 'Имя', type: 'text', required: true, enabled: true },
      { id: 'f2', label: 'Фамилия', type: 'text', required: true, enabled: true },
      { id: 'f3', label: 'Номер телефона', type: 'tel', required: true, enabled: true },
      { id: 'f4', label: 'Telegram / Контакты', type: 'text', required: false, enabled: true },
      { id: 'f5', label: 'Портфолио / Кейсы', type: 'url', required: false, enabled: true },
    ]
  },
  {
    id: 'vac-3',
    title: 'Старший специалист по работе с корп. клиентами',
    department: 'Корпоративный блок',
    status: 'archived',
    salaryFrom: '10 000 000',
    salaryTo: '14 000 000',
    currency: 'сум',
    startDate: '10.10.2026',
    deadline: '15.11.2026',
    daysLeft: 0,
    createdAt: '10.10.2026',
    hhPublished: false,
    adsStatus: 'Завершена',
    description: 'Сопровождение ключевых B2B-клиентов, ведение переговоров и продление контрактов.',
    interviewers: [
      { name: 'Дилноза Саидова', role: 'HR-менеджер', initials: 'ДС', color: 'bg-amber-600' },
    ],
    formFields: []
  }
];
*/

/* Демоданные кандидатов сохранены ниже только как справочный пример.
const DEMO_CANDIDATES = [
  {
    id: 'cand-1',
    vacancyId: 'vac-1',
    fullName: 'Кадырова Шахнозахон Шухратовна',
    sourceTitle: 'Отклик на вакансию: «Главный бухгалтер по работе с корпоративными клиентами» 1 декабря 2026',
    appliedDate: '03.12.2026',
    phone: '+998 90 806-54-34',
    telegram: '@shakhnoza_fin',
    portfolio: 'https://hh.uz/resume/shakhnoza-kadirova',
    desiredSalary: '15 000 000 сум',
    stage: 'interview2_inv',
    rejected: false,
    pdfFile: 'Qodirova Shaxnozaxon Shuxratovna.pdf',
    interviewer2: 'Рустам Каримов (Финансовый директор)',
    interview2Date: '05.12.2026 16:10',
    interview2Status: 'pending',
    stageHistory: [
      { stageId: 'selection', date: '03.12.2026 12:15', author: 'Дилноза С.', comment: 'Отличный профильный опыт 7 лет в банковской и корпоративной бухгалтерии.' },
      { stageId: 'review', date: '03.12.2026 12:16', author: 'Азиз О.', comment: 'Резюме согласовано с фин. блоком, приглашаем на первичный скрининг.' },
      { stageId: 'interview1_inv', date: '03.12.2026 16:00', author: 'Дилноза С.', statusLabel: 'Утверждено', comment: 'прошли 1 этап' },
      { stageId: 'interview1_done', date: '03.12.2026 12:18', author: 'Дилноза С.', comment: 'Уверенно ответила по налоговому учету и РКК. Рекомендована на 2-й этап.' },
      { stageId: 'interview2_inv', date: '05.12.2026 16:10', author: 'Азиз О.', statusLabel: 'В ожидании', comment: 'Назначено финальное интервью с финансовым директором.' },
    ],
    resumePreview: {
      position: 'Главный бухгалтер / Заместитель главного бухгалтера',
      age: '34 года, г. Ташкент',
      experience: '9 лет 4 месяца',
      education: 'Ташкентский финансовый институт (Бухгалтерский учет и аудит)',
      skills: ['1С:Бухгалтерия 8.3', 'МСФО', 'Налоговый кодекс РУз', 'Банк-Клиент / РКК', 'ВЭД и валютный контроль', 'Управленческий учет'],
      jobs: [
        { company: 'ООО «УзКорпФинанс»', role: 'Главный бухгалтер', period: '2021 — н.в.', desc: 'Полное ведение бухгалтерского и налогового учета группы компаний (штат 120 чел.), прохождение налоговых проверок без штрафов.' },
        { company: 'АКБ «Капитал Инвест»', role: 'Ведущий бухгалтер отдела РКК', period: '2017 — 2021', desc: 'Расчетно-кассовое обслуживание корпоративных клиентов, контроль валютных операций и закрытие операционного дня.' }
      ]
    }
  },
  {
    id: 'cand-2',
    vacancyId: 'vac-1',
    fullName: 'Мирзаев Бахтиёр Анварович',
    sourceTitle: 'Отклик на вакансию: «Главный бухгалтер по работе с корпоративными клиентами» 2 декабря 2026',
    appliedDate: '03.12.2026',
    phone: '+998 93 187-78-92',
    telegram: '@bakhtiyor_acc',
    portfolio: '—',
    desiredSalary: '20 000 000 сум',
    stage: 'review',
    rejected: false,
    pdfFile: 'Mirzaev_Baxtiyor_CV.pdf',
    interviewer2: 'Рустам Каримов (Финансовый директор)',
    interview2Date: '—',
    interview2Status: 'pending',
    stageHistory: [
      { stageId: 'selection', date: '03.12.2026 10:20', author: 'Дилноза С.', comment: 'Сильный бэкграунд в аудите, но запросил верхнюю планку ЗП.' },
      { stageId: 'review', date: '03.12.2026 14:05', author: 'Азиз О.', comment: 'На проверке у финансового директора.' },
    ],
    resumePreview: {
      position: 'Главный бухгалтер / Аудитор',
      age: '38 лет, г. Ташкент',
      experience: '12 лет',
      education: 'ТГЭУ, Финансы и кредит',
      skills: ['Аудит', '1С:ERP', 'МСФО (DipIFR)', 'Налоговое планирование'],
      jobs: [
        { company: 'СП ООО «Текстиль Пром»', role: 'Главный бухгалтер', period: '2019 — н.в.', desc: 'Управление отделом из 8 бухгалтеров, автоматизация 1С.' }
      ]
    }
  },
  {
    id: 'cand-3',
    vacancyId: 'vac-1',
    fullName: 'Юсупова Малика Рустамовна',
    sourceTitle: 'Отклик на вакансию: «Главный бухгалтер по работе с корпоративными клиентами» 2 декабря 2026',
    appliedDate: '03.12.2026',
    phone: '+998 90 983-49-00',
    telegram: '@malika_yu',
    portfolio: '—',
    desiredSalary: '23 000 000 сум',
    stage: 'selection',
    rejected: false,
    pdfFile: 'Yusupova_Malika.pdf',
    interviewer2: 'Рустам Каримов (Финансовый директор)',
    interview2Date: '—',
    interview2Status: 'pending',
    stageHistory: [
      { stageId: 'selection', date: '03.12.2026 11:40', author: 'Дилноза С.', comment: 'Ожидания по ЗП выше бюджета (23 млн против 20 млн), уточнить готовность к торгу.' },
    ],
    resumePreview: {
      position: 'Финансовый контролер / Главный бухгалтер',
      age: '36 лет, г. Ташкент',
      experience: '11 лет',
      education: 'Вестминстерский университет в Ташкенте',
      skills: ['МСФО', 'SAP', 'Бюджетирование', 'ВЭД'],
      jobs: [
        { company: 'Группа компаний «Orient Trade»', role: 'Главный бухгалтер', period: '2020 — н.в.', desc: 'Консолидированная отчетность по МСФО.' }
      ]
    }
  },
  {
    id: 'cand-4',
    vacancyId: 'vac-1',
    fullName: 'Ахмедов Жахонгир Камилович',
    sourceTitle: 'Отклик на вакансию: «Главный бухгалтер по работе с корпоративными клиентами» 1 декабря 2026',
    appliedDate: '03.12.2026',
    phone: '+998 98 777-04-19',
    telegram: '—',
    portfolio: '—',
    desiredSalary: 'Не указана',
    stage: 'selection',
    rejected: false,
    pdfFile: 'Axmedov_J.pdf',
    interviewer2: 'Рустам Каримов (Финансовый директор)',
    interview2Date: '—',
    interview2Status: 'pending',
    stageHistory: [
      { stageId: 'selection', date: '03.12.2026 09:30', author: 'Дилноза С.', comment: 'Не удалось дозвониться с первого раза, номер был занят. Перезвонить после 15:00.' },
    ],
    resumePreview: {
      position: 'Заместитель главного бухгалтера',
      age: '31 год, г. Ташкент',
      experience: '6 лет',
      education: 'Ташкентский финансовый институт',
      skills: ['1С 8.3', 'Учет ТМЦ', 'Банк-Клиент'],
      jobs: [
        { company: 'ООО «СтройСервис»', role: 'Зам. главного бухгалтера', period: '2021 — н.в.', desc: 'Ведение участков банк, касса, расчеты с поставщиками.' }
      ]
    }
  },
  {
    id: 'cand-5',
    vacancyId: 'vac-1',
    fullName: 'Турсунов Отабек Сарварович',
    sourceTitle: 'Отклик на вакансию: «Главный бухгалтер по работе с корпоративными клиентами» 2 декабря 2026',
    appliedDate: '03.12.2026',
    phone: '+998 91 133-57-37',
    telegram: '@otabek_t',
    portfolio: '—',
    desiredSalary: '18 000 000 сум',
    stage: 'interview1_inv',
    rejected: true,
    rejectReason: 'Недостаточно опыта именно в корпоративном РКК, работал только в рознице.',
    pdfFile: 'Tursunov_Otabek.pdf',
    interviewer2: 'Рустам Каримов (Финансовый директор)',
    interview2Date: '—',
    interview2Status: 'rejected',
    stageHistory: [
      { stageId: 'selection', date: '02.12.2026 15:00', author: 'Дилноза С.', comment: 'Первичный отбор пройден.' },
      { stageId: 'interview1_inv', date: '03.12.2026 11:00', author: 'Дилноза С.', comment: 'Отказ после телефонного интервью: нет опыта с РКК.' },
    ],
    resumePreview: {
      position: 'Бухгалтер-кассир',
      age: '27 лет, г. Ташкент',
      experience: '4 года',
      education: 'Колледж экономики и сервиса',
      skills: ['1С:Розница', 'Кассовая дисциплина'],
      jobs: [
        { company: 'Сеть супермаркетов «Маркет+»', role: 'Старший бухгалтер', period: '2022 — н.в.', desc: 'Инкассация, сверка терминалов.' }
      ]
    }
  },
  {
    id: 'cand-6',
    vacancyId: 'vac-2',
    fullName: 'Нигматова Зарина Акмалевна',
    sourceTitle: 'Отклик с HeadHunter: «Руководитель отдела контроля качества»',
    appliedDate: '04.12.2026',
    phone: '+998 90 321-11-22',
    telegram: '@zarina_qa',
    portfolio: 'https://notion.site/zarina-qa-cases',
    desiredSalary: '14 000 000 сум',
    stage: 'interview2_inv',
    rejected: false,
    pdfFile: 'Nigmatova_Zarina_QA.pdf',
    interviewer2: 'Тимур Алиев (Операционный директор)',
    interview2Date: '06.12.2026 14:00',
    interview2Status: 'pending',
    stageHistory: [
      { stageId: 'selection', date: '04.12.2026 10:00', author: 'Дилноза С.', comment: 'Сильный кейс построения ОКК с нуля в телекоме.' },
      { stageId: 'interview1_done', date: '04.12.2026 16:30', author: 'Азиз О.', comment: 'Отличная структурность, приглашена на встречу с руководителем отдела качества.' },
    ],
    resumePreview: {
      position: 'Руководитель группы контроля качества',
      age: '30 лет, г. Ташкент',
      experience: '7 лет',
      education: 'НУУз, Прикладная математика',
      skills: ['SLA / KPI', 'Аудит звонков и чатов', 'Обучение персонала', 'Power BI'],
      jobs: [
        { company: 'UzTelecom Contact Center', role: 'Руководитель ОКК', period: '2021 — н.в.', desc: 'Управление командой из 12 асессоров, снижение количества жалоб на 34%.' }
      ]
    }
  }
];
*/

export default function RecruitmentPage({ initialView = 'vacancies', initialVacancyId = null }) {
  const navigate = useNavigate();
  const theme = THEMES.corporate;

  // Навигация по экранам: 'vacancies' | 'vacancy-detail' | 'calendar'
  const [activeView, setActiveView] = useState(initialView);
  const [vacancyFilter, setVacancyFilter] = useState('open'); // 'open' | 'archived' | 'all'
  const [searchQuery, setSearchQuery] = useState('');

  // Данные
  const [vacancies, setVacancies] = useState(() => vacancyRepository.getVacancies());
  const [candidates, setCandidates] = useState(() => vacancyRepository.getCandidates());
  const [selectedVacancyId, setSelectedVacancyId] = useState(initialVacancyId || 'vac-1');

  // Фильтры внутри вакансии
  const [candStatusFilter, setCandStatusFilter] = useState('all'); // 'all' | 'active' | 'rejected'
  const [candStageFilter, setCandStageFilter] = useState('all');

  // Модальные окна и дроверы
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [showCreateVacancy, setShowCreateVacancy] = useState(false);
  const [showFormBuilder, setShowFormBuilder] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showEditVacancy, setShowEditVacancy] = useState(false);
  const [showManualCandidate, setShowManualCandidate] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Состояния внутри карточки кандидата
  const [newComment, setNewComment] = useState('');
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pdfPage, setPdfPage] = useState(1);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [showRescheduleInput, setShowRescheduleInput] = useState(false);

  // Состояния конструктора анкеты (Live-редактирование)
  const [livePreviewMode, setLivePreviewMode] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');

  // Состояние создания вакансии
  useEffect(() => {
    vacancyRepository.saveVacancies(vacancies);
  }, [vacancies]);

  useEffect(() => {
    vacancyRepository.saveCandidates(candidates);
  }, [candidates]);

  useEffect(() => {
    setActiveView(initialView);
    if (initialVacancyId) setSelectedVacancyId(initialVacancyId);
  }, [initialView, initialVacancyId]);

  useEffect(() => {
    if (activeView === 'vacancy-detail') {
      navigate(`/vacancies/${selectedVacancyId}`, { replace: true });
    } else if (activeView === 'calendar') {
      navigate('/calendar', { replace: true });
    } else {
      navigate('/vacancies', { replace: true });
    }
  }, [activeView, selectedVacancyId, navigate]);

  const [editVacancyForm, setEditVacancyForm] = useState(null);
  const [manualCandidateForm, setManualCandidateForm] = useState({
    fullName: '',
    phone: '',
    telegram: '',
    desiredSalary: '',
  });

  const [newVacForm, setNewVacForm] = useState({
    title: '',
    department: 'Бухгалтерия',
    salaryFrom: '',
    salaryTo: '',
    deadline: '25.12.2026',
    hhPublished: true,
    description: ''
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const currentVacancy = vacancies.find(v => v.id === selectedVacancyId);
  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId);

  useEffect(() => {
    if (initialView === 'vacancy-detail' && initialVacancyId && !vacancies.find(v => v.id === initialVacancyId)) {
      navigate('/vacancies', { replace: true });
    }
  }, [initialView, initialVacancyId, vacancies, navigate]);

  // Подсчет кандидатов по этапам для вакансии
  const getVacancyStats = (vacId) => {
    const vacCands = candidates.filter(c => c.vacancyId === vacId);
    const active = vacCands.filter(c => !c.rejected);
    const rejected = vacCands.filter(c => c.rejected);
    const byStage = {};
    STAGES.forEach(s => {
      byStage[s.id] = active.filter(c => c.stage === s.id).length;
    });
    return {
      total: vacCands.length,
      activeCount: active.length,
      rejectedCount: rejected.length,
      byStage
    };
  };

  // Фильтрация списка вакансий
  const filteredVacancies = vacancies.filter(v => {
    const matchesTab = vacancyFilter === 'all' ? true : v.status === vacancyFilter;
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Фильтрация кандидатов текущей вакансии
  const vacancyCandidates = candidates.filter(c => {
    if (!currentVacancy || c.vacancyId !== currentVacancy.id) return false;
    if (candStatusFilter === 'active' && c.rejected) return false;
    if (candStatusFilter === 'rejected' && !c.rejected) return false;
    if (candStageFilter !== 'all' && c.stage !== candStageFilter) return false;
    return true;
  });

  // Действия с кандидатом
  const handleAdvanceStage = (candId, targetStageId) => {
    setCandidates(prev => prev.map(c => {
      if (c.id !== candId) return c;
      const stageObj = STAGES.find(s => s.id === targetStageId);
      const historyEntry = {
        stageId: targetStageId,
        date: '05.12.2026 17:15',
        author: 'Азиз Одилов',
        comment: newComment.trim() || `Переведен на этап «${stageObj?.label}»`
      };
      return {
        ...c,
        stage: targetStageId,
        rejected: false,
        stageHistory: [...c.stageHistory, historyEntry]
      };
    }));
    setNewComment('');
    showToast('Этап кандидата обновлен и комментарий сохранен');
  };

  const handleAddCommentOnly = (candId) => {
    if (!newComment.trim()) return;
    setCandidates(prev => prev.map(c => {
      if (c.id !== candId) return c;
      return {
        ...c,
        stageHistory: [
          ...c.stageHistory,
          {
            stageId: c.stage,
            date: '05.12.2026 17:16',
            author: 'Азиз Одилов',
            comment: newComment.trim()
          }
        ]
      };
    }));
    setNewComment('');
    showToast('Комментарий добавлен в историю этапа');
  };

  const handleInterviewDecision = (candId, decision) => {
    setCandidates(prev => prev.map(c => {
      if (c.id !== candId) return c;
      if (decision === 'rejected') {
        return {
          ...c,
          rejected: true,
          interview2Status: 'rejected',
          rejectReason: newComment.trim() || 'Отклонен по итогам собеседования',
          stageHistory: [
            ...c.stageHistory,
            {
              stageId: c.stage,
              date: '05.12.2026 17:16',
              author: 'Рустам Каримов',
              statusLabel: 'Отклонено',
              comment: newComment.trim() || 'Кандидат отклонен на этапе 2-го собеседования.'
            }
          ]
        };
      }
      if (decision === 'approved') {
        return {
          ...c,
          rejected: false,
          stage: 'interview2_done',
          interview2Status: 'approved',
          stageHistory: [
            ...c.stageHistory,
            {
              stageId: 'interview2_done',
              date: '05.12.2026 17:16',
              author: 'Рустам Каримов',
              statusLabel: 'Утверждено',
              comment: newComment.trim() || 'Собеседование 2 успешно пройдено, рекомендован к приему.'
            }
          ]
        };
      }
      return {
        ...c,
        interview2Status: 'pending'
      };
    }));
    setNewComment('');
    showToast(
      decision === 'approved'
        ? 'Собеседование утверждено!'
        : decision === 'rejected'
        ? 'Кандидат переведен в статус «Отклонен»'
        : 'Статус изменен на «В ожидании»'
    );
  };

  const handleReschedule = (candId) => {
    if (!rescheduleDate.trim()) return;
    setCandidates(prev => prev.map(c => {
      if (c.id !== candId) return c;
      return {
        ...c,
        interview2Date: rescheduleDate,
        stageHistory: [
          ...c.stageHistory,
          {
            stageId: c.stage,
            date: '05.12.2026 17:16',
            author: 'Азиз Одилов',
            comment: `Собеседование перенесено на ${rescheduleDate}`
          }
        ]
      };
    }));
    setShowRescheduleInput(false);
    setRescheduleDate('');
    showToast('Дата собеседования обновлена');
  };

  // Создание новой вакансии
  const handleCreateVacancy = (e) => {
    e.preventDefault();
    if (!newVacForm.title.trim()) return;
    const created = {
      id: `vac-${Date.now()}`,
      title: newVacForm.title,
      department: newVacForm.department,
      status: 'open',
      salaryFrom: newVacForm.salaryFrom || '10 000 000',
      salaryTo: newVacForm.salaryTo || '15 000 000',
      currency: 'сум',
      startDate: '05.12.2026',
      deadline: newVacForm.deadline || '25.12.2026',
      daysLeft: 20,
      createdAt: '05.12.2026',
      hhPublished: newVacForm.hhPublished,
      adsStatus: newVacForm.hhPublished ? 'Активна (HeadHunter)' : 'Нет',
      description: newVacForm.description || 'Описание вакансии и ключевые требования к кандидату.',
      interviewers: [
        { name: 'Азиз Одилов', role: 'Начальник отдела', initials: 'АО', color: 'bg-indigo-600' },
      ],
      formFields: [
        { id: 'f1', label: 'Имя', type: 'text', required: true, enabled: true },
        { id: 'f2', label: 'Фамилия', type: 'text', required: true, enabled: true },
        { id: 'f3', label: 'Номер телефона', type: 'tel', required: true, enabled: true },
        { id: 'f4', label: 'Дополнительные контакты', type: 'text', required: false, enabled: true },
        { id: 'f5', label: 'Резюме', type: 'url', required: false, enabled: true },
      ]
    };
    setVacancies(previous => {
      const next = [created, ...previous];
      vacancyRepository.saveVacancies(next);
      return next;
    });
    setSelectedVacancyId(created.id);
    setActiveView('vacancy-detail');
    setVacancyFilter('all');
    setCandStatusFilter('all');
    setCandStageFilter('all');
    setShowCreateVacancy(false);
    setNewVacForm({ title: '', department: 'Бухгалтерия', salaryFrom: '', salaryTo: '', deadline: '25.12.2026', hhPublished: true, description: '' });
    showToast('Вакансия создана' + (created.hhPublished ? ' и отправлена на HeadHunter' : ''));
  };

  const openEditVacancy = () => {
    if (!currentVacancy) return;
    setEditVacancyForm({
      title: currentVacancy.title,
      department: currentVacancy.department,
      salaryFrom: currentVacancy.salaryFrom,
      salaryTo: currentVacancy.salaryTo,
      deadline: currentVacancy.deadline,
      description: currentVacancy.description,
    });
    setShowEditVacancy(true);
  };

  const handleSaveVacancy = (event) => {
    event.preventDefault();
    if (!editVacancyForm?.title.trim()) return;
    setVacancies(prev => prev.map(v => v.id === currentVacancy.id ? {
      ...v,
      title: editVacancyForm.title,
      department: editVacancyForm.department,
      salaryFrom: editVacancyForm.salaryFrom,
      salaryTo: editVacancyForm.salaryTo,
      deadline: editVacancyForm.deadline,
      description: editVacancyForm.description,
    } : v));
    setShowEditVacancy(false);
    showToast('Данные вакансии обновлены');
  };

  const handleExportReport = () => {
    if (!currentVacancy) return;
    const stats = getVacancyStats(currentVacancy.id);
    const rows = [
      ['Вакансия', currentVacancy.title],
      ['Отдел', currentVacancy.department],
      ['Всего кандидатов', stats.total],
      ['Активные', stats.activeCount],
      ['Отклоненные', stats.rejectedCount],
      ...STAGES.map(stage => [stage.label, stats.byStage[stage.id] || 0]),
    ];
    const csv = '\uFEFF' + rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(';')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `report-${currentVacancy.id}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Отчет по воронке выгружен');
  };

  const handleAddManualCandidate = (event) => {
    event.preventDefault();
    if (!manualCandidateForm.fullName.trim() || !currentVacancy) return;
    const candidate = {
      id: `cand-${Date.now()}`,
      vacancyId: currentVacancy.id,
      fullName: manualCandidateForm.fullName.trim(),
      sourceTitle: `Ручное добавление: «${currentVacancy.title}»`,
      appliedDate: '05.12.2026',
      phone: manualCandidateForm.phone || 'Не указан',
      telegram: manualCandidateForm.telegram || '—',
      portfolio: '—',
      desiredSalary: manualCandidateForm.desiredSalary || 'Не указана',
      stage: 'selection',
      rejected: false,
      pdfFile: 'Резюме не загружено',
      interviewer2: 'Не назначен',
      interview2Date: '—',
      interview2Status: 'pending',
      stageHistory: [{ stageId: 'selection', date: '05.12.2026 17:17', author: 'Азиз Одилов', comment: 'Кандидат добавлен вручную.' }],
      resumePreview: {
        position: 'Не указано',
        age: '—',
        experience: '—',
        education: '—',
        skills: [],
        jobs: [],
      },
    };
    setCandidates(prev => [candidate, ...prev]);
    setManualCandidateForm({ fullName: '', phone: '', telegram: '', desiredSalary: '' });
    setShowManualCandidate(false);
    showToast('Кандидат добавлен вручную');
  };

  // Архивация вакансии
  const toggleArchiveVacancy = (vacId) => {
    setVacancies(prev => prev.map(v => {
      if (v.id !== vacId) return v;
      const nextStatus = v.status === 'open' ? 'archived' : 'open';
      showToast(nextStatus === 'archived' ? 'Вакансия перемещена в архив' : 'Вакансия восстановлена из архива');
      return { ...v, status: nextStatus };
    }));
  };

  // Live-конструктор анкеты: переключение поля
  const toggleFormField = (fieldId) => {
    setVacancies(prev => prev.map(v => {
      if (v.id !== currentVacancy.id) return v;
      return {
        ...v,
        formFields: v.formFields.map(f => f.id === fieldId ? { ...f, enabled: !f.enabled } : f)
      };
    }));
  };

  const addCustomFormField = () => {
    if (!newFieldName.trim()) return;
    setVacancies(prev => prev.map(v => {
      if (v.id !== currentVacancy.id) return v;
      return {
        ...v,
        formFields: [
          ...v.formFields,
          { id: `f-${Date.now()}`, label: newFieldName.trim(), type: 'text', required: false, enabled: true }
        ]
      };
    }));
    setNewFieldName('');
    showToast('Поле добавлено в анкету в реальном времени');
  };

  const handleDownloadResume = () => {
    if (!selectedCandidate) return;
    const resume = selectedCandidate.resumePreview;
    const content = [
      selectedCandidate.fullName,
      resume.position,
      '',
      `Телефон: ${selectedCandidate.phone}`,
      `Telegram: ${selectedCandidate.telegram}`,
      `Желаемая зарплата: ${selectedCandidate.desiredSalary}`,
      `Опыт: ${resume.experience}`,
      `Образование: ${resume.education}`,
      '',
      'Навыки:',
      ...resume.skills.map(skill => `- ${skill}`),
      '',
      'Опыт работы:',
      ...resume.jobs.flatMap(job => [`${job.period} — ${job.company}`, `${job.role}`, job.desc, '']),
    ].join('\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedCandidate.pdfFile.replace(/\.pdf$/i, '') || 'resume'}-резюме.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Резюме скачано');
  };

  // Импорт откликов (демо)
  const handleDemoImport = () => {
    const importedCand = {
      id: `cand-${Date.now()}`,
      vacancyId: currentVacancy.id,
      fullName: 'Султанова Нигора Бахромовна',
      sourceTitle: `Импорт с HeadHunter: «${currentVacancy.title}» 5 декабря 2026`,
      appliedDate: '05.12.2026',
      phone: '+998 90 555-44-33',
      telegram: '@nigora_buh',
      portfolio: 'https://hh.uz/resume/nigora-sultanova',
      desiredSalary: '17 500 000 сум',
      stage: 'selection',
      rejected: false,
      pdfFile: 'Sultanova_Nigora_HH.pdf',
      interviewer2: 'Рустам Каримов (Финансовый директор)',
      interview2Date: '—',
      interview2Status: 'pending',
      stageHistory: [
        { stageId: 'selection', date: '05.12.2026 17:17', author: 'Система (Импорт HH)', comment: 'Автоматический импорт отклика с HeadHunter.' }
      ],
      resumePreview: {
        position: 'Главный бухгалтер',
        age: '33 года, г. Ташкент',
        experience: '8 лет',
        education: 'ТФИ, Бухгалтерский учет',
        skills: ['1С 8.3', 'РКК', 'МСФО', 'Налоговая отчетность'],
        jobs: [
          { company: 'ООО «Альфа Логистик»', role: 'Главный бухгалтер', period: '2020 — н.в.', desc: 'Ведение учета, взаимодействие с банками по РКК.' }
        ]
      }
    };
    setCandidates([importedCand, ...candidates]);
    setShowImportModal(false);
    showToast('Успешно импортировано 1 новое резюме с HeadHunter');
  };

  return (
    <div className={`min-h-screen ${theme.bg} text-slate-900 font-sans transition-colors duration-200`}>
      <AppHeader
        theme={theme}
        activeView={activeView}
        showProfileMenu={showProfileMenu}
        setShowSidebar={setShowSidebar}
        setShowProfileMenu={setShowProfileMenu}
        setActiveView={setActiveView}
        setShowCreateVacancy={setShowCreateVacancy}
        showToast={showToast}
        interviewCount={candidates.filter(candidate => candidate.interview2Date !== '—').length}
      />

      <AppSidebar
        open={showSidebar}
        setOpen={setShowSidebar}
        setActiveView={setActiveView}
        setShowCreateVacancy={setShowCreateVacancy}
      />

      {/* ВСПЛЫВАЮЩЕЕ УВЕДОМЛЕНИЕ (TOAST) */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm border border-slate-700 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {/* ===================================================================== */}
        {/* ЭКРАН 1: СПИСОК ВАКАНСИЙ                                              */}
        {/* ===================================================================== */}
        {activeView === 'vacancies' && (
          <div className="space-y-5">
            {/* Заголовок и описание выбранной темы */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Управление вакансиями</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  {theme.desc}
                </p>
              </div>

              {/* Фильтры: Открытые / Архив / Все + Поиск */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-white p-1 rounded-xl border border-slate-200 inline-flex shadow-sm">
                  {[
                    { id: 'open', label: 'Открытые', count: vacancies.filter(v => v.status === 'open').length },
                    { id: 'archived', label: 'Архив', count: vacancies.filter(v => v.status === 'archived').length },
                    { id: 'all', label: 'Все', count: vacancies.length },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setVacancyFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                        vacancyFilter === tab.id ? theme.activeTab : theme.inactiveTab
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                        vacancyFilter === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {tab.count}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Поиск вакансии или отдела..."
                    className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64"
                  />
                </div>
              </div>
            </div>

            {/* Карточки / Строки вакансий (Редизайн перегруженной таблицы из старого UI) */}
            <div className="space-y-3">
              {filteredVacancies.map((vac, idx) => {
                const stats = getVacancyStats(vac.id);
                return (
                  <div
                    key={vac.id}
                    onClick={() => {
                      setSelectedVacancyId(vac.id);
                      setCandStatusFilter('all');
                      setCandStageFilter('all');
                      setActiveView('vacancy-detail');
                    }}
                    className={`${theme.card} p-5 hover:border-indigo-300 transition-all cursor-pointer group`}
                  >
                    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
                      {/* Левая секция: Номер, Название, Отдел, ЗП, Сроки */}
                      <div className="flex items-start gap-4 min-w-[320px]">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 font-semibold text-sm flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                              {vac.title}
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
                              {vac.department}
                            </span>
                            {vac.hhPublished && (
                              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-red-600 border border-red-100">
                                hh.uz
                              </span>
                            )}
                            {vac.status === 'archived' && (
                              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                                В архиве
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-600">
                            <span className="font-semibold text-slate-800">
                              от {vac.salaryFrom} до {vac.salaryTo} {vac.currency}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="flex items-center gap-1.5 text-xs text-slate-500">
                              <Clock className="w-3.5 h-3.5" />
                              Начало: {vac.startDate} — Дедлайн: <strong className="text-slate-700">{vac.deadline}</strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Центральная секция: Участники собеседования */}
                      <div className="flex items-center gap-3">
                        <div className="text-xs text-slate-400 hidden sm:block">Комиссия:</div>
                        <div className="flex -space-x-2">
                          {vac.interviewers.map((person, i) => (
                            <div
                              key={i}
                              title={`${person.name} — ${person.role}`}
                              className={`w-8 h-8 rounded-full ${person.color} text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white`}
                            >
                              {person.initials}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Правая секция: Визуальная воронка кандидатов (вместо хаотичных разноцветных кнопок) */}
                      <div className="flex-1 max-w-2xl">
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="font-medium text-slate-600">
                            Воронка кандидатов ({stats.activeCount} активных)
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Принято: {stats.byStage['hired'] || 0}
                            </span>
                            <span className="inline-flex items-center gap-1 text-rose-500 font-medium">
                              <XCircle className="w-3.5 h-3.5" />
                              Отклонено: {stats.rejectedCount}
                            </span>
                          </div>
                        </div>

                        {/* Сегментированный прогресс-бар */}
                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-0.5 mb-2.5">
                          {STAGES.map(s => {
                            const count = stats.byStage[s.id] || 0;
                            if (count === 0) return null;
                            const widthPct = Math.max((count / Math.max(stats.activeCount, 1)) * 100, 12);
                            return (
                              <div
                                key={s.id}
                                style={{ width: `${widthPct}%` }}
                                className={`${s.color} h-full transition-all`}
                                title={`${s.label}: ${count}`}
                              />
                            );
                          })}
                        </div>

                        {/* Компактные счетчики этапов */}
                        <div className="flex flex-wrap gap-1.5">
                          {STAGES.map(s => {
                            const count = stats.byStage[s.id] || 0;
                            return (
                              <span
                                key={s.id}
                                className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                                  count > 0
                                    ? s.pill
                                    : 'bg-slate-50 text-slate-400 border-slate-100'
                                }`}
                              >
                                {s.short}: <strong>{count}</strong>
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="hidden xl:flex items-center justify-end text-slate-400 group-hover:text-indigo-600">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredVacancies.length === 0 && (
                <div className={`${theme.card} p-12 text-center`}>
                  <p className="text-slate-500 text-sm">По выбранному фильтру вакансий не найдено.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* ЭКРАН 2: ДЕТАЛИ ВАКАНСИИ + СПИСОК КАНДИДАТОВ (SPLIT-VIEW)             */}
        {/* ===================================================================== */}
        {activeView === 'vacancy-detail' && currentVacancy && (
          <div className="space-y-5">
            {/* Хлебные крошки и верхняя панель действий */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setActiveView('vacancies')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
              >
                <ChevronLeft className="w-4 h-4" />
                Назад к списку вакансий
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowFormBuilder(true)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${theme.secondaryBtn}`}
                >
                  <Sliders className="w-4 h-4" />
                  Конструктор анкеты (Live)
                </button>
                <button
                  onClick={() => setShowImportModal(true)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${theme.secondaryBtn}`}
                >
                  <Upload className="w-4 h-4" />
                  Импорт резюме
                </button>
                <button
                  onClick={() => setShowManualCandidate(true)}
                  className={`h-9 px-3 rounded-md text-sm font-medium flex items-center gap-2 shadow-sm ${theme.primaryBtn}`}
                >
                  <Plus className="w-4 h-4" />
                  Кандидат
                </button>
              </div>
            </div>

            {/* Основная сетка: Слева таблица откликов (8/12), Справа карточка вакансии (4/12) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
              {/* ЛЕВАЯ ЧАСТЬ: ОТКЛИКИ И ВОРОНКА */}
              <div className="lg:col-span-8 space-y-4">
                {/* Фильтры статуса и этапов */}
                <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(24,24,27,0.04)] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* Табы: Все / Активные / Отклоненные */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: 'all', label: 'Все', count: getVacancyStats(currentVacancy.id).total },
                        { id: 'active', label: 'Активные', count: getVacancyStats(currentVacancy.id).activeCount },
                        { id: 'rejected', label: 'Отклоненные', count: getVacancyStats(currentVacancy.id).rejectedCount },
                      ].map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setCandStatusFilter(tab.id)}
                          className={`h-8 px-3 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all ${
                            candStatusFilter === tab.id ? theme.activeTab : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                            candStatusFilter === tab.id ? 'bg-white/25 text-white' : 'bg-white text-slate-700'
                          }`}>
                            {tab.count}
                          </span>
                        </button>
                      ))}
                    </div>

                    {candStageFilter !== 'all' && (
                      <button
                        onClick={() => setCandStageFilter('all')}
                        className="text-xs text-indigo-600 hover:underline font-medium"
                      >
                        Сбросить фильтр этапа
                      </button>
                    )}
                  </div>

                  {/* Пилюли этапов воронки */}
                  <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-zinc-100">
                    {STAGES.map(stage => {
                      const count = getVacancyStats(currentVacancy.id).byStage[stage.id] || 0;
                      const isSelected = candStageFilter === stage.id;
                      return (
                        <button
                          key={stage.id}
                          onClick={() => setCandStageFilter(isSelected ? 'all' : stage.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'ring-2 ring-indigo-500 border-indigo-500 bg-indigo-50 text-indigo-800'
                              : `${stage.pill} hover:border-zinc-300`
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full ${stage.color}`} />
                          <span>{stage.label}</span>
                          <span className="font-bold">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Таблица кандидатов */}
                <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-200 bg-zinc-50/90 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                          <th className="py-2.5 px-4 w-10">#</th>
                          <th className="py-2.5 px-4">Кандидат и отклик</th>
                          <th className="py-2.5 px-4">Текущий этап</th>
                          <th className="py-2.5 px-4">Контакты</th>
                          <th className="py-2.5 px-4">Желаемая ЗП</th>
                          <th className="py-2.5 px-4 text-right">Резюме</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {vacancyCandidates.map((cand, index) => {
                          const stageInfo = STAGES.find(s => s.id === cand.stage) || STAGES[0];
                          const lastNote = cand.stageHistory[cand.stageHistory.length - 1];
                          return (
                            <tr
                              key={cand.id}
                              onClick={() => {
                                setSelectedCandidateId(cand.id);
                                setPdfPage(1);
                                setPdfZoom(100);
                              }}
                              className="hover:bg-zinc-50 transition-colors cursor-pointer group"
                            >
                              <td className="py-3 px-4 text-zinc-400 font-medium align-top">
                                {index + 1}
                              </td>
                              <td className="py-3.5 px-4 align-top max-w-xs">
                                <div className="font-semibold text-zinc-950 group-hover:text-teal-700 transition-colors">
                                  {cand.fullName}
                                </div>
                                <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {cand.sourceTitle}
                                </div>
                                {lastNote && (
                                  <div className="mt-1.5 inline-flex items-start gap-1.5 text-xs text-slate-600 bg-slate-100/80 px-2 py-1 rounded-md">
                                    <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                                    <span className="line-clamp-1">{lastNote.comment}</span>
                                  </div>
                                )}
                              </td>
                              <td className="py-3.5 px-4 align-top whitespace-nowrap">
                                {cand.rejected ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                                    <XCircle className="w-3.5 h-3.5" />
                                    Отклонен
                                  </span>
                                ) : (
                                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${stageInfo.pill}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${stageInfo.color}`} />
                                    {stageInfo.label}
                                  </span>
                                )}
                                <div className="text-[11px] text-slate-400 mt-1">{cand.appliedDate}</div>
                              </td>
                              <td className="py-3.5 px-4 align-top whitespace-nowrap">
                                <div className="text-slate-800 font-medium text-xs">{cand.phone}</div>
                                {cand.telegram !== '—' && (
                                  <div className="text-xs text-indigo-600 mt-0.5">{cand.telegram}</div>
                                )}
                              </td>
                              <td className="py-3.5 px-4 align-top whitespace-nowrap font-semibold text-slate-800 text-xs">
                                {cand.desiredSalary}
                              </td>
                              <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedCandidateId(cand.id);
                                  }}
                                  className="inline-flex h-8 items-center gap-1 px-2.5 rounded-md border border-zinc-200 bg-white text-xs font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                                >
                                  <FileText className="w-3.5 h-3.5 text-rose-500" />
                                  PDF
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {vacancyCandidates.length === 0 && (
                    <div className="p-10 text-center text-sm text-slate-500">
                      Нет кандидатов по выбранным фильтрам.
                    </div>
                  )}
                </div>
              </div>

              {/* ПРАВАЯ ЧАСТЬ: ПАНЕЛЬ ИНФОРМАЦИИ О ВАКАНСИИ */}
              <div className="lg:col-span-4 rounded-lg border border-zinc-200 bg-white p-4 sm:p-5 space-y-5 lg:sticky lg:top-24 shadow-[0_1px_3px_rgba(24,24,27,0.06)]">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-xl font-bold text-slate-900 leading-snug">
                      {currentVacancy.title}
                    </h2>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold shrink-0 ${
                      currentVacancy.status === 'open'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {currentVacancy.status === 'open' ? 'Открыта' : 'В архиве'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      Отдел: <strong className="text-slate-700">{currentVacancy.department}</strong>
                    </span>
                    <span>•</span>
                    <span>{currentVacancy.createdAt}</span>
                  </div>
                </div>

                {/* Кнопки управления вакансией (Отчет, Изменить, В архив) */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={handleExportReport}
                    className={`py-2 px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    Отчет
                  </button>
                  <button
                    onClick={openEditVacancy}
                    className={`py-2 px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Изменить
                  </button>
                  <button
                    onClick={() => toggleArchiveVacancy(currentVacancy.id)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                  >
                    <Archive className="w-3.5 h-3.5" />
                    {currentVacancy.status === 'open' ? 'В архив' : 'Вернуть'}
                  </button>
                </div>

                {/* Параметры вакансии */}
                <div className="space-y-3 pt-4 border-t border-zinc-100 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs">Зарплата</span>
                    <span className="font-bold text-slate-900">
                      от {currentVacancy.salaryFrom} до {currentVacancy.salaryTo} {currentVacancy.currency}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs">Начало</span>
                    <span className="font-medium text-slate-800">{currentVacancy.startDate}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs">Дедлайн</span>
                    <div className="text-right">
                      <span className="font-semibold text-slate-900">{currentVacancy.deadline}</span>
                      {currentVacancy.daysLeft > 0 && (
                        <span className="ml-2 text-[11px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">
                          осталось {currentVacancy.daysLeft} дн.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs">Публикация (HH)</span>
                    <span className="text-xs font-medium text-slate-800">{currentVacancy.adsStatus}</span>
                  </div>
                </div>

                {/* Участники собеседований */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Ответственные за собеседование
                  </div>
                  <div className="space-y-2">
                    {currentVacancy.interviewers.map((person, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full ${person.color} text-white text-xs font-semibold flex items-center justify-center`}>
                          {person.initials}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-800">{person.name}</div>
                          <div className="text-[11px] text-slate-500">{person.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Описание */}
                <div className="pt-3 border-t border-slate-100 space-y-1.5">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Описание вакансии
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {currentVacancy.description}
                  </p>
                </div>

                {/* Ссылка на публичную анкету */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setLivePreviewMode(true);
                      setShowFormBuilder(true);
                    }}
                    className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Открыть форму отклика для соискателя
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* ЭКРАН 3: КАЛЕНДАРЬ СОБЕСЕДОВАНИЙ                                      */}
        {/* ===================================================================== */}
        {activeView === 'calendar' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Календарь собеседований</h1>
                <p className="text-sm text-slate-500">Расписание первичных (HR) и профильных (руководитель отдела) встреч</p>
              </div>
              <button
                onClick={() => setActiveView('vacancies')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium ${theme.secondaryBtn}`}
              >
                К списку вакансий
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {candidates
                .filter(c => c.interview2Date !== '—')
                .map(c => {
                  const vac = vacancies.find(v => v.id === c.vacancyId);
                  return (
                    <div
                      key={c.id}
                      onClick={() => {
                        setSelectedVacancyId(c.vacancyId);
                        setSelectedCandidateId(c.id);
                      }}
                      className={`${theme.card} p-5 cursor-pointer hover:border-indigo-300 transition-all`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                            Собеседование 2 • {c.interview2Date}
                          </span>
                          <h3 className="text-base font-bold text-slate-900 mt-2">{c.fullName}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">Вакансия: {vac?.title}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          В ожидании
                        </span>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <span>Проводит: <strong>{c.interviewer2}</strong></span>
                        <span className="text-indigo-600 font-medium flex items-center gap-1">
                          Открыть карточку <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </main>

      {/* ===================================================================== */}
      {/* МОДАЛЬНОЕ ОКНО: КАРТОЧКА КАНДИДАТА + PDF-ПРОСМОТРЩИК (SPLIT-SCREEN)   */}
      {/* ===================================================================== */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white w-full max-w-[1380px] h-[100dvh] sm:h-[96dvh] lg:h-[92vh] rounded-none sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            {/* Шапка модального окна кандидата */}
            <div className="px-3 sm:px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center">
                  {selectedCandidate.fullName.split(' ').slice(0, 2).map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-base text-slate-900">{selectedCandidate.fullName}</h3>
                    {selectedCandidate.rejected ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                        Отклонен
                      </span>
                    ) : (
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        (STAGES.find(s => s.id === selectedCandidate.stage) || STAGES[0]).pill
                      }`}>
                        {(STAGES.find(s => s.id === selectedCandidate.stage) || STAGES[0]).label}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-0.5">
                    <span className="inline-flex items-center gap-1 text-slate-700 font-medium">
                      <Phone className="w-3 h-3" /> {selectedCandidate.phone}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-slate-700 font-medium">
                      <DollarSign className="w-3 h-3" /> {selectedCandidate.desiredSalary}
                    </span>
                    <span>•</span>
                    <span>{currentVacancy.title}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedCandidateId(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Тело модалки: 2 колонки (Слева воронка и действия, Справа PDF-резюме) */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
              {/* ЛЕВАЯ КОЛОНКА (5/12): ЭТАПЫ ВОРОНКИ, КОММЕНТАРИИ, СОБЕСЕДОВАНИЕ 2 */}
              <div className="lg:col-span-5 border-r-0 lg:border-r border-slate-200 overflow-y-visible lg:overflow-y-auto p-3 sm:p-5 space-y-5 bg-slate-50/50">
                {/* Таймлайн 7 этапов */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Этапы прохождения воронки
                    </h4>
                    <span className="text-[11px] text-slate-400">Кликните на этап для перевода</span>
                  </div>

                  <div className="space-y-2.5">
                    {STAGES.map((stage, idx) => {
                      const currentIdx = STAGES.findIndex(s => s.id === selectedCandidate.stage);
                      const isCompleted = idx < currentIdx && !selectedCandidate.rejected;
                      const isCurrent = stage.id === selectedCandidate.stage && !selectedCandidate.rejected;
                      const historyForStage = selectedCandidate.stageHistory.filter(h => h.stageId === stage.id);

                      return (
                        <div
                          key={stage.id}
                          onClick={() => handleAdvanceStage(selectedCandidate.id, stage.id)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-white border-indigo-400 shadow-xs ring-2 ring-indigo-500/10'
                              : isCompleted
                              ? 'bg-white border-emerald-200/80'
                              : 'bg-white/70 border-slate-200/70 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                                isCompleted
                                  ? 'bg-emerald-500 text-white'
                                  : isCurrent
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-slate-100 text-slate-500'
                              }`}>
                                {isCompleted ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                              </div>
                              <span className={`text-sm font-semibold ${
                                isCurrent ? 'text-indigo-700' : 'text-slate-800'
                              }`}>
                                {stage.label}
                              </span>
                            </div>

                            {historyForStage.length > 0 && (
                              <span className="text-[11px] text-slate-400">
                                {historyForStage[historyForStage.length - 1].date}
                              </span>
                            )}
                          </div>

                          {/* Комментарии на этом этапе (требование из голосового ТЗ) */}
                          {historyForStage.length > 0 && (
                            <div className="mt-2 pl-8 space-y-1.5">
                              {historyForStage.map((h, i) => (
                                <div key={i} className="text-xs bg-slate-50 border border-slate-200/70 rounded-lg p-2 text-slate-700">
                                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                                    <span>{h.author}</span>
                                    {h.statusLabel && (
                                      <span className={`px-1.5 py-0.2 rounded font-semibold ${
                                        h.statusLabel === 'Утверждено'
                                          ? 'bg-emerald-100 text-emerald-700'
                                          : h.statusLabel === 'Отклонено'
                                          ? 'bg-rose-100 text-rose-700'
                                          : 'bg-amber-100 text-amber-700'
                                      }`}>
                                        {h.statusLabel}
                                      </span>
                                    )}
                                  </div>
                                  <p>{h.comment}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Поле добавления комментария к текущему этапу (из голосового: причина выбора / недозвон / итоги) */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                    Комментарий по этапу (обязательно для истории)
                  </label>
                  <textarea
                    rows={2}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Например: почему выбрали, как прошло собеседование или причина недозвона..."
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleAddCommentOnly(selectedCandidate.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 inline-flex items-center gap-1.5"
                    >
                      <Send className="w-3 h-3" />
                      Сохранить комментарий
                    </button>
                  </div>
                </div>

                {/* Блок Собеседования 2 с профильным руководителем (как на 3-м скриншоте) */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                      Собеседование 2 (Руководитель отдела)
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-slate-900">
                    {selectedCandidate.interviewer2}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                    <div>
                      <span className="text-slate-500">Время собеседования: </span>
                      <strong className="text-slate-900">{selectedCandidate.interview2Date}</strong>
                    </div>
                    <button
                      onClick={() => setShowRescheduleInput(!showRescheduleInput)}
                      className="text-indigo-600 hover:underline font-medium"
                    >
                      Перенести на другую дату
                    </button>
                  </div>

                  {showRescheduleInput && (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={rescheduleDate}
                        onChange={(e) => setRescheduleDate(e.target.value)}
                        placeholder="Например: 07.12.2026 15:00"
                        className="flex-1 text-xs px-3 py-1.5 rounded-lg border border-slate-200"
                      />
                      <button
                        onClick={() => handleReschedule(selectedCandidate.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white"
                      >
                        ОК
                      </button>
                    </div>
                  )}

                  {/* Итог собеседования: В ожидании / Утверждено / Отклонено */}
                  <div className="space-y-1.5 pt-1">
                    <div className="text-xs text-slate-500">Итог собеседования:</div>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleInterviewDecision(selectedCandidate.id, 'pending')}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all ${
                          selectedCandidate.interview2Status === 'pending' && !selectedCandidate.rejected
                            ? 'bg-amber-500 text-white border-amber-500'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        В ожидании
                      </button>
                      <button
                        onClick={() => handleInterviewDecision(selectedCandidate.id, 'approved')}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all ${
                          selectedCandidate.interview2Status === 'approved' && !selectedCandidate.rejected
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
                        }`}
                      >
                        Утверждено
                      </button>
                      <button
                        onClick={() => handleInterviewDecision(selectedCandidate.id, 'rejected')}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all ${
                          selectedCandidate.rejected
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
                        }`}
                      >
                        Отклонено
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ПРАВАЯ КОЛОНКА (7/12): ВСТРОЕННЫЙ PDF-ПРОСМОТРЩИК РЕЗЮМЕ */}
              <div className="lg:col-span-7 flex flex-col bg-slate-800 overflow-hidden">
                {/* Тулбар PDF-ридера */}
                <div className="px-2 sm:px-4 py-2 bg-slate-900 text-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-700">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="font-medium truncate">{selectedCandidate.pdfFile}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded">
                      <button onClick={() => setPdfPage(Math.max(1, pdfPage - 1))} className="hover:text-white px-1">‹</button>
                      <span>{pdfPage} / 2</span>
                      <button onClick={() => setPdfPage(Math.min(2, pdfPage + 1))} className="hover:text-white px-1">›</button>
                    </div>

                    <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded">
                      <button onClick={() => setPdfZoom(Math.max(70, pdfZoom - 10))} className="hover:text-white">
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center">{pdfZoom}%</span>
                      <button onClick={() => setPdfZoom(Math.min(130, pdfZoom + 10))} className="hover:text-white">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={handleDownloadResume}
                      className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-medium inline-flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Скачать
                    </button>
                  </div>
                </div>

                {/* Лист документа (симуляция PDF-резюме) */}
                <div className="flex-1 overflow-y-auto p-2 sm:p-6 flex justify-center bg-slate-700/70">
                  <div
                    style={{ transform: `scale(${pdfZoom / 100})`, transformOrigin: 'top center' }}
                    className="bg-white w-full max-w-[680px] min-h-[620px] sm:min-h-[820px] shadow-2xl rounded-sm p-4 sm:p-8 lg:p-10 text-slate-800 space-y-6 transition-transform"
                  >
                    {/* Заголовок резюме */}
                    <div className="flex items-start justify-between border-b-2 border-slate-800 pb-5 gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">{selectedCandidate.fullName}</h2>
                        <p className="text-sm font-semibold text-indigo-700 mt-1">
                          {selectedCandidate.resumePreview.position}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{selectedCandidate.resumePreview.age}</p>
                        <div className="mt-3 space-y-0.5 text-xs text-slate-700">
                          <div>Телефон: <strong>{selectedCandidate.phone}</strong></div>
                          <div>Telegram: <strong>{selectedCandidate.telegram}</strong></div>
                          <div>Желаемая зарплата: <strong>{selectedCandidate.desiredSalary}</strong></div>
                        </div>
                      </div>
                      <div className="w-20 h-24 bg-slate-100 border border-slate-300 rounded flex items-center justify-center text-slate-400 text-xs text-center shrink-0">
                        Фото<br />кандидата
                      </div>
                    </div>

                    {pdfPage === 1 ? (
                      <>
                        {/* Опыт работы */}
                        <div className="space-y-3">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
                            Опыт работы — {selectedCandidate.resumePreview.experience}
                          </h3>
                          {selectedCandidate.resumePreview.jobs.map((job, i) => (
                            <div key={i} className="space-y-1">
                              <div className="flex justify-between text-sm font-bold text-slate-900">
                                <span>{job.company}</span>
                                <span className="text-xs font-normal text-slate-500">{job.period}</span>
                              </div>
                              <div className="text-xs font-semibold text-indigo-700">{job.role}</div>
                              <p className="text-xs text-slate-600 leading-relaxed">{job.desc}</p>
                            </div>
                          ))}
                        </div>

                        {/* Ключевые навыки */}
                        <div className="space-y-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
                            Ключевые навыки
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedCandidate.resumePreview.skills.map((skill, i) => (
                              <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded text-xs font-medium">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Страница 2 резюме */
                      <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
                          Образование и сертификаты
                        </h3>
                        <p className="text-sm font-semibold text-slate-800">
                          {selectedCandidate.resumePreview.education}
                        </p>
                        <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
                          <p>• Сертификат профессионального бухгалтера РУз (2022)</p>
                          <p>• Курс повышения квалификации: «Налоговое администрирование и МСФО» (2024)</p>
                          <p>• Уверенный пользователь 1С:Предприятие 8.3, Didox, Soliq.uz, Банк-Клиент.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* МОДАЛЬНОЕ ОКНО: LIVE-КОНСТРУКТОР АНКЕТЫ (ИЗ ГОЛОСОВОГО ТЗ)            */}
      {/* ===================================================================== */}
      {showFormBuilder && currentVacancy && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl h-[100dvh] sm:h-auto sm:max-h-[90vh] rounded-none sm:rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">Конструктор анкеты соискателя</h3>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Live-редактирование
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Вакансия: {currentVacancy.title} — изменения применяются в 2 клика в реальном времени
                </p>
              </div>
              <button
                onClick={() => {
                  setShowFormBuilder(false);
                  setLivePreviewMode(false);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Левая часть: Настройка полей */}
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Поля анкеты (вкл/выкл)
                </div>
                <div className="space-y-2">
                  {currentVacancy.formFields.map((field) => (
                    <div
                      key={field.id}
                      onClick={() => toggleFormField(field.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        field.enabled
                          ? 'bg-indigo-50/40 border-indigo-200 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={field.enabled}
                          onChange={() => {}}
                          className="rounded text-indigo-600"
                        />
                        <span className="text-sm font-medium">{field.label}</span>
                      </div>
                      {field.required && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-600 font-medium">
                          Обязательное
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Добавление нового поля */}
                <div className="pt-2 flex gap-2">
                  <input
                    type="text"
                    value={newFieldName}
                    onChange={(e) => setNewFieldName(e.target.value)}
                    placeholder="Новое поле (напр. Опыт работы в 1С)..."
                    className="flex-1 text-sm px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={addCustomFormField}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium ${theme.primaryBtn}`}
                  >
                    Добавить
                  </button>
                </div>
              </div>

              {/* Правая часть: Live-превью формы для кандидата */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Предпросмотр формы (Live)
                  </span>
                  <button
                    onClick={() => showToast('Ссылка на анкету скопирована в буфер обмена')}
                    className="text-xs text-slate-600 hover:text-indigo-600 inline-flex items-center gap-1 font-medium"
                  >
                    <Copy className="w-3.5 h-3.5" /> Копировать ссылку
                  </button>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
                  <h4 className="font-bold text-sm text-slate-900">Отклик на «{currentVacancy.title}»</h4>
                  {currentVacancy.formFields.filter(f => f.enabled).map(field => (
                    <div key={field.id} className="space-y-1">
                      <label className="text-xs font-medium text-slate-700">
                        {field.label} {field.required && <span className="text-rose-500">*</span>}
                      </label>
                      <input
                        type="text"
                        disabled
                        placeholder={`Введите ${field.label.toLowerCase()}...`}
                        className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-slate-50"
                      />
                    </div>
                  ))}
                  <div className="pt-1">
                    <div className="border border-dashed border-slate-300 rounded-lg p-3 text-center text-xs text-slate-500">
                      Прикрепить резюме (PDF / DOCX)
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('Изменения анкеты опубликованы!')}
                    className={`w-full py-2 rounded-lg text-xs font-semibold ${theme.primaryBtn}`}
                  >
                    Отправить отклик
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* МОДАЛЬНОЕ ОКНО: СОЗДАНИЕ ВАКАНСИИ                                     */}
      {/* ===================================================================== */}
      {showCreateVacancy && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateVacancy}
            className="bg-white w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl sm:rounded-2xl shadow-2xl border border-slate-200"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Новая вакансия</h3>
              <button type="button" onClick={() => setShowCreateVacancy(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Название должности *</label>
                <input
                  required
                  type="text"
                  value={newVacForm.title}
                  onChange={e => setNewVacForm({ ...newVacForm, title: e.target.value })}
                  placeholder="Например: Ведущий специалист по качеству"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Отдел</label>
                  <select
                    value={newVacForm.department}
                    onChange={e => setNewVacForm({ ...newVacForm, department: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option>Бухгалтерия</option>
                    <option>Отдел качества</option>
                    <option>IT-отдел</option>
                    <option>Корпоративный блок</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Дедлайн закрытия</label>
                  <input
                    type="text"
                    value={newVacForm.deadline}
                    onChange={e => setNewVacForm({ ...newVacForm, deadline: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Зарплата от (сум)</label>
                  <input
                    type="text"
                    value={newVacForm.salaryFrom}
                    onChange={e => setNewVacForm({ ...newVacForm, salaryFrom: e.target.value })}
                    placeholder="12 000 000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Зарплата до (сум)</label>
                  <input
                    type="text"
                    value={newVacForm.salaryTo}
                    onChange={e => setNewVacForm({ ...newVacForm, salaryTo: e.target.value })}
                    placeholder="16 000 000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Описание и требования</label>
                <textarea
                  rows={3}
                  value={newVacForm.description}
                  onChange={e => setNewVacForm({ ...newVacForm, description: e.target.value })}
                  placeholder="Опишите задачи и требования к кандидату..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-red-50/60 border border-red-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newVacForm.hhPublished}
                  onChange={e => setNewVacForm({ ...newVacForm, hhPublished: e.target.checked })}
                  className="rounded text-red-600"
                />
                <span className="text-xs font-medium text-slate-800">
                  Автоматически опубликовать объявление на <strong>HeadHunter (hh.uz)</strong>
                </span>
              </label>
            </div>

            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateVacancy(false)}
                className={`px-4 py-2 rounded-xl text-sm font-medium ${theme.secondaryBtn}`}
              >
                Отмена
              </button>
              <button
                type="submit"
                className={`px-4 py-2 rounded-xl text-sm font-medium ${theme.primaryBtn}`}
              >
                Создать вакансию
              </button>
            </div>
          </form>
        </div>
      )}

      {showEditVacancy && editVacancyForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form onSubmit={handleSaveVacancy} className="w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900">Изменить вакансию</h3>
              <button type="button" onClick={() => setShowEditVacancy(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4 p-6 text-sm">
              <div><label className="mb-1 block text-xs font-semibold text-slate-700">Название</label><input required value={editVacancyForm.title} onChange={e => setEditVacancyForm(v => ({ ...v, title: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1 block text-xs font-semibold text-slate-700">Отдел</label><input value={editVacancyForm.department} onChange={e => setEditVacancyForm(v => ({ ...v, department: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block text-xs font-semibold text-slate-700">Дедлайн</label><input value={editVacancyForm.deadline} onChange={e => setEditVacancyForm(v => ({ ...v, deadline: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1 block text-xs font-semibold text-slate-700">Зарплата от</label><input value={editVacancyForm.salaryFrom} onChange={e => setEditVacancyForm(v => ({ ...v, salaryFrom: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block text-xs font-semibold text-slate-700">Зарплата до</label><input value={editVacancyForm.salaryTo} onChange={e => setEditVacancyForm(v => ({ ...v, salaryTo: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              </div>
              <div><label className="mb-1 block text-xs font-semibold text-slate-700">Описание</label><textarea rows={3} value={editVacancyForm.description} onChange={e => setEditVacancyForm(v => ({ ...v, description: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5"><button type="button" onClick={() => setShowEditVacancy(false)} className={`rounded-xl px-4 py-2 text-sm font-medium ${theme.secondaryBtn}`}>Отмена</button><button type="submit" className={`rounded-xl px-4 py-2 text-sm font-medium ${theme.primaryBtn}`}>Сохранить</button></div>
          </form>
        </div>
      )}

      {showManualCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form onSubmit={handleAddManualCandidate} className="w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4"><h3 className="text-base font-bold text-slate-900">Новый кандидат</h3><button type="button" onClick={() => setShowManualCandidate(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button></div>
            <div className="space-y-3 p-6">
              <input required value={manualCandidateForm.fullName} onChange={e => setManualCandidateForm(v => ({ ...v, fullName: e.target.value }))} placeholder="ФИО кандидата" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <input value={manualCandidateForm.phone} onChange={e => setManualCandidateForm(v => ({ ...v, phone: e.target.value }))} placeholder="Телефон" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <input value={manualCandidateForm.telegram} onChange={e => setManualCandidateForm(v => ({ ...v, telegram: e.target.value }))} placeholder="Telegram" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              <input value={manualCandidateForm.desiredSalary} onChange={e => setManualCandidateForm(v => ({ ...v, desiredSalary: e.target.value }))} placeholder="Желаемая зарплата" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5"><button type="button" onClick={() => setShowManualCandidate(false)} className={`rounded-xl px-4 py-2 text-sm font-medium ${theme.secondaryBtn}`}>Отмена</button><button type="submit" className={`rounded-xl px-4 py-2 text-sm font-medium ${theme.primaryBtn}`}>Добавить</button></div>
          </form>
        </div>
      )}

      {/* ===================================================================== */}
      {/* МОДАЛЬНОЕ ОКНО: ИМПОРТ РЕЗЮМЕ                                         */}
      {/* ===================================================================== */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Импорт резюме и откликов</h3>
              <button onClick={() => setShowImportModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center space-y-2 hover:border-indigo-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-indigo-500 mx-auto" />
                <div className="font-semibold text-slate-800">Перетащите PDF-резюме сюда</div>
                <div className="text-xs text-slate-500">или синхронизируйте отклики с внешней площадки</div>
              </div>
              <button
                onClick={handleDemoImport}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${theme.primaryBtn}`}
              >
                <Download className="w-4 h-4" />
                Импортировать новые отклики с HeadHunter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

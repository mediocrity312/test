import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader/AppHeader.jsx';
import AppSidebar from '../components/AppSidebar/AppSidebar.jsx';
import { RecruitmentProvider } from './recruitment/context/RecruitmentContext.jsx';
import VacanciesView from './recruitment/vacancies/VacanciesView.jsx';
import VacancyDetailView from './recruitment/vacancy-detail/VacancyDetailView.jsx';
import CalendarView from './recruitment/calendar/CalendarView.jsx';
import CandidateModal from './recruitment/candidate/CandidateModal.jsx';
import FormBuilderModal from './recruitment/form-builder/FormBuilderModal.jsx';
import { vacancyRepository } from '../services/vacancyRepository.js';
import { STAGES } from '../data/stages.js';
import {
  downloadTextFile,
  filterCandidates,
  filterVacancies,
  getVacancyStats as calculateVacancyStats,
} from '../utils/recruitment.js';
import {
  CheckCircle2,
  Upload,
  Download,
  X,
} from 'lucide-react';

 

export default function RecruitmentPage({ initialView = 'vacancies', initialVacancyId = null }) {
  const navigate = useNavigate();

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

  // Состояния конструктора анкеты
  const [newFieldName, setNewFieldName] = useState('');

  // Состояние создания вакансии
  useEffect(() => {
    vacancyRepository.saveVacancies(vacancies);
  }, [vacancies]);

  useEffect(() => {
    vacancyRepository.saveCandidates(candidates);
  }, [candidates]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== 'Escape') return;
      setSelectedCandidateId(null);
      setShowCreateVacancy(false);
      setShowEditVacancy(false);
      setShowManualCandidate(false);
      setShowImportModal(false);
      setShowFormBuilder(false);
      setShowProfileMenu(false);
      setShowRescheduleInput(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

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

  const getVacancyStats = (vacancyId) => calculateVacancyStats(candidates, vacancyId);

  // Фильтрация списка вакансий
  const filteredVacancies = filterVacancies(vacancies, vacancyFilter, searchQuery);

  // Фильтрация кандидатов текущей вакансии
  const vacancyCandidates = currentVacancy
    ? filterCandidates(candidates, currentVacancy.id, candStatusFilter, candStageFilter)
    : [];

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
        rejected: false,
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
    if (!rescheduleDate.trim()) {
      showToast('Укажите дату и время собеседования');
      return;
    }

    if (!/^\d{2}\.\d{2}\.\d{4}(\s+\d{2}:\d{2})?$/.test(rescheduleDate.trim())) {
      showToast('Укажите дату в формате 07.12.2026 15:00');
      return;
    }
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
    if (!newVacForm.title.trim()) {
      showToast('Укажите название вакансии');
      return;
    }

    const salaryFrom = Number(String(newVacForm.salaryFrom).replace(/[^0-9]/g, ''));
    const salaryTo = Number(String(newVacForm.salaryTo).replace(/[^0-9]/g, ''));
    if (salaryFrom && salaryTo && salaryTo < salaryFrom) {
      showToast('Максимальная зарплата не может быть меньше минимальной');
      return;
    }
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
    if (!currentVacancy) {
      showToast('Сначала выберите вакансию');
      return;
    }
    if (!editVacancyForm?.title.trim()) {
      showToast('Укажите название вакансии');
      return;
    }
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
    downloadTextFile(`report-${currentVacancy.id}.csv`, csv, 'text/csv;charset=utf-8');
    showToast('Отчет по воронке выгружен');
  };

  const handleAddManualCandidate = (event) => {
    event.preventDefault();
    if (!manualCandidateForm.fullName.trim()) {
      showToast('Укажите ФИО кандидата');
      return;
    }
    if (!currentVacancy) {
      showToast('Сначала выберите вакансию');
      return;
    }

    const duplicate = candidates.some(candidate =>
      candidate.fullName.trim().toLowerCase() === manualCandidateForm.fullName.trim().toLowerCase()
      || (manualCandidateForm.phone.trim() && candidate.phone === manualCandidateForm.phone.trim())
    );
    if (duplicate) {
      showToast('Такой кандидат уже добавлен в список');
      return;
    }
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
    if (!currentVacancy) return;
    setVacancies(prev => prev.map(v => {
      if (v.id !== currentVacancy.id) return v;
      return {
        ...v,
        formFields: v.formFields.map(f => f.id === fieldId ? { ...f, enabled: !f.enabled } : f)
      };
    }));
  };

  const addCustomFormField = () => {
    if (!newFieldName.trim()) {
      showToast('Укажите название поля');
      return;
    }
    if (!currentVacancy) return;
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
    downloadTextFile(
      `${selectedCandidate.pdfFile.replace(/\.pdf$/i, '') || 'resume'}-резюме.txt`,
      '\uFEFF' + content,
      'text/plain;charset=utf-8',
    );
    showToast('Резюме скачано');
  };

  // Импорт откликов (демо)
  const handleDemoImport = () => {
    if (!currentVacancy) {
      showToast('Сначала выберите вакансию');
      return;
    }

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
    if (candidates.some(candidate => candidate.pdfFile === importedCand.pdfFile)) {
      showToast('Это резюме уже импортировано');
      return;
    }

    setCandidates(prev => [importedCand, ...prev]);
    setShowImportModal(false);
    showToast('Успешно импортировано 1 новое резюме с HeadHunter');
  };

  return (
    <RecruitmentProvider value={{
      activeView, vacancyFilter, searchQuery, vacancies, candidates,
      selectedVacancyId, candStatusFilter, candStageFilter, selectedCandidateId,
      showCreateVacancy, showFormBuilder, showImportModal, showEditVacancy,
      showManualCandidate, showSidebar, showProfileMenu, toastMessage,
      newComment, pdfZoom, pdfPage, rescheduleDate, showRescheduleInput,
      newFieldName, editVacancyForm, manualCandidateForm, newVacForm,
      currentVacancy, selectedCandidate, filteredVacancies, vacancyCandidates,
      getVacancyStats, setActiveView, setVacancyFilter, setSearchQuery,
      setSelectedVacancyId, setCandStatusFilter, setCandStageFilter,
      setSelectedCandidateId, setShowCreateVacancy, setShowFormBuilder,
      setShowImportModal, setShowEditVacancy, setShowManualCandidate,
      setShowSidebar, setShowProfileMenu, setToastMessage, setNewComment,
      setPdfZoom, setPdfPage, setRescheduleDate, setShowRescheduleInput,
      setNewFieldName, setEditVacancyForm, setManualCandidateForm, setNewVacForm,
      showToast, handleAdvanceStage, handleAddCommentOnly, handleInterviewDecision,
      handleReschedule, handleCreateVacancy, openEditVacancy, handleSaveVacancy,
      handleExportReport, handleAddManualCandidate, toggleArchiveVacancy,
      toggleFormField, addCustomFormField, handleDownloadResume, handleDemoImport,
    }}>
      <div className="app-shell">
      <AppHeader
        activeView={activeView}
        showProfileMenu={showProfileMenu}
        setShowProfileMenu={setShowProfileMenu}
        showToast={showToast}
        currentVacancy={currentVacancy}
      />

      <AppSidebar
        activeView={activeView}
        setActiveView={setActiveView}
        showToast={showToast}
      />

      {/* ВСПЛЫВАЮЩЕЕ УВЕДОМЛЕНИЕ (TOAST) */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm border border-slate-700 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

            {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="app-main">
        {activeView === 'vacancies' && <VacanciesView />}
        {activeView === 'vacancy-detail' && currentVacancy && <VacancyDetailView />}
        {activeView === 'calendar' && <CalendarView />}
      </main>

            {selectedCandidate && <CandidateModal />}

      {showFormBuilder && currentVacancy && <FormBuilderModal />}

{/* МОДАЛЬНОЕ ОКНО: СОЗДАНИЕ ВАКАНСИИ                                     */}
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
                className="app-button app-button--secondary"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="app-button app-button--primary"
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
            <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5"><button type="button" onClick={() => setShowEditVacancy(false)} className="app-button app-button--secondary">Отмена</button><button type="submit" className="app-button app-button--primary">Сохранить</button></div>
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
            <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5"><button type="button" onClick={() => setShowManualCandidate(false)} className="app-button app-button--secondary">Отмена</button><button type="submit" className="app-button app-button--primary">Добавить</button></div>
          </form>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО: ИМПОРТ РЕЗЮМЕ                                         */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Импорт резюме и откликов</h3>
              <button type="button" onClick={() => setShowImportModal(false)} className="text-slate-400 hover:text-slate-600">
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
                className="app-button app-button--primary app-button--full"
              >
                <Download className="w-4 h-4" />
                Импортировать новые отклики с HeadHunter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </RecruitmentProvider>
  );
}

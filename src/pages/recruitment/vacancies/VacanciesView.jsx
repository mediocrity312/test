import { Plus, Search, Archive, CheckCircle2, XCircle, Clock, ChevronRight } from 'lucide-react';
import { STAGES } from '../../../data/stages.js';
import { useRecruitment } from '../context/RecruitmentContext.jsx';
import './VacanciesView.scss';

export default function VacanciesView() {
  const {
    vacancies, vacancyFilter, searchQuery, filteredVacancies, getVacancyStats,
    setVacancyFilter, setSearchQuery, setSelectedVacancyId, setCandStatusFilter,
    setCandStageFilter, setActiveView, setShowCreateVacancy,
  } = useRecruitment();

  return (<div className="space-y-5">
            {/* Заголовок и описание выбранной темы */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Управление вакансиями</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Управление рабочим списком вакансий
                </p>
              </div>

              {/* Фильтры: Открытые / Архив / Все + Поиск */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateVacancy(true)}
                  className="app-button app-button--primary"
                >
                  <Plus className="w-4 h-4" />
                  Создать вакансию
                </button>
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
                        vacancyFilter === tab.id ? 'vacancy-filter__tab--active' : 'vacancy-filter__tab--inactive'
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
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedVacancyId(vac.id);
                        setCandStatusFilter('all');
                        setCandStageFilter('all');
                        setActiveView('vacancy-detail');
                      }
                    }}
                    onClick={() => {
                      setSelectedVacancyId(vac.id);
                      setCandStatusFilter('all');
                      setCandStageFilter('all');
                      setActiveView('vacancy-detail');
                    }}
                    className="vacancy-list-card"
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
                                style={{ '--progress-width': `${widthPct}%` }}
                                className={`vacancy-progress-segment ${s.color} h-full transition-all`}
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
                <div className="vacancy-list-empty">
                  <p className="text-slate-500 text-sm">По выбранному фильтру вакансий не найдено.</p>
                </div>
              )}
            </div>
          </div>
  );
}

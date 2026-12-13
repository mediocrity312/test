import {
  Archive,
  BarChart3,
  Building2,
  Clock3,
  Edit3,
  ExternalLink,
  FileText,
  Plus,
  Search,
  Sliders,
  Upload,
  UserRound,
  Users,
} from 'lucide-react';
import { STAGES } from '../../../data/stages.js';
import { useRecruitment } from '../context/RecruitmentContext.jsx';
import './VacancyDetailView.scss';

export default function VacancyDetailView() {
  const {
    currentVacancy,
    vacancyCandidates,
    candStatusFilter,
    candStageFilter,
    getVacancyStats,
    setCandStatusFilter,
    setCandStageFilter,
    setShowFormBuilder,
    setShowImportModal,
    setShowManualCandidate,
    setSelectedCandidateId,
    setPdfPage,
    setPdfZoom,
    handleExportReport,
    openEditVacancy,
    toggleArchiveVacancy,
  } = useRecruitment();

  const stats = getVacancyStats(currentVacancy.id);
  const candidates = candStatusFilter === 'favorite'
    ? vacancyCandidates.filter(candidate => candidate.favorite)
    : vacancyCandidates;

  const pipelineStages = [
    { id: 'selection', label: 'Выбор', count: stats.byStage.selection || 0 },
    { id: 'review', label: 'Рассмотрение', count: stats.byStage.review || 0 },
    { id: 'interview1', label: 'Собеседование 1', count: (stats.byStage.interview1_inv || 0) + (stats.byStage.interview1_done || 0) },
    { id: 'interview2', label: 'Собеседование 2', count: (stats.byStage.interview2_inv || 0) + (stats.byStage.interview2_done || 0) },
    { id: 'offer', label: 'Оффер', count: 0 },
    { id: 'hired', label: 'Принят', count: stats.byStage.hired || 0 },
  ];

  const statusTabs = [
    { id: 'all', label: 'Все кандидаты', count: stats.total },
    { id: 'active', label: 'Активные', count: stats.activeCount },
    { id: 'rejected', label: 'Отклоненные', count: stats.rejectedCount },
    { id: 'favorite', label: 'Избранные', count: candidates.filter(candidate => candidate.favorite).length },
  ];

  return (
    <section className="vacancy-detail">
      <div className="vacancy-detail__heading">
        <div>
          <div className="vacancy-detail__title-row">
            <h1>{currentVacancy.title}</h1>
            <span className={`vacancy-detail__status ${currentVacancy.status === 'open' ? 'vacancy-detail__status--open' : ''}`}>
              {currentVacancy.status === 'open' ? 'Открыта' : 'В архиве'}
            </span>
          </div>
        </div>

        <div className="vacancy-detail__actions">
          <button type="button" className="vacancy-detail__button vacancy-detail__button--secondary" onClick={() => setShowFormBuilder(true)}>
            <Sliders className="w-4 h-4" />
            Конструктор анкеты <span>(Live)</span>
          </button>
          <button type="button" className="vacancy-detail__button vacancy-detail__button--secondary" onClick={() => setShowImportModal(true)}>
            <Upload className="w-4 h-4" />
            Импорт резюме
          </button>
          <button type="button" className="vacancy-detail__button vacancy-detail__button--primary" onClick={() => setShowManualCandidate(true)}>
            <Plus className="w-4 h-4" />
            Добавить кандидата
          </button>
        </div>
      </div>

      <div className="vacancy-detail__layout">
        <section className="candidate-panel">
          <div className="candidate-panel__tabs">
            {statusTabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCandStatusFilter(tab.id)}
                className={candStatusFilter === tab.id ? 'is-active' : ''}
              >
                {tab.label} <span>{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="candidate-panel__pipeline" aria-label="Этапы воронки">
            {pipelineStages.map(stage => {
              const isSelected = candStageFilter === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setCandStageFilter(isSelected ? 'all' : stage.id)}
                  className={`pipeline-tag pipeline-tag--${stage.id} ${isSelected ? 'is-selected' : ''}`}
                >
                  {stage.label} <strong>{stage.count}</strong>
                </button>
              );
            })}
          </div>

          {candidates.length === 0 ? (
            <div className="candidate-empty">
              <div className="candidate-empty__illustration" aria-hidden="true">
                <div className="candidate-empty__card candidate-empty__card--left"><UserRound /></div>
                <div className="candidate-empty__card candidate-empty__card--right"><UserRound /></div>
                <div className="candidate-empty__card candidate-empty__card--main">
                  <span className="candidate-empty__avatar"><UserRound /></span>
                  <span className="candidate-empty__line candidate-empty__line--wide" />
                  <span className="candidate-empty__line" />
                </div>
                <div className="candidate-empty__search"><Search /></div>
              </div>

              <h2>{candStatusFilter !== 'all' || candStageFilter !== 'all' ? 'Кандидаты по выбранным фильтрам не найдены' : 'В этой вакансии пока нет кандидатов'}</h2>
              <p>{candStatusFilter !== 'all' || candStageFilter !== 'all' ? 'Сбросьте фильтр статуса или этапа, чтобы увидеть остальных кандидатов.' : 'Добавьте первого кандидата вручную, импортируйте резюме или опубликуйте вакансию на HH.ru'}</p>
              <div className="candidate-empty__actions">
                <button type="button" className="vacancy-detail__button vacancy-detail__button--secondary" onClick={() => setShowImportModal(true)}>
                  <Upload className="w-4 h-4" />
                  Импортировать резюме
                </button>
                <button type="button" className="vacancy-detail__button vacancy-detail__button--secondary vacancy-detail__button--create" onClick={() => setShowManualCandidate(true)}>
                  <Plus className="w-4 h-4" />
                  Создать кандидата
                </button>
              </div>
            </div>
          ) : (
            <div className="candidate-table-wrap">
              <table className="candidate-table">
                <thead>
                  <tr>
                    <th>Кандидат</th>
                    <th>Этап</th>
                    <th>Контакты</th>
                    <th>Желаемая ЗП</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {candidates.map(candidate => (
                    <tr
                      key={candidate.id}
                      onClick={() => {
                        setSelectedCandidateId(candidate.id);
                        setPdfPage(1);
                        setPdfZoom(100);
                      }}
                    >
                      <td>
                        <strong>{candidate.fullName}</strong>
                        <span>{candidate.sourceTitle}</span>
                      </td>
                      <td>{candidate.rejected ? 'Отклонен' : STAGES.find(stage => stage.id === candidate.stage)?.label}</td>
                      <td>
                        <strong>{candidate.phone}</strong>
                        <span>{candidate.telegram}</span>
                      </td>
                      <td>{candidate.desiredSalary}</td>
                      <td>
                        <button type="button" className="candidate-table__resume" onClick={event => {
                          event.stopPropagation();
                          setSelectedCandidateId(candidate.id);
                        }}>
                          <FileText className="w-4 h-4" /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="vacancy-summary">
          <div className="vacancy-summary__department">
            <span><Building2 className="w-4 h-4" /> {currentVacancy.department}</span>
            <span>•</span>
            <span>{currentVacancy.createdAt}</span>
          </div>

          <div className="vacancy-summary__salary">
            {currentVacancy.salaryFrom} – {currentVacancy.salaryTo} <span>{currentVacancy.currency}</span>
          </div>

          <div className="vacancy-summary__details">
            <div><span><Clock3 className="w-4 h-4" /> Начало</span><strong>{currentVacancy.startDate}</strong></div>
            <div>
              <span><Clock3 className="w-4 h-4" /> Дедлайн</span>
              <strong>{currentVacancy.deadline}</strong>
              {currentVacancy.daysLeft > 0 && <em>Осталось {currentVacancy.daysLeft} дней</em>}
            </div>
            <div><span>Публикация (HH)</span><strong>{currentVacancy.adsStatus}</strong></div>
          </div>

          <div className="vacancy-summary__section">
            <h2>Ответственные</h2>
            {currentVacancy.interviewers.map(person => (
              <div className="vacancy-summary__person" key={person.name}>
                <span className="vacancy-summary__person-avatar">{person.initials}</span>
                <div><strong>{person.name}</strong><span>{person.role}</span></div>
              </div>
            ))}
          </div>

          <div className="vacancy-summary__utilities">
            <button type="button" onClick={handleExportReport}><BarChart3 /> <span>Отчёт</span></button>
            <button type="button" onClick={openEditVacancy}><Edit3 /> <span>Редактировать</span></button>
            <button type="button" onClick={() => toggleArchiveVacancy(currentVacancy.id)}><Archive /> <span>{currentVacancy.status === 'open' ? 'В архив' : 'Вернуть'}</span></button>
          </div>

          <div className="vacancy-summary__description">
            <h2>Описание вакансии</h2>
            <p>{currentVacancy.description}</p>
          </div>

          <button type="button" className="vacancy-summary__public-form" onClick={() => setShowFormBuilder(true)}>
            <ExternalLink className="w-4 h-4" />
            Открыть форму отклика для соискателя
          </button>
        </aside>
      </div>
    </section>
  );
}

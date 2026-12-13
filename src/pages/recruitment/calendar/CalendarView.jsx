import { ChevronRight } from 'lucide-react';
import { useRecruitment } from '../context/RecruitmentContext.jsx';
import './CalendarView.scss';

export default function CalendarView() {
  const { candidates, vacancies, setSelectedVacancyId, setSelectedCandidateId, setActiveView } = useRecruitment();

  return (<div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Календарь собеседований</h1>
                <p className="text-sm text-slate-500">Расписание первичных (HR) и профильных (руководитель отдела) встреч</p>
              </div>
              <button
                onClick={() => setActiveView('vacancies')}
                className="app-button app-button--secondary"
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
                      className="calendar-card"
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
  );
}

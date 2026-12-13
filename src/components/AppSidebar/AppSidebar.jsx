import { BarChart3, Briefcase, Calendar as CalendarIcon, Scale, Settings, Users } from 'lucide-react';
import './AppSidebar.scss';

export default function AppSidebar({ activeView, setActiveView, showToast }) {
  return (
    <aside className="app-sidebar">
      <button type="button" className="app-sidebar__logo" aria-label="LegalAct — вернуться к вакансиям" title="Вернуться к вакансиям" onClick={() => setActiveView('vacancies')}>
        <Scale className="w-5 h-5" strokeWidth={2.2} />
      </button>

      <nav className="app-sidebar__nav" aria-label="Основная навигация">
        <button
          type="button"
          onClick={() => setActiveView('vacancies')}
          className={`app-sidebar__item ${activeView === 'vacancies' || activeView === 'vacancy-detail' ? 'app-sidebar__item--active' : ''}`}
          aria-label="Вакансии"
        >
          <Briefcase className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveView('calendar')}
          className={`app-sidebar__item ${activeView === 'calendar' ? 'app-sidebar__item--active' : ''}`}
          aria-label="Календарь"
        >
          <CalendarIcon className="w-5 h-5" />
        </button>
        <button type="button" className="app-sidebar__item" aria-label="Кандидаты" onClick={() => setActiveView('vacancies')}>
          <Users className="w-5 h-5" />
        </button>
        <button type="button" className="app-sidebar__item" aria-label="Аналитика" onClick={() => showToast('Раздел аналитики готовится')}>
          <BarChart3 className="w-5 h-5" />
        </button>
      </nav>

      <div className="app-sidebar__bottom">
        <button type="button" className="app-sidebar__item" aria-label="Настройки" onClick={() => showToast('Настройки аккаунта')}>
          <Settings className="w-5 h-5" />
        </button>
        <button type="button" className="app-sidebar__avatar" aria-label="Профиль Азиз Одилов" onClick={() => showToast('Профиль руководителя открыт')}>АО</button>
      </div>
    </aside>
  );
}

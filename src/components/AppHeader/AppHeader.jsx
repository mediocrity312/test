import { ChevronRight } from 'lucide-react';
import './AppHeader.scss';

export default function AppHeader({
  activeView,
  showProfileMenu,
  setShowProfileMenu,
  showToast,
  currentVacancy,
}) {
  const title = currentVacancy?.title || (activeView === 'calendar' ? 'Календарь собеседований' : 'Вакансии');
  const department = currentVacancy?.department || 'Подбор персонала';

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <nav className="app-header__breadcrumbs" aria-label="Хлебные крошки">
          <span>Вакансии</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>{department}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <strong>{title}</strong>
        </nav>

        <div className="app-header__profile">
          <button
            type="button"
            onClick={() => setShowProfileMenu(value => !value)}
            aria-label="Меню профиля"
            className="flex items-center gap-2.5 border-0 bg-transparent"
          >
            <span className="app-header__name">Азиз Одилов</span>
            <span className="app-header__avatar">АО</span>
          </button>

          {showProfileMenu && (
            <div className="app-header__menu">
              <button type="button" onClick={() => { setShowProfileMenu(false); showToast('Профиль руководителя открыт'); }}>Профиль</button>
              <button type="button" onClick={() => { setShowProfileMenu(false); showToast('Настройки аккаунта'); }}>Настройки</button>
              <button type="button" onClick={() => { setShowProfileMenu(false); showToast('Сессия остается активной в демо-режиме'); }}>Выйти</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

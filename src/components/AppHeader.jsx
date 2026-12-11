import { Briefcase, Calendar as CalendarIcon, LayoutGrid, Plus, X } from 'lucide-react';

export default function AppHeader({
  theme,
  activeView,
  showProfileMenu,
  setShowSidebar,
  setShowProfileMenu,
  setActiveView,
  setShowCreateVacancy,
  showToast,
  interviewCount = 0,
}) {
  return (
    <header className={`${theme.header} sticky top-0 z-40 transition-colors duration-200`}>
      <div className="max-w-[1440px] mx-auto h-auto min-h-16 px-3 py-2 sm:px-6 sm:h-16 sm:py-0 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setShowSidebar(true)}
            className="p-2 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            title="Открыть меню"
            aria-label="Открыть меню"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>

          <nav className="flex items-center gap-1">
            <button
              onClick={() => setActiveView('vacancies')}
              className={`px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 sm:gap-2 transition-colors ${
                activeView === 'vacancies' || activeView === 'vacancy-detail'
                  ? 'bg-white/15 text-white'
                  : 'text-white/75 hover:bg-white/10'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span className="hidden sm:inline">Вакансии</span>
            </button>

            <button
              onClick={() => setActiveView('calendar')}
              className={`px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 sm:gap-2 transition-colors ${
                activeView === 'calendar'
                  ? 'bg-white/15 text-white'
                  : 'text-white/75 hover:bg-white/10'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span className="hidden md:inline">Календарь собеседований</span>
              {interviewCount > 0 && (
                <span className="inline-flex min-w-5 h-5 shrink-0 items-center justify-center rounded-full bg-amber-500 px-1 text-[11px] leading-none text-white font-semibold tabular-nums">
                  {interviewCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setShowCreateVacancy(true)}
            className={`px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 shrink-0 transition-all ${theme.primaryBtn}`}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Вакансия</span>
          </button>

          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setShowProfileMenu(v => !v)}
              className="flex items-center gap-2.5 pl-3 border-l border-white/15 text-left"
            >
              <div className="text-right">
                <div className="text-sm font-semibold leading-tight">Азиз Одилов</div>
                <div className={`text-xs ${theme.headerSub}`}>Начальник отдела</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-teal-600 text-white font-semibold text-sm flex items-center justify-center ring-2 ring-white/20">АО</div>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-56 rounded-lg border border-zinc-200 bg-white p-1.5 text-slate-700 shadow-xl">
                <button onClick={() => { setShowProfileMenu(false); showToast('Профиль руководителя открыт'); }} className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-zinc-100">Профиль</button>
                <button onClick={() => { setShowProfileMenu(false); showToast('Настройки аккаунта'); }} className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-zinc-100">Настройки</button>
                <button onClick={() => { setShowProfileMenu(false); showToast('Выход выполнен'); }} className="w-full rounded-md px-3 py-2 text-left text-sm text-rose-700 hover:bg-rose-50">Выйти</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

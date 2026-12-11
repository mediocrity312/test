import { Briefcase, Calendar as CalendarIcon, Plus, X } from 'lucide-react';

export default function AppSidebar({ open, setOpen, setActiveView, setShowCreateVacancy }) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Закрыть меню"
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-40 bg-slate-950/30"
      />
      <aside className="fixed left-0 top-16 z-50 h-[calc(100dvh-4rem)] w-[min(18rem,calc(100vw-1rem))] max-w-[85vw] border-r border-zinc-300 bg-white p-4 shadow-2xl overflow-y-auto">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Навигация</h2>
          <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700" title="Закрыть">
            <X className="w-4 h-4" />
          </button>
        </div>
        <nav className="space-y-1">
          <button onClick={() => { setActiveView('vacancies'); setOpen(false); }} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-zinc-100"><Briefcase className="w-4 h-4" />Вакансии</button>
          <button onClick={() => { setActiveView('calendar'); setOpen(false); }} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-zinc-100"><CalendarIcon className="w-4 h-4" />Календарь собеседований</button>
          <button onClick={() => { setShowCreateVacancy(true); setOpen(false); }} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-zinc-100"><Plus className="w-4 h-4" />Новая вакансия</button>
        </nav>
      </aside>
    </>
  );
}

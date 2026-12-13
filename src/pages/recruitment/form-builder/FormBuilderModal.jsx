import { X, Copy } from 'lucide-react';
import { useRecruitment } from '../context/RecruitmentContext.jsx';
import './FormBuilderModal.scss';

export default function FormBuilderModal() {
  const {
    currentVacancy, newFieldName, setShowFormBuilder, toggleFormField,
    setNewFieldName, addCustomFormField, showToast,
  } = useRecruitment();

  return (<div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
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
                type="button"
                onClick={() => {
                  setShowFormBuilder(false);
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
                    className="app-button app-button--primary"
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
                    type="button"
                    onClick={async () => {
                      const link = `${window.location.origin}/vacancies/${currentVacancy.id}`;
                      try {
                        await navigator.clipboard.writeText(link);
                        showToast('Ссылка на анкету скопирована в буфер обмена');
                      } catch {
                        showToast('Не удалось скопировать ссылку');
                      }
                    }}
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
                    type="button"
                    onClick={() => showToast('Анкета готова к использованию')}
                    className="app-button app-button--primary app-button--full"
                  >
                    Отправить отклик
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}

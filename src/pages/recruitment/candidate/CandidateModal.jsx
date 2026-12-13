import {
  Phone, DollarSign, X, Check, CheckCircle2, MessageSquare, Send, Calendar as CalendarIcon,
  FileText, ZoomOut, ZoomIn, Download,
} from 'lucide-react';
import { STAGES } from '../../../data/stages.js';
import { useRecruitment } from '../context/RecruitmentContext.jsx';
import './CandidateModal.scss';

export default function CandidateModal() {
  const {
    selectedCandidate, currentVacancy, newComment, pdfZoom, pdfPage, rescheduleDate,
    showRescheduleInput, setSelectedCandidateId, setNewComment, setPdfZoom, setPdfPage,
    setShowRescheduleInput, setRescheduleDate, handleAdvanceStage, handleAddCommentOnly,
    handleReschedule, handleInterviewDecision, handleDownloadResume,
  } = useRecruitment();

  return (<div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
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
                type="button"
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
                          role="button"
                          tabIndex={0}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              handleAdvanceStage(selectedCandidate.id, stage.id);
                            }
                          }}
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
                    style={{ '--resume-scale': pdfZoom / 100 }}
                    className="candidate-resume-sheet bg-white w-full max-w-[680px] min-h-[620px] sm:min-h-[820px] shadow-2xl rounded-sm p-4 sm:p-8 lg:p-10 text-slate-800 space-y-6 transition-transform"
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
  );
}

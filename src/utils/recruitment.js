import { STAGES } from '../data/stages.js';

export function getVacancyStats(candidates, vacancyId) {
  const vacancyCandidates = candidates.filter(candidate => candidate.vacancyId === vacancyId);
  const activeCandidates = vacancyCandidates.filter(candidate => !candidate.rejected);
  const rejectedCandidates = vacancyCandidates.filter(candidate => candidate.rejected);
  const byStage = Object.fromEntries(
    STAGES.map(stage => [
      stage.id,
      activeCandidates.filter(candidate => candidate.stage === stage.id).length,
    ]),
  );

  return {
    total: vacancyCandidates.length,
    activeCount: activeCandidates.length,
    rejectedCount: rejectedCandidates.length,
    byStage,
  };
}

export function filterVacancies(vacancies, status, searchQuery) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return vacancies.filter(vacancy => {
    const matchesStatus = status === 'all' || vacancy.status === status;
    const matchesSearch = !normalizedQuery
      || vacancy.title.toLowerCase().includes(normalizedQuery)
      || vacancy.department.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesSearch;
  });
}

export function filterCandidates(candidates, vacancyId, statusFilter, stageFilter) {
  return candidates.filter(candidate => {
    if (candidate.vacancyId !== vacancyId) return false;
    if (statusFilter === 'active' && candidate.rejected) return false;
    if (statusFilter === 'rejected' && !candidate.rejected) return false;
    if (stageFilter === 'interview1') {
      if (!['interview1_inv', 'interview1_done'].includes(candidate.stage)) return false;
    } else if (stageFilter === 'interview2') {
      if (!['interview2_inv', 'interview2_done'].includes(candidate.stage)) return false;
    } else if (stageFilter === 'offer') {
      if (candidate.stage !== 'offer') return false;
    } else if (stageFilter !== 'all' && candidate.stage !== stageFilter) {
      return false;
    }

    return true;
  });
}

export function downloadTextFile(filename, content, mimeType) {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const VACANCIES_STORAGE_KEY = 'hr-module-vacancies';
const CANDIDATES_STORAGE_KEY = 'hr-module-candidates';

const readArray = (key) => {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeArray = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The UI state remains available if storage is unavailable.
  }
};

export const vacancyRepository = {
  getVacancies: () => readArray(VACANCIES_STORAGE_KEY),
  saveVacancies: (vacancies) => writeArray(VACANCIES_STORAGE_KEY, vacancies),
  getCandidates: () => readArray(CANDIDATES_STORAGE_KEY),
  saveCandidates: (candidates) => writeArray(CANDIDATES_STORAGE_KEY, candidates),
};

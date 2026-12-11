import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import RecruitmentPage from './pages/RecruitmentPage.jsx';
import LegalActPage from './pages/LegalActPage.jsx';

function VacanciesRoute() {
  return <RecruitmentPage initialView="vacancies" />;
}

function VacancyDetailRoute() {
  const { vacancyId } = useParams();
  return <RecruitmentPage initialView="vacancy-detail" initialVacancyId={vacancyId} />;
}

function CalendarRoute() {
  return <RecruitmentPage initialView="calendar" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LegalActPage />} />
        <Route path="/vacancies" element={<VacanciesRoute />} />
        <Route path="/vacancies/:vacancyId" element={<VacancyDetailRoute />} />
        <Route path="/calendar" element={<CalendarRoute />} />
        <Route path="*" element={<Navigate to="/vacancies" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

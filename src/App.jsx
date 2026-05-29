import { Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppShell } from './components/layout/AppShell.jsx';
import { ScrollToTopRoute } from './components/layout/ScrollToTopRoute.jsx';
import { HomePage } from './pages/public/HomePage.jsx';
import { JobsPage } from './pages/public/JobsPage.jsx';
import { JobDetailsPage } from './pages/public/JobDetailsPage.jsx';
import { LoginPage } from './pages/public/LoginPage.jsx';
import { RegisterPage } from './pages/public/RegisterPage.jsx';
import { PrivacyPage } from './pages/public/PrivacyPage.jsx';
import { TermsPage } from './pages/public/TermsPage.jsx';
import { SupportPage } from './pages/public/SupportPage.jsx';
import { CandidateDashboard } from './pages/candidate/CandidateDashboard.jsx';
import { RecruiterDashboard } from './pages/recruiter/RecruiterDashboard.jsx';
import { AdminDashboard } from './pages/admin/AdminDashboard.jsx';
import { RequireAuth } from './routes/RequireAuth.jsx';

export default function App() {
  return (
    <AppShell>
      <ScrollToTopRoute />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:slug" element={<JobDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/support" element={<SupportPage />} />

          <Route
            path="/candidate"
            element={
              <RequireAuth allowedRoles={['candidate']}>
                <CandidateDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/recruiter"
            element={
              <RequireAuth allowedRoles={['recruiter']}>
                <RecruiterDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/admin"
            element={
              <RequireAuth allowedRoles={['admin']}>
                <AdminDashboard />
              </RequireAuth>
            }
          />
        </Routes>
      </AnimatePresence>
    </AppShell>
  );
}


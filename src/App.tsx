import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage })),
);
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage })),
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CareersPage = lazy(() =>
  import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })),
);
const JobDetailPage = lazy(() =>
  import('./pages/JobDetailPage').then((m) => ({ default: m.JobDetailPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const RequestSentPage = lazy(() =>
  import('./pages/RequestSentPage').then((m) => ({ default: m.RequestSentPage })),
);
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogDetailPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogDetailPage })),
);
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
);
const AdminLayout = lazy(() =>
  import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })),
);
const AdminDashboard = lazy(() =>
  import('./pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
);
const LeadsManager = lazy(() =>
  import('./pages/admin/LeadsManager').then((m) => ({ default: m.LeadsManager })),
);
const CatalogManager = lazy(() =>
  import('./pages/admin/CatalogManager').then((m) => ({ default: m.CatalogManager })),
);
const PortfolioManager = lazy(() =>
  import('./pages/admin/PortfolioManager').then((m) => ({ default: m.PortfolioManager })),
);
const ContentManager = lazy(() =>
  import('./pages/admin/ContentManager').then((m) => ({ default: m.ContentManager })),
);
const CareersManager = lazy(() =>
  import('./pages/admin/CareersManager').then((m) => ({ default: m.CareersManager })),
);
const SettingsUsersManager = lazy(() =>
  import('./pages/admin/SettingsUsersManager').then((m) => ({
    default: m.SettingsUsersManager,
  })),
);

function RouteFallback() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center px-5">
      <div className="w-8 h-8 rounded-full border-2 border-[#D9E2EF] border-t-[#073A78] animate-spin" />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/how-we-work" element={<ProcessPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers/:slug" element={<JobDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/sent" element={<RequestSentPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="leads" element={<LeadsManager />} />
            <Route path="catalog" element={<CatalogManager />} />
            <Route path="portfolio" element={<PortfolioManager />} />
            <Route path="content" element={<ContentManager />} />
            <Route path="careers" element={<CareersManager />} />
            <Route path="settings" element={<SettingsUsersManager />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { WorkstationProvider } from './context/WorkstationContext';
import { WorkstationShell } from './components/shell/WorkstationShell';
import { OverviewPage } from './pages/OverviewPage';

const IdentityPage = lazy(() =>
  import('./pages/IdentityPage').then((m) => ({ default: m.IdentityPage }))
);
const CareerPage = lazy(() =>
  import('./pages/CareerPage').then((m) => ({ default: m.CareerPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const CapabilitiesPage = lazy(() =>
  import('./pages/CapabilitiesPage').then((m) => ({ default: m.CapabilitiesPage }))
);
const FieldNotesPage = lazy(() =>
  import('./pages/FieldNotesPage').then((m) => ({ default: m.FieldNotesPage }))
);
const FieldNoteDetailPage = lazy(() =>
  import('./pages/FieldNoteDetailPage').then((m) => ({ default: m.FieldNoteDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageFallback: React.FC = () => (
  <div className="page-loading-fallback" role="status">
    Memuat halaman...
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <WorkstationProvider>
        <Routes>
          <Route path="/" element={<WorkstationShell />}>
            <Route index element={<OverviewPage />} />
            <Route
              path="identity"
              element={
                <Suspense fallback={<PageFallback />}>
                  <IdentityPage />
                </Suspense>
              }
            />
            <Route
              path="career"
              element={
                <Suspense fallback={<PageFallback />}>
                  <CareerPage />
                </Suspense>
              }
            />
            <Route
              path="projects"
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProjectsPage />
                </Suspense>
              }
            />
            <Route
              path="projects/featured"
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProjectsPage featuredOnly />
                </Suspense>
              }
            />
            <Route
              path="projects/:slug"
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProjectDetailPage />
                </Suspense>
              }
            />
            <Route
              path="gallery"
              element={
                <Suspense fallback={<PageFallback />}>
                  <GalleryPage />
                </Suspense>
              }
            />
            <Route
              path="capabilities"
              element={
                <Suspense fallback={<PageFallback />}>
                  <CapabilitiesPage />
                </Suspense>
              }
            />
            <Route
              path="field-notes"
              element={
                <Suspense fallback={<PageFallback />}>
                  <FieldNotesPage />
                </Suspense>
              }
            />
            <Route
              path="field-notes/:slug"
              element={
                <Suspense fallback={<PageFallback />}>
                  <FieldNoteDetailPage />
                </Suspense>
              }
            />
            <Route
              path="contact"
              element={
                <Suspense fallback={<PageFallback />}>
                  <ContactPage />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={<PageFallback />}>
                  <NotFoundPage />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </WorkstationProvider>
    </BrowserRouter>
  );
};

export default App;

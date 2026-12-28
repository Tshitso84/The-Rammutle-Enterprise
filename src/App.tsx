import { useState, type ReactNode } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ScrollManager } from './components/ScrollManager';
import { ShareModal } from './components/ShareModal';
import type { ProjectItem } from './data/siteData';
import { useSavedProjects } from './hooks/useSavedProjects';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TeamPage } from './pages/TeamPage';

function AppRouter({ children }: { children: ReactNode }) {
  const isStaticPagesHost =
    typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');

  if (isStaticPagesHost) {
    return <HashRouter>{children}</HashRouter>;
  }
  return <BrowserRouter>{children}</BrowserRouter>;
}

export function App() {
  const { likedSet, toggleLike } = useSavedProjects();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [sharingProject, setSharingProject] = useState<ProjectItem | null>(null);

  return (
    <AppRouter>
      <ScrollManager />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                likedSet={likedSet}
                onToggleLike={toggleLike}
                onOpenProject={setActiveProject}
                onShareProject={setSharingProject}
              />
            }
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/projects"
            element={
              <ProjectsPage
                likedSet={likedSet}
                onToggleLike={toggleLike}
                onOpenProject={setActiveProject}
                onShareProject={setSharingProject}
              />
            }
          />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ShareModal project={sharingProject} onClose={() => setSharingProject(null)} />
    </AppRouter>
  );
}

export default App;

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AxiomConsoleModal } from './components/axiom/AxiomConsoleModal';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { DivisionsPage } from './components/pages/DivisionsPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { ResearchPage } from './components/pages/ResearchPage';
import { NewsPage } from './components/pages/NewsPage';
import { ContactPage } from './components/pages/ContactPage';

const AppRouter: React.FC = () => {
  const { route } = useRouter();

  const renderPage = () => {
    switch (route.base) {
      case '/about':
        return <AboutPage />;
      case '/divisions':
        return <DivisionsPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/research':
        return <ResearchPage />;
      case '/news':
        return <NewsPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-svh flex-col bg-[#030504] text-[#F1F5F2]">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route.full}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <AxiomConsoleModal />
    </div>
  );
};

export function App() {
  return (
    <RouterProvider>
      <AppRouter />
    </RouterProvider>
  );
}

export default App;

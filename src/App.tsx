import { CASE_STUDIES, EXECUTION_MODULES } from './data/advisoryData';
import { LEGAL_DOCUMENTS } from './data/legalData';
import {
  findCaseStudyBySlug,
  findExecutionModuleBySlug,
  findLegalDocumentBySlug,
} from './utils/planningLogic';
import { usePathname } from './utils/router';
import { useRouteSeo } from './utils/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { VenturesIndexPage } from './components/VenturesIndexPage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ExecutionArmPage } from './components/ExecutionArmPage';
import { LegalPage } from './components/LegalPage';
import { ApplyPage } from './components/ApplyPage';
import { NotFoundPage } from './components/NotFoundPage';

export default function App() {
  const pathname = usePathname();
  useRouteSeo(pathname, CASE_STUDIES, EXECUTION_MODULES, LEGAL_DOCUMENTS);

  const renderPage = () => {
    if (pathname === '/') {
      return <HomePage />;
    }
    if (pathname === '/work') {
      return <VenturesIndexPage />;
    }
    if (pathname === '/apply') {
      return <ApplyPage />;
    }
    if (pathname.startsWith('/execution/') || pathname.startsWith('/capabilities/')) {
      const slug = pathname
        .replace('/execution/', '')
        .replace('/capabilities/', '')
        .replace(/\/$/, '');
      const moduleItem = findExecutionModuleBySlug(slug, EXECUTION_MODULES);
      if (moduleItem) {
        return <ExecutionArmPage moduleItem={moduleItem} />;
      }
    }
    if (pathname.startsWith('/work/')) {
      const slug = pathname.replace('/work/', '').replace(/\/$/, '');
      const study = findCaseStudyBySlug(slug, CASE_STUDIES);
      if (study) {
        return <CaseStudyPage study={study} />;
      }
    }
    if (pathname.startsWith('/legal/')) {
      const slug = pathname.replace('/legal/', '').replace(/\/$/, '');
      const doc = findLegalDocumentBySlug(slug, LEGAL_DOCUMENTS);
      if (doc) {
        return <LegalPage document={doc} />;
      }
    }
    return <NotFoundPage />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF3F1] text-[#231F1E]">
      <Header currentPath={pathname} />
      <div className="flex-1">{renderPage()}</div>
      <Footer />
    </div>
  );
}

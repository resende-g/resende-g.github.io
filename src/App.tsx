import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ContextSection } from './components/impact/ContextSection';
import { Hero } from './components/Hero';
import { ProofStrip } from './components/ProofStrip';
import { Curriculum } from './components/sections/Curriculum';
import { Projects } from './components/sections/Projects';
import { Research } from './components/sections/Research';
import { Services } from './components/sections/Services';
import { useI18n } from './i18n';

export function App() {
  const { t } = useI18n();
  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main" className="container page">
        <Hero />
        <ProofStrip />
        <ContextSection />
        <Curriculum />
        <Projects />
        <Services />
        <Research />
      </main>
      <Footer />
    </>
  );
}

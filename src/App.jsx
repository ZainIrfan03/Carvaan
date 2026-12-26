import Header from './components/Header';
import Footer from './components/Footer';
import IconSprite from './components/IconSprite';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DownloadPage from './pages/DownloadPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminPage from './pages/AdminPage';
import { useReveal } from './hooks/useReveal';

const pages = {
  home: HomePage, features: FeaturesPage, how: HowItWorksPage, about: AboutPage,
  contact: ContactPage, download: DownloadPage,
  privacy: PrivacyPage, terms: TermsPage, notFound: NotFoundPage,
};

export default function App({ page, email, profiles, year }) {
  const contentRef = useReveal();
  if (page === 'admin') return <AdminPage />;
  const Page = pages[page] || NotFoundPage;
  const legal = ['privacy', 'terms', 'notFound'].includes(page);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <IconSprite />
    <Header page={page} />
    <main id="main" ref={contentRef} className={page === 'home' ? 'home-page' : legal ? undefined : 'detail-page'}>
      <Page email={email} profiles={profiles} />
    </main>
    <Footer email={email} year={year} />
  </>;
}

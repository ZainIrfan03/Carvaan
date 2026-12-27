import Header from './components/Header';
import Footer from './components/Footer';
import IconSprite from './components/IconSprite';
import { useReveal } from './hooks/useReveal';

export default function App({ Page, page, email, profiles, year }) {
  const contentRef = useReveal();
  if (page === 'admin') return <Page />;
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

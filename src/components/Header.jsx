import { useEffect, useState } from 'react';
import { NAVIGATION, NAV_LABELS, ROUTES } from '../../shared/site.cjs';
import Brand from './Brand';

export default function Header({ page }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    const closeOnEscape = (event) => { if (event.key === 'Escape') setOpen(false); };
    const closeOnResize = () => { if (window.innerWidth > 1250) setOpen(false); };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnResize);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnResize);
    };
  }, []);

  function linkProps(key, classes = '') {
    return {
      href: ROUTES[key], className: [classes, page === key ? 'is-active' : ''].filter(Boolean).join(' '),
      'aria-current': page === key ? 'page' : undefined, onClick: () => setOpen(false),
    };
  }

  return <header className={['nav', scrolled ? 'is-solid' : '', open ? 'menu-open' : ''].join(' ')} id="top">
    <div className="wrap nav__in">
      <Brand />
      <button type="button" className="nav__toggle" id="navToggle" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <div className={'nav__panel' + (open ? ' open' : '')} id="menu">
        <nav className="nav__links" aria-label="Main">
          {NAVIGATION.map(key => <a key={key} {...linkProps(key)}>{NAV_LABELS[key]}</a>)}
        </nav>
        <div className="nav__actions">
          <a {...linkProps('waitlist', 'btn btn--ghost btn--sm')}>{NAV_LABELS.waitlist}</a>
          <a {...linkProps('download', 'btn btn--primary btn--sm')}>{NAV_LABELS.download}</a>
        </div>
      </div>
    </div>
  </header>;
}

import { ROUTES } from '../../shared/site.cjs';

export default function NotFoundPage() {
  return (
    <div className="page"><div className="wrap wrap--narrow">
    <div style={{textAlign: 'center', padding: '60px 0'}}><p className="eyebrow">Error 404</p><h1>This road doesn’t lead anywhere.</h1><p style={{margin: '18px 0 28px', color: 'var(--muted)'}}>The page you’re looking for doesn’t exist or has moved.</p><a className="btn btn--primary" href={ROUTES.home}>Back to CARVAAN</a></div></div></div>
  );
}

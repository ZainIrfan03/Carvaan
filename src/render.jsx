import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { BRAND, PAGE_TITLES, ROUTES } from '../shared/site.cjs';
import App from './App';

export function renderPage(pageData, siteUrl, assetUrl) {
  const { page } = pageData;
  const admin = page === 'admin';
  const title = page === 'home' ? BRAND.name + ' — ' + PAGE_TITLES.home : PAGE_TITLES[page] + ' — ' + BRAND.name;
  const canonical = ROUTES[page] ? siteUrl + ROUTES[page] : undefined;
  const serialized = JSON.stringify(pageData).replaceAll('<', '\\u003c');
  const app = renderToString(<App {...pageData} />);

  return '<!doctype html>' + renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={BRAND.description} />
        <meta name="theme-color" content="#0e0e12" />
        {(admin || page === 'notFound') && <meta name="robots" content="noindex,nofollow" />}
        {canonical && <link rel="canonical" href={canonical} />}
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {!admin && <>
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={BRAND.name} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={BRAND.description} />
          {canonical && <meta property="og:url" content={canonical} />}
          <meta property="og:image" content={siteUrl + '/img/og-image.jpg'} />
          <meta name="twitter:card" content="summary_large_image" />
        </>}
        <link rel="stylesheet" href="/css/styles.css" />
        {admin && <link rel="stylesheet" href="/css/admin.css" />}
      </head>
      <body className={admin ? 'admin' : undefined}>
        <div id="root" dangerouslySetInnerHTML={{ __html: app }} />
        <script id="page-data" type="application/json" dangerouslySetInnerHTML={{ __html: serialized }} />
        <script src={assetUrl} defer />
      </body>
    </html>,
  );
}

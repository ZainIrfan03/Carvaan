import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { BRAND, PAGE_COMPONENTS, PAGE_TITLES, ROUTES } from '../shared/site.cjs';
import App from './App';
import * as pageComponents from './pageComponents';

export function renderPage(pageData, siteUrl, assets, sharePath) {
  const { page } = pageData;
  const admin = page === 'admin';
  const title = page === 'home' ? BRAND.name + ' — ' + PAGE_TITLES.home : PAGE_TITLES[page] + ' — ' + BRAND.name;
  const canonical = ROUTES[page] ? siteUrl + ROUTES[page] : undefined;
  const share = BRAND.share;
  const shareTitle = page === 'home' ? share.title : title;
  const shareDescription = page === 'home' ? share.description : BRAND.description;
  const shareImage = siteUrl + share.image;
  const shareUrl = sharePath ? siteUrl + sharePath : canonical;
  const serialized = JSON.stringify(pageData).replaceAll('<', '\\u003c');
  const Page = pageComponents[PAGE_COMPONENTS[page]];
  const app = renderToString(<App {...pageData} Page={Page} />);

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
          <meta property="og:title" content={shareTitle} />
          <meta property="og:description" content={shareDescription} />
          {shareUrl && <meta property="og:url" content={shareUrl} />}
          <meta property="og:image" content={shareImage} />
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:width" content={share.width} />
          <meta property="og:image:height" content={share.height} />
          <meta property="og:image:alt" content={share.alt} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={shareTitle} />
          <meta name="twitter:description" content={shareDescription} />
          <meta name="twitter:image" content={shareImage} />
          <meta name="twitter:image:alt" content={share.alt} />
        </>}
        <link rel="stylesheet" href={assets.styles} />
        {admin && <link rel="stylesheet" href={assets.adminStyles} />}
      </head>
      <body className={admin ? 'admin' : undefined}>
        <div id="root" dangerouslySetInnerHTML={{ __html: app }} />
        <script id="page-data" type="application/json" dangerouslySetInnerHTML={{ __html: serialized }} />
        <script type="module" src={assets.pages[page]} />
      </body>
    </html>,
  );
}

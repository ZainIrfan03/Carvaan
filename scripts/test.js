'use strict';
// End-to-end API tests. Uses a throwaway database; run with: npm test
const os = require('os'), path = require('path'), fs = require('fs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'carvaan-'));
process.env.DATABASE_PATH = path.join(tmp, 'test.db');
process.env.ADMIN_USERNAME = 'tester';
process.env.ADMIN_PASSWORD = 'correct-horse-battery';
process.env.SESSION_SECRET = 'test-secret-test-secret-123';
process.env.NODE_ENV = 'test';
const app = require('../server/index.js');
const { db } = require('../server/db.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log(`${c ? '  ✔' : '  ✘'} ${m}`); };

const server = app.listen(0, async () => {
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (p, body, headers = {}) => fetch(base + p, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  const good = { full_name: 'Ali Raza', email: 'Ali.Raza@Example.com', city: 'Lahore', age_group: '25–34', phone: '+92 300 1234567', motorcycle_model: 'Honda CB 150F', riding_experience: '3–5 years', riding_frequency: 'Weekly', interested_features: 'Live Rider Tracking', marketing_consent: 'yes' };
  try {
    console.log('Public pages');
    for (const p of ['/', '/privacy', '/terms', '/admin', '/robots.txt', '/sitemap.xml', '/site.webmanifest', '/img/carvaan-home-touring-1280.webp']) ok((await fetch(base + p)).status === 200, `GET ${p} → 200`);
    ok((await fetch(base + '/nope')).status === 404, 'unknown page → 404');
    const home = await (await fetch(base + '/')).text();
    ok(!/marshall/i.test(home), 'homepage has no "MARSHALL"');
    const shareImage = home.match(/<meta property="og:image" content="([^"]+)"/);
    ok(home.includes('property="og:title" content="CARVAAN | Beyond the Ride"')
      && home.includes('property="og:image:width" content="1200"'), 'homepage publishes the branded share preview');
    const preview = shareImage && await fetch(base + new URL(shareImage[1]).pathname, { method: 'HEAD' });
    ok(preview?.ok && preview.headers.get('content-type') === 'image/jpeg', 'share image is available to crawlers');
    const sharePage = await fetch(base + '/share');
    const shareMarkup = await sharePage.text();
    const socialUrl = shareMarkup.match(/<meta property="og:url" content="([^"]+)"/);
    ok(sharePage.status === 200 && socialUrl?.[1].endsWith('/share')
      && shareMarkup.includes('>Beyond the Ride<'), 'fresh share URL serves the home page with its own social URL');
    ok((await fetch(base + '/img/og-image.jpg')).status === 404, 'old coming-soon artwork is retired');
    ok(!home.includes('__SITE_URL__') && !home.includes('<!--CONTACT-->'), 'template placeholders replaced');

    console.log('Launch waitlist');
    for (const page of ['/', '/features', '/how-it-works', '/about-us', '/contact-us', '/download']) {
      const markup = await (await fetch(base + page)).text();
      ok(/class="nav__actions"><a href="\/waitlist"[^>]*>Join Waitlist<\/a><a href="\/download"/.test(markup)
        && /class="app-actions"><a[^>]+href="\/waitlist"[^>]*>Join Waitlist<\/a><a class="store-badge"/.test(markup), `${page} shows the waitlist before the download actions`);
    }
    const waitlist = await fetch(base + '/waitlist', { redirect: 'manual' });
    const waitlistMarkup = await waitlist.text();
    ok(waitlist.status === 200 && waitlistMarkup.includes('action="/api/waitlist"') && waitlistMarkup.includes('name="age_group"')
      && waitlistMarkup.includes('Email me when CARVAAN goes live.'), 'waitlist URL serves the registration form');
    let r = await post('/api/waitlist', { ...good, age_group: 'invalid', marketing_consent: false });
    let j = await r.json();
    ok(r.status === 400 && !!j.errors.age_group && !!j.errors.marketing_consent, 'waitlist validates age range and consent');
    r = await post('/api/waitlist', good);
    ok(r.status === 201, 'waitlist accepts a valid submission');
    r = await post('/api/waitlist', { ...good, email: good.email.toUpperCase(), city: 'Karachi' });
    ok(r.status === 201 && db.prepare('SELECT COUNT(*) AS total FROM registrations').get().total === 1,
      'case-insensitive retries do not add a row');
    const seed = db.prepare('INSERT INTO registrations (full_name,email,city,riding_frequency,motorcycle_model) VALUES (?,?,?,?,?)');
    seed.run('Sara Khan','sara@example.com','Karachi',null,null);
    r = await post('/api/waitlist', { full_name: 'Sara Khan', email: 'Sara@Example.com', city: 'Karachi', age_group: 'Prefer not to say', marketing_consent: true });
    ok(r.status === 201 && db.prepare('SELECT marketing_consent FROM registrations WHERE email = ?').get('sara@example.com').marketing_consent === 1,
      'a previous registration can opt in with only the required fields');
    r = await fetch(base + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad json' });
    ok(r.status === 400, 'malformed JSON → 400');
    r = await post('/api/contact', { message: 'a'.repeat(20000) });
    ok(r.status === 413 || r.status === 400, 'oversized body rejected');

    console.log('Admin security');
    for (const p of ['/api/admin/registrations', '/api/admin/stats', '/api/admin/export.csv', '/api/admin/me', '/api/admin/contact-messages']) ok((await fetch(base + p)).status === 401, `GET ${p} without login → 401`);
    ok((await fetch(base + '/api/admin/registrations/1', { method: 'DELETE' })).status === 401, 'DELETE without login → 401');
    ok((await post('/api/admin/login', { username: 'tester', password: 'wrong' })).status === 401, 'wrong password → 401');
    r = await fetch(base + '/api/admin/registrations', { headers: { Cookie: 'carvaan_admin=tester.9999999999999.forged' } });
    ok(r.status === 401, 'forged cookie → 401');
    r = await post('/api/admin/login', { username: 'tester', password: 'correct-horse-battery' });
    ok(r.status === 200, 'correct login → 200');
    const setCookie = r.headers.get('set-cookie') || '';
    ok(/HttpOnly/i.test(setCookie) && /SameSite=Strict/i.test(setCookie), 'session cookie is HttpOnly + SameSite=Strict');
    const cookie = setCookie.split(';')[0];
    const get = (p) => fetch(base + p, { headers: { Cookie: cookie } });

    console.log('Contact inbox');
    const query = { name: 'Sara Khan', email: 'Sara@Example.com', phone: '+92 300 1234567', message: 'Can I update the starting point for my ride?' };
    r = await post('/api/contact', query);
    ok(r.status === 201, 'Contact Us accepts a valid query');
    r = await post('/api/contact', { ...query, message: 'Can I invite riders to an existing trip?' });
    ok(r.status === 201, 'Contact Us stores a second query from the same rider');
    r = await get('/api/admin/contact-messages?limit=1');
    j = await r.json();
    ok(j.total === 2 && j.rows.length === 1 && j.rows[0].message === 'Can I invite riders to an existing trip?' && r.headers.get('cache-control') === 'no-store', 'inbox lists the latest message first');
    j = await (await get('/api/admin/contact-messages?page=2&limit=1')).json();
    ok(j.page === 2 && j.rows[0]?.message === query.message && j.rows[0]?.phone === query.phone && j.rows[0]?.email === query.email.toLowerCase(), 'older message retains the sender details');

    console.log('Admin features');
    j = await (await get('/api/admin/registrations')).json();
    ok(j.total === 2 && j.rows.length === 2, 'lists registrations (2)');
    j = await (await get('/api/admin/registrations?search=sara')).json();
    ok(j.total === 1 && j.rows[0].city === 'Karachi', 'search works');
    j = await (await get('/api/admin/registrations?city=lahore')).json();
    ok(j.total === 1 && j.rows[0]?.age_group === good.age_group && j.rows[0]?.phone === good.phone,
      'saved details appear in admin and the city filter is case-insensitive');
    j = await (await get('/api/admin/registrations?frequency=Weekly')).json();
    ok(j.total === 1, 'frequency filter works');
    j = await (await get('/api/admin/registrations?search=%25')).json();
    ok(j.total === 0, 'LIKE wildcards in search are escaped');
    j = await (await get('/api/admin/stats')).json();
    ok(j.total === 2 && j.cities.length === 2, 'stats: totals and cities');
    r = await get('/api/admin/export.csv');
    const csv = await r.text();
    ok(/text\/csv/.test(r.headers.get('content-type')) && csv.includes('ali.raza@example.com')
      && csv.split('\r\n')[0].includes('age_group') && csv.includes(good.age_group), 'CSV export includes age range');
    seed.run('Evil Test','evil@example.com','Lahore',null,'=HYPERLINK("http://x")');
    ok((await (await get('/api/admin/export.csv')).text()).includes(`"'=HYPERLINK(""http://x"")"`), 'CSV neutralises formula injection');
    const id = db.prepare("SELECT id FROM registrations WHERE email='evil@example.com'").get().id;
    r = await fetch(base + '/api/admin/registrations/' + id, { method: 'DELETE', headers: { Cookie: cookie } });
    ok((await r.json()).ok === true, 'admin can delete a registration');
    console.log('Security headers');
    r = await fetch(base + '/');
    ok(!!r.headers.get('content-security-policy') && r.headers.get('x-powered-by') === null, 'CSP present, x-powered-by hidden');
  } catch (e) { fail++; console.error(e); }
  console.log(`\n${pass} passed, ${fail} failed`);
  server.close(); db.close(); fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
});

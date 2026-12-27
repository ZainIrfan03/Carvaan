'use strict';

const path = require('node:path');
const express = require('express');
const { createApp } = require('./app');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { db } = require('./db');
const { renderPage } = require('../.build/web.cjs');
const port = Number(process.env.PORT) || 3000;
const siteUrl = process.env.SITE_URL || 'http://localhost:' + port;
const assets = require('../.build/client-assets.json');

const store = {
  get: (sql, params = []) => db.prepare(sql).get(...params),
  all: (sql, params = []) => db.prepare(sql).all(...params),
  run: (sql, params = []) => db.prepare(sql).run(...params),
};

const app = createApp({
  settings: process.env,
  store,
  renderPage,
  siteUrl,
  assets,
  mountAssets(app) {
    app.use('/assets', express.static(path.join(__dirname, '../.build/assets'), {
      index: false,
      immutable: true,
      maxAge: '1y',
    }));
    app.use(express.static(path.join(__dirname, '../public'), {
      index: false,
      maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
    }));
  },
});

if (require.main === module) {
  app.listen(port, () => console.log('CARVAAN running at ' + siteUrl));
}

module.exports = app;

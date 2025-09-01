const express = require('express');
const { getOrCreateNonce } = require('../src/utils/nonceGenerator');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;

app.use((req, res, next) => {
  // Generate a new nonce for each request
  const nonce = getOrCreateNonce();
  res.locals.nonce = nonce;
  
  // Set CSP header with the generated nonce
  res.setHeader('Content-Security-Policy', `
    default-src 'self';
    script-src 'self' 'nonce-${nonce}'
      https://www.googletagmanager.com
      https://www.google-analytics.com
      https://ssl.google-analytics.com
      https://tagmanager.google.com;
    img-src 'self' data: blob:
      https://www.google-analytics.com
      https://www.googletagmanager.com
      https://ssl.google-analytics.com
      https://stats.g.doubleclick.net;
    connect-src 'self'
      https://www.google-analytics.com
      https://analytics.google.com
      https://stats.g.doubleclick.net
      https://region1.google-analytics.com;
    font-src 'self' data:;
    style-src 'self' 'unsafe-inline'
      https://tagmanager.google.com
      https://fonts.googleapis.com;
    frame-src 'self'
      https://www.googletagmanager.com;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
  `.replace(/\n/g, ''));

  next();
});

// Serve static files
app.use(express.static('build'));

// Handle all requests
app.get('*', (req, res) => {
  const indexFile = path.resolve(__dirname, '../build/index.html');
  const html = fs.readFileSync(indexFile, 'utf8');
  
  // Replace the placeholder nonce with the generated one
  const updatedHtml = html
    .replace(/nonce-random123/g, `nonce-${res.locals.nonce}`);
  
  res.send(updatedHtml);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
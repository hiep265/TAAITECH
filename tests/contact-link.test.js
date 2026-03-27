const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('index.html', 'utf8');

assert.match(
  html,
  /<a[^>]*href="#contact"[^>]*>\s*Liên hệ ngay\s*<\/a>/u,
  'Expected "Liên hệ ngay" to be a clickable anchor pointing to #contact.'
);

assert.match(
  html,
  /id="contact"/,
  'Expected a contact section target with id="contact".'
);

console.log('contact link markup looks correct');

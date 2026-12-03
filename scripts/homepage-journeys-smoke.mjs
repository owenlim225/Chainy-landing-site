import assert from "node:assert/strict";

const response = await fetch(process.argv[2] ?? "http://localhost:3000/");
assert.equal(response.status, 200);
const html = await response.text();

assert.match(html, /<a\b[^>]*href="https:\/\/drive\.google\.com\/drive\/folders\/[^"]+"[^>]*>Open Android build in Google Drive<\/a>/);
assert.match(html, /<a\b[^>]*href="https:\/\/forms\.gle\/sfaHHR5cVzp5dgtx9"[^>]*>Already played\? Send feedback<\/a>/);
assert.match(html, /Google Forms collects your email/);
assert.match(html, /<a\b[^>]*href="#validators"[^>]*>Expert validators<\/a>/);
assert.match(html, /wallet recovery phrase/);
assert.doesNotMatch(html, /Download the APK|Soon!|Big ideas, little adventures, together\./);

console.log("Homepage visitor journeys passed");

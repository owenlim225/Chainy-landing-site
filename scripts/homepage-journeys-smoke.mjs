import assert from "node:assert/strict";

const response = await fetch(process.argv[2] ?? "http://localhost:3000/");
assert.equal(response.status, 200);
const html = await response.text();

assert.match(html, /<a\b[^>]*href="https:\/\/drive\.google\.com\/drive\/folders\/[^"]+"[^>]*>Open Android build in Google Drive<\/a>/);
assert.match(html, /<a\b[^>]*href="https:\/\/forms\.gle\/sfaHHR5cVzp5dgtx9"[^>]*>Already played\? Send feedback<\/a>/);
assert.doesNotMatch(html, /Pause looping motion|Email Chainy for installation help|Google Forms collects your email/);
assert.match(html, /<a\b[^>]*href="#validators"[^>]*>Expert validators<\/a>/);
assert.match(html, /id="hero-title"[\s\S]*id="story-title"[^>]*>What comes after the books\?[\s\S]*id="meet-chainy-title"[^>]*>Meet Chainy[\s\S]*id="worlds-title"/);
for (const world of ["Web3", "Blockchain", "AI"]) {
  assert.ok(html.includes(`aria-label="${world} minigame illustration:`));
}
assert.doesNotMatch(html, /Playable beta|Gameplay from Chainy’s Web3 world/);
assert.doesNotMatch(html, /Would you share your recovery phrase/);
assert.doesNotMatch(html, /Download the APK|Soon!|Big ideas, little adventures, together\./);

console.log("Homepage visitor journeys passed");

import assert from "node:assert/strict";

const response = await fetch(process.argv[2] ?? "http://localhost:3000/");
assert.equal(response.status, 200);
const html = await response.text();

assert.match(html, /<a\b[^>]*href="https:\/\/drive\.google\.com\/drive\/folders\/[^"]+"[^>]*>Open Google Drive folder<\/a>/);
assert.match(html, /<a\b[^>]*href="https:\/\/forms\.gle\/sfaHHR5cVzp5dgtx9"[^>]*>Already played\? Send feedback<\/a>/);
assert.match(html, /Google Forms collects your email address/);
assert.match(html, /<a\b[^>]*href="#validators"[^>]*>Expert review<\/a>/);
const main = html.split("<main")[1].split("</main>")[0];
const copy = main.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
assert.match(copy, /Read it\. Now play it\..*ages 12–17.*What comes after the books\?.*Code Like a Cook.*Web3 Young Learners Encyclopedia.*Meet Chainy.*Get instant feedback.*See Chainy in action/);
assert.match(main, /href="https:\/\/cryptitaplays\.com\/#learning"><cite>Code Like a Cook<\/cite>/);
assert.match(main, /href="https:\/\/www\.bitgetapps\.com\/[^"]+web3\.pdf"><cite>Web3 Young Learners Encyclopedia<\/cite>/);
for (const [book, file] of [["cook", "code-like-a-cook"], ["web3", "web3-young-learners-encyclopedia"]]) {
  for (const trigger of ["title", "art"]) {
    const id = `cover-${book}-${trigger}`;
    assert.ok(main.includes(`aria-controls="${id}"`));
    const preview = main.split(`id="${id}"`)[1]?.split("</a>")[0];
    assert.ok(preview?.includes(`src="/chainy/${file}.webp"`), `Missing cover for ${id}`);
  }
  const cover = await fetch(new URL(`/chainy/${file}.webp`, response.url));
  assert.equal(cover.status, 200);
  assert.match(cover.headers.get("content-type"), /^image\/webp/);
  await cover.body?.cancel();
}
assert.deepEqual([...html.matchAll(/data-landing-stage="(\w+)"/g)].map(match => match[1]),
  ["hero", "problem", "solution", "demo", "cta"]);
assert.match(html, /id="beta"[\s\S]*Play the Web3 world for this beta\.[\s\S]*id="host"[\s\S]*id="validators"[\s\S]*id="thanks"[\s\S]*<\/section>[\s\S]*id="adventure"[\s\S]*href="#beta"[\s\S]*footer-island-cryptita[\s\S]*<footer/);
assert.match(html, /class="leaping-chainy"[^>]*chainy-leap\.png/);
assert.match(html, /id="library-shelf"[\s\S]*reading-open-books\.png/);
assert.doesNotMatch(html, /island-book\.png|reading-park\.png|practice-leaves|landing-trail-index|landing-prototype-switcher/);
const actions = [...html.matchAll(/<a class="(?:button primary|header-action)"[^>]*>([\s\S]*?)<\/a>/g)];
assert.equal(actions.length, 6);
for (const [, label] of actions) assert.doesNotMatch(label, /<|↗|↓/);
assert.equal([...html.matchAll(/<svg class="world-activity"/g)].length, 3);
assert.doesNotMatch(html, /world-ref-(web3|blockchain|ai)\.png/);
for (const part of ["world-asset", "world-link", "world-label"]) {
  assert.ok(html.includes(`class="${part}"`));
}
for (const world of ["Web3", "Blockchain", "AI"]) {
  assert.ok(html.includes(`aria-label="${world} minigame illustration:`));
}
assert.doesNotMatch(html, /Playable beta|Gameplay from Chainy’s Web3 world/);
assert.doesNotMatch(html, /Would you share your recovery phrase/);
assert.doesNotMatch(html, /Email Chainy for installation help|Soon!|Big ideas, little adventures, together\./);

console.log("Homepage visitor journeys passed");

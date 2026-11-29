// ponytail: one runnable check for photos.js, no framework. `node --test tests/`
const test = require("node:test");
const assert = require("node:assert");

// Minimal browser stubs: photos.js only needs localStorage + createElement/appendChild.
const store = new Map();
const el = () => {
    const node = {
        className: "", textContent: "", children: [], dataset: {}, style: { setProperty() {} },
        appendChild(c) { this.children.push(c); return c; },
        append(...cs) { cs.forEach((c) => this.appendChild(c)); },
        querySelectorAll: () => [],
    };
    return node;
};
global.window = global;
global.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
};
global.document = { createElement: el };
global.innerWidth = 1440;
global.innerHeight = 900;

require("../js/photos.js");
const P = global.VTR_PHOTOS;

test("every photo has a file plus a thumb", () => {
    const fs = require("node:fs");
    const path = require("node:path");
    const dir = path.join(__dirname, "..", "assets", "photos");
    for (const { s } of P.all) {
        assert.ok(fs.existsSync(path.join(dir, s + ".webp")), s + ".webp missing");
        assert.ok(fs.existsSync(path.join(dir, s + "-t.webp")), s + "-t.webp missing");
    }
});

test("shuffle is stable and complete", () => {
    const a = P.slugs(false);
    const b = P.slugs(false);
    assert.deepStrictEqual(a, b);
    assert.strictEqual(a.length, P.all.length);
    assert.strictEqual(new Set(a).size, P.all.length);
});

test("gallery renders max 4 curated photos as thumbs pointing at full-size images", () => {
    const container = el();
    container.textContent = "";
    const cards = P.renderGallery(container, "", "id");
    assert.strictEqual(cards.length, 4);
    const img = cards[0].children[0].children[0];
    assert.match(img.src, /ph13-t\.webp$/);
    assert.match(img.dataset.full, /ph13\.webp$/);
});

test("mosaic fills the viewport with thumbnails", () => {
    const container = el();
    P.renderMosaic(container, "");
    const grid = container.children[0];
    assert.ok(grid.children.length >= 7 * 5, "expected a full page of cells");
    assert.match(grid.children[0].src, /-t\.webp$/);
});

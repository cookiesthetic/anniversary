/* Verdant to Rose — Story Shell & Interactive Chapters */
const RELATIONSHIP_START = new Date(2021, 10, 30, 0, 0, 0).getTime();
const STORY_STORAGE_KEY = "vtr-story-progress-v1";
const STORY_GATE_KEY = "vtr-story-gate-v1";
const REASONS_STORAGE_KEY = "vtr-saved-reasons-v1";
const COUPONS_STORAGE_KEY = "vtr-claimed-coupons-v1";

const STORY_PAGES = [
    { id: "chapter-1-time", href: "chapter-1.html" },
    { id: "chapter-2-gallery", href: "chapter-2.html" },
    { id: "chapter-3-reasons", href: "chapter-3.html" },
    { id: "chapter-3-coupons", href: "chapter-3-coupons.html" },
    { id: "chapter-4-video", href: "chapter-4.html" },
    { id: "chapter-4-letter", href: "chapter-4-letter.html" }
];

const STORY_ORDER = STORY_PAGES.map((p) => p.id);
const STORY_PATH_BY_ID = STORY_PAGES.reduce((acc, p) => {
    acc[p.id] = p.href;
    return acc;
}, {});

document.body.classList.add("enhanced");

let storyUnlockedIndex = loadStoryProgress();
let currentActivePageId = STORY_ORDER[storyUnlockedIndex];
let isMusicPlaying = false;
let ambientAudioCtx = null;
let ambientGain = null;
let activeBouquetController = null;
let timerIntervalId = null;
let galleryItems = [];
let galleryIndex = 0;
let lastReasonIndex = -1;

function t(key, vars) {
    return window.VTR_I18N ? window.VTR_I18N.t(key, vars) : key;
}

// localStorage may hold anything (old versions, manual edits, blocked storage).
function readList(key) {
    try {
        const raw = JSON.parse(window.localStorage.getItem(key) || "[]");
        return Array.isArray(raw) ? raw.filter((v) => typeof v === "string") : [];
    } catch (_) {
        return [];
    }
}

function writeList(key, list) {
    try {
        window.localStorage.setItem(key, JSON.stringify(list));
    } catch (_) {}
}

// --- Progress & Navigation Helpers ---
function getStoryPageIndex(pageId) {
    return STORY_ORDER.indexOf(pageId);
}

function loadStoryProgress() {
    const raw = Number(window.localStorage.getItem(STORY_STORAGE_KEY) || "0");
    if (!Number.isFinite(raw) || raw < 0) return 0;
    return Math.min(raw, STORY_ORDER.length - 1);
}

function saveStoryProgress(index) {
    storyUnlockedIndex = Math.max(storyUnlockedIndex, Math.min(index, STORY_ORDER.length - 1));
    window.localStorage.setItem(STORY_STORAGE_KEY, String(storyUnlockedIndex));
}

function getStoryHref(pageId) {
    const file = STORY_PATH_BY_ID[pageId] || "chapter-1.html";
    return window.location.pathname.includes("/pages/") ? file : `pages/${file}`;
}

// --- Particle Burst ---
function spawnParticleBurst(originX, originY, count = 90) {
    const canvas = document.getElementById("vtr-particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = ["#7E8C69", "#9CAD8C", "#ECE0DA", "#F1C8CB", "#F6B0BB", "#FFFFFF"];
    const particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 7.5;
        return {
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 4.5,
            size: 5 + Math.random() * 9,
            color: palette[Math.floor(Math.random() * palette.length)],
            alpha: 1,
            decay: 0.008 + Math.random() * 0.01,
            rot: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 6,
            shape: Math.floor(Math.random() * 3)
        };
    });

    function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.16;
            p.rot += p.rotSpeed;
            p.alpha -= p.decay;
            if (p.alpha <= 0) {
                particles.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rot * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            if (p.shape === 0) {
                ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
                ctx.fill();
            } else if (p.shape === 1) {
                const s = p.size / 18;
                ctx.moveTo(0, 4 * s);
                ctx.bezierCurveTo(0, 0, -8 * s, 0, -8 * s, 8 * s);
                ctx.bezierCurveTo(-8 * s, 14 * s, 0, 18 * s, 0, 22 * s);
                ctx.bezierCurveTo(0, 18 * s, 8 * s, 14 * s, 8 * s, 8 * s);
                ctx.bezierCurveTo(8 * s, 0, 0, 0, 0, 4 * s);
                ctx.fill();
            } else {
                ctx.ellipse(0, 0, p.size * 0.65, p.size * 0.35, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
        if (particles.length > 0) requestAnimationFrame(frame);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
}

// --- Gentle Web Audio Chime / Ambient Soundtrack ---
// One shared AudioContext. Browsers cap concurrent contexts (~5 in Safari), so never per-call.
let sfxCtx = null;
function audioCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sfxCtx) {
        try { sfxCtx = new AudioCtx(); } catch (_) { return null; }
    }
    if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
    return sfxCtx;
}

function playSoftChime(freq = 523.25) {
    try {
        const ctx = audioCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.46);
    } catch (_) {}
}

// Descending "nope" buzz for a wrong passcode: 240 Hz → 110 Hz saw, ~0.45s.
function playWrongSound() {
    try {
        const ctx = audioCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.42);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.1, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.47);
    } catch (_) {}
}

function updateMusicLabel() {
    const label = document.querySelector(".music-pill-text");
    if (label) label.textContent = t(isMusicPlaying ? "music.pause" : "music.play");
}

function toggleMusic() {
    const bgMusic = document.getElementById("bg-music");
    isMusicPlaying = !isMusicPlaying;
    updateMusicLabel();

    if (bgMusic && bgMusic.querySelector("source")) {
        bgMusic.loop = true; // defensive: some browsers drop `loop` when using <source>
        if (isMusicPlaying) {
            bgMusic.play().catch(() => startAmbientPad());
        } else {
            bgMusic.pause();
            stopAmbientPad();
        }
    } else if (isMusicPlaying) {
        startAmbientPad();
    } else {
        stopAmbientPad();
    }
}

function startAmbientPad() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx || ambientAudioCtx) return;
        ambientAudioCtx = new AudioCtx();
        ambientGain = ambientAudioCtx.createGain();
        ambientGain.gain.setValueAtTime(0.03, ambientAudioCtx.currentTime);
        ambientGain.connect(ambientAudioCtx.destination);
        [261.63, 329.63, 392.0].forEach((f) => {
            const osc = ambientAudioCtx.createOscillator();
            osc.type = "sine";
            osc.frequency.value = f;
            osc.connect(ambientGain);
            osc.start();
        });
    } catch (_) {}
}

function stopAmbientPad() {
    if (ambientAudioCtx) {
        ambientAudioCtx.close().catch(() => {});
        ambientAudioCtx = null;
        ambientGain = null;
    }
}

// --- Story Shell Atlas & Scene Loader ---
function updateStoryAtlasUI(activePageId = currentActivePageId) {
    currentActivePageId = activePageId;
    const progressText = document.getElementById("story-progress-text");
    const progressBar = document.getElementById("story-progress-bar");
    const nextText = document.getElementById("story-next-text");
    const links = document.querySelectorAll("[data-story-link][data-story-target]");

    const unlockedCount = Math.min(storyUnlockedIndex + 1, STORY_ORDER.length);
    if (progressText) {
        progressText.textContent = t("atlas.progress_count", { unlocked: unlockedCount, total: STORY_ORDER.length });
    }
    if (progressBar) progressBar.style.width = `${(unlockedCount / STORY_ORDER.length) * 100}%`;

    const nextId = STORY_ORDER[unlockedCount];
    if (nextText) {
        if (nextId) {
            const label = window.VTR_I18N ? window.VTR_I18N.getChapterLabel(nextId) : nextId;
            const summary = window.VTR_I18N ? window.VTR_I18N.getChapterSummary(nextId) : "";
            nextText.textContent = t("atlas.next_chapter", { label, summary });
        } else {
            nextText.textContent = t("atlas.all_unlocked");
        }
    }

    links.forEach((link) => {
        const targetId = link.dataset.storyTarget;
        const idx = getStoryPageIndex(targetId);
        const locked = idx > storyUnlockedIndex;
        link.classList.toggle("is-locked", locked);
        link.classList.toggle("is-current", targetId === activePageId);
        link.setAttribute("aria-disabled", locked ? "true" : "false");
    });
}

function setBodyTheme(pageId) {
    Array.from(document.body.classList).forEach((cls) => {
        if (cls.startsWith("page-theme-")) document.body.classList.remove(cls);
    });
    document.body.classList.add(`page-theme-${pageId}`);
}

function rewriteRelativeUrls(fragment, baseHref) {
    const baseUrl = new URL(baseHref, window.location.href);
    fragment.querySelectorAll("[src], [href]").forEach((el) => {
        ["src", "href"].forEach((attr) => {
            const val = el.getAttribute(attr);
            if (!val || val.startsWith("#") || val.startsWith("http") || val.startsWith("data:")) return;
            const resolved = new URL(val, baseUrl);
            el.setAttribute(attr, resolved.href);
        });
    });
}

async function loadEmbeddedScene(href) {
    const sceneRoot = document.getElementById("story-scene-root");
    if (!sceneRoot) {
        window.location.href = href;
        return;
    }

    sceneRoot.classList.add("is-transitioning-out");
    await new Promise((r) => setTimeout(r, 240));

    try {
        document.body.classList.remove("is-reading-mode");
        document.querySelectorAll('body > #letter[data-portal="true"], body > #reading-backdrop[data-portal="true"]').forEach((el) => el.remove());
        const res = await fetch(href, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch chapter");
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const mainEl = doc.querySelector("main#main-scrapbook") || doc.body;
        const pageId = doc.body.dataset.storyPage || "chapter-1-time";

        const wrapper = document.createElement("div");
        wrapper.innerHTML = mainEl.innerHTML;
        rewriteRelativeUrls(wrapper, href);

        sceneRoot.innerHTML = "";
        sceneRoot.appendChild(wrapper);
        setBodyTheme(pageId);
        updateStoryAtlasUI(pageId);
        if (window.VTR_I18N) window.VTR_I18N.apply(sceneRoot);

        sceneRoot.classList.remove("is-transitioning-out");
        sceneRoot.classList.add("is-transitioning-in");
        setTimeout(() => sceneRoot.classList.remove("is-transitioning-in"), 520);

        bindChapterInteractions(sceneRoot);
        revealAllVisible(sceneRoot);
        sceneRoot.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (_) {
        window.location.href = href;
    }
}

function revealAllVisible(root = document) {
    const items = root.querySelectorAll(".reveal");
    items.forEach((el, i) => {
        el.style.setProperty("--reveal-delay", `${Math.min(i * 60, 280)}ms`);
        requestAnimationFrame(() => el.classList.add("is-visible"));
    });
}

// --- Dynamic UI Refresh on Language Toggle ---
function refreshDynamicText(root = document) {
    updateMusicLabel();
    updateStoryAtlasUI(currentActivePageId);

    root.querySelectorAll(".coupon[data-coupon-id].is-claimed .coupon-claim-btn").forEach((btn) => {
        btn.textContent = t("ch4.claimed");
    });

    const savedReasonsEl = root.querySelector("#saved-reasons");
    if (savedReasonsEl) {
        const saved = readList(REASONS_STORAGE_KEY);
        if (!saved.length) {
            savedReasonsEl.replaceChildren(Object.assign(document.createElement("li"), { className: "text-vtr-muted", textContent: t("atlas.no_saved") }));
        } else {
            savedReasonsEl.querySelectorAll("[data-remove-reason]").forEach((b) => {
                b.textContent = t("atlas.remove");
            });
        }
    }
}

window.VTR_ON_LANG_CHANGE = () => {
    refreshDynamicText(document);
    if (window.VTR_PHOTOS) VTR_PHOTOS.retranslateGallery(document);
};

// --- Chapter-Specific Bindings ---
function bindChapterInteractions(root = document) {
    if (timerIntervalId) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
    }
    if (activeBouquetController && activeBouquetController.destroy) {
        activeBouquetController.destroy();
        activeBouquetController = null;
    }

    root.querySelectorAll("[data-unlock-next]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextId = btn.dataset.nextPage;
            const nextIdx = getStoryPageIndex(nextId);
            if (nextIdx >= 0) saveStoryProgress(nextIdx);
            playSoftChime(587.33);
            loadEmbeddedScene(getStoryHref(nextId));
        });
    });

    root.querySelectorAll('a[href$="ringkasan.html"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            if (document.getElementById("story-scene-root")) {
                e.preventDefault();
                loadEmbeddedScene(link.href);
            }
        });
    });

    // Chapter 1: Relationship Clock
    const daysEl = root.querySelector("#days");
    if (daysEl) {
        const tick = () => {
            const diff = Math.max(0, Date.now() - RELATIONSHIP_START);
            daysEl.textContent = String(Math.floor(diff / 86400000));
            const h = root.querySelector("#hours");
            const m = root.querySelector("#minutes");
            const s = root.querySelector("#seconds");
            if (h) h.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
            if (m) m.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
            if (s) s.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
        };
        tick();
        timerIntervalId = setInterval(tick, 1000);
    }

    // Chapter 2: polaroid gallery is generated by photos.js (same shuffle as the backdrop).
    const galleryGrid = root.querySelector("#revisit-gallery");
    if (galleryGrid && window.VTR_PHOTOS) {
        // Pages opened directly live in /pages/, so assets sit one level up. Embedded on index: root-relative.
        const assetRoot = window.location.pathname.includes("/pages/") ? "../" : "";
        VTR_PHOTOS.renderGallery(galleryGrid, assetRoot, VTR_PHOTOS.lang());
    }

    // Chapter 2: Gallery Lightbox
    const cards = Array.from(root.querySelectorAll("[data-gallery-item]"));
    const modal = root.querySelector("#gallery-modal");
    if (cards.length && modal) {
        const readGalleryItems = () =>
            cards.map((card) => {
                const img = card.querySelector("img");
                return {
                    src: img?.dataset.full || img?.src || "",
                    title: card.querySelector("h3")?.textContent || "",
                    caption: card.querySelector(".caption")?.textContent || ""
                };
            });

        const renderModal = () => {
            galleryItems = readGalleryItems();
            const item = galleryItems[galleryIndex];
            if (!item) return;
            modal.querySelector("#gallery-modal-img").src = item.src;
            modal.querySelector("#gallery-modal-title").textContent = item.title;
            modal.querySelector("#gallery-modal-caption").textContent = item.caption;
        };

        cards.forEach((card, idx) => {
            card.addEventListener("click", () => {
                galleryIndex = idx;
                renderModal();
                modal.classList.remove("hidden");
                modal.classList.add("flex");
            });
        });

        modal.querySelector("#gallery-close-btn")?.addEventListener("click", () => {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        });
        modal.querySelector("#gallery-prev-btn")?.addEventListener("click", () => {
            galleryIndex = (galleryIndex - 1 + cards.length) % cards.length;
            renderModal();
        });
        modal.querySelector("#gallery-next-btn")?.addEventListener("click", () => {
            galleryIndex = (galleryIndex + 1) % cards.length;
            renderModal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !modal.classList.contains("hidden")) {
                modal.classList.add("hidden");
                modal.classList.remove("flex");
            }
        });
    }

    // Chapter 3: Reasons Generator
    const reasonText = root.querySelector("#reason-text");
    const generateBtn = root.querySelector("#generate-btn");
    const saveReasonBtn = root.querySelector("#save-reason-btn");
    const savedReasonsEl = root.querySelector("#saved-reasons");
    if (reasonText && generateBtn && savedReasonsEl) {
        const loadSaved = () => readList(REASONS_STORAGE_KEY);
        const renderSaved = () => {
            const saved = loadSaved();
            // Built with DOM nodes, not innerHTML: saved reasons are user text.
            const nodes = saved.length
                ? saved.map((txt, i) => {
                      const li = document.createElement("li");
                      li.className = "flex items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2 shadow-sm";
                      const span = document.createElement("span");
                      span.textContent = txt;
                      const btn = document.createElement("button");
                      btn.type = "button";
                      btn.dataset.removeReason = String(i);
                      btn.className = "text-[10px] font-bold uppercase text-[#B85D72]";
                      btn.textContent = t("atlas.remove");
                      btn.addEventListener("click", () => {
                          const list = loadSaved();
                          list.splice(Number(btn.dataset.removeReason), 1);
                          writeList(REASONS_STORAGE_KEY, list);
                          renderSaved();
                      });
                      li.append(span, btn);
                      return li;
                  })
                : [Object.assign(document.createElement("li"), { className: "text-vtr-muted", textContent: t("atlas.no_saved") })];
            savedReasonsEl.replaceChildren(...nodes);
        };
        renderSaved();

        generateBtn.addEventListener("click", () => {
            const pool = window.VTR_I18N ? window.VTR_I18N.getReasons() : [];
            if (!pool.length) return;
            let nextIdx = Math.floor(Math.random() * pool.length);
            if (nextIdx === lastReasonIndex && pool.length > 1) {
                nextIdx = (nextIdx + 1) % pool.length;
            }
            lastReasonIndex = nextIdx;
            reasonText.style.opacity = "0";
            setTimeout(() => {
                reasonText.textContent = pool[nextIdx];
                reasonText.style.opacity = "1";
            }, 180);
            playSoftChime(659.25);
        });

        saveReasonBtn?.addEventListener("click", () => {
            const current = reasonText.textContent.trim();
            const list = loadSaved();
            if (!list.includes(current)) {
                list.unshift(current);
                writeList(REASONS_STORAGE_KEY, list);
                renderSaved();
                playSoftChime(783.99);
            }
        });
    }

    // Chapter 4: Coupon Deck
    const coupons = root.querySelectorAll(".coupon[data-coupon-id]");
    if (coupons.length) {
        const claimed = new Set(readList(COUPONS_STORAGE_KEY));
        coupons.forEach((card) => {
            const id = card.dataset.couponId;
            const btn = card.querySelector(".coupon-claim-btn");
            if (claimed.has(id)) {
                card.classList.add("is-claimed");
                if (btn) btn.textContent = t("ch4.claimed");
            }
            btn?.addEventListener("click", () => {
                if (claimed.has(id)) return;
                claimed.add(id);
                writeList(COUPONS_STORAGE_KEY, Array.from(claimed));
                card.classList.add("is-claimed");
                btn.textContent = t("ch4.claimed");
                const rect = btn.getBoundingClientRect();
                spawnParticleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);
                playSoftChime(783.99);
            });
        });
    }

    // Chapter 5: 3D Bouquet & Video Theater
    const bouquetCanvas = root.querySelector("#bouquet-canvas");
    if (bouquetCanvas && window.VTRBouquet) {
        const line1 = root.querySelector("#bloom-line-1");
        const line2 = root.querySelector("#bloom-line-2");
        activeBouquetController = window.VTRBouquet.mount(bouquetCanvas, {
            onReset: () => {
                if (line1) line1.style.opacity = "0";
                if (line2) line2.style.opacity = "0";
            },
            onProgress: (elapsed) => {
                if (line1 && elapsed > 0.7) line1.style.opacity = "1";
                if (line2 && elapsed > 2.1) line2.style.opacity = "1";
            }
        });
        root.querySelector("#replay-bloom-btn")?.addEventListener("click", () => {
            activeBouquetController?.resetBloom();
            playSoftChime(523.25);
        });
    }

    const revealVideoBtn = root.querySelector("#reveal-video-btn");
    if (revealVideoBtn) {
        revealVideoBtn.addEventListener("click", () => {
            const teaser = root.querySelector("#video-teaser");
            const wrap = root.querySelector("#video-player-wrap");
            const videoEl = root.querySelector("#special-video");
            // Handle both <video> (local file) and <iframe> (YouTube embed)
            if (videoEl) {
                if (videoEl.tagName === "VIDEO") {
                    videoEl.play().catch(() => {}); // autoplay local video
                } else if (videoEl.dataset.youtubeEmbed) {
                    videoEl.src = videoEl.dataset.youtubeEmbed;
                }
            }
            teaser?.classList.add("hidden");
            wrap?.classList.remove("hidden");
            if (isMusicPlaying) toggleMusic();
        });

        // Bring the background music back after the video finishes.
        const videoEl = root.querySelector("#special-video");
        if (videoEl && videoEl.tagName === "VIDEO") {
            videoEl.addEventListener("ended", () => {
                if (!isMusicPlaying) toggleMusic();
            });
        }
    }

    // Chapter 6: Sealed Letter Envelope (Scoped to Letter Section)
    const letterSection = root.querySelector("#letter-section");
    const envelopeWrapper = root.querySelector("#envelope-wrapper");
    const envelope = root.querySelector(".envelope");
    const floatWrapper = root.querySelector("#letter-float-wrapper");
    const letterEl = root.querySelector("#letter");
    const readingBackdrop = root.querySelector("#reading-backdrop");
    const letterCloseBtn = root.querySelector("#letter-close-btn");
    if (letterSection && envelopeWrapper && envelope && floatWrapper && letterEl) {
        let isOpened = false;
        let isAnimating = false;

        const openMail = () => {
            if (isAnimating || isOpened) return;
            isAnimating = true;

            envelopeWrapper.classList.add("is-open");
            floatWrapper.classList.add("is-open");
            const seal = root.querySelector("#wax-seal");
            const sealRect = (seal || envelopeWrapper).getBoundingClientRect();
            spawnParticleBurst(sealRect.left + sealRect.width / 2, sealRect.top + sealRect.height / 2, 120);
            playSoftChime(659.25);

            setTimeout(() => {
                const rect = letterEl.getBoundingClientRect();
                const secRect = letterSection.getBoundingClientRect();
                letterSection.appendChild(letterEl);
                letterEl.style.position = "absolute";
                letterEl.style.left = `${rect.left - secRect.left}px`;
                letterEl.style.top = `${rect.top - secRect.top}px`;
                letterEl.style.width = `${rect.width}px`;
                letterEl.style.height = `${rect.height}px`;
                letterEl.style.margin = "0";
                letterEl.style.transform = "none";
                letterEl.style.zIndex = "100";

                void letterEl.offsetHeight;

                letterSection.classList.add("is-reading-mode");
                letterEl.style.left = "";
                letterEl.style.top = "";
                letterEl.style.width = "";
                letterEl.style.height = "";
                letterEl.style.transform = "";
                letterEl.classList.add("is-letter-reading");

                setTimeout(() => {
                    letterEl.classList.add("is-letter-text");
                    isOpened = true;
                    isAnimating = false;
                }, 550);
            }, 700);
        };

        const closeMail = (e) => {
            if (e) e.stopPropagation();
            if (isAnimating || !isOpened) return;
            isAnimating = true;
            playSoftChime(523.25);

            letterEl.classList.remove("is-letter-text");

            setTimeout(() => {
                const envRect = envelope.getBoundingClientRect();
                const secRect = letterSection.getBoundingClientRect();
                const isMobile = window.innerWidth <= 640;
                const slideOffset = isMobile ? 54 : 82;

                letterEl.classList.remove("is-letter-reading");
                letterSection.classList.remove("is-reading-mode");
                letterEl.style.left = `${envRect.left - secRect.left + 15}px`;
                letterEl.style.top = `${envRect.top - secRect.top + 15 - slideOffset}px`;
                letterEl.style.width = `${envRect.width - 30}px`;
                letterEl.style.height = `${envRect.height - 30}px`;
                letterEl.style.transform = "none";

                setTimeout(() => {
                    letterEl.removeAttribute("style");
                    envelope.insertBefore(letterEl, envelope.firstChild);
                    void letterEl.offsetHeight;

                    envelopeWrapper.classList.remove("is-open");
                    floatWrapper.classList.remove("is-open");
                    setTimeout(() => {
                        isOpened = false;
                        isAnimating = false;
                    }, 750);
                }, 850);
            }, 450);
        };

        envelopeWrapper.addEventListener("click", () => {
            if (!isOpened) openMail();
        });
        envelopeWrapper.addEventListener("keydown", (e) => {
            if ((e.key === "Enter" || e.key === " ") && !isOpened) openMail();
        });
        letterCloseBtn?.addEventListener("click", closeMail);
        readingBackdrop?.addEventListener("click", closeMail);
    }

    // Epilogue Stats
    const summaryReasons = root.querySelector("#summary-reasons-count");
    const summaryCoupons = root.querySelector("#summary-coupons-count");
    if (summaryReasons) {
        summaryReasons.textContent = String(readList(REASONS_STORAGE_KEY).length);
    }
    if (summaryCoupons) {
        summaryCoupons.textContent = String(readList(COUPONS_STORAGE_KEY).length);
    }
}

// --- Wrong-Passcode Vignette ---
function showWrongPasscode() {
    const overlay = document.getElementById("wrong-overlay");
    if (!overlay) return;
    // Use both hidden=false AND removing the class for max cross-browser compat
    overlay.hidden = false;
    overlay.removeAttribute("hidden");
    overlay.style.display = "grid";
    // Re-trigger the CSS animations on repeat failures.
    overlay.querySelectorAll(".wrong-card, .wrong-chibi").forEach((el) => {
        el.style.animation = "none";
        void el.offsetWidth;
        el.style.animation = "";
    });
    // Ensure chibi image is loaded (force src reload if needed)
    const chibi = overlay.querySelector(".wrong-chibi");
    if (chibi && !chibi.complete) {
        const src = chibi.src;
        chibi.src = "";
        chibi.src = src;
    }
    playWrongSound();
    overlay.querySelector("#wrong-dismiss")?.focus();
}

function hideWrongPasscode() {
    const overlay = document.getElementById("wrong-overlay");
    if (overlay) {
        overlay.hidden = true;
        overlay.style.display = "";
    }
    document.getElementById("passcode-input")?.focus();
}

// --- Entry Gate & Boot ---
function resetToGate() {
    storyUnlockedIndex = 0;
    try {
        window.localStorage.setItem(STORY_STORAGE_KEY, "0");
        window.localStorage.removeItem(STORY_GATE_KEY);
        window.localStorage.removeItem("vtr-photo-order-v2");
    } catch (_) {}

    const sceneRoot = document.getElementById("story-scene-root");
    if (sceneRoot) sceneRoot.replaceChildren();

    document.getElementById("main-scrapbook")?.classList.add("hidden");
    document.getElementById("music-container")?.classList.add("hidden");
    hideWrongPasscode();

    const bgMusic = document.getElementById("bg-music");
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }
    isMusicPlaying = false;
    stopAmbientPad();
    updateMusicLabel();

    const login = document.getElementById("login-screen");
    login?.classList.remove("hidden");
    login?.classList.add("active");
    const input = document.getElementById("passcode-input");
    if (input) {
        input.value = "";
        input.focus();
    }
    document.getElementById("error-message")?.classList.add("error-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function enterStoryShell() {
    window.localStorage.setItem(STORY_GATE_KEY, "open");
    const login = document.getElementById("login-screen");
    const main = document.getElementById("main-scrapbook");
    const musicContainer = document.getElementById("music-container");

    login?.classList.remove("active");
    login?.classList.add("hidden");
    main?.classList.remove("hidden");
    musicContainer?.classList.remove("hidden");

    revealAllVisible(document);
    updateStoryAtlasUI(STORY_ORDER[storyUnlockedIndex]);
    loadEmbeddedScene(getStoryHref(STORY_ORDER[storyUnlockedIndex]));
}

function init() {
    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
            window.VTR_I18N?.setLang(btn.getAttribute("data-lang-choice"));
        });
    });

    if (window.VTR_I18N) {
        window.VTR_I18N.apply(document);
        updateMusicLabel();
    }

    document.getElementById("music-btn")?.addEventListener("click", toggleMusic);

    // Fallback for browsers that ignore `loop` on <video>/<audio> with <source> children.
    const bgMusicEl = document.getElementById("bg-music");
    if (bgMusicEl) {
        bgMusicEl.loop = true;
        bgMusicEl.addEventListener("ended", () => {
            bgMusicEl.currentTime = 0;
            if (isMusicPlaying) bgMusicEl.play().catch(() => {});
        });
    }

    const loginScreen = document.getElementById("login-screen");
    if (loginScreen) {
        const passcodeInput = document.getElementById("passcode-input");
        const submitBtn = document.getElementById("submit-answer");
        const quickBtn = document.getElementById("quick-preview-btn");
        const errorMsg = document.getElementById("error-message");

        const tryUnlock = () => {
            const val = (passcodeInput?.value || "").trim().toLowerCase();
            if (val === "301121") {
                hideWrongPasscode();
                playSoftChime(523.25);
                enterStoryShell();
                if (!isMusicPlaying) toggleMusic();
            } else {
                errorMsg?.classList.remove("error-hidden");
                errorMsg?.classList.add("error-visible");
                showWrongPasscode();
            }
        };

        submitBtn?.addEventListener("click", tryUnlock);
        passcodeInput?.addEventListener("keydown", (e) => {
            if (e.key === "Enter") tryUnlock();
        });
        document.getElementById("wrong-dismiss")?.addEventListener("click", hideWrongPasscode);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !document.getElementById("wrong-overlay")?.hidden) hideWrongPasscode();
        });
        quickBtn?.addEventListener("click", () => {
            playSoftChime(523.25);
            enterStoryShell();
        });

        document.querySelectorAll("[data-story-link][data-story-target]").forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const idx = getStoryPageIndex(link.dataset.storyTarget);
                if (idx > storyUnlockedIndex) return;
                loadEmbeddedScene(link.href);
            });
        });

        document.getElementById("reset-story-progress")?.addEventListener("click", resetToGate);

        if (window.localStorage.getItem(STORY_GATE_KEY) === "open") {
            enterStoryShell();
        }
    } else {
        revealAllVisible(document);
        bindChapterInteractions(document);
    }

    // Full-bleed photo backdrop (index only).
    const mosaic = document.getElementById("vtr-mosaic");
    if (mosaic && window.VTR_PHOTOS) {
        VTR_PHOTOS.renderMosaic(mosaic, "");
        let resizeTimer = 0;
        let lastCols = 0;
        window.addEventListener("resize", () => {
            const cols = window.innerWidth < 640 ? 3 : window.innerWidth < 1024 ? 5 : 7;
            if (cols === lastCols) return;
            lastCols = cols;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => VTR_PHOTOS.renderMosaic(mosaic, ""), 250);
        }, { passive: true });
        lastCols = window.innerWidth < 640 ? 3 : window.innerWidth < 1024 ? 5 : 7;
    }
}

init();

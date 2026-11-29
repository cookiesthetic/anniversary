/* Verdant to Rose — Photo manifest, captions, full-bleed mosaic background */
(function (global) {
    // `s` = slug in assets/photos/ → `<s>.webp` (full) and `<s>-t.webp` (thumb).
    // Captions live here (not in i18n.js) because they are per-photo data, not UI strings.
    const PHOTOS = [
        { s: "ph01", t: "Perjalanan Jauh Pertama", c: "Jendela terbuka, daftar lagu tenang, dan tak ada tujuan yang perlu diburu.",
          te: "Our first long drive", ce: "Windows down, a quiet playlist, and nowhere we needed to rush to." },
        { s: "ph02", t: "Malam di Bawah Lampu", c: "Bernyanyi bersama sampai suara habis—sepadan dengan setiap kilometer perjalanan pulang.",
          te: "A night under the lights", ce: "Singing until our voices gave out—worth every kilometre home." },
        { s: "ph03", t: "Pencapaian yang Membanggakan", c: "Merayakan kemenangan kecil maupun besar, selalu berdampingan.",
          te: "A proud achievement", ce: "Celebrating the small wins and the big ones, always side by side." },
        { s: "ph04", t: "Perayaan Hangat", c: "Lilin sederhana, tawa lembut, dan doa untuk banyak bab indah berikutnya.",
          te: "A warm celebration", ce: "Simple candles, soft laughter, and a wish for many more chapters." },
        { s: "ph05", t: "Setelah Inven", c: "Kamu terlihat sangat cantik hari di hari inven, maaf ya gambar yang kuambil kurang bagus.",
          te: "After Inven", ce: "You looked so pretty on Inven day, sorry the photo I took wasn't the best." },
        { s: "ph06", t: "Senyum Favoritku", c: "Kamu selalu tahu cara membuat dunia terasa lebih ringan hanya dengan tersenyum.",
          te: "My favourite smile", ce: "You always knew how to make the world lighter with one smile." },
        { s: "ph07", t: "Sudut Favorit", c: "Ada sudut-sudut tertentu yang langsung terasa seperti rumah, selama kamu ada.",
          te: "Favourite corner", ce: "Some corners feel like home instantly, as long as you are there." },
        { s: "ph08", t: "Cahaya Sore", c: "Cahaya sore itu selalu golden—tapi tidak seindah kamu yang ada di dalamnya.",
          te: "Evening light", ce: "The evening light is always golden—but never as lovely as you in it." },
        { s: "ph09", t: "Petualangan Kecil", c: "Tidak perlu jauh-jauh—bersamamu, perjalanan paling sederhana pun terasa istimewa.",
          te: "Little adventures", ce: "No need to go far—with you even the simplest trip feels special." },
        { s: "ph10", t: "Kenangan November", c: "Di penghujung tahun ini, semua kenangan bersama kamu terasa paling berharga.",
          te: "November memories", ce: "As the year closes, every memory with you feels the most precious." },
        { s: "ph11", t: "Kamu dan Unyil", c: "Sumpaaa ini aku trauma potong rambut disitu wkakakakaak.",
          te: "You and Unyil", ce: "I swear I got haircut trauma at that place hahaha." },
        { s: "ph12", t: "Hari yang Tenang", c: "Tidak ada yang istimewa hari itu—dan justru itu yang membuatnya sempurna.",
          te: "A quiet day", ce: "Nothing special happened—and that is exactly what made it perfect." },
        { s: "ph13", t: "Awal Momen Bersama", c: "Ini foto pertama kali kita Photobooth.",
          te: "Our First Moment Together", ce: "This was our very first Photobooth photo." },
        { s: "ph14", t: "Rumah yang Sama", c: "Ke mana pun kita pergi, arah pulangnya selalu sama.",
          te: "The same home", ce: "Wherever we go, the way home is always the same direction." },
        { s: "ph15", t: "Pagi yang Pelan", c: "Pagi yang tidak terburu-buru, seperti semua waktu di dunia milik kita.",
          te: "A slow morning", ce: "An unhurried morning, as if all the time in the world were ours." },
        { s: "ph16", t: "Sore yang Hangat", c: "Warna langit berubah, tapi rasa nyamannya tidak.",
          te: "A warm evening", ce: "The sky changed colour, but the comfort never did." },
        { s: "ph17", t: "Kebersamaan Kecil", c: "Hal-hal paling sederhana selalu jadi yang paling sering kuingat.",
          te: "Small togetherness", ce: "The simplest things are always the ones I remember most." },
        { s: "ph18", t: "Momen Tanpa Rencana", c: "Tidak direncanakan, tidak dipersiapkan—dan tetap jadi favorit.",
          te: "An unplanned moment", ce: "Not planned, not prepared—and still a favourite." },
        { s: "ph19", t: "Tamu Kondangan", c: "Habis kehujanan setelah kita dari kondangan juga kebun raya.",
          te: "Wedding Guests", ce: "Caught in the rain right after the wedding and botanical garden." }
    ];

    const GALLERY_SLUGS = ["ph13", "ph19", "ph05", "ph11"];

    const ORDER_KEY = "vtr-photo-order-v2";

    function shuffle(list) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // Shuffled once and remembered, so the wall does not reshuffle on every chapter load.
    function slugs(reshuffle) {
        if (!reshuffle) {
            try {
                const saved = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
                if (Array.isArray(saved) && saved.length === PHOTOS.length) return saved;
            } catch (_) {}
        }
        const next = shuffle(PHOTOS.map((p) => p.s));
        try {
            localStorage.setItem(ORDER_KEY, JSON.stringify(next));
        } catch (_) {}
        return next;
    }

    function reshuffle() {
        return slugs(true);
    }

    function bySlug(slug, root) {
        return (root || "") + "assets/photos/" + slug;
    }

    function meta(slug) {
        return PHOTOS.find((p) => p.s === slug) || PHOTOS[0];
    }

    const isPortrait = (slug) => ["ph03", "ph04", "ph05", "ph07", "ph08", "ph10", "ph14", "ph15", "ph16", "ph17", "ph18", "ph19"].includes(slug);

    // Full-viewport wall of photos. Thumbs only (~220 KB for the whole wall).
    function renderMosaic(container, root) {
        if (!container) return;
        const list = slugs(false);
        const cols = window.innerWidth < 640 ? 3 : window.innerWidth < 1024 ? 5 : 7;
        const cell = window.innerWidth < 640 ? 132 : 210;
        const needed = cols * (Math.ceil(window.innerHeight / cell) + 1);

        const grid = document.createElement("div");
        grid.className = "vtr-mosaic__grid";
        grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

        for (let i = 0; i < needed; i++) {
            const slug = list[i % list.length];
            const img = document.createElement("img");
            img.src = bySlug(slug, root) + "-t.webp";
            img.dataset.slug = slug;
            img.alt = "";
            img.width = 420;
            img.height = 420;
            img.loading = i < cols ? "eager" : "lazy";
            img.decoding = "async";
            grid.appendChild(img);
        }
        container.textContent = "";
        container.appendChild(grid);
        startMosaicRotation(container, root);
    }

    function startMosaicRotation(container, root, intervalMs = 3200) {
        if (container._vtrMosaicTimer) {
            clearInterval(container._vtrMosaicTimer);
            container._vtrMosaicTimer = null;
        }
        if (typeof window === "undefined" || typeof document === "undefined") return;

        const allSlugs = PHOTOS.map((p) => p.s);
        container._vtrMosaicTimer = setInterval(() => {
            if (document.hidden) return;
            const tiles = Array.from(container.querySelectorAll("img"));
            if (!tiles.length) return;

            const swaps = Math.min(3, Math.max(1, Math.floor(tiles.length / 8)));
            const pickedIndices = shuffle(tiles.map((_, idx) => idx)).slice(0, swaps);
            const visibleSlugs = new Set(tiles.map((t) => t.dataset.slug));

            pickedIndices.forEach((tileIdx) => {
                const img = tiles[tileIdx];
                const currentSlug = img.dataset.slug;
                const unused = allSlugs.filter((s) => s !== currentSlug && !visibleSlugs.has(s));
                const pool = unused.length ? unused : allSlugs.filter((s) => s !== currentSlug);
                if (!pool.length) return;

                const nextSlug = pool[Math.floor(Math.random() * pool.length)];
                visibleSlugs.add(nextSlug);
                img.dataset.slug = nextSlug;
                img.style.opacity = "0";
                setTimeout(() => {
                    img.src = bySlug(nextSlug, root) + "-t.webp";
                    img.style.opacity = "";
                }, 260);
            });
        }, intervalMs);
        if (container._vtrMosaicTimer && container._vtrMosaicTimer.unref) {
            container._vtrMosaicTimer.unref();
        }
    }

    // Chapter 2 polaroid wall — curated 4 photos.
    function renderGallery(container, root, lang) {
        if (!container) return [];
        const list = GALLERY_SLUGS.slice(0, 4);
        const cards = [];
        container.textContent = "";

        list.forEach((slug, i) => {
            const m = meta(slug);
            const portrait = isPortrait(slug);
            const tilt = ((i % 5) - 2) * 0.9;
            const tape = ((i % 4) - 1.5) * 3;

            const card = document.createElement("article");
            card.className = "revisit-frame " + (portrait ? "is-portrait" : "is-landscape");
            card.dataset.galleryItem = "";
            card.style.setProperty("--tilt", tilt + "deg");
            card.style.setProperty("--tape-tilt", tape + "deg");

            const fig = document.createElement("figure");
            fig.className = "revisit-frame-media";

            const img = document.createElement("img");
            img.src = bySlug(slug, root) + "-t.webp";
            img.dataset.full = bySlug(slug, root) + ".webp";
            img.alt = lang === "en" ? m.te : m.t;
            img.width = 420;
            img.height = 420;
            img.loading = i < 4 ? "eager" : "lazy";
            img.decoding = "async";
            fig.appendChild(img);

            const body = document.createElement("div");
            body.className = "pt-3";
            const h3 = document.createElement("h3");
            h3.className = "font-display text-xl font-semibold text-vtr-ink";
            h3.dataset.id = m.t;
            h3.dataset.en = m.te;
            h3.textContent = lang === "en" ? m.te : m.t;
            const cap = document.createElement("p");
            cap.className = "caption mt-1 text-xs leading-6 text-vtr-muted";
            cap.dataset.id = m.c;
            cap.dataset.en = m.ce;
            cap.textContent = lang === "en" ? m.ce : m.c;
            body.append(h3, cap);

            card.append(fig, body);
            container.appendChild(card);
            cards.push(card);
        });
        return cards;
    }

    // Swap gallery captions in place on language change (no re-render, no scroll jump).
    function retranslateGallery(root) {
        root.querySelectorAll(".revisit-frame h3[data-id], .revisit-frame .caption[data-id]").forEach((el) => {
            el.textContent = el.dataset[lang()] || el.dataset.id;
        });
    }

    function lang() {
        return localStorage.getItem("vtr-lang-v1") === "en" ? "en" : "id";
    }

    global.VTR_PHOTOS = { all: PHOTOS, slugs, reshuffle, bySlug, meta, isPortrait, renderMosaic, renderGallery, retranslateGallery, lang };
})(window);

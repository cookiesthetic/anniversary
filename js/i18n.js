/* Verdant to Rose — Bilingual i18n (Indonesian default, English toggle) */
(function (global) {
    const LANG_STORAGE_KEY = "vtr-lang-v1";

    const DICT = {
        id: {
            // Entry Gate & Story Shell
            "brand.pill": "Story Shell",
            "brand.private": "Kenangan Pribadi",
            "gate.title": 'Dari hijau yang tenang,<br><span class="font-script text-5xl font-normal text-[#B85D72] sm:text-6xl">mekar menjadi mawar.</span>',
            "gate.subtitle": "Gerbang ini menuju isi perjalanan kita mulai dari awal sampai detik ini, baca pelan pelan aja yaa..",
            "gate.label": "Gerbang Pembuka",
            "gate.placeholder": "Ketik kata sandi...",
            "gate.enter": "Buka Cerita",
            "gate.error": "Petunjuk: tanggal anniversary kita... ytta saja",
            "gate.wrong": "Salah oi masa kamu gatau wkwk",
            "gate.wrong_dismiss": "Coba Lagi",

            "music.play": "Putar musik",
            "music.pause": "Jeda musik",
            "shell.subtitle": "Verdant to Rose — Bab demi Bab",
            "shell.reset": "Ulang Progres",
            "atlas.script": "Peta Cerita",
            "atlas.title": "Note",
            "atlas.desc": "Bacanya pelan pelan aja, aku bikinnya lama :)",
            "atlas.progress_label": "Progress",
            "atlas.progress_count": "{unlocked} dari {total} chapter siap dibuka",
            "atlas.next_chapter": "Bab berikutnya: {label} — {summary}",
            "atlas.all_unlocked": "Semua chapter sudah terbuka.",
            "atlas.no_saved": "Belum ada alasan tersimpan.",
            "atlas.remove": "Hapus",

            // Chapter Cards
            "card.ch1.badge": "Bab 1",
            "card.ch1.mood": "Verdant",
            "card.ch1.title": "Kapsul Waktu",
            "card.ch2.badge": "Bab 2",
            "card.ch2.mood": "Sage",
            "card.ch2.title": "Ruang Galeri",
            "card.ch3.badge": "Bab 3",
            "card.ch3.mood": "Sampanye",
            "card.ch3.title": "Alasan Kecil",
            "card.ch4.badge": "Bab 4",
            "card.ch4.mood": "Tea Rose",
            "card.ch4.title": "Dek Kupon",
            "card.ch5.badge": "Bab 5",
            "card.ch5.mood": "Mekar 3D",
            "card.ch5.title": "Mekar & Teater",
            "card.ch6.badge": "Bab 6",
            "card.ch6.mood": "Penutup",
            "card.ch6.title": "Surat Penutup",

            // Chapter 1
            "ch1.script": "Bab Satu",
            "ch1.scene": "Adegan 01 / 06 · Verdant",
            "ch1.title": "Awal yang Teduh",
            "ch1.subtitle": "Jujur... aku nulis ini lumayan bingung sih terutama bagi aku yang tidak bisa merangkai kata kata seperti orang lain, but i wort it anyway.",
            "ch1.clock.eyebrow": "Kapsul Waktu",
            "ch1.clock.title": "Menghitung Setiap Musim",
            "ch1.clock.desc": "Terima kasih telah selalu sabar menghadapi aku ya, makasih juga untuk mau sabar nunggu aku sukses dan jadi pribadi lebih baik, maaf cuman bisa kasih ini sayang",
            "ch1.clock.days": "Hari",
            "ch1.clock.hours": "Jam",
            "ch1.clock.minutes": "Menit",
            "ch1.clock.seconds": "Detik",
            "ch1.note.eyebrow": "Catatan Bab",
            "ch1.note.n1_title": "Kesan Pertama",
            "ch1.note.n1_body": "Waktu itu hari senin setelah aku penasaran dengan kamu dari chat WA dan melihat kamu di pertigaan kelas dengan ruang guru, aku melihat kamu. I have no idea why i remember that moment until now.",
            "ch1.note.n2_title": "Titik Balik",
            "ch1.note.n2_body": "Suatu obrolan yang awalnya cuman kamu yang selalu memulai obrolan menjadi sesuatu yang selalu aku tunggu tiap harinya",
            "ch1.next": "Lanjut ke Bab 2 · Ruang Galeri",
            "ch1.tl.script": "Jurnal Linimasa",
            "ch1.tl.title": "Dari Daun Pertama ke Mekar Pertama",
            "ch1.tl.1_title": "Pertemuan Pertama",
            "ch1.tl.1_body": "Aku tidak ingat pasti tapi aku ingat banget dimana kamu mengambilkan aku plastik pentol di warung mama awi yang bahkan tidak aku ambil hehe... Setelah kamu bilang baru aku sadar kalau itu kamu.",
            "ch1.tl.2_title": "Musim yang Berlalu",
            "ch1.tl.2_body": "Aku selalu mengabaikan kamu waktu itu bahkan aku sampai menyakiti kamu tapi entah kenapa aku tetap berharap walaupun kalah sama ego dan rasa gengsi aku, setelah itu kamu mulai tidak chat aku lagi dan kamu mulai dekat dengan orang baru bahkan kamu perlihatkan di Story IG",
            "ch1.tl.3_title": "10 Januari 2026",
            "ch1.tl.3_body": 'Kamu chat aku dengan kalimat "Hai Ganteng" dan setelah itu kamu memberikan brosur drama Romeo & Juliet karena kamu juga ikut main drama itu. Di titik ini aku ngerasa aku masih punya kesempatan untuk dekat kembali dengan kamu.',
            "ch1.tl.4_title": "28 Maret 2027",
            "ch1.tl.4_body": "Dihari itu setelah sekian lama kita bertemu kembali, setelah sekian hari kita telponan, video call dikarenakan waktu itu aku berada di Samarinda. Hari itu kita jalan ke DM dan pertama kalinya kita mencoba Photobooth.",
            "ch1.tl.5_title": "8 April 2027",
            "ch1.tl.5_body": "Kita jalan ketempat yang kamu suka, yaitu melihat air di Pelabuhan. Waktu itu kita menikmati senja pertama kita, yah walaupun bukan di pantai tapi gapapa. Dan disitu pertama kalinya aku dapat bisikan dari kamu hehe.",

            // Chapter 2
            "ch2.script": "Bab Dua",
            "ch2.scene": "Adegan 02 / 06 · Sage ke Sampanye",
            "ch2.title": "Gallery Room",
            "ch2.subtitle": "Di chapter ini aku menampilkan beberapa foto kita menikmati momen disaat itu, tapi harusnya banyak lagi nanti akan diupdate lagi deh sekalian minta tolong kamu cari cari foto kita.",
            "ch2.note.eyebrow": "Catatan Galeri",
            "ch2.note.title": "Moments I Intentionally Kept",
            "ch2.note.desc": "Jujur masih banyak momen yang ada di kepalaku tapi aku gatauu foto fotonya dimana aja",
            "ch2.note.tip_title": "How To Read",
            "ch2.note.tip_body": "Scroll pelan aja",
            "ch2.next": "Lanjut ke Bab 3 · Alasan Kecil",
            "ch2.exhibit": "Pameran 02",
            "ch2.wall_title": "Dinding Konservatori",
            "ch2.p1_title": "Perjalanan Jauh Pertama",
            "ch2.p1_cap": "Jendela terbuka, daftar lagu tenang, dan tak ada tujuan yang perlu diburu.",
            "ch2.p2_title": "Malam di Bawah Lampu",
            "ch2.p2_cap": "Bernyanyi bersama sampai suara habis—sepadan dengan setiap kilometer perjalanan pulang.",
            "ch2.p3_title": "Pencapaian yang Membanggakan",
            "ch2.p3_cap": "Merayakan kemenangan kecil maupun besar, selalu berdampingan.",
            "ch2.p4_title": "Perayaan Hangat",
            "ch2.p4_cap": "Lilin sederhana, tawa lembut, dan doa untuk banyak bab indah berikutnya.",
            "ch2.p5_title": "Momen Bersama",
            "ch2.p5_cap": "Setiap foto menyimpan satu cerita kecil yang tak akan pernah usang.",
            "ch2.p6_title": "Senyum Favoritku",
            "ch2.p6_cap": "Kamu selalu tahu cara membuat dunia terasa lebih ringan hanya dengan tersenyum.",
            "ch2.p7_title": "Sudut Favorit",
            "ch2.p7_cap": "Ada sudut-sudut tertentu yang langsung terasa seperti rumah, selama kamu ada.",
            "ch2.p8_title": "Cahaya Sore",
            "ch2.p8_cap": "Cahaya sore itu selalu golden—tapi tidak seindah kamu yang ada di dalamnya.",
            "ch2.p9_title": "Petualangan Kecil",
            "ch2.p9_cap": "Tidak perlu jauh-jauh—bersamamu, perjalanan paling sederhana pun terasa istimewa.",
            "ch2.p10_title": "Kenangan November",
            "ch2.p10_cap": "Di penghujung tahun ini, semua kenangan bersama kamu terasa paling berharga.",
            "ch2.prev": "Sebelumnya",
            "ch2.next_btn": "Berikutnya",

            // Chapter 3
            "ch3.script": "Bab Tiga",
            "ch3.scene": "Adegan 03 / 06 · Sampanye & Tea Rose",
            "ch3.title": "Alasan-Alasan Kecil",
            "ch3.subtitle": "Pada halaman ini tentang alasan-alasan kenapa aku tetap milih kamu.",
            "ch3.gen.eyebrow": "Generator Alasan",
            "ch3.gen.title": "Mengapa Aku Memilihmu",
            "ch3.gen.default": "Tekan tombol ini saat kata-kata terasa kurang—jawabannya selalu sama: karena itu kamu.",
            "ch3.gen.btn": "Tampilkan Alasan Lain",
            "ch3.gen.save": "Simpan Favorit",
            "ch3.gen.saved_label": "Alasan Favorit Tersimpan",
            "ch3.ref.script": "Refleksi",
            "ch3.ref.title": "Yang Paling Berarti",
            "ch3.ref.r1_title": "Perhatian Harian",
            "ch3.ref.r1_body": "Menanyakan hal-hal kecil—sudah makan belum, sudah sampai rumah dengan aman, bagaimana harimu.",
            "ch3.ref.r2_title": "Memperbaiki, Bukan Ego",
            "ch3.ref.r2_body": "Memilih sabar dan saling mengerti di atas gengsi setiap kali keadaan terasa berat.",
            "ch3.ref.r3_title": "Tim yang Saling Menguatkan",
            "ch3.ref.r3_body": "Bahkan di minggu-minggu tersibuk, kita tetap menyempatkan ruang untuk saling menyemangati.",
            "ch3.next": "Lanjut ke Bab 4 · Dek Kupon",

            // Chapter 4
            "ch4.script": "Bab Empat",
            "ch4.scene": "Adegan 04 / 06 · Tea Rose",
            "ch4.title": "Coupon Deck",
            "ch4.subtitle": "Bagian ini dibuat seperti kartu hadiah. Satu per satu bisa di-claim, dan tiap kartu punya vibe sendiri.",
            "ch4.side.eyebrow": "Bonus Deck",
            "ch4.side.title": "Hadiah kecil yang bisa di-redeem",
            "ch4.side.desc": "Zuzur karena lagi bokek bet, jadi aku kasih redeem voucher ini aja yah wkwkwkw",
            "ch4.side.how_title": "Cara main",
            "ch4.side.how_body": "Klik <strong>claim</strong> pada kartu yang kamu mau. Statusnya akan berubah jadi claimed",
            "ch4.next": "Lanjut ke Bab 5 · Mekar 3D & Teater",
            "ch4.deck.script": "Kartu Hadiah",
            "ch4.deck.title": "Kupon Spesial Untukmu",
            "ch4.c1.title": "Kartu Damai Instan",
            "ch4.c1.body": "Tukarkan kapan saja aku mulai keras kepala. Dijamin pelukan hangat dan langsung berbaikan.",
            "ch4.c2.title": "Shoulder Massage 10 Min",
            "ch4.c2.body": "Redeem kapan pun kamu cape setelah hari panjang. Bisa dipakai tanpa debat.",
            "ch4.c3.title": "Kencan Pilihanmu",
            "ch4.c3.body": "Kamu bebas memilih tempat makan, hidangan penutup, dan lagu sepanjang hari.",
            "ch4.claim": "Klaim Kupon",
            "ch4.claimed": "Diklaim ✓",

            // Chapter 5
            "ch5.script": "Bab Lima",
            "ch5.scene": "Adegan 05 / 06 · Mekar 3D & Teater",
            "ch5.title": "Mekar Sepenuhnya",
            "ch5.subtitle": "Video Theater dan buket bunga",
            "ch5.3d.eyebrow": "Kenangan 3D Interaktif",
            "ch5.3d.title": "Buket Verdant ke Rose",
            "ch5.3d.replay": "Putar Ulang Mekar",
            "ch5.3d.line1": "Mulanya, hanya ada hijau yang tenang.",
            "ch5.3d.line2": "Lalu kamu membawa warna mawar.",
            "ch5.3d.hint": "Geser untuk memutar",
            "ch5.vid.eyebrow": "Ruang Pemutaran",
            "ch5.vid.title": "Sebuah video anjay",
            "ch5.vid.desc": "Ini jujur agak malu yah ges, tapi gapapa tonton ajah",
            "ch5.next": "Lanjut ke Bab 6 · Surat Penutup",
            "ch5.vid.script": "Pemutaran Pribadi",
            "ch5.vid.heading": "Momen dalam Gerak",
            "ch5.vid.play": "Putar Video Spesial",

            // Chapter 6
            "ch6.script": "Bab Enam",
            "ch6.scene": "Adegan 06 / 06 · Penutup Mawar",
            "ch6.title": "Tersegel dalam Mawar",
            "ch6.subtitle": "Setiap bab mengarah ke sini. Buka segel lilin untuk membaca suratnya perlahan, dan simpan dekat di hati.",
            "ch6.side.eyebrow": "Catatan Penutup",
            "ch6.side.title": "Surat Terakhir",
            "ch6.side.desc": "Ketuk segel lilin pada amplop untuk membukanya. Setelah selesai membaca, kunjungi halaman Epilog untuk melihat rangkuman kenanganmu.",
            "ch6.side.how_title": "Petunjuk",
            "ch6.side.how_body": "Klik amplop untuk membuka segel dan membaca surat di atas kertas bergaris.",
            "ch6.epilogue_btn": "Buka Ringkasan Epilog",
            "ch6.env.script": "Korespondensi Pribadi",
            "ch6.env.title": "Untukmu, Selalu",
            "ch6.env.tooltip": "Ketuk segel untuk membuka",
            "ch6.env.preview_sal": "Untukmu,",
            "ch6.env.preview_body": "Dari hari-hari hijau yang tenang hingga mekar mawar sepenuhnya—ketuk untuk membaca surat lengkap...",
            "ch6.letter.eyebrow": "Happy Universary, Sayang",
            "ch6.letter.salutation": "Hai Sayangku",
            "ch6.letter.p1": "Di hari anniversary kita yang pertama ini, aku mau bilang satu hal yang paling penting: kamu adalah orang yang paling pengen pengen... banget aku rayain.",
            "ch6.letter.p2": "Aku merasakan bagaimana kamu yang dari dulu pengen banget rasanya dirayakan juga bahkan sampai hal terkecil dan takut kalau hari itu lewat gitu aja, seolah ngga ada yang nungguin tanggal itu.",
            "ch6.letter.p3": "Sekarang tenang aja ya. Mulai sekarang, akan selalu ada orang yang merayakan apapun demi kamu. Ada orang yang siap bikin hari ini kerasa spesial, ada orang yang selalu dengerin kamu, dan bikin kamu ngerasa dipilih.",
            "ch6.letter.p4": "Kamu pantas dirayakan, karena kamu adalah kamu yang baik sama semua orang, punya hati, kuat dan tulus.",
            "ch6.letter.p5": "Terima kasih untuk setiap perhatian kecil, setiap maaf yang tulus, dan setiap kenangan yang kita simpan dalam bab-bab ini. Aku bangga pada kita, dan ngga sabar menanti musim-musim berikutnya bersamamu.",
            "ch6.letter.sign1": "With all my love",
            "ch6.letter.sign2": "Ganang",

            // Epilogue
            "ep.script": "Epilog",
            "ep.replay": "Ulang dari Bab 1",
            "ep.title": "Story Shell",
            "ep.subtitle": "Terima kasih telah membaca keenam bab hingga selesai—dari awal perjalanan hingga halaman penutup ini.",
            "ep.hl.eyebrow": "Sorotan Bab",
            "ep.hl.1": '<strong class="text-vtr-ink">Bab 1:</strong> Kapsul Waktu &amp; perjalanan kita sejak 30 November 2021.',
            "ep.hl.2": '<strong class="text-vtr-ink">Bab 2:</strong> Gallery Room — momen-momen yang sengaja aku simpan.',
            "ep.hl.3": '<strong class="text-vtr-ink">Bab 3–4:</strong> Alasan-Alasan Kecil &amp; Coupon Deck.',
            "ep.hl.4": '<strong class="text-vtr-ink">Bab 5–6:</strong> Buket Bunga 3D, Video Theater &amp; Surat Penutup.',
            "ep.stats.eyebrow": "Catatan Penutup",
            "ep.stats.message": "Kalau kamu mau, kita bisa putar lagi dari awal atau berhenti di halaman ini sambil dengerin musiknya terus. Cerita ini akan selalu jadi tempat pulang kecil untuk kita berdua.",
            "ep.again": "Mulai Lagi dari Bab 1"
        },
        en: {
            "brand.pill": "Story Shell",
            "brand.private": "Private Keepsake",
            "gate.title": 'From quiet green,<br><span class="font-script text-5xl font-normal text-[#B85D72] sm:text-6xl">into full bloom.</span>',
            "gate.subtitle": "Six chapters woven together—from the calm of our earliest days to the warmth of everything we have grown into. Take your time reading each page.",
            "gate.label": "Opening Gate",
            "gate.placeholder": "Type passcode...",
            "gate.enter": "Enter Story",
            "gate.error": "Hint: our anniversary date... if you know, you know.",
            "gate.wrong": "Wrong passcode, how could you not know haha.",
            "gate.wrong_dismiss": "Try Again",
            "gate.preview": "Quick Preview",

            "music.play": "Play soundtrack",
            "music.pause": "Pause music",
            "shell.subtitle": "Verdant to Rose — Chapter by Chapter",
            "shell.reset": "Reset Progress",
            "atlas.script": "Chapter Atlas",
            "atlas.title": "Note",
            "atlas.desc": "Take your time reading it, I spent a long time making it :)",
            "atlas.progress_label": "Progress",
            "atlas.progress_count": "{unlocked} of {total} chapters ready to open",
            "atlas.next_chapter": "Next chapter: {label} — {summary}",
            "atlas.all_unlocked": "All chapters are unlocked.",
            "atlas.no_saved": "No saved reasons yet.",
            "atlas.remove": "Remove",

            "card.ch1.badge": "Chapter 1",
            "card.ch1.mood": "Verdant",
            "card.ch1.title": "Time Capsule",
            "card.ch2.badge": "Chapter 2",
            "card.ch2.mood": "Sage",
            "card.ch2.title": "Gallery Room",
            "card.ch3.badge": "Chapter 3",
            "card.ch3.mood": "Champagne",
            "card.ch3.title": "Quiet Reasons",
            "card.ch4.badge": "Chapter 4",
            "card.ch4.mood": "Tea Rose",
            "card.ch4.title": "Coupon Deck",
            "card.ch5.badge": "Chapter 5",
            "card.ch5.mood": "3D Bloom",
            "card.ch5.title": "Bloom & Theater",
            "card.ch6.badge": "Chapter 6",
            "card.ch6.mood": "Rose Finale",
            "card.ch6.title": "Letter Finale",

            "ch1.script": "Chapter One",
            "ch1.scene": "Scene 01 / 06 · Verdant",
            "ch1.title": "The Verdant Beginning",
            "ch1.subtitle": "Every garden starts with a quiet seed. Before the colors softened into rose, there was steady, unhurried green—patient, grounded, and certain.",
            "ch1.clock.eyebrow": "Time Capsule",
            "ch1.clock.title": "Counting Every Season",
            "ch1.clock.desc": "Time measured not just in days, but in the quiet ways we kept choosing each other through busy weeks and calm evenings.",
            "ch1.clock.days": "Days",
            "ch1.clock.hours": "Hours",
            "ch1.clock.minutes": "Minutes",
            "ch1.clock.seconds": "Seconds",
            "ch1.note.eyebrow": "Chapter Note",
            "ch1.note.n1_title": "First Impression",
            "ch1.note.n1_body": "A brief glance that lingered longer than either of us expected—the first leaf of a story still unfolding.",
            "ch1.note.n2_title": "Turning Point",
            "ch1.note.n2_body": "One late-night conversation that turned polite hellos into something we looked forward to every day.",
            "ch1.next": "Continue to Chapter 2 · Gallery Room",
            "ch1.tl.script": "Timeline Journal",
            "ch1.tl.title": "From First Leaf to First Blossom",
            "ch1.tl.1_title": "The First Crossing",
            "ch1.tl.1_body": "We barely spoke, yet the memory stayed vivid—proof that some beginnings don't need noise to matter.",
            "ch1.tl.2_title": "The Quiet Season",
            "ch1.tl.2_body": "Months passed with different routines, until timing gently brought our paths back into the same frame.",
            "ch1.tl.3_title": "Late-Night Conversations",
            "ch1.tl.3_body": "Sharing small stories, future wishlists, and honest thoughts—where green familiarity began warming into rose.",
            "ch1.tl.4_title": "Becoming Official",
            "ch1.tl.4_body": "The day we stopped wondering what we were and decided to build something steady, gentle, and ours.",

            "ch2.script": "Chapter Two",
            "ch2.scene": "Scene 02 / 06 · Sage to Champagne",
            "ch2.title": "Pressed Memories",
            "ch2.subtitle": "Like botanicals pressed between pages of a journal, these frames hold the light, laughter, and quiet comfort of our favorite days. Click any frame to inspect it up close.",
            "ch2.note.eyebrow": "Gallery Notes",
            "ch2.note.title": "Frames I Revisit",
            "ch2.note.desc": 'Replace these botanical keepsake placeholders with your own photos inside <code class="rounded bg-vtr-champagne px-1.5 py-0.5 text-xs">assets/images/</code> whenever you are ready.',
            "ch2.note.tip_title": "Tip",
            "ch2.note.tip_body": "Tap any Polaroid frame to open the Lightbox viewer.",
            "ch2.next": "Continue to Chapter 3 · Quiet Reasons",
            "ch2.exhibit": "Exhibit 02",
            "ch2.wall_title": "The Conservatory Wall",
            "ch2.p1_title": "First Long Drive",
            "ch2.p1_cap": "Windows down, quiet playlists, and nowhere we needed to rush to.",
            "ch2.p2_title": "Evening Under Lights",
            "ch2.p2_cap": "Singing along until our voices gave out—worth every late-night mile.",
            "ch2.p3_title": "A Proud Milestone",
            "ch2.p3_cap": "Celebrating the hard-earned wins side by side.",
            "ch2.p4_title": "Warm Celebration",
            "ch2.p4_cap": "Simple candles, soft laughter, and a wish for many more chapters ahead.",
            "ch2.p5_title": "Together Moments",
            "ch2.p5_cap": "Every photo holds a small story that will never grow old.",
            "ch2.p6_title": "My Favourite Smile",
            "ch2.p6_cap": "You always know how to make the world feel lighter just by smiling.",
            "ch2.p7_title": "Favourite Corner",
            "ch2.p7_cap": "Some places feel like home the moment you walk in—as long as you're there.",
            "ch2.p8_title": "Golden Hour",
            "ch2.p8_cap": "The afternoon light is always golden—but nothing compares to you in it.",
            "ch2.p9_title": "Little Adventure",
            "ch2.p9_cap": "No need to go far—with you, even the simplest trip feels extraordinary.",
            "ch2.p10_title": "November Memories",
            "ch2.p10_cap": "As this year draws to a close, every memory with you feels most precious.",
            "ch2.prev": "Prev",
            "ch2.next_btn": "Next",

            "ch3.script": "Chapter Three",
            "ch3.scene": "Scene 03 / 06 · Champagne & Tea Rose",
            "ch3.title": "Quiet Reasons",
            "ch3.subtitle": "As green softens into champagne and tea rose, these are the everyday reasons I keep choosing you—even in the smallest, ordinary moments.",
            "ch3.gen.eyebrow": "Reason Generator",
            "ch3.gen.title": "Why I Choose You",
            "ch3.gen.default": "Tap the button whenever words fall short—the answer is always the same: because it is you.",
            "ch3.gen.btn": "Reveal Another Reason",
            "ch3.gen.save": "Save Favorite",
            "ch3.gen.saved_label": "Saved Favorites",
            "ch3.ref.script": "Reflections",
            "ch3.ref.title": "What Matters Most",
            "ch3.ref.r1_title": "Daily Care",
            "ch3.ref.r1_body": "Checking in on the small things—did you eat, did you get home safe, how was your day.",
            "ch3.ref.r2_title": "Repair, Not Ego",
            "ch3.ref.r2_body": "Choosing patience and understanding over pride whenever things feel heavy.",
            "ch3.ref.r3_title": "Steady Teamwork",
            "ch3.ref.r3_body": "Even on our busiest weeks, we still make room to cheer each other on.",
            "ch3.next": "Continue to Chapter 4 · Coupon Deck",

            "ch4.script": "Chapter Four",
            "ch4.scene": "Scene 04 / 06 · Tea Rose",
            "ch4.title": "Keepsake Vouchers",
            "ch4.subtitle": "A small deck of promises you can redeem anytime. Claim one to stamp it—and watch a shower of petals celebrate.",
            "ch4.side.eyebrow": "Bonus Deck",
            "ch4.side.title": "Little Promises",
            "ch4.side.desc": "Each voucher saves its claimed status automatically in your browser so you never lose track of what you have redeemed.",
            "ch4.side.how_title": "How it works",
            "ch4.side.how_body": "Click <strong>Claim Voucher</strong> on any card to redeem it with a celebratory burst.",
            "ch4.next": "Continue to Chapter 5 · 3D Bloom & Theater",
            "ch4.deck.script": "Redeemable Cards",
            "ch4.deck.title": "Special Vouchers For You",
            "ch4.c1.title": "Instant Peace Pass",
            "ch4.c1.body": "Redeem anytime I am being stubborn. Guaranteed hug and an immediate truce.",
            "ch4.c2.title": "Quiet Evening Care",
            "ch4.c2.body": "A 15-minute shoulder massage and your favorite warm drink after a long day.",
            "ch4.c3.title": "Your Choice Date",
            "ch4.c3.body": "You pick the restaurant, the dessert, and the playlist—no compromises.",
            "ch4.claim": "Claim Voucher",
            "ch4.claimed": "Claimed ✓",

            "ch5.script": "Chapter Five",
            "ch5.scene": "Scene 05 / 06 · 3D Bloom & Theater",
            "ch5.title": "In Full Bloom",
            "ch5.subtitle": "Watch the bouquet awaken from quiet verdant green into full tea-rose and cherry-blossom pink—then stay for the screening below.",
            "ch5.3d.eyebrow": "Interactive 3D Keepsake",
            "ch5.3d.title": "Verdant to Rose Bouquet",
            "ch5.3d.replay": "Replay Bloom",
            "ch5.3d.line1": "First, there was quiet verdant green.",
            "ch5.3d.line2": "Then you brought the rose.",
            "ch5.3d.hint": "Drag to rotate",
            "ch5.vid.eyebrow": "Screening Room",
            "ch5.vid.title": "A Little Film",
            "ch5.vid.desc": "Reveal the special video when you are ready. Background music will pause gently while it plays and resume afterward.",
            "ch5.next": "Continue to Chapter 6 · Letter Finale",
            "ch5.vid.script": "Private Screening",
            "ch5.vid.heading": "Moments in Motion",
            "ch5.vid.play": "Play Special Video",

            "ch6.script": "Chapter Six",
            "ch6.scene": "Scene 06 / 06 · Rose Finale",
            "ch6.title": "Sealed in Rose",
            "ch6.subtitle": "Every chapter has led here. Break the wax seal to open the letter, read it slowly, and keep it close.",
            "ch6.side.eyebrow": "Closing Note",
            "ch6.side.title": "A Final Letter",
            "ch6.side.desc": "Tap the wax seal on the envelope to unfold it. Once you finish reading, you can visit the Epilogue summary to see your keepsakes.",
            "ch6.side.how_title": "Instructions",
            "ch6.side.how_body": "Click the envelope to break the seal and open the lined-paper reader.",
            "ch6.epilogue_btn": "Open Epilogue Summary",
            "ch6.env.script": "Private Correspondence",
            "ch6.env.title": "For You, Always",
            "ch6.env.tooltip": "Tap the seal to open",
            "ch6.env.preview_sal": "Dearest,",
            "ch6.env.preview_body": "From quiet verdant days into full rose bloom—tap to read the full letter...",
            "ch6.letter.eyebrow": "Verdant to Rose · Finale",
            "ch6.letter.salutation": "Dearest You,",
            "ch6.letter.p1": "If I had to describe what this journey with you feels like, it would be watching a quiet, green season slowly warm into bloom.",
            "ch6.letter.p2": "In the beginning, everything was simple and unhurried—like reseda and sage after rain. We learned each other's rhythms, weathered busy days, and built something steady before we ever realized how much it had grown.",
            "ch6.letter.p3": "And then, softly, you brought the rose into it. The warmth, the laughter, the patience, and the comfort of knowing there is always someone in my corner at the end of the day.",
            "ch6.letter.p4": "Thank you for every small check-in, every forgiven mistake, and every memory we have pressed into these chapters. I am proud of who we are together, and I cannot wait for every season still to come.",
            "ch6.letter.sign1": "With all my love,",
            "ch6.letter.sign2": "Always Yours",

            "ep.script": "Epilogue",
            "ep.replay": "Replay from Chapter 1",
            "ep.title": "Verdant to Rose",
            "ep.subtitle": "Thank you for walking through all six chapters—from quiet green beginnings to full rose bloom.",
            "ep.hl.eyebrow": "Chapter Highlights",
            "ep.hl.1": '<strong class="text-vtr-ink">Chapter 1:</strong> Time Capsule &amp; our earliest milestones in verdant green.',
            "ep.hl.2": '<strong class="text-vtr-ink">Chapter 2:</strong> Pressed Memories in the Polaroid Conservatory.',
            "ep.hl.3": '<strong class="text-vtr-ink">Chapter 3–4:</strong> Quiet Reasons &amp; Keepsake Vouchers.',
            "ep.hl.4": '<strong class="text-vtr-ink">Chapter 5–6:</strong> 3D Botanical Bloom, Theater &amp; Sealed Rose Letter.',
            "ep.stats.eyebrow": "Closing Note",
            "ep.stats.message": "If you want, we can replay from the beginning or stay on this page while listening to the music. This story will always be a little home for both of us.",
            "ep.again": "Begin Again from Chapter 1"
        }
    };

    const REASONS = {
        id: [
            "Karena kamu selalu bikin aku nyaman pas ketemu?",
            "Karena kamu tetap milih aku, lagi dan lagi, bahkan di hari yang aku paling menyebalkan",
            "Karena semua hal banyak pertama kali aku lakuin sama kamu",
            "Karena kamu yang ngajarin aku cara sayang itu gimana",
            "Karena kamu selalu menghargai setiap moment bareng aku bahkan untuk hal yang kecil."
        ],
        en: [
            "Because your presence turns the busiest days into somewhere I can finally breathe.",
            "Because you never stopped trying to grow—and you inspire me to grow beside you.",
            "Because even in silence, being next to you feels effortless and warm.",
            "Because you remember the smallest details without ever making a show of it.",
            "Because we choose repair over ego whenever things get heavy.",
            "Because you make ordinary errands feel like mini adventures.",
            "Because you brought soft rose warmth into every quiet corner of my life."
        ]
    };

    const CHAPTER_LABELS = {
        id: {
            "chapter-1-time": "Kapsul Waktu",
            "chapter-2-gallery": "Ruang Galeri",
            "chapter-3-reasons": "Reasons Page",
            "chapter-3-coupons": "Dek Kupon",
            "chapter-4-video": "Mekar & Teater",
            "chapter-4-letter": "Surat Penutup"
        },
        en: {
            "chapter-1-time": "Time Capsule",
            "chapter-2-gallery": "Gallery Room",
            "chapter-3-reasons": "Reasons Page",
            "chapter-3-coupons": "Coupon Deck",
            "chapter-4-video": "3D Bloom & Theater",
            "chapter-4-letter": "Letter Finale"
        }
    };

    const CHAPTER_SUMMARIES = {
        id: {
            "chapter-1-time": "Menghitung setiap waktu sejak awal kita.",
            "chapter-2-gallery": "Momen-momen yang sengaja aku simpan.",
            "chapter-3-reasons": "Alasan-alasan kecil yang tetap hangat.",
            "chapter-3-coupons": "Kartu hadiah kecil yang bisa di-redeem.",
            "chapter-4-video": "Buket bunga 3D & video spesial.",
            "chapter-4-letter": "Surat penutup untukmu."
        },
        en: {
            "chapter-1-time": "Counting every moment since our beginning.",
            "chapter-2-gallery": "Moments I intentionally kept.",
            "chapter-3-reasons": "Little reasons that stay warm.",
            "chapter-3-coupons": "Small gift cards ready to redeem.",
            "chapter-4-video": "3D bouquet & special video.",
            "chapter-4-letter": "A closing letter for you."
        }
    };

    function getLang() {
        const stored = global.localStorage.getItem(LANG_STORAGE_KEY);
        return stored === "en" ? "en" : "id";
    }

    function t(key, vars = {}) {
        const lang = getLang();
        let str = (DICT[lang] && DICT[lang][key]) || DICT.id[key] || key;
        Object.keys(vars).forEach((k) => {
            str = str.replaceAll(`{${k}}`, String(vars[k]));
        });
        return str;
    }

    function apply(root = document) {
        const lang = getLang();
        document.documentElement.lang = lang;

        root.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (key) el.textContent = t(key);
        });

        root.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const key = el.getAttribute("data-i18n-html");
            if (key) el.innerHTML = t(key);
        });

        root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (key) el.setAttribute("placeholder", t(key));
        });

        document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
            const active = btn.getAttribute("data-lang-choice") === lang;
            btn.classList.toggle("bg-vtr-reseda", active);
            btn.classList.toggle("text-white", active);
            btn.classList.toggle("text-vtr-muted", !active);
        });
    }

    function setLang(lang) {
        const next = lang === "en" ? "en" : "id";
        global.localStorage.setItem(LANG_STORAGE_KEY, next);
        apply(document);
        if (typeof global.VTR_ON_LANG_CHANGE === "function") {
            global.VTR_ON_LANG_CHANGE(next);
        }
    }

    global.VTR_I18N = {
        getLang,
        setLang,
        t,
        apply,
        getReasons: () => REASONS[getLang()] || REASONS.id,
        getChapterLabel: (id) => (CHAPTER_LABELS[getLang()] && CHAPTER_LABELS[getLang()][id]) || id,
        getChapterSummary: (id) => (CHAPTER_SUMMARIES[getLang()] && CHAPTER_SUMMARIES[getLang()][id]) || ""
    };
})(window);

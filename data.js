/* EduSmart - utilitas UI: helper, storage, tema, toast, modal, reveal */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const store = {
    get(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
            return fallback;
        }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { console.warn("Penyimpanan tidak tersedia."); }
    }
};

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

/* THEME */

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = $("#themeToggle i");
    if (icon) icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#0b1226" : "#f4f6fb";
}

function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    store.set("edusmart_theme", next);
    applyTheme(next);
    toast(next === "dark" ? "Mode gelap aktif" : "Mode terang aktif", "info", next === "dark" ? "fa-moon" : "fa-sun");
}

/* TOAST */

function toast(message, type = "success", icon) {
    const wrap = $("#toastWrap");
    if (!wrap) return;
    const icons = { success: "fa-circle-check", error: "fa-circle-exclamation", info: "fa-circle-info" };
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `<i class="fa-solid ${icon || icons[type] || icons.info}"></i><span>${escapeHTML(message)}</span>`;
    wrap.appendChild(el);
    while (wrap.children.length > 4) wrap.firstChild.remove();
    setTimeout(() => {
        el.classList.add("leave");
        setTimeout(() => el.remove(), 300);
    }, 2800);
}

/* MODAL */

let lastFocused = null;

function openModal({ title = "", body = "", wide = false }) {
    closeModal();
    lastFocused = document.activeElement;
    const el = document.createElement("div");
    el.className = "modal-backdrop";
    el.id = "modal";
    el.innerHTML = `
        <div class="modal ${wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${escapeHTML(title)}">
            <div class="modal-head">
                <h3>${escapeHTML(title)}</h3>
                <button class="icon-btn" data-close-modal aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="modal-body">${body}</div>
        </div>`;
    document.body.appendChild(el);
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => el.classList.add("show"));
    const focusTarget = $("input, [data-close-modal]", el);
    if (focusTarget) focusTarget.focus();
    return el;
}

function closeModal() {
    const el = $("#modal");
    if (!el) return;
    el.remove();
    document.body.classList.remove("no-scroll");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
}

/* SCROLL REVEAL & COUNTER */

let revealObserver = null;

function initReveal(root = document) {
    const items = $$(".reveal:not(.in)", root);
    if (!("IntersectionObserver" in window)) {
        items.forEach(el => el.classList.add("in"));
        return;
    }
    if (!revealObserver) {
        revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    }
    items.forEach((el, i) => {
        el.style.setProperty("--delay", `${Math.min(i % 8, 7) * 55}ms`);
        revealObserver.observe(el);
    });
}

function animateCounters(root = document) {
    $$("[data-count]", root).forEach(el => {
        const target = Number(el.dataset.count) || 0;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || target === 0) { el.textContent = target; return; }
        const start = performance.now();
        const duration = 900;
        function tick(now) {
            const t = Math.min(1, (now - start) / duration);
            el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });
}

function timeAgo(ts) {
    const diff = Math.max(0, Date.now() - ts) / 1000;
    if (diff < 60) return "Baru saja";
    if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
    return `${Math.floor(diff / 86400)} hari lalu`;
}

/* Speech (audio pembelajaran) */

function speak(text, onEnd) {
    if (!("speechSynthesis" in window)) {
        toast("Browser kamu belum mendukung audio pembaca teks.", "error");
        return false;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "id-ID";
    utter.rate = 0.95;
    utter.onend = utter.onerror = () => onEnd && onEnd();
    window.speechSynthesis.speak(utter);
    return true;
}

function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

const planetsData = [
    { id: "mercury", name: "Merkurius", d: "105px", size: 10, color: "#b7a99a", days: 88, au: "0,39", diameter: "4.879 km", period: "88 hari", fact: "Planet terkecil dan terdekat dari Matahari." },
    { id: "venus", name: "Venus", d: "150px", size: 14, color: "#e9c27a", days: 225, au: "0,72", diameter: "12.104 km", period: "225 hari", fact: "Atmosfernya sangat tebal dan panas." },
    { id: "earth", name: "Bumi", d: "195px", size: 15, color: "#4b8ff5", days: 365, au: "1,00", diameter: "12.742 km", period: "365 hari", fact: "Satu-satunya planet yang diketahui mendukung kehidupan." },
    { id: "mars", name: "Mars", d: "240px", size: 12, color: "#e36c4b", days: 687, au: "1,52", diameter: "6.779 km", period: "687 hari", fact: "Dikenal sebagai Planet Merah." },
    { id: "jupiter", name: "Jupiter", d: "295px", size: 25, color: "#d8a579", days: 4333, au: "5,20", diameter: "139.820 km", period: "11,86 tahun", fact: "Planet terbesar di Tata Surya." },
    { id: "saturn", name: "Saturnus", d: "355px", size: 22, color: "#e6ce91", days: 10759, au: "9,58", diameter: "116.460 km", period: "29,45 tahun", fact: "Memiliki sistem cincin yang paling jelas terlihat." },
    { id: "uranus", name: "Uranus", d: "415px", size: 17, color: "#83d3d5", ring: true, days: 30687, au: "19,2", diameter: "50.724 km", period: "84 tahun", fact: "Berotasi dengan kemiringan sumbu yang sangat besar." },
    { id: "neptune", name: "Neptunus", d: "475px", size: 17, color: "#5277e8", days: 60190, au: "30,1", diameter: "49.244 km", period: "165 tahun", fact: "Planet terjauh dari Matahari." }
];

const glossaryData = [
    { term: "Adaptasi", cat: "IPA", def: "Penyesuaian makhluk hidup terhadap lingkungan." },
    { term: "Atmosfer", cat: "IPA", def: "Lapisan gas yang menyelimuti suatu planet." },
    { term: "Ekosistem", cat: "IPA", def: "Hubungan timbal balik antara makhluk hidup dan lingkungannya." },
    { term: "Energi", cat: "IPA", def: "Kemampuan untuk melakukan usaha atau menyebabkan perubahan." },
    { term: "Fotosintesis", cat: "IPA", def: "Proses tumbuhan membuat makanan dengan bantuan cahaya." },
    { term: "Gaya", cat: "IPA", def: "Tarikan atau dorongan yang dapat mengubah gerak atau bentuk benda." },
    { term: "Gravitasi", cat: "IPA", def: "Gaya tarik antara benda-benda yang memiliki massa." },
    { term: "Habitat", cat: "IPA", def: "Tempat hidup alami suatu organisme." },
    { term: "Interaksi sosial", cat: "IPS", def: "Hubungan timbal balik antara individu atau kelompok." },
    { term: "Konsumsi", cat: "IPS", def: "Kegiatan menggunakan barang atau jasa untuk memenuhi kebutuhan." },
    { term: "Peta", cat: "IPS", def: "Gambaran permukaan bumi pada bidang datar dengan skala tertentu." },
    { term: "Produksi", cat: "IPS", def: "Kegiatan menghasilkan atau menambah nilai guna barang dan jasa." },
    { term: "Distribusi", cat: "IPS", def: "Kegiatan menyalurkan barang atau jasa dari produsen ke konsumen." },
    { term: "Sumber daya alam", cat: "IPS", def: "Segala sesuatu dari alam yang dapat dimanfaatkan untuk memenuhi kebutuhan." },
    { term: "Urbanisasi", cat: "IPS", def: "Perpindahan penduduk dari desa ke kota." }
];

const encyclopediaData = [
    { title: "Candi Borobudur", type: "Tempat", subject: "IPS", icon: "fa-landmark", text: "Candi Buddha di Magelang, Jawa Tengah, dibangun sekitar abad ke-8 dan ke-9." },
    { title: "Komodo", type: "Hewan", subject: "IPA", icon: "fa-dragon", text: "Kadal terbesar di dunia yang hidup alami di beberapa pulau di Nusa Tenggara Timur." },
    { title: "Ki Hajar Dewantara", type: "Tokoh", subject: "IPS", icon: "fa-person", text: "Tokoh pendidikan Indonesia yang dikenal dengan semboyan Tut Wuri Handayani." },
    { title: "Rafflesia arnoldii", type: "Tumbuhan", subject: "IPA", icon: "fa-seedling", text: "Tumbuhan parasit yang terkenal memiliki bunga berukuran sangat besar." },
    { title: "R.A. Kartini", type: "Tokoh", subject: "IPS", icon: "fa-person-dress", text: "Tokoh emansipasi perempuan Indonesia yang memperjuangkan akses pendidikan." },
    { title: "Gunung Merapi", type: "Fenomena alam", subject: "IPA", icon: "fa-mountain", text: "Gunung api aktif di perbatasan Jawa Tengah dan Daerah Istimewa Yogyakarta." },
    { title: "Sumpah Pemuda", type: "Peristiwa", subject: "IPS", icon: "fa-people-group", text: "Ikrar persatuan pemuda yang disampaikan pada 28 Oktober 1928." },
    { title: "Terumbu karang", type: "Ekosistem", subject: "IPA", icon: "fa-water", text: "Ekosistem laut yang menjadi habitat bagi beragam organisme." }
];

const learningTools = [
    { id: "geo", name: "GeoSmart", category: "IPS", subject: "Geografi", icon: "fa-earth-asia", color: "purple", description: "Kenali wilayah, pulau, dan kondisi geografis Indonesia." },
    { id: "history", name: "History Timeline", category: "IPS", subject: "Sejarah", icon: "fa-landmark", color: "orange", description: "Jelajahi peristiwa penting dalam sejarah Indonesia." },
    { id: "economy", name: "EcoCalculator", category: "IPS", subject: "Ekonomi", icon: "fa-calculator", color: "green", description: "Hitung keuntungan, kerugian, dan persentase usaha." },
    { id: "social", name: "Social Quiz", category: "IPS", subject: "Sosiologi", icon: "fa-people-group", color: "purple", description: "Pelajari interaksi dan kehidupan sosial masyarakat." },
    { id: "physics", name: "Physics Calculator", category: "IPA", subject: "Fisika", icon: "fa-atom", color: "orange", description: "Hitung kecepatan dan gaya menggunakan rumus fisika." },
    { id: "biology", name: "BioLearn", category: "IPA", subject: "Biologi", icon: "fa-dna", color: "green", description: "Pelajari organ tubuh dan fungsinya." },
    { id: "chemistry", name: "ChemLab", category: "IPA", subject: "Kimia", icon: "fa-flask", color: "purple", description: "Kenali unsur dan nomor atomnya." },
    { id: "environment", name: "EcoCheck", category: "IPA", subject: "Lingkungan", icon: "fa-leaf", color: "green", description: "Bangun kebiasaan sederhana untuk menjaga lingkungan." },
    { id: "calc", name: "Kalkulator", category: "IPA", subject: "Matematika", icon: "fa-calculator", color: "purple", description: "Kalkulator dasar dengan riwayat perhitungan." },
    { id: "units", name: "Konversi Satuan", category: "IPA", subject: "Matematika", icon: "fa-ruler-combined", color: "orange", description: "Konversi panjang, massa, waktu, kecepatan, dan suhu." },
    { id: "map", name: "Peta Indonesia", category: "IPS", subject: "Geografi", icon: "fa-map-location-dot", color: "green", description: "Pilih pulau untuk melihat informasi geografis." },
    { id: "solar", name: "Tata Surya", category: "IPA", subject: "Astronomi", icon: "fa-sun", color: "orange", description: "Jelajahi planet dan karakteristiknya." },
    { id: "glossary", name: "Kamus Istilah", category: "IPS", subject: "IPS & IPA", icon: "fa-book-open", color: "purple", description: "Cari istilah penting dari berbagai materi." },
    { id: "encyclopedia", name: "Ensiklopedia Mini", category: "IPS", subject: "IPS & IPA", icon: "fa-book-atlas", color: "green", description: "Baca fakta singkat tentang tokoh, tempat, dan fenomena." },
    { id: "ecosystem", name: "Simulasi Ekosistem", category: "IPA", subject: "Biologi", icon: "fa-seedling", color: "green", description: "Amati perubahan populasi dalam rantai makanan." }
];

const quizQuestions = [
    { category: "IPS", question: "Apa nama organisasi yang berdiri pada 20 Mei 1908?", options: ["Budi Utomo", "Sarekat Islam", "PETA", "VOC"], answer: 0, explanation: "Budi Utomo berdiri pada 20 Mei 1908." },
    { category: "IPS", question: "Kegiatan menghasilkan barang atau jasa disebut?", options: ["Konsumsi", "Distribusi", "Produksi", "Investasi"], answer: 2, explanation: "Produksi adalah kegiatan menghasilkan barang atau jasa." },
    { category: "IPA", question: "Apa satuan SI untuk gaya?", options: ["Joule", "Newton", "Watt", "Meter"], answer: 1, explanation: "Satuan gaya dalam SI adalah Newton (N)." },
    { category: "IPA", question: "Organ yang berfungsi memompa darah adalah?", options: ["Paru-paru", "Ginjal", "Jantung", "Hati"], answer: 2, explanation: "Jantung berfungsi memompa darah ke seluruh tubuh." },
    { category: "IPS", question: "Sumpah Pemuda diperingati setiap tanggal?", options: ["20 Mei", "1 Juni", "17 Agustus", "28 Oktober"], answer: 3, explanation: "Sumpah Pemuda diikrarkan pada 28 Oktober 1928." },
    { category: "IPA", question: "Proses tumbuhan membuat makanan dengan bantuan cahaya disebut?", options: ["Respirasi", "Fotosintesis", "Evaporasi", "Adaptasi"], answer: 1, explanation: "Fotosintesis menggunakan cahaya untuk membantu tumbuhan membuat makanan." },
    { category: "IPS", question: "Kegiatan menyalurkan barang dari produsen ke konsumen disebut?", options: ["Produksi", "Konsumsi", "Distribusi", "Investasi"], answer: 2, explanation: "Distribusi adalah kegiatan menyalurkan barang atau jasa." },
    { category: "IPA", question: "Planet terbesar di Tata Surya adalah?", options: ["Bumi", "Mars", "Saturnus", "Jupiter"], answer: 3, explanation: "Jupiter adalah planet terbesar di Tata Surya." }
];

const flashcardsData = [
    { category: "IPS", question: "Apa itu interaksi sosial?", answer: "Hubungan timbal balik antara individu atau kelompok." },
    { category: "IPS", question: "Apa yang dimaksud produksi?", answer: "Kegiatan menghasilkan atau menambah nilai guna barang dan jasa." },
    { category: "IPS", question: "Kapan Sumpah Pemuda diikrarkan?", answer: "28 Oktober 1928." },
    { category: "IPA", question: "Apa satuan SI untuk gaya?", answer: "Newton (N)." },
    { category: "IPA", question: "Apa fungsi utama jantung?", answer: "Memompa darah ke seluruh tubuh." },
    { category: "IPA", question: "Apa itu ekosistem?", answer: "Hubungan timbal balik antara makhluk hidup dan lingkungannya." },
    { category: "IPA", question: "Planet terbesar di Tata Surya?", answer: "Jupiter." }
];

const mediaData = [
    { title: "Mengenal Kepulauan Indonesia", subject: "IPS · Geografi", icon: "fa-earth-asia", text: "Indonesia adalah negara kepulauan yang terletak di antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik." },
    { title: "Perjalanan Sejarah Kemerdekaan", subject: "IPS · Sejarah", icon: "fa-landmark", text: "Perjuangan kemerdekaan Indonesia melibatkan berbagai peristiwa penting, termasuk Sumpah Pemuda dan Proklamasi 17 Agustus 1945." },
    { title: "Sistem Tata Surya", subject: "IPA · Astronomi", icon: "fa-sun", text: "Tata Surya terdiri atas Matahari sebagai pusat dan delapan planet yang mengorbitnya." },
    { title: "Rantai Makanan", subject: "IPA · Biologi", icon: "fa-seedling", text: "Energi berpindah melalui rantai makanan dari produsen ke konsumen dan pengurai." }
];
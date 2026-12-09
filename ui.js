const pageContent = $("#pageContent");
const breadcrumbTitle = $("#breadcrumbTitle");
const sidebar = $("#sidebar");
const sidebarBackdrop = $("#sidebarBackdrop");
const globalSearch = $("#globalSearch");
const searchResults = $("#searchResults");
const loaderStartedAt = performance.now();
let loaderDismissScheduled = false;
const minimumLoaderDuration = 2000;

const routeTitles = {
    home: "Beranda",
    dashboard: "Dashboard",
    belajar: "Kategori Belajar",
    ips: "Ilmu Sosial (IPS)",
    ipa: "Ilmu Alam (IPA)",
    tools: "Semua Tools",
    media: "Media Belajar",
    quiz: "Latihan Kuis",
    flashcard: "Flashcard",
    bookmarks: "Favorit",
    progress: "Progres Belajar"
};

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let flashcardIndex = 0;
let flashcardRevealed = false;
let favorites = store.get("edusmart_favorites", []);
let progress = store.get("edusmart_progress", { completed: 0, bestScore: 0 });

if (!Array.isArray(favorites)) favorites = [];
if (!progress || typeof progress !== "object") progress = { completed: 0, bestScore: 0 };

function saveProgress() {
    store.set("edusmart_progress", progress);
}

function dismissLoader() {
    if (loaderDismissScheduled) return;
    loaderDismissScheduled = true;
    const remaining = Math.max(0, minimumLoaderDuration - (performance.now() - loaderStartedAt));
    window.setTimeout(() => $("#loader").classList.add("loaded"), remaining);
}

function toolCard(tool) {
    const saved = favorites.includes(tool.id);
    return `
        <article class="tool-card reveal">
            <div class="tool-card-top">
                <span class="tool-icon ${escapeHTML(tool.color)}"><i class="fa-solid ${escapeHTML(tool.icon)}"></i></span>
                <button class="icon-btn favorite-btn ${saved ? "saved" : ""}" data-favorite="${escapeHTML(tool.id)}"
                    aria-label="${saved ? "Hapus dari" : "Tambahkan ke"} favorit" aria-pressed="${saved}">
                    <i class="fa-${saved ? "solid" : "regular"} fa-star"></i>
                </button>
            </div>
            <h3>${escapeHTML(tool.name)}</h3>
            <p>${escapeHTML(tool.description)}</p>
            <span class="tool-tag">${escapeHTML(tool.category)} · ${escapeHTML(tool.subject)}</span>
            <a class="btn btn-primary tool-open" href="#/tool/${encodeURIComponent(tool.id)}">
                Buka tool <i class="fa-solid fa-arrow-right"></i>
            </a>
        </article>`;
}

function renderCards(items) {
    return items.length
        ? `<div class="tools-grid">${items.map(toolCard).join("")}</div>`
        : `<div class="empty-state"><i class="fa-regular fa-folder-open"></i><p>Belum ada materi di bagian ini.</p></div>`;
}

function renderHome() {
    pageContent.innerHTML = `
        <section class="home-hero">
            <div class="home-hero-copy">
                <span class="eyebrow"><i class="fa-solid fa-sparkles"></i> Belajar jadi lebih seru</span>
                <h1>Jelajahi ilmu, <span class="grad-text">kembangkan potensimu.</span></h1>
                <p>Temukan materi IPS dan IPA, mini tools interaktif, serta latihan untuk mengukur pemahamanmu.</p>
                <div class="hero-actions">
                    <a class="btn btn-primary" href="#/belajar">Mulai belajar <i class="fa-solid fa-arrow-right"></i></a>
                    <a class="btn btn-soft" href="#/quiz">Coba kuis</a>
                </div>
            </div>
            <div class="home-hero-art" aria-hidden="true"><i class="fa-solid fa-graduation-cap"></i><span>Belajar</span></div>
        </section>
        <section class="welcome-section">
            <h2>Mulai dari sini</h2>
            <p>Pilih bidang yang ingin kamu pelajari hari ini.</p>
        </section>
        <div class="category-grid">
            <a class="category-card ips-card" href="#/ips"><i class="fa-solid fa-earth-asia"></i><span><strong>Ilmu Sosial</strong><small>Geografi, sejarah, dan ekonomi</small></span><i class="fa-solid fa-arrow-right"></i></a>
            <a class="category-card ipa-card" href="#/ipa"><i class="fa-solid fa-flask"></i><span><strong>Ilmu Alam</strong><small>Fisika, biologi, dan lingkungan</small></span><i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="section-heading"><div><h2>Tools pilihan</h2><p>Belajar dengan mencoba langsung.</p></div><a href="#/tools">Lihat semua <i class="fa-solid fa-arrow-right"></i></a></div>
        ${renderCards(learningTools.slice(0, 4))}
        <section class="home-quiz-banner">
            <img class="home-quiz-illustration" src="quiz-banner.svg" alt="">
            <div class="home-quiz-banner-copy"><span class="eyebrow">Latihan singkat</span><h2>Siap menguji pemahamanmu?</h2><p>Jawab pertanyaan IPS dan IPA, lalu lihat hasil belajarmu.</p>
                <a class="btn btn-light" href="#/quiz">Mulai kuis <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </section>`;
}

function renderDashboard() {
    const ipsCount = learningTools.filter(item => item.category === "IPS").length;
    const ipaCount = learningTools.filter(item => item.category === "IPA").length;
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Ringkasan belajarmu</span><h1>Dashboard</h1><p>Lihat materi dan progres belajarmu di EduSmart.</p></div>
        <div class="stats-grid">
            <article class="stat-card"><span class="stat-icon purple"><i class="fa-solid fa-table-cells-large"></i></span><h2>${learningTools.length}</h2><p>Mini tools</p></article>
            <article class="stat-card"><span class="stat-icon green"><i class="fa-solid fa-earth-asia"></i></span><h2>${ipsCount}</h2><p>Tools IPS</p></article>
            <article class="stat-card"><span class="stat-icon orange"><i class="fa-solid fa-flask"></i></span><h2>${ipaCount}</h2><p>Tools IPA</p></article>
            <article class="stat-card"><span class="stat-icon blue"><i class="fa-solid fa-circle-check"></i></span><h2>${Number(progress.completed) || 0}</h2><p>Kuis diselesaikan</p></article>
        </div>
        <div class="dashboard-columns">
            <section class="dashboard-panel"><div class="section-heading"><div><h2>Lanjutkan belajar</h2><p>Tools populer untuk mulai eksplorasi.</p></div></div>${renderCards(learningTools.slice(0, 3))}</section>
            <aside class="dashboard-panel progress-summary"><span class="stat-icon purple"><i class="fa-solid fa-trophy"></i></span><h2>Skor terbaik</h2><p class="summary-score">${Number(progress.bestScore) || 0}<small> / ${quizQuestions.length}</small></p><a class="btn btn-soft" href="#/progress">Lihat progres</a></aside>
        </div>`;
}

function renderLearning() {
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Materi dan aktivitas</span><h1>Kategori Belajar</h1><p>Pilih bidang pelajaran atau jelajahi semua tools.</p></div>
        <div class="category-grid">
            <a class="category-card ips-card" href="#/ips"><i class="fa-solid fa-earth-asia"></i><span><strong>Ilmu Sosial (IPS)</strong><small>Geografi, sejarah, ekonomi, dan kehidupan sosial</small></span><i class="fa-solid fa-arrow-right"></i></a>
            <a class="category-card ipa-card" href="#/ipa"><i class="fa-solid fa-flask"></i><span><strong>Ilmu Alam (IPA)</strong><small>Fisika, biologi, kimia, dan lingkungan</small></span><i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="section-heading"><div><h2>Semua mini tools</h2><p>Gunakan simulasi dan kalkulator interaktif.</p></div></div>
        ${renderCards(learningTools)}`;
}

function renderToolList(category = "all") {
    const list = category === "all" ? learningTools : learningTools.filter(item => item.category === category);
    const title = category === "all" ? "Semua Tools" : `Tools ${category}`;
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Eksplorasi</span><h1>${title}</h1><p>Pilih mini tool yang ingin kamu gunakan.</p></div>
        <div class="filter-bar"><label class="search-input-wrap"><i class="fa-solid fa-magnifying-glass"></i><input id="toolListSearch" type="search" placeholder="Cari nama tool atau materi..." aria-label="Cari mini tool"></label>
            <select class="filter-select" id="toolListCategory" aria-label="Filter kategori"><option value="all">Semua kategori</option><option value="IPS">IPS</option><option value="IPA">IPA</option></select></div>
        <div id="toolListResults">${renderCards(list)}</div>`;
    const search = $("#toolListSearch");
    const select = $("#toolListCategory");
    if (category !== "all") select.value = category;
    function update() {
        const query = search.value.trim().toLowerCase();
        const filtered = learningTools.filter(item =>
            (select.value === "all" || item.category === select.value) &&
            `${item.name} ${item.description} ${item.subject}`.toLowerCase().includes(query));
        $("#toolListResults").innerHTML = renderCards(filtered);
        initReveal($("#toolListResults"));
    }
    search.addEventListener("input", update);
    select.addEventListener("change", update);
}

function renderMedia() {
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Dengarkan dan pahami</span><h1>Media Belajar</h1><p>Narasi singkat yang dapat dibacakan oleh browser.</p></div>
        <div class="media-grid">${mediaData.map((item, index) => `
            <article class="media-card reveal"><span class="media-icon"><i class="fa-solid ${escapeHTML(item.icon)}"></i></span>
                <span class="tool-tag">${escapeHTML(item.subject)}</span><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.text)}</p>
                <button class="btn btn-soft" data-media-index="${index}"><i class="fa-solid fa-volume-high"></i> Dengarkan</button>
            </article>`).join("")}</div>`;
}

function renderQuiz() {
    const question = quizQuestions[quizIndex];
    if (!question) {
        finishQuiz();
        return;
    }
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Latihan interaktif</span><h1>Latihan Kuis</h1><p>Jawab ${quizQuestions.length} pertanyaan IPS dan IPA.</p></div>
        <section class="quiz-panel">
            <div class="quiz-meta"><span class="tool-tag">${escapeHTML(question.category)}</span><span>Soal ${quizIndex + 1} dari ${quizQuestions.length}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${(quizIndex / quizQuestions.length) * 100}%"></div></div>
            <h2>${escapeHTML(question.question)}</h2>
            <div class="quiz-options">${question.options.map((option, index) => `
                <button class="quiz-option ${quizAnswered && index === question.answer ? "correct" : ""}" data-quiz-answer="${index}" ${quizAnswered ? "disabled" : ""}>
                    <span>${String.fromCharCode(65 + index)}</span>${escapeHTML(option)}${quizAnswered && index === question.answer ? '<i class="fa-solid fa-check"></i>' : ""}
                </button>`).join("")}</div>
            <div class="quiz-feedback ${quizAnswered ? "show" : ""}" aria-live="polite">${quizAnswered ? escapeHTML(question.explanation) : ""}</div>
            <div class="quiz-actions">${quizAnswered
                ? `<button class="btn btn-primary" data-quiz-next>${quizIndex === quizQuestions.length - 1 ? "Lihat hasil" : "Soal berikutnya"} <i class="fa-solid fa-arrow-right"></i></button>`
                : `<span class="muted">Pilih satu jawaban.</span>`}</div>
        </section>`;
}

function answerQuiz(index) {
    if (quizAnswered) return;
    const question = quizQuestions[quizIndex];
    if (!question || index < 0 || index >= question.options.length) return;
    quizAnswered = true;
    if (index === question.answer) quizScore++;
    renderQuiz();
}

function finishQuiz() {
    progress.completed = (Number(progress.completed) || 0) + 1;
    progress.bestScore = Math.max(Number(progress.bestScore) || 0, quizScore);
    saveProgress();
    const score = quizScore;
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    pageContent.innerHTML = `
        <section class="quiz-result"><img class="quiz-result-art" src="quiz-result-celebration.svg" alt=""><span class="eyebrow">Kuis selesai</span>
            <h1>Hasil belajarmu</h1><p class="result-percent">${Math.round((score / quizQuestions.length) * 100)}%</p>
            <p>Jawaban benar <strong>${score} dari ${quizQuestions.length}</strong></p><p>Skor terbaik: ${progress.bestScore} dari ${quizQuestions.length}</p>
            <div class="hero-actions"><button class="btn btn-primary" data-quiz-restart>Ulangi kuis</button><a class="btn btn-soft" href="#/progress">Lihat progres</a></div>
        </section>`;
    toast("Kuis selesai. Progres belajarmu tersimpan.");
}

function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    renderQuiz();
}

function renderFlashcard() {
    const card = flashcardsData[flashcardIndex];
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Ulangi materi</span><h1>Flashcard</h1><p>Ingat jawaban sebelum membalik kartu.</p></div>
        <section class="flashcard-panel"><span class="tool-tag">${escapeHTML(card.category)}</span><p class="flashcard-count">Kartu ${flashcardIndex + 1} dari ${flashcardsData.length}</p>
            <button class="flashcard ${flashcardRevealed ? "revealed" : ""}" data-flash-reveal aria-label="Balik kartu">
                <span>${flashcardRevealed ? "Jawaban" : "Pertanyaan"}</span><strong>${escapeHTML(flashcardRevealed ? card.answer : card.question)}</strong>
                <small><i class="fa-solid fa-rotate"></i> Klik untuk membalik</small>
            </button>
            <div class="hero-actions"><button class="btn btn-soft" data-flash-prev ${flashcardIndex === 0 ? "disabled" : ""}><i class="fa-solid fa-arrow-left"></i> Sebelumnya</button>
                <button class="btn btn-primary" data-flash-next>Kartu berikutnya <i class="fa-solid fa-arrow-right"></i></button></div>
        </section>`;
}

function renderBookmarks() {
    const saved = learningTools.filter(item => favorites.includes(item.id));
    pageContent.innerHTML = `<div class="welcome-section"><span class="eyebrow">Koleksi pribadimu</span><h1>Favorit</h1><p>Tool yang kamu simpan untuk dibuka lagi.</p></div>${renderCards(saved)}`;
}

function renderProgress() {
    const best = Number(progress.bestScore) || 0;
    pageContent.innerHTML = `
        <div class="welcome-section"><span class="eyebrow">Perkembangan belajarmu</span><h1>Progres Belajar</h1><p>Catatan hasil latihan tersimpan di browser ini.</p></div>
        <div class="stats-grid">
            <article class="stat-card"><span class="stat-icon purple"><i class="fa-solid fa-book-open"></i></span><h2>${Number(progress.completed) || 0}</h2><p>Kuis diselesaikan</p></article>
            <article class="stat-card"><span class="stat-icon green"><i class="fa-solid fa-trophy"></i></span><h2>${best}/${quizQuestions.length}</h2><p>Skor terbaik</p></article>
            <article class="stat-card"><span class="stat-icon orange"><i class="fa-solid fa-star"></i></span><h2>${favorites.length}</h2><p>Tool favorit</p></article>
        </div>
        <section class="dashboard-panel"><h2>Terus berlatih</h2><p>Ulangi kuis untuk meningkatkan skor terbaikmu.</p><a class="btn btn-primary" href="#/quiz">Mulai latihan <i class="fa-solid fa-arrow-right"></i></a></section>`;
}

function renderTool(id) {
    const tool = learningTools.find(item => item.id === id);
    if (!tool) {
        pageContent.innerHTML = `<div class="empty-state"><h1>Tool tidak ditemukan</h1><a class="btn btn-primary" href="#/tools">Kembali ke tools</a></div>`;
        return;
    }
    pageContent.innerHTML = `
        <a class="back-link" href="#/tools"><i class="fa-solid fa-arrow-left"></i> Semua tools</a>
        <div class="welcome-section"><span class="eyebrow">${escapeHTML(tool.category)} · ${escapeHTML(tool.subject)}</span><h1>${escapeHTML(tool.name)}</h1><p>${escapeHTML(tool.description)}</p></div>
        <section class="tool-detail">${getToolHTML(id)}</section>`;
    initTool(id);
}

function currentRoute() {
    const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    return parts.length ? parts : ["home"];
}

function renderRoute() {
    runToolCleanups();
    stopSpeech();
    closeModal();
    closeSidebar();
    searchResults.classList.remove("show");

    const [route, id] = currentRoute();
    const content = {
        home: renderHome,
        dashboard: renderDashboard,
        belajar: renderLearning,
        ips: () => renderToolList("IPS"),
        ipa: () => renderToolList("IPA"),
        tools: () => renderToolList("all"),
        media: renderMedia,
        quiz: startQuiz,
        flashcard: renderFlashcard,
        bookmarks: renderBookmarks,
        progress: renderProgress
    };

    if (route === "tool") {
        breadcrumbTitle.textContent = learningTools.find(item => item.id === id)?.name || "Tool";
        renderTool(id);
    } else {
        breadcrumbTitle.textContent = routeTitles[route] || "Beranda";
        (content[route] || renderHome)();
    }

    const activeRoute = route === "tool" ? "tools" : route;
    $$("[data-route]").forEach(link => {
        const active = link.dataset.route === activeRoute;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });

    initReveal(pageContent);
    animateCounters(pageContent);
    pageContent.focus({ preventScroll: true });
    dismissLoader();
    window.scrollTo(0, 0);
}

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("show");
    $("#menuToggle").setAttribute("aria-expanded", "false");
}

function toggleFavorite(id) {
    favorites = favorites.includes(id)
        ? favorites.filter(item => item !== id)
        : [...favorites, id];
    store.set("edusmart_favorites", favorites);
    toast(favorites.includes(id) ? "Tool ditambahkan ke favorit." : "Tool dihapus dari favorit.", "info");
    renderRoute();
}

function renderSearch() {
    const query = globalSearch.value.trim().toLowerCase();
    if (!query) {
        searchResults.classList.remove("show");
        searchResults.innerHTML = "";
        return;
    }
    const matches = learningTools.filter(item =>
        `${item.name} ${item.description} ${item.subject} ${item.category}`.toLowerCase().includes(query)).slice(0, 6);
    searchResults.innerHTML = matches.length
        ? matches.map(item => `<a role="option" href="#/tool/${encodeURIComponent(item.id)}"><i class="fa-solid ${escapeHTML(item.icon)}"></i><span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.category)} · ${escapeHTML(item.subject)}</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join("")
        : `<p class="search-empty">Tidak ada materi atau tool yang cocok.</p>`;
    searchResults.classList.add("show");
}

function showProfile() {
    const name = store.get("edusmart_profile_name", "Pelajar EduSmart");
    openModal({
        title: "Profil belajar",
        body: `<form id="profileForm"><label for="profileName">Nama tampilan</label><input class="form-input" id="profileName" maxlength="40" value="${escapeHTML(name)}"><p class="muted">Nama ini hanya disimpan di browser ini.</p><button class="btn btn-primary" type="submit">Simpan profil</button></form>`
    });
}

function handlePageClick(event) {
    const favoriteButton = event.target.closest("[data-favorite]");
    if (favoriteButton) {
        event.preventDefault();
        toggleFavorite(favoriteButton.dataset.favorite);
        return;
    }

    const answerButton = event.target.closest("[data-quiz-answer]");
    if (answerButton) {
        answerQuiz(Number(answerButton.dataset.quizAnswer));
        return;
    }
    if (event.target.closest("[data-quiz-next]")) {
        quizIndex++;
        quizAnswered = false;
        renderQuiz();
        return;
    }
    if (event.target.closest("[data-quiz-restart]")) {
        startQuiz();
        return;
    }

    if (event.target.closest("[data-flash-reveal]")) {
        flashcardRevealed = !flashcardRevealed;
        renderFlashcard();
        return;
    }
    if (event.target.closest("[data-flash-next]")) {
        flashcardIndex = (flashcardIndex + 1) % flashcardsData.length;
        flashcardRevealed = false;
        renderFlashcard();
        return;
    }
    if (event.target.closest("[data-flash-prev]") && flashcardIndex > 0) {
        flashcardIndex--;
        flashcardRevealed = false;
        renderFlashcard();
        return;
    }

    const mediaButton = event.target.closest("[data-media-index]");
    if (mediaButton) {
        const media = mediaData[Number(mediaButton.dataset.mediaIndex)];
        if (media) speak(`${media.title}. ${media.text}`);
        return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (actionButton && ["economy", "physics", "force"].includes(actionButton.dataset.action)) {
        calculateTool(actionButton.dataset.action);
    }
}

function handleDocumentClick(event) {
    const menuButton = event.target.closest("#menuToggle, [data-open-menu]");
    if (menuButton) {
        const open = !sidebar.classList.contains("open");
        sidebar.classList.toggle("open", open);
        sidebarBackdrop.classList.toggle("show", open);
        $("#menuToggle").setAttribute("aria-expanded", String(open));
    }
    if (event.target.closest("#sidebarBackdrop")) closeSidebar();

    const dropdownButton = event.target.closest("[data-dropdown]");
    if (dropdownButton) {
        const dropdown = dropdownButton.closest(".dropdown");
        const open = dropdown.classList.toggle("open");
        dropdownButton.setAttribute("aria-expanded", String(open));
        if (open) $("#notifBadge").classList.remove("show");
    } else if (!event.target.closest(".dropdown")) {
        $$(".dropdown.open").forEach(dropdown => {
            dropdown.classList.remove("open");
            $("[data-dropdown]", dropdown).setAttribute("aria-expanded", "false");
        });
    }

    if (event.target.closest("#profileBtn")) showProfile();
    if (event.target.closest("[data-close-modal]") || event.target.id === "modal") closeModal();
}

function handleFormSubmit(event) {
    if (event.target.id !== "profileForm") return;
    event.preventDefault();
    const name = $("#profileName").value.trim();
    if (!name) {
        toast("Masukkan nama tampilan terlebih dahulu.", "error");
        return;
    }
    store.set("edusmart_profile_name", name);
    $("#avatarText").textContent = name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
    closeModal();
    toast("Profil berhasil disimpan.");
}

function initApplication() {
    $("#currentDate").textContent = new Date().toLocaleDateString("id-ID", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
    const name = store.get("edusmart_profile_name", "Pelajar EduSmart");
    $("#avatarText").textContent = name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();

    $("#themeToggle").addEventListener("click", toggleTheme);
    globalSearch.addEventListener("input", renderSearch);
    globalSearch.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            const first = $("a[role='option']", searchResults);
            if (first) window.location.hash = first.getAttribute("href").slice(1);
        }
        if (event.key === "Escape") {
            globalSearch.value = "";
            renderSearch();
        }
    });
    pageContent.addEventListener("click", handlePageClick);
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("submit", handleFormSubmit);
    document.addEventListener("keydown", event => {
        if (event.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
            event.preventDefault();
            globalSearch.focus();
        }
        if (event.key === "Escape") closeModal();
    });
    window.addEventListener("hashchange", renderRoute);
    window.addEventListener("scroll", () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
        $("#topProgress").style.width = `${percent}%`;
    }, { passive: true });

    const notifications = [
        "Selamat datang di EduSmart!",
        "Coba kuis untuk melihat progres belajarmu.",
        "Simpan mini tools favorit dengan ikon bintang."
    ];
    $("#notifList").innerHTML = notifications.map(item => `<li><i class="fa-solid fa-circle-info"></i>${escapeHTML(item)}</li>`).join("");
    $("#notifBadge").classList.add("show");

    if (!window.location.hash) window.history.replaceState(null, "", "#/home");
    renderRoute();
}

initApplication();

/* EduSmart - isi dan logika setiap mini tools */

const toolCleanups = [];
let toolPrefill = {};

function runToolCleanups() {
    while (toolCleanups.length) {
        try { toolCleanups.pop()(); } catch (error) { /* abaikan */ }
    }
}

const chemElements = [
    { s: "H", n: "Hidrogen", z: 1, m: "1,008", info: "Unsur paling ringan dan paling melimpah di alam semesta." },
    { s: "He", n: "Helium", z: 2, m: "4,003", info: "Gas mulia yang sangat stabil, sering dipakai untuk mengisi balon." },
    { s: "C", n: "Karbon", z: 6, m: "12,011", info: "Dasar semua senyawa organik dan makhluk hidup." },
    { s: "N", n: "Nitrogen", z: 7, m: "14,007", info: "Penyusun sekitar 78% atmosfer Bumi." },
    { s: "O", n: "Oksigen", z: 8, m: "15,999", info: "Dibutuhkan makhluk hidup untuk respirasi." },
    { s: "Na", n: "Natrium", z: 11, m: "22,990", info: "Logam yang sangat reaktif; bersama klorin membentuk garam dapur." },
    { s: "Mg", n: "Magnesium", z: 12, m: "24,305", info: "Menjadi pusat molekul klorofil pada tumbuhan." },
    { s: "Cl", n: "Klorin", z: 17, m: "35,45", info: "Gas halogen yang digunakan sebagai desinfektan." },
    { s: "Ca", n: "Kalsium", z: 20, m: "40,078", info: "Penting untuk pembentukan tulang dan gigi." },
    { s: "Fe", n: "Besi", z: 26, m: "55,845", info: "Logam yang dapat berkarat dan sering dipakai untuk konstruksi." },
    { s: "Ag", n: "Perak", z: 47, m: "107,87", info: "Logam penghantar listrik yang sangat baik." },
    { s: "Au", n: "Emas", z: 79, m: "196,97", info: "Logam mulia yang tidak mudah berkarat." }
];

const historyEvents = [
    { y: "1602", t: "Berdirinya VOC", d: "Perusahaan dagang Belanda (VOC) berdiri dan mulai menguasai perdagangan rempah di Nusantara." },
    { y: "1908", t: "Berdirinya organisasi Budi Utomo", d: "Berdiri pada 20 Mei 1908 dan dianggap sebagai awal Kebangkitan Nasional." },
    { y: "1928", t: "Peristiwa Sumpah Pemuda", d: "Pada 28 Oktober 1928 pemuda mengikrarkan satu tanah air, satu bangsa, dan satu bahasa persatuan." },
    { y: "1945", t: "Proklamasi Kemerdekaan Indonesia", d: "Soekarno dan Hatta membacakan proklamasi pada 17 Agustus 1945." },
    { y: "1949", t: "Pengakuan kedaulatan Indonesia oleh Belanda", d: "Belanda mengakui kedaulatan Indonesia pada akhir 1949 setelah Konferensi Meja Bundar." },
    { y: "1955", t: "Konferensi Asia-Afrika", d: "Diselenggarakan di Bandung pada April 1955 dan dihadiri para pemimpin negara Asia dan Afrika." },
    { y: "1998", t: "Era Reformasi dimulai", d: "Perubahan besar dalam pemerintahan dan politik Indonesia dimulai pada tahun 1998." }
];

const islandsData = {
    sumatra: { name: "Sumatra", zone: "WIB (UTC+7)", info: "Pulau besar di barat Indonesia dengan rangkaian Bukit Barisan dan banyak gunung api. Termasuk salah satu pulau terbesar di dunia." },
    jawa: { name: "Jawa", zone: "WIB (UTC+7)", info: "Pulau dengan penduduk terpadat di Indonesia dan pusat pemerintahan serta ekonomi nasional." },
    kalimantan: { name: "Kalimantan", zone: "WIB dan WITA", info: "Bagian Indonesia dari Pulau Borneo, salah satu pulau terbesar di dunia dengan hutan hujan tropis luas." },
    sulawesi: { name: "Sulawesi", zone: "WITA (UTC+8)", info: "Pulau berbentuk huruf K yang memiliki flora dan fauna endemik, seperti anoa dan babirusa." },
    nusatenggara: { name: "Bali dan Nusa Tenggara", zone: "WITA (UTC+8)", info: "Rangkaian pulau di selatan, termasuk Bali, Lombok, Flores, dan habitat komodo." },
    maluku: { name: "Maluku", zone: "WIT (UTC+9)", info: "Dikenal sebagai Kepulauan Rempah karena cengkih dan pala dahulu menjadi komoditas dunia." },
    papua: { name: "Papua", zone: "WIT (UTC+9)", info: "Bagian Indonesia dari Pulau Nugini, pulau terbesar kedua di dunia, dengan pegunungan tinggi dan hutan luas." }
};

const unitData = {
    "Panjang": { base: { "km": 1000, "m": 1, "cm": 0.01, "mm": 0.001, "mil": 1609.344, "inci": 0.0254, "kaki": 0.3048 } },
    "Massa": { base: { "ton": 1000, "kg": 1, "g": 0.001, "mg": 0.000001, "pon": 0.45359237 } },
    "Waktu": { base: { "minggu": 604800, "hari": 86400, "jam": 3600, "menit": 60, "detik": 1 } },
    "Kecepatan": { base: { "m/s": 1, "km/jam": 1 / 3.6, "mil/jam": 0.44704, "knot": 0.514444 } },
    "Suhu": { temp: ["°C", "°F", "K"] }
};

function getToolHTML(id) {
    const pages = {

        geo: `
            <h2><i class="fa-solid fa-earth-asia"></i> GeoSmart</h2>
            <p>Pelajari informasi dasar geografi Indonesia.</p>
            <ul class="content-list">
                <li>Indonesia merupakan negara kepulauan.</li>
                <li>Indonesia terletak di antara Benua Asia dan Australia.</li>
                <li>Indonesia berada di antara Samudra Hindia dan Pasifik.</li>
                <li>Indonesia memiliki tiga zona waktu: WIB, WITA, dan WIT.</li>
                <li>Indonesia memiliki iklim tropis.</li>
            </ul>
            <div class="mini-grid">
                <div class="mini-stat"><strong>3</strong><span>Zona waktu</span></div>
                <div class="mini-stat"><strong>2</strong><span>Samudra</span></div>
                <div class="mini-stat"><strong>2</strong><span>Benua pengapit</span></div>
            </div>
            <div class="result-box show">
                Fakta menarik: Indonesia memiliki ribuan pulau yang tersebar di wilayah Nusantara.
            </div>
            <a class="btn btn-soft" href="#/tool/map"><i class="fa-solid fa-map-location-dot"></i> Buka Peta Interaktif</a>
        `,

        history: `
            <h2><i class="fa-solid fa-landmark"></i> History Timeline</h2>
            <p>Beberapa peristiwa penting dalam sejarah Indonesia. Klik peristiwa untuk membaca detailnya.</p>
            <ol class="timeline" id="timeline">
                ${historyEvents.map((e, i) => `
                    <li class="timeline-item">
                        <button class="timeline-btn" data-event="${i}" aria-expanded="false">
                            <span class="timeline-year">${e.y}</span>
                            <span class="timeline-title">${e.t}</span>
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>
                        <div class="timeline-detail"><p>${e.d}</p></div>
                    </li>`).join("")}
            </ol>
        `,

        economy: `
            <h2><i class="fa-solid fa-calculator"></i> EcoCalculator</h2>
            <p>Hitung keuntungan atau kerugian dari suatu kegiatan usaha.</p>

            <div class="tool-form">
                <div class="form-group">
                    <label for="income">Total Pendapatan (Rp)</label>
                    <input class="form-input" type="number" id="income" placeholder="Contoh: 500000">
                </div>
                <div class="form-group">
                    <label for="capital">Total Modal (Rp)</label>
                    <input class="form-input" type="number" id="capital" placeholder="Contoh: 300000">
                </div>
                <button class="btn btn-primary" data-action="economy">Hitung Sekarang</button>
            </div>
            <div class="result-box" id="toolResult" aria-live="polite"></div>
        `,

        social: `
            <h2><i class="fa-solid fa-people-group"></i> Social Quiz</h2>
            <p>Uji pengetahuanmu mengenai kehidupan sosial masyarakat.</p>
            <button class="btn btn-primary" data-page="quiz">Mulai Kuis IPS &amp; IPA</button>
            <ul class="content-list">
                <li>Interaksi sosial</li>
                <li>Nilai dan norma sosial</li>
                <li>Kelompok sosial</li>
                <li>Keberagaman budaya</li>
                <li>Perubahan sosial</li>
            </ul>
        `,

        physics: `
            <h2><i class="fa-solid fa-atom"></i> Physics Calculator</h2>
            <p>Hitung kecepatan berdasarkan jarak dan waktu.</p>

            <div class="tool-form">
                <div class="form-group">
                    <label for="distance">Jarak (meter)</label>
                    <input class="form-input" type="number" id="distance" min="0" step="any" placeholder="Contoh: 100">
                </div>
                <div class="form-group">
                    <label for="time">Waktu (sekon)</label>
                    <input class="form-input" type="number" id="time" min="0" step="any" placeholder="Contoh: 10">
                </div>
                <button class="btn btn-primary" data-action="physics">Hitung Kecepatan</button>
            </div>
            <div class="result-box" id="toolResult" aria-live="polite"></div>
            <p class="formula">Rumus: v = s / t</p>

            <h3 class="sub-title">Hitung Gaya</h3>
            <div class="tool-form two-col">
                <div class="form-group">
                    <label for="mass">Massa (kg)</label>
                    <input class="form-input" type="number" id="mass" min="0" step="any" placeholder="Contoh: 5">
                </div>
                <div class="form-group">
                    <label for="accel">Percepatan (m/s²)</label>
                    <input class="form-input" type="number" id="accel" step="any" placeholder="Contoh: 2">
                </div>
            </div>
            <button class="btn btn-soft" data-action="force">Hitung Gaya</button>
            <div class="result-box" id="forceResult" aria-live="polite"></div>
            <p class="formula">Rumus: F = m × a</p>
        `,

        biology: `
            <h2><i class="fa-solid fa-dna"></i> BioLearn</h2>
            <p>Kenali organ tubuh manusia dan fungsinya.</p>
            <ul class="content-list organ-list">
                <li><b>Jantung:</b> Memompa darah ke seluruh tubuh.</li>
                <li><b>Paru-paru:</b> Tempat pertukaran oksigen dan karbon dioksida.</li>
                <li><b>Otak:</b> Mengatur berbagai aktivitas tubuh.</li>
                <li><b>Ginjal:</b> Menyaring darah dan menghasilkan urine.</li>
                <li><b>Lambung:</b> Membantu proses pencernaan makanan.</li>
                <li><b>Hati:</b> Memiliki fungsi metabolisme dan detoksifikasi.</li>
            </ul>
        `,

        chemistry: `
            <h2><i class="fa-solid fa-flask"></i> ChemLab</h2>
            <p>Kenali beberapa unsur dalam tabel periodik. Klik unsur untuk melihat detailnya.</p>
            <div class="element-grid" id="elementGrid">
                ${chemElements.map((el, i) => `
                    <button class="element-tile" data-element="${i}" aria-label="${el.n}">
                        <span class="el-z">${el.z}</span>
                        <strong>${el.s}</strong>
                        <small>${el.n}</small>
                    </button>`).join("")}
            </div>
            <div class="result-box" id="elementInfo" aria-live="polite"></div>
        `,

        environment: `
            <h2><i class="fa-solid fa-leaf"></i> EcoCheck</h2>
            <p>Pelajari cara menjaga keseimbangan lingkungan. Centang kebiasaan yang sudah kamu lakukan.</p>
            <ul class="check-list" id="ecoChecks">
                ${["Mengurangi penggunaan plastik sekali pakai.", "Melakukan pemilahan sampah.", "Menghemat penggunaan air dan listrik.",
                   "Menanam dan merawat tumbuhan.", "Menjaga kebersihan lingkungan.", "Melakukan daur ulang barang yang dapat digunakan kembali."]
                    .map((t, i) => `<li><label class="check"><input type="checkbox" data-eco="${i}"><span>${t}</span></label></li>`).join("")}
            </ul>
            <div class="eco-meter"><div class="progress-track"><div class="progress-fill" id="ecoFill" style="width:0%"></div></div>
                <strong id="ecoScore">0 dari 6 kebiasaan</strong></div>
            <div class="result-box show">
                Tahukah kamu? Ekosistem terdiri dari komponen biotik dan abiotik yang saling berinteraksi.
            </div>
        `,

        calc: `
            <h2><i class="fa-solid fa-calculator"></i> Kalkulator</h2>
            <p>Gunakan tombol atau keyboard (angka, + - * /, Enter, Backspace, Esc).</p>
            <div class="calc-wrap">
                <div class="calc" id="calc" tabindex="0" aria-label="Kalkulator">
                    <div class="calc-screen"><small id="calcExpr">&nbsp;</small><output id="calcDisplay" aria-live="polite">0</output></div>
                    <div class="calc-keys">
                        ${[["C","fn","C"],["back","fn","⌫"],["%","fn","%"],["/","op","÷"],
                           ["7"],["8"],["9"],["*","op","×"],
                           ["4"],["5"],["6"],["-","op","−"],
                           ["1"],["2"],["3"],["+","op","+"],
                           ["neg","fn","±"],["0"],["."],["=","eq","="]]
                            .map(k => `<button class="calc-key ${k[1] || ""}" data-key="${k[0]}">${k[2] || k[0]}</button>`).join("")}
                    </div>
                </div>
                <div class="calc-history"><h3>Riwayat</h3><ul id="calcHistory"><li class="muted">Belum ada perhitungan.</li></ul></div>
            </div>
        `,

        units: `
            <h2><i class="fa-solid fa-ruler-combined"></i> Konversi Satuan</h2>
            <p>Pilih jenis satuan, masukkan nilai, lalu lihat hasilnya langsung.</p>
            <div class="chip-row" id="unitTabs">
                ${Object.keys(unitData).map((k, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-unit-type="${k}">${k}</button>`).join("")}
            </div>
            <div class="unit-form">
                <div class="form-group"><label for="unitValue">Nilai</label>
                    <input class="form-input" type="number" id="unitValue" value="1" step="any"></div>
                <div class="form-group"><label for="unitFrom">Dari</label><select class="form-input" id="unitFrom"></select></div>
                <button class="icon-btn swap" id="unitSwap" aria-label="Tukar satuan"><i class="fa-solid fa-right-left"></i></button>
                <div class="form-group"><label for="unitTo">Ke</label><select class="form-input" id="unitTo"></select></div>
            </div>
            <div class="result-box show big-result" id="unitResult" aria-live="polite"></div>
        `,

        map: `
            <h2><i class="fa-solid fa-map-location-dot"></i> Peta Interaktif Indonesia</h2>
            <p>Peta skematis pulau-pulau besar. Klik atau pilih pulau untuk melihat informasinya.</p>
            <div class="map-wrap">
                <svg viewBox="0 0 800 310" class="map-svg" role="group" aria-label="Peta skematis kepulauan Indonesia">
                    <g class="isle" data-isle="sumatra" tabindex="0" role="button" aria-label="Sumatra"><path class="line" d="M14 14 L186 212" stroke-width="38"/></g>
                    <g class="isle" data-isle="jawa" tabindex="0" role="button" aria-label="Jawa"><path class="line" d="M178 232 L330 250" stroke-width="20"/></g>
                    <g class="isle" data-isle="kalimantan" tabindex="0" role="button" aria-label="Kalimantan"><ellipse cx="320" cy="108" rx="78" ry="72"/></g>
                    <g class="isle" data-isle="sulawesi" tabindex="0" role="button" aria-label="Sulawesi"><path class="line" d="M432 118 L470 92 L512 84 M444 104 L438 160 M442 136 L506 128 M438 160 L490 196 M436 160 L426 206" stroke-width="20"/></g>
                    <g class="isle" data-isle="nusatenggara" tabindex="0" role="button" aria-label="Bali dan Nusa Tenggara"><path class="line" d="M344 264 L506 284" stroke-width="13"/></g>
                    <g class="isle" data-isle="maluku" tabindex="0" role="button" aria-label="Maluku"><circle cx="566" cy="98" r="17"/><circle cx="588" cy="160" r="14"/><circle cx="540" cy="168" r="12"/></g>
                    <g class="isle" data-isle="papua" tabindex="0" role="button" aria-label="Papua"><ellipse cx="702" cy="186" rx="86" ry="54"/><ellipse cx="634" cy="120" rx="26" ry="19"/></g>
                    <text x="100" y="95" class="map-label">Sumatra</text>
                    <text x="212" y="278" class="map-label">Jawa</text>
                    <text x="296" y="112" class="map-label">Kalimantan</text>
                    <text x="452" y="236" class="map-label">Nusa Tenggara</text>
                    <text x="500" y="60" class="map-label">Sulawesi</text>
                    <text x="548" y="204" class="map-label">Maluku</text>
                    <text x="680" y="192" class="map-label">Papua</text>
                </svg>
                <div class="map-info" id="mapInfo" aria-live="polite">
                    <h3>Pilih sebuah pulau</h3><p>Klik area pada peta untuk melihat fakta singkatnya.</p>
                </div>
            </div>
            <div class="chip-row">${Object.entries(islandsData).map(([k, v]) => `<button class="chip" data-isle-btn="${k}">${v.name}</button>`).join("")}</div>
        `,

        solar: `
            <h2><i class="fa-solid fa-sun"></i> Simulasi Tata Surya</h2>
            <p>Delapan planet mengorbit Matahari. Ukuran dan jarak disederhanakan agar mudah dilihat.</p>
            <div class="solar-controls">
                <button class="btn btn-soft" id="solarToggle"><i class="fa-solid fa-pause"></i> Jeda</button>
                <label class="range-label">Kecepatan <input type="range" id="solarSpeed" min="0.5" max="4" step="0.5" value="1" aria-label="Kecepatan simulasi"><span id="solarSpeedVal">1x</span></label>
            </div>
            <div class="solar-stage" id="solarStage">
                <div class="sun" aria-hidden="true"></div>
                ${planetsData.map(p => `
                    <div class="orbit" style="--d:${p.d}" data-orbit="${p.id}">
                        <button class="planet ${p.ring ? "ring" : ""}" data-planet="${p.id}" aria-label="${p.name}"
                            style="width:${p.size}px;height:${p.size}px;background:${p.color}"></button>
                    </div>`).join("")}
            </div>
            <div class="map-info" id="planetInfo" aria-live="polite">
                <h3>Klik sebuah planet</h3><p>Lihat jarak, ukuran, dan periode revolusinya.</p>
            </div>
        `,

        glossary: `
            <h2><i class="fa-solid fa-book-open"></i> Kamus Istilah</h2>
            <p>Cari istilah penting IPS dan IPA.</p>
            <div class="filter-bar">
                <input type="search" class="search-input" id="glossSearch" placeholder="Cari istilah..." aria-label="Cari istilah">
                <div class="chip-row" id="glossFilter">
                    <button class="chip active" data-gloss="all">Semua</button>
                    <button class="chip" data-gloss="IPS">IPS</button>
                    <button class="chip" data-gloss="IPA">IPA</button>
                </div>
            </div>
            <dl class="gloss-list" id="glossList"></dl>
        `,

        encyclopedia: `
            <h2><i class="fa-solid fa-book-atlas"></i> Ensiklopedia Mini</h2>
            <p>Fakta singkat seputar tokoh, tempat, dan fenomena.</p>
            <div class="filter-bar">
                <input type="search" class="search-input" id="encSearch" placeholder="Cari entri..." aria-label="Cari entri ensiklopedia">
            </div>
            <div class="enc-grid" id="encGrid"></div>
        `,

        ecosystem: `
            <h2><i class="fa-solid fa-seedling"></i> Simulasi Ekosistem</h2>
            <p>Rumput (produsen) dimakan kelinci, kelinci dimakan rubah. Ubah jumlahnya dan lihat bagaimana keseimbangan bergeser.</p>
            <div class="eco-stats">
                <div class="eco-pill grass"><i class="fa-solid fa-seedling"></i> Rumput <strong id="ecoG">0</strong></div>
                <div class="eco-pill rabbit"><i class="fa-solid fa-paw"></i> Kelinci <strong id="ecoR">0</strong></div>
                <div class="eco-pill fox"><i class="fa-solid fa-dog"></i> Rubah <strong id="ecoF">0</strong></div>
                <div class="eco-pill"><i class="fa-regular fa-clock"></i> Hari <strong id="ecoT">0</strong></div>
            </div>
            <svg class="eco-chart" id="ecoChart" viewBox="0 0 300 120" preserveAspectRatio="none" role="img" aria-label="Grafik populasi"></svg>
            <div class="chip-row">
                <button class="btn btn-primary" id="ecoPlay"><i class="fa-solid fa-play"></i> Mulai</button>
                <button class="btn btn-soft" data-eco-act="rabbit">+ Kelinci</button>
                <button class="btn btn-soft" data-eco-act="fox">+ Rubah</button>
                <button class="btn btn-soft" data-eco-act="drought">Kemarau</button>
                <button class="btn btn-ghost" data-eco-act="reset">Reset</button>
            </div>
            <div class="result-box show" id="ecoMsg" aria-live="polite">Tekan Mulai untuk menjalankan simulasi.</div>
        `
    };

    return pages[id] || "<p>Tools tidak ditemukan.</p>";
}

/* PERHITUNGAN (ekonomi, fisika) */

function calculateTool(action) {
    if (action === "force") {
        const box = document.getElementById("forceResult");
        const mInput = document.getElementById("mass");
        const aInput = document.getElementById("accel");
        if (!box) return;
        box.classList.add("show");
        const m = Number(mInput.value), a = Number(aInput.value);
        if (mInput.value === "" || aInput.value === "" || !Number.isFinite(m) || !Number.isFinite(a) || m < 0) {
            box.textContent = "Massa harus ≥ 0 dan percepatan harus diisi.";
            toast("Isi massa dan percepatan dengan benar.", "error");
            return;
        }
        box.innerHTML = `Hasil Perhitungan:<br>Gaya = ${(m * a).toLocaleString("id-ID", { maximumFractionDigits: 2 })} N<br>Rumus: F = ${m} × ${a}`;
        toast("Gaya berhasil dihitung.");
        return;
    }

    const result = document.getElementById("toolResult");
    if (!result) return;
    result.classList.add("show");

    if (action === "economy") {
        const incomeInput = document.getElementById("income");
        const capitalInput = document.getElementById("capital");
        const income = Number(incomeInput.value);
        const capital = Number(capitalInput.value);

        if (!Number.isFinite(income) || !Number.isFinite(capital) ||
            incomeInput.value === "" || capitalInput.value === "" || income < 0 || capital < 0) {
            result.textContent = "Masukkan pendapatan dan modal yang valid.";
            toast("Masukkan pendapatan dan modal yang valid.", "error");
            return;
        }

        const profit = income - capital;
        const percentage = capital > 0 ? (profit / capital) * 100 : null;

        result.innerHTML = `
            Hasil Perhitungan:<br>
            ${profit >= 0 ? "Keuntungan" : "Kerugian"}:
            Rp ${Math.abs(profit).toLocaleString("id-ID")}<br>
            ${percentage === null
                ? "Persentase: Tidak dapat dihitung karena modal nol."
                : "Persentase: " + percentage.toFixed(2) + "%"}
        `;
        toast("Perhitungan selesai.");
    }

    if (action === "physics") {
        const distanceInput = document.getElementById("distance");
        const timeInput = document.getElementById("time");
        const distance = Number(distanceInput.value);
        const time = Number(timeInput.value);

        if (distanceInput.value === "" || timeInput.value === "" || !Number.isFinite(distance) ||
            !Number.isFinite(time) || distance < 0 || time <= 0) {
            result.textContent = "Jarak harus ≥ 0 dan waktu harus lebih dari 0.";
            toast("Jarak harus ≥ 0 dan waktu harus lebih dari 0.", "error");
            return;
        }

        const speed = distance / time;
        result.innerHTML = `
            Hasil Perhitungan:<br>
            Kecepatan = ${speed.toFixed(2)} m/s<br>
            Rumus: v = ${distance} / ${time}
        `;
        toast("Kecepatan berhasil dihitung.");
    }
}

/* INISIALISASI INTERAKSI TOOLS */

function initTool(id) {
    const inits = { history: initTimeline, chemistry: initChemistry, environment: initEcoCheck, calc: initCalc, units: initUnits,
        map: initMap, solar: initSolar, glossary: initGlossary, encyclopedia: initEncyclopedia, ecosystem: initEcosystem };
    if (inits[id]) inits[id]();
}

function initTimeline() {
    $("#timeline").addEventListener("click", event => {
        const btn = event.target.closest("[data-event]");
        if (!btn) return;
        const item = btn.closest(".timeline-item");
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open);
    });
}

function initChemistry() {
    const info = $("#elementInfo");
    $("#elementGrid").addEventListener("click", event => {
        const tile = event.target.closest("[data-element]");
        if (!tile) return;
        const el = chemElements[Number(tile.dataset.element)];
        $$(".element-tile").forEach(t => t.classList.toggle("active", t === tile));
        info.classList.add("show");
        info.innerHTML = `<strong>${el.n} (${el.s})</strong><br>Nomor atom: ${el.z} · Massa atom relatif: ${el.m}<br>${el.info}`;
    });
}

function initEcoCheck() {
    const boxes = $$("[data-eco]");
    const update = () => {
        const n = boxes.filter(b => b.checked).length;
        $("#ecoFill").style.width = `${(n / boxes.length) * 100}%`;
        $("#ecoScore").textContent = `${n} dari ${boxes.length} kebiasaan`;
        if (n === boxes.length) toast("Hebat! Kamu peduli lingkungan.", "success", "fa-leaf");
    };
    boxes.forEach(b => b.addEventListener("change", update));
}

function initCalc() {
    const root = $("#calc");
    const display = $("#calcDisplay");
    const expr = $("#calcExpr");
    const historyEl = $("#calcHistory");
    const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    let cur = "0", prev = null, op = null, fresh = false;
    const history = [];

    const fmt = n => (Number.isFinite(n) ? String(parseFloat(n.toPrecision(12))) : "Error");
    const compute = (a, o, b) => ({ "+": a + b, "-": a - b, "*": a * b, "/": b === 0 ? NaN : a / b }[o]);

    function render() {
        display.textContent = cur.replace(".", ",");
        expr.innerHTML = op ? `${fmt(prev).replace(".", ",")} ${symbols[op]}` : "&nbsp;";
    }

    function press(key) {
        if (cur === "Error") { cur = "0"; prev = null; op = null; }
        if (/^\d$/.test(key)) {
            if (fresh || cur === "0") { cur = key; fresh = false; }
            else if (cur.replace("-", "").length < 15) cur += key;
        } else if (key === ".") {
            if (fresh) { cur = "0."; fresh = false; }
            else if (!cur.includes(".")) cur += ".";
        } else if (symbols[key]) {
            if (op && !fresh) {
                const r = compute(prev, op, parseFloat(cur));
                cur = fmt(r);
                if (cur === "Error") { prev = null; op = null; render(); return; }
            }
            prev = parseFloat(cur);
            op = key;
            fresh = true;
        } else if (key === "=") {
            if (op === null) return;
            const b = parseFloat(cur);
            const r = compute(prev, op, b);
            const line = `${fmt(prev).replace(".", ",")} ${symbols[op]} ${fmt(b).replace(".", ",")} = ${fmt(r).replace(".", ",")}`;
            history.unshift(line);
            historyEl.innerHTML = history.slice(0, 6).map(h => `<li>${h}</li>`).join("");
            cur = fmt(r);
            prev = null; op = null; fresh = true;
            if (cur === "Error") toast("Tidak dapat dibagi dengan nol.", "error");
        } else if (key === "C") {
            cur = "0"; prev = null; op = null; fresh = false;
        } else if (key === "back") {
            cur = fresh || cur.length <= 1 || (cur.length === 2 && cur[0] === "-") ? "0" : cur.slice(0, -1);
        } else if (key === "neg") {
            if (cur !== "0") cur = cur.startsWith("-") ? cur.slice(1) : "-" + cur;
        } else if (key === "%") {
            cur = fmt(parseFloat(cur) / 100);
            fresh = true;
        }
        render();
    }

    root.addEventListener("click", event => {
        const btn = event.target.closest("[data-key]");
        if (btn) press(btn.dataset.key);
    });

    root.addEventListener("keydown", event => {
        const k = event.key;
        if (/^\d$/.test(k) || k === "." || symbols[k]) press(k);
        else if (k === ",") press(".");
        else if (k === "Enter" || k === "=") { event.preventDefault(); press("="); }
        else if (k === "Backspace") press("back");
        else if (k === "Escape") press("C");
        else if (k === "%") press("%");
        else return;
        event.preventDefault();
    });
    render();
}

function initUnits() {
    const valueEl = $("#unitValue"), fromEl = $("#unitFrom"), toEl = $("#unitTo"), out = $("#unitResult");
    let type = "Panjang";

    function convert(v, from, to) {
        const def = unitData[type];
        if (def.temp) {
            const c = from === "°C" ? v : from === "°F" ? (v - 32) * 5 / 9 : v - 273.15;
            return to === "°C" ? c : to === "°F" ? c * 9 / 5 + 32 : c + 273.15;
        }
        return v * def.base[from] / def.base[to];
    }

    function fillSelects() {
        const def = unitData[type];
        const names = def.temp || Object.keys(def.base);
        const opts = names.map(n => `<option value="${n}">${n}</option>`).join("");
        fromEl.innerHTML = opts;
        toEl.innerHTML = opts;
        fromEl.value = names[0];
        toEl.value = names[1];
        update();
    }

    function update() {
        const v = parseFloat(valueEl.value);
        if (!Number.isFinite(v)) { out.textContent = "Masukkan angka yang valid."; return; }
        const r = convert(v, fromEl.value, toEl.value);
        const text = Number(r.toPrecision(10)).toLocaleString("id-ID", { maximumFractionDigits: 8 });
        out.innerHTML = `${v.toLocaleString("id-ID", { maximumFractionDigits: 8 })} ${fromEl.value} = <span class="grad-text">${text} ${toEl.value}</span>`;
    }

    $("#unitTabs").addEventListener("click", event => {
        const btn = event.target.closest("[data-unit-type]");
        if (!btn) return;
        type = btn.dataset.unitType;
        $$("#unitTabs .chip").forEach(c => c.classList.toggle("active", c === btn));
        fillSelects();
    });
    $("#unitSwap").addEventListener("click", () => {
        const f = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = f;
        update();
    });
    [valueEl, fromEl, toEl].forEach(el => el.addEventListener("input", update));
    fillSelects();
}

function initMap() {
    const info = $("#mapInfo");
    function select(key) {
        const isle = islandsData[key];
        if (!isle) return;
        $$(".isle").forEach(g => g.classList.toggle("active", g.dataset.isle === key));
        $$("[data-isle-btn]").forEach(b => b.classList.toggle("active", b.dataset.isleBtn === key));
        info.innerHTML = `<h3>${isle.name}</h3><span class="tool-tag">${isle.zone}</span><p>${isle.info}</p>`;
    }
    $(".map-svg").addEventListener("click", event => {
        const g = event.target.closest("[data-isle]");
        if (g) select(g.dataset.isle);
    });
    $(".map-svg").addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const g = event.target.closest("[data-isle]");
        if (g) { event.preventDefault(); select(g.dataset.isle); }
    });
    $$("[data-isle-btn]").forEach(b => b.addEventListener("click", () => select(b.dataset.isleBtn)));
}

function initSolar() {
    const stage = $("#solarStage");
    const speedEl = $("#solarSpeed");
    const toggle = $("#solarToggle");
    const info = $("#planetInfo");
    let speed = 1;

    function setDurations() {
        planetsData.forEach(p => {
            const orbit = $(`[data-orbit="${p.id}"]`, stage);
            const base = 4 * Math.pow(p.days / 88, 0.4);
            orbit.style.animationDuration = `${(base / speed).toFixed(2)}s`;
        });
    }
    setDurations();

    speedEl.addEventListener("input", () => {
        speed = Number(speedEl.value);
        $("#solarSpeedVal").textContent = `${speed}x`;
        setDurations();
    });
    toggle.addEventListener("click", () => {
        const paused = stage.classList.toggle("paused");
        toggle.innerHTML = paused ? '<i class="fa-solid fa-play"></i> Lanjut' : '<i class="fa-solid fa-pause"></i> Jeda';
    });
    stage.addEventListener("click", event => {
        const btn = event.target.closest("[data-planet]");
        if (!btn) return;
        const p = planetsData.find(item => item.id === btn.dataset.planet);
        $$(".planet", stage).forEach(el => el.classList.toggle("active", el === btn));
        info.innerHTML = `
            <h3>${p.name}</h3>
            <div class="mini-grid">
                <div class="mini-stat"><strong>${p.au}</strong><span>Jarak (SA)</span></div>
                <div class="mini-stat"><strong>${p.diameter}</strong><span>Diameter</span></div>
                <div class="mini-stat"><strong>${p.period}</strong><span>Revolusi</span></div>
            </div>
            <p>${p.fact}</p>`;
    });
}

function initGlossary() {
    const list = $("#glossList");
    const search = $("#glossSearch");
    let cat = "all";

    function render() {
        const q = search.value.trim().toLowerCase();
        const items = glossaryData.filter(g =>
            (cat === "all" || g.cat === cat) && (g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)));
        list.innerHTML = items.length
            ? items.map(g => `<div class="gloss-item"><dt>${g.term} <span class="tool-tag">${g.cat}</span></dt><dd>${g.def}</dd></div>`).join("")
            : `<div class="empty-state">Istilah tidak ditemukan.</div>`;
    }
    search.addEventListener("input", render);
    $("#glossFilter").addEventListener("click", event => {
        const btn = event.target.closest("[data-gloss]");
        if (!btn) return;
        cat = btn.dataset.gloss;
        $$("#glossFilter .chip").forEach(c => c.classList.toggle("active", c === btn));
        render();
    });
    if (toolPrefill.glossary) { search.value = toolPrefill.glossary; toolPrefill.glossary = ""; }
    render();
}

function initEncyclopedia() {
    const grid = $("#encGrid");
    const search = $("#encSearch");

    function render() {
        const q = search.value.trim().toLowerCase();
        const items = encyclopediaData.filter(e => `${e.title} ${e.type} ${e.subject} ${e.text}`.toLowerCase().includes(q));
        grid.innerHTML = items.length ? items.map(e => `
            <article class="enc-card">
                <div class="enc-icon"><i class="fa-solid ${e.icon}"></i></div>
                <div><h3>${e.title}</h3><span class="tool-tag">${e.type} · ${e.subject}</span><p>${e.text}</p></div>
            </article>`).join("") : `<div class="empty-state">Entri tidak ditemukan.</div>`;
    }
    search.addEventListener("input", render);
    render();
}

function initEcosystem() {
    const init = { g: 200, r: 40, f: 8, t: 0 };
    let s = { ...init };
    let hist = [];
    let timer = null;
    const el = id => document.getElementById(id);

    function step() {
        const g = s.g + 0.25 * s.g * (1 - s.g / 300) - 0.0025 * s.g * s.r;
        const r = s.r + 0.00045 * s.g * s.r - 0.0022 * s.r * s.f - 0.05 * s.r;
        const f = s.f + 0.0016 * s.r * s.f - 0.06 * s.f;
        s = { g: Math.max(0, Math.min(400, g)), r: Math.max(0, Math.min(400, r)), f: Math.max(0, Math.min(400, f)), t: s.t + 1 };
        hist.push([s.g, s.r, s.f]);
        if (hist.length > 120) hist.shift();
    }

    function message() {
        if (s.f < 0.5 && s.r > 120) return "Rubah punah, kelinci berkembang pesat dan rumput terus berkurang.";
        if (s.r < 1) return "Kelinci habis. Tanpa mangsa, rubah akan ikut menurun.";
        if (s.g < 40) return "Rumput menipis karena dimakan terlalu banyak kelinci.";
        return "Ekosistem relatif seimbang. Coba tambah kelinci, tambah rubah, atau picu kemarau.";
    }

    function draw() {
        el("ecoG").textContent = Math.round(s.g);
        el("ecoR").textContent = Math.round(s.r);
        el("ecoF").textContent = Math.round(s.f);
        el("ecoT").textContent = s.t;
        el("ecoMsg").textContent = message();
        const colors = ["#16a34a", "#2563ff", "#f97316"];
        const max = 400;
        const lines = [0, 1, 2].map(k => {
            const pts = hist.map((h, i) => `${(i / 119) * 300},${120 - (h[k] / max) * 120}`).join(" ");
            return `<polyline fill="none" stroke="${colors[k]}" stroke-width="2" stroke-linejoin="round" points="${pts}"/>`;
        }).join("");
        el("ecoChart").innerHTML = lines;
    }

    function stop() {
        clearInterval(timer);
        timer = null;
        const btn = el("ecoPlay");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> Mulai';
    }

    function play() {
        timer = setInterval(() => { step(); draw(); }, 250);
        el("ecoPlay").innerHTML = '<i class="fa-solid fa-pause"></i> Jeda';
    }

    el("ecoPlay").addEventListener("click", () => (timer ? stop() : play()));
    document.querySelector("#pageContent").addEventListener("click", handler);

    function handler(event) {
        const btn = event.target.closest("[data-eco-act]");
        if (!btn) return;
        const act = btn.dataset.ecoAct;
        if (act === "rabbit") s.r = Math.min(400, s.r + 30);
        if (act === "fox") s.f = Math.min(400, s.f + 6);
        if (act === "drought") s.g = Math.max(0, s.g * 0.4);
        if (act === "reset") { s = { ...init }; hist = []; stop(); }
        if (act !== "reset") toast({ rabbit: "30 kelinci ditambahkan.", fox: "6 rubah ditambahkan.", drought: "Kemarau mengurangi rumput." }[act], "info");
        draw();
    }

    toolCleanups.push(() => {
        stop();
        const content = document.querySelector("#pageContent");
        if (content) content.removeEventListener("click", handler);
    });
    draw();
}
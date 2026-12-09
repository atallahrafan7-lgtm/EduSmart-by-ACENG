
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
            <div class="result-box show">
                Fakta menarik: Indonesia memiliki ribuan pulau yang tersebar di wilayah Nusantara.
            </div>
        `,

        history: `
            <h2><i class="fa-solid fa-landmark"></i> History Timeline</h2>
            <p>Beberapa peristiwa penting dalam sejarah Indonesia.</p>
            <ul class="content-list">
                <li><b>1908</b> – Berdirinya organisasi Budi Utomo.</li>
                <li><b>1928</b> – Peristiwa Sumpah Pemuda.</li>
                <li><b>1945</b> – Proklamasi Kemerdekaan Indonesia.</li>
                <li><b>1949</b> – Pengakuan kedaulatan Indonesia oleh Belanda.</li>
                <li><b>1998</b> – Era Reformasi dimulai.</li>
            </ul>
        `,

        economy: `
            <h2><i class="fa-solid fa-calculator"></i> EcoCalculator</h2>
            <p>Hitung keuntungan atau kerugian dari suatu kegiatan usaha.</p>

            <div class="tool-form">
                <div class="form-group">
                    <label>Total Pendapatan (Rp)</label>
                    <input class="form-input" type="number" id="income" placeholder="Contoh: 500000">
                </div>
                <div class="form-group">
                    <label>Total Modal (Rp)</label>
                    <input class="form-input" type="number" id="capital" placeholder="Contoh: 300000">
                </div>
                <button class="primary-button" data-action="economy">Hitung Sekarang</button>
            </div>
            <div class="result-box" id="toolResult" aria-live="polite"></div>
        `,

        social: `
            <h2><i class="fa-solid fa-people-group"></i> Social Quiz</h2>
            <p>Uji pengetahuanmu mengenai kehidupan sosial masyarakat.</p>
            <button class="primary-button" data-page="quiz">Mulai Kuis IPS & IPA</button>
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
                    <label>Jarak (meter)</label>
                    <input class="form-input" type="number" id="distance" min="0" step="any" placeholder="Contoh: 100">
                </div>
                <div class="form-group">
                    <label>Waktu (sekon)</label>
                    <input class="form-input" type="number" id="time" min="0" step="any" placeholder="Contoh: 10">
                </div>
                <button class="primary-button" data-action="physics">Hitung Kecepatan</button>
            </div>
            <div class="result-box" id="toolResult" aria-live="polite"></div>
            <p style="margin-top:15px">Rumus: v = s / t</p>
        `,

        biology: `
            <h2><i class="fa-solid fa-dna"></i> BioLearn</h2>
            <p>Kenali organ tubuh manusia dan fungsinya.</p>
            <ul class="content-list">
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
            <p>Kenali beberapa unsur dalam tabel periodik.</p>
            <div class="tools-grid" style="margin-top:20px">
                ${[
                    ["H", "Hidrogen", "1"],
                    ["O", "Oksigen", "8"],
                    ["C", "Karbon", "6"],
                    ["N", "Nitrogen", "7"],
                    ["Na", "Natrium", "11"],
                    ["Fe", "Besi", "26"],
                    ["Au", "Emas", "79"],
                    ["Ag", "Perak", "47"]
                ].map(el => `
                    <div class="stat-card">
                        <span style="font-size:10px;color:#929bb0">${el[2]}</span>
                        <h3 style="font-size:27px;color:#5145e5">${el[0]}</h3>
                        <p>${el[1]}</p>
                    </div>
                `).join("")}
            </div>
        `,

        environment: `
            <h2><i class="fa-solid fa-leaf"></i> EcoCheck</h2>
            <p>Pelajari cara menjaga keseimbangan lingkungan.</p>
            <ul class="content-list">
                <li>Mengurangi penggunaan plastik sekali pakai.</li>
                <li>Melakukan pemilahan sampah.</li>
                <li>Menghemat penggunaan air dan listrik.</li>
                <li>Menanam dan merawat tumbuhan.</li>
                <li>Menjaga kebersihan lingkungan.</li>
                <li>Melakukan daur ulang barang yang dapat digunakan kembali.</li>
            </ul>
            <div class="result-box show">
                Tahukah kamu? Ekosistem terdiri dari komponen biotik dan abiotik yang saling berinteraksi.
            </div>
        `
    };

    return pages[id] || "<p>Tools tidak ditemukan.</p>";
}


function calculateTool(action) {
    const result = document.getElementById("toolResult");

    if (!result) return;

    result.classList.add("show");

    if (action === "economy") {
        const income = Number(document.getElementById("income").value);
        const capital = Number(document.getElementById("capital").value);

        if (!Number.isFinite(income) || !Number.isFinite(capital) ||
            document.getElementById("income").value === "" ||
            document.getElementById("capital").value === "" ||
            income < 0 || capital < 0) {
            result.textContent = "Masukkan pendapatan dan modal yang valid.";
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
    }

    if (action === "physics") {
        const distanceInput = document.getElementById("distance");
        const timeInput = document.getElementById("time");

        const distance = Number(distanceInput.value);
        const time = Number(timeInput.value);

        if (
            distanceInput.value === "" ||
            timeInput.value === "" ||
            !Number.isFinite(distance) ||
            !Number.isFinite(time) ||
            distance < 0 ||
            time <= 0
        ) {
            result.textContent = "Jarak harus ≥ 0 dan waktu harus lebih dari 0.";
            return;
        }

        const speed = distance / time;

        result.innerHTML = `
            Hasil Perhitungan:<br>
            Kecepatan = ${speed.toFixed(2)} m/s<br>
            Rumus: v = ${distance} / ${time}
        `;
    }
}

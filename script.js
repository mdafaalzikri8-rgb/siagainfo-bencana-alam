const disasters = [
  {
    id: 'gempa',
    nama: 'Gempa Bumi',
    ringkas: 'Getaran tanah akibat pergeseran lempeng.',
    img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80',
    aksi: 'Drop, Cover, and Hold On (merunduk, lindungi kepala/leher, pegangan). Jauhi kaca dan lift; setelah getaran reda, keluar lewat tangga.'
  },
  {
    id: 'banjir',
    nama: 'Banjir',
    ringkas: 'Genangan air melebihi kapasitas drainase/sungai.',
    img: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80',
    aksi: 'Matikan MCB listrik jika aman, pindahkan dokumen penting ke tempat tinggi, dan hindari berjalan/berkendara menerobos arus deras.'
  },
  {
    id: 'longsor',
    nama: 'Tanah Longsor',
    ringkas: 'Pergerakan massa tanah/batuan di lereng.',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    aksi: 'Segera menjauh dari tebing/aliran sungai kecil jika muncul retakan tanah atau suara gemuruh; pindah ke zona aman yang lebih tinggi.'
  },
  {
    id: 'tsunami',
    nama: 'Tsunami',
    ringkas: 'Gelombang laut besar pemicu gempa bawah laut.',
    img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=600&q=80',
    aksi: 'Jika merasakan gempa kuat di pesisir atau air surut mendadak, langsung evakuasi ke dataran tinggi/gedung evakuasi tanpa menunggu air datang.'
  }
];

const mitigasiData = {
  sebelum: [
    'Kenali jalur evakuasi dan titik kumpul terdekat di lingkungan rumah/kampus.',
    'Simpan salinan dokumen penting (KTP, KK, ijazah) dalam wadah kedap air & cloud.',
    'Pastikan anggota keluarga memahami nomor kontak darurat.'
  ],
  saat: [
    'Utamakan keselamatan jiwa, hindari panik dan hoaks.',
    'Untuk gempa: lindungi kepala di bawah meja kokoh atau sudut interior aman.',
    'Untuk banjir: hindari kontak dengan kabel listrik terendam.'
  ],
  setelah: [
    'Waspadai gempa susulan atau bangunan retak sebelum masuk kembali.',
    'Gunakan air bersih kemasan untuk minum dan masak.',
    'Ikuti arahan resmi BPBD / aparat setempat.'
  ]
};

const tasSiaga = [
  'Air minum & makanan kering (minimal 3 hari)',
  'Senter + baterai cadangan / power bank',
  'Kotak P3K & obat pribadi',
  'Masker, jas hujan, dan pakaian ganti'
];

const quizSoal = [
  {
    tanya: 'Apa tindakan paling tepat saat terjadi gempa kuat di dalam ruang kelas?',
    opsi: ['Berlari memakai lift', 'Drop, Cover, and Hold On lalu keluar lewat tangga setelah reda', 'Berdiri di dekat jendela kaca'],
    jawaban: 1
  },
  {
    tanya: 'Sebelum air banjir masuk ke rumah, komponen apa yang sebaiknya diputus jika aman?',
    opsi: ['Aliran listrik utama (MCB)', 'Jaringan Wi-Fi saja', 'Lampu teras saja'],
    jawaban: 0
  },
  {
    tanya: 'Tanda alami apa yang menuntut evakuasi cepat ke dataran tinggi di pesisir?',
    opsi: ['Angin sepoi-sepoi sore', 'Gempa kuat diikuti surutnya laut secara tidak wajar', 'Air laut sedikit berbusa'],
    jawaban: 1
  }
];

function playTone(freqStart, freqEnd, duration) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

function switchSection(id) {
  playTone(520, 260, 0.08);
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDisasters() {
  const grid = document.getElementById('disasterGrid');
  grid.innerHTML = disasters.map((d, idx) => `
    <div class="disaster-card" onclick="showDisaster(${idx})">
      <img src="${d.img}" alt="${d.nama}" />
      <div class="body">
        <h3>${d.nama}</h3>
        <p style="margin:0;font-size:0.86rem;">${d.ringkas}</p>
      </div>
    </div>
  `).join('');
}

function showDisaster(idx) {
  playTone(440, 620, 0.1);
  const d = disasters[idx];
  const box = document.getElementById('disasterDetail');
  box.style.display = 'block';
  box.innerHTML = `<h3>Langkah Cepat: ${d.nama}</h3><p style="margin:0.4rem 0 0;">${d.aksi}</p>`;
}

function renderMitigasi(fase, btnEl) {
  playTone(480, 360, 0.07);
  if (btnEl) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }
  document.getElementById('mitigasiList').innerHTML = mitigasiData[fase]
    .map(item => `<li class="check-row"><i class="fa-solid fa-circle-check" style="color:#38bdf8;"></i><span>${item}</span></li>`)
    .join('');
}

function renderSiaga() {
  const saved = JSON.parse(localStorage.getItem('siagaChecked') || '[]');
  document.getElementById('siagaChecklist').innerHTML = tasSiaga.map((item, i) => `
    <label class="check-row" style="cursor:pointer;">
      <input type="checkbox" ${saved.includes(i) ? 'checked' : ''} onchange="toggleSiaga(${i}, this.checked)" />
      <span>${item}</span>
    </label>
  `).join('');
}

function toggleSiaga(i, checked) {
  const saved = new Set(JSON.parse(localStorage.getItem('siagaChecked') || '[]'));
  if (checked) saved.add(i); else saved.delete(i);
  localStorage.setItem('siagaChecked', JSON.stringify([...saved]));
}

// --- FORM LAPORAN SIMULASI ---
const STORAGE_KEY = 'siagaInfoLaporan';

function getLaporan() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (_) {
    return [];
  }
}

function simpanLaporan(event) {
  event.preventDefault();
  playTone(460, 740, 0.12);

  const item = {
    nama: document.getElementById('namaPelapor').value.trim(),
    jenis: document.getElementById('jenisBencanaForm').value,
    lokasi: document.getElementById('lokasiKejadian').value.trim(),
    deskripsi: document.getElementById('deskripsiKejadian').value.trim(),
    waktu: new Date().toLocaleString('id-ID')
  };

  const data = getLaporan();
  data.unshift(item);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  event.target.reset();
  document.getElementById('formStatus').textContent = 'Laporan simulasi tersimpan di browser (localStorage).';
  renderLaporan();
}

function hapusSemuaLaporan() {
  playTone(260, 150, 0.14);
  localStorage.removeItem(STORAGE_KEY);
  document.getElementById('formStatus').textContent = 'Riwayat laporan lokal telah dihapus.';
  renderLaporan();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function renderLaporan() {
  const container = document.getElementById('daftarLaporan');
  const data = getLaporan();
  if (!data.length) {
    container.innerHTML = '<p class="note">Belum ada laporan simulasi tersimpan.</p>';
    return;
  }
  container.innerHTML = data.map(r => `
    <div class="report-item">
      <div class="report-meta"><strong>${escapeHtml(r.jenis)}</strong> • ${escapeHtml(r.lokasi)} • ${escapeHtml(r.waktu)}</div>
      <p style="margin:0 0 0.25rem;color:#e2e8f0;">${escapeHtml(r.deskripsi)}</p>
      <small style="color:#94a3b8;">Pelapor: ${escapeHtml(r.nama)}</small>
    </div>
  `).join('');
}

// --- KUIS ---
let idxSoal = 0;
let skor = 0;

function mulaiKuis() {
  idxSoal = 0;
  skor = 0;
  document.getElementById('quiz-question-box').style.display = 'block';
  document.getElementById('quiz-result').style.display = 'none';
  renderSoal();
}

function renderSoal() {
  if (idxSoal >= quizSoal.length) {
    document.getElementById('quiz-question-box').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    document.getElementById('hasilSkorKuis').textContent = `Skor Anda: ${skor} dari ${quizSoal.length * 10}`;
    playTone(450, 820, 0.22);
    return;
  }
  const q = quizSoal[idxSoal];
  document.getElementById('soalPertanyaan').textContent = `Soal ${idxSoal + 1}: ${q.tanya}`;
  const opsiEl = document.getElementById('pilihanOpsi');
  opsiEl.innerHTML = '';
  q.opsi.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => {
      if (i === q.jawaban) { skor += 10; playTone(420, 760, 0.14); }
      else { playTone(240, 140, 0.18); }
      idxSoal++;
      renderSoal();
    };
    opsiEl.appendChild(btn);
  });
}

renderDisasters();
renderMitigasi('sebelum');
renderSiaga();
renderLaporan();
mulaiKuis();
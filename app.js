const CTG_CATEGORIES = [
  {
    id: 1,
    code: "sr513",
    ref: "MyPPSM SR.5.1.3",
    category: "persendirian",
    categoryLabel: "Persendirian & Pasangan",
    name: "Cuti Tanpa Gaji Urusan Persendirian Yang Mustahak",
    summary: "Kemudahan CTG atas sebab-sebab persendirian yang mustahak berdasarkan tempoh perkhidmatan yang melayakkan.",
    kelayakanPegawai: "Pegawai Tetap / Sementara dengan sekurang-kurangnya 6 bulan perkhidmatan yang melayakkan.",
    tempohMaksimum: "Kadar 30 hari bagi setiap genap 1 tahun berkhidmat • Maksimum 360 hari sepanjang perkhidmatan.",
    kuasaMelulus: "Ketua Jabatan",
    requiresExhaustAnnualLeave: true,
    formula: "Tempoh CTG = (Tempoh Perkhidmatan Melayakkan [hari] × 30) ÷ 365",
    syarat: [
      "Permohonan mestilah atas sebab-sebab persendirian yang mustahak dan munasabah.",
      "Pegawai mempunyai sekurang-kurangnya enam (6) bulan perkhidmatan yang melayakkan.",
      "Wajib menghabiskan kesemua Cuti Rehat yang berkelayakan terlebih dahulu sebelum CTG bermula.",
      "Kadar kelayakan ialah 30 hari bagi setiap genap 1 tahun perkhidmatan, terhad maksimum 360 hari sepanjang perkhidmatan.",
      "Tempoh cuti merangkumi Hari Rehat Mingguan, Hari Kelepasan Mingguan dan Hari Kelepasan Am."
    ],
    dokumen: "Borang permohonan CTG, surat penjelasan sebab mustahak, penyata baki Cuti Rehat sifar, dan rekod Kenyataan Perkhidmatan / HRMIS.",
    kesan: "Tempoh cuti tidak diambil kira bagi pengiraan pencen; tempoh percubaan dibekukan; PGT tidak layak jika CTG melebihi 180 hari setahun kalendar."
  },
  {
    id: 2,
    code: "sr514",
    ref: "MyPPSM SR.5.1.4",
    category: "persendirian",
    categoryLabel: "Persendirian & Pasangan",
    name: "CTG Mengikut Pasangan Bertugas atau Berkursus",
    summary: "Untuk pegawai mengikut pasangan (sektor awam, swasta atau agensi antarabangsa) bertugas atau berkursus melebihi 3 bulan.",
    kelayakanPegawai: "Pegawai berjawatan tetap yang berkahwin secara sah; pasangan bertugas/berkursus di dalam atau luar negara melebihi 3 bulan.",
    tempohMaksimum: "Mengikut tempoh rasmi pasangan diarahkan bertugas atau berkursus (diluluskan oleh Pihak Berkuasa Melulus).",
    kuasaMelulus: "Ketua Jabatan / KSU / Pihak Berkuasa Melulus",
    requiresExhaustAnnualLeave: false,
    formula: "Mengikut tempoh penempatan atau kursus pasangan (> 3 bulan)",
    syarat: [
      "Pasangan (suami/isteri) berkhidmat di Agensi Awam, Swasta atau Antarabangsa dan diarahkan bertugas/berkursus melebihi 3 bulan.",
      "Pegawai TIDAK perlu menghabiskan Cuti Rehat terlebih dahulu sebelum memohon.",
      "Tiada tempoh menunggu (cooling-off period) 1 tahun bagi permohonan CTG mengikut pasangan berikutnya.",
      "Permohonan lengkap perlu dikemukakan sekurang-kurangnya 3 bulan sebelum tarikh mula cuti.",
      "Dikenakan larangan bekerja/berniaga tanpa kelulusan Ketua Jabatan sepanjang tempoh CTG."
    ],
    dokumen: "Surat arahan pertukaran/penempatan atau tawaran kursus pasangan, salinan sijil nikah/perkahwinan, dan borang permohonan BPSM.",
    kesan: "Layak dipertimbangkan PGT secara isyarat (maksimum 3 kali sepanjang perkhidmatan) jika CTG melebihi 180 hari. Tempoh percubaan dibekukan; tidak dikira tempoh berpencen."
  },
  {
    id: 3,
    code: "cma-bersambung",
    ref: "MyPPSM SR.5.2.2",
    category: "keluarga-anak",
    categoryLabel: "Penjagaan Anak (CMA)",
    name: "Cuti Menjaga Anak Bersambung Daripada Cuti Bersalin",
    summary: "Kemudahan khas pegawai wanita menjaga dan menyusukan bayi sejurus tamat tempoh Cuti Bersalin bergaji penuh.",
    kelayakanPegawai: "Pegawai wanita berjawatan tetap (dan lantikan layak mengikut pekeliling) yang melahirkan anak kandung.",
    tempohMaksimum: "Sehingga 1,825 hari (5 tahun) sepanjang tempoh perkhidmatan (termasuk hari rehat & kelepasan).",
    kuasaMelulus: "Ketua Jabatan",
    requiresExhaustAnnualLeave: false,
    formula: "Baki Siling = 1,825 hari − Jumlah hari CMA pernah digunakan",
    syarat: [
      "Terhad kepada pegawai wanita yang bersalin dan diambil bersambung terus selepas tamat Cuti Bersalin.",
      "Boleh digunakan sekali gus atau secara berperingkat tertakluk baki keseluruhan 1,825 hari sepanjang perkhidmatan.",
      "Tidak perlu menghabiskan Cuti Rehat sebelum memulakan cuti.",
      "Permohonan dikemukakan melalui Borang Lampiran SR.5.2.2(A) selewat-lewatnya 30 hari sebelum tarikh kuat kuasa."
    ],
    dokumen: "Borang CMA Lampiran SR.5.2.2(A), surat pengesahan tarikh jangka bersalin / sijil kelahiran anak, dan rekod kelulusan Cuti Bersalin.",
    kesan: "Layak dipertimbangkan PGT secara isyarat (maksimum 3 kali sepanjang perkhidmatan). Tidak diambil kira untuk faedah persaraan."
  },
  {
    id: 4,
    code: "cma-tidak-terikat",
    ref: "MyPPSM SR.5.2.2 (SSPA)",
    category: "keluarga-anak",
    categoryLabel: "Penjagaan Anak (CMA)",
    name: "Cuti Menjaga Anak Tidak Terikat Dengan Cuti Bersalin",
    summary: "Kemudahan penjagaan anak tanpa gaji yang diperluaskan di bawah SSPA kepada pegawai wanita dan lelaki.",
    kelayakanPegawai: "Pegawai wanita & lelaki berjawatan tetap bagi menjaga anak kandung, tiri tanggungan, angkat sah, angkat de facto, atau anak pelihara.",
    tempohMaksimum: "Maksimum 365 hari (1 tahun) bagi setiap anak atau sehingga anak berumur 5 tahun (mana terdahulu); menolak baki 1,825 hari.",
    kuasaMelulus: "Ketua Jabatan",
    requiresExhaustAnnualLeave: false,
    formula: "Min(365 hari per anak, baki sehingga umur anak 5 tahun, baki siling 1,825 hari)",
    syarat: [
      "Layak dipohon oleh pegawai wanita dan pegawai lelaki di bawah penambahbaikan SSPA.",
      "Merangkumi anak kandung, anak tiri tanggungan, anak angkat de facto, anak angkat sah mahkamah, dan anak pelihara.",
      "Had maksimum ialah 365 hari bagi setiap anak atau sehingga anak mencapai umur 5 tahun, mengikut mana yang terdahulu.",
      "Tempoh yang diambil akan ditolak daripada had maksimum keseluruhan 1,825 hari sepanjang perkhidmatan.",
      "Dikecualikan daripada syarat menghabiskan Cuti Rehat terlebih dahulu."
    ],
    dokumen: "Borang CMA Lampiran SR.5.2.2(A), salinan MyKid / Sijil Kelahiran anak, serta dokumen sokongan anak angkat/tiri/pelihara jika berkaitan.",
    kesan: "Layak dipertimbangkan PGT secara isyarat (maksimum 3 kali sepanjang perkhidmatan). Tempoh cuti tidak dikira untuk pencen."
  },
  {
    id: 5,
    code: "cbtg",
    ref: "Dasar Latihan JPA",
    category: "akademik-khas",
    categoryLabel: "Pengajian & Keadaan Khas",
    name: "Cuti Belajar Tanpa Gaji (CBTG)",
    summary: "Kemudahan kepada pegawai mengikuti pengajian atau latihan ikhtisas jangka sederhana/panjang tanpa tajaan gaji.",
    kelayakanPegawai: "Pegawai tetap yang telah disahkan dalam perkhidmatan, memenuhi syarat tempoh berkhidmat skim, dan mendapat tawaran pengajian diiktiraf.",
    tempohMaksimum: "Mengikut tempoh rasmi kursus/pengajian yang diluluskan oleh Pihak Berkuasa Melulus.",
    kuasaMelulus: "JPA / KSU Kementerian / Jawatankuasa Latihan",
    requiresExhaustAnnualLeave: false,
    formula: "Mengikut surat tawaran & tempoh pengajian rasmi yang diluluskan",
    syarat: [
      "Pegawai telah disahkan dalam jawatan dan memperoleh prestasi kerja yang memuaskan.",
      "Kursus atau program pengajian diiktiraf oleh MQA / Kerajaan dan berkaitan dengan bidang tugas atau pembangunan kerjaya.",
      "Mendapat kelulusan rasmi Jawatankuasa Latihan / Pihak Berkuasa Melulus sebelum memulakan pengajian.",
      "Tertakluk kepada perjanjian ikatan berkhidmat sekiranya berkenaan."
    ],
    dokumen: "Surat tawaran kemasukan IPT, pelan pengajian, perakuan Ketua Jabatan, dan borang permohonan Cuti Belajar.",
    kesan: "Layak dipertimbangkan PGT secara isyarat (maksimum 3 kali sepanjang perkhidmatan) jika melebihi 180 hari. Tempoh pengajian tanpa gaji tidak dikira tempoh berpencen."
  },
  {
    id: 6,
    code: "kontrak-khas",
    ref: "MyPPSM & Terma Kontrak",
    category: "akademik-khas",
    categoryLabel: "Pengajian & Keadaan Khas",
    name: "CTG Pegawai Lantikan Kontrak (Contract of Service) & Keadaan Khas",
    summary: "Pertimbangan cuti tanpa gaji secara terhad bagi pegawai lantikan kontrak atau kes khas yang dibenarkan dalam kontrak perkhidmatan.",
    kelayakanPegawai: "Pegawai lantikan Contract of Service (COS) tertakluk kepada fasal perjanjian kontrak dan kelulusan Pihak Berkuasa Melulus.",
    tempohMaksimum: "Tertakluk kepada baki tempoh kontrak semasa serta kelulusan khusus Ketua Jabatan / JPA.",
    kuasaMelulus: "Ketua Jabatan / Pihak Berkuasa Melulus Kontrak",
    requiresExhaustAnnualLeave: true,
    formula: "Mengikut terma perjanjian kontrak semasa",
    syarat: [
      "Kelayakan CTG bagi pegawai kontrak tidak bersifat automatik dan bergantung kepada terma kontrak yang ditandatangani.",
      "Pegawai perlu menghabiskan Cuti Rehat terkumpul mengikut kontrak sebelum dipertimbangkan cuti tanpa gaji khas.",
      "Tempoh CTG tidak memanjangkan tarikh tamat kontrak secara automatik melainkan diluluskan pelanjutan."
    ],
    dokumen: "Salinan perjanjian kontrak (COS), surat permohonan rasmi, dan dokumen sokongan sebab kecemasan/mustahak.",
    kesan: "Tiada bayaran emolumen sepanjang tempoh cuti dan memberi kesan kepada perkiraan ganjaran tamat kontrak (gratuity) secara pro-rata."
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDateMalay(dateObj) {
  const months = [
    "Januari", "Februari", "Mac", "April", "Mei", "Jun",
    "Julai", "Ogos", "September", "Oktober", "November", "Disember"
  ];
  const d = dateObj.getDate();
  const m = months[dateObj.getMonth()];
  const y = dateObj.getFullYear();
  return `${d} ${m} ${y}`;
}

function toIsoDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/* ================================
   1. Navigation, Print & Modal
   ================================ */
const btnMobileMenu = document.getElementById("btnMobileMenu");
const mobileNav = document.getElementById("mobileNav");
const btnPrint = document.getElementById("btnPrint");

if (btnMobileMenu && mobileNav) {
  btnMobileMenu.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    btnMobileMenu.setAttribute("aria-expanded", String(isHidden));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      btnMobileMenu.setAttribute("aria-expanded", "false");
    });
  });
}

if (btnPrint) {
  btnPrint.addEventListener("click", () => window.print());
}

/* ================================
   2. CTG Categories Filter & View
   ================================ */
let currentCategory = "all";
let currentSearch = "";
let onlyNoAnnualLeave = false;
let currentView = "cards";
let activeModalItem = null;

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const filterNoAnnualLeave = document.getElementById("filterNoAnnualLeave");
const leaveGrid = document.getElementById("leaveGrid");
const leaveTableWrap = document.getElementById("leaveTableWrap");
const leaveTableBody = document.getElementById("leaveTableBody");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const categoryPills = document.querySelectorAll(".pill");
const viewButtons = document.querySelectorAll(".view-btn");

function getFilteredCategories() {
  return CTG_CATEGORIES.filter((item) => {
    if (currentCategory !== "all" && item.category !== currentCategory) {
      return false;
    }
    if (onlyNoAnnualLeave && item.requiresExhaustAnnualLeave) {
      return false;
    }
    if (currentSearch.trim() !== "") {
      const q = currentSearch.toLowerCase();
      const haystack = [
        item.name,
        item.ref,
        item.categoryLabel,
        item.summary,
        item.kelayakanPegawai,
        item.tempohMaksimum,
        item.kuasaMelulus,
        ...item.syarat
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    }
    return true;
  });
}

function renderCategories() {
  const items = getFilteredCategories();
  resultsCount.textContent = `Memaparkan ${items.length} daripada ${CTG_CATEGORIES.length} kategori Cuti Tanpa Gaji`;

  if (items.length === 0) {
    leaveGrid.hidden = true;
    leaveTableWrap.hidden = true;
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  if (currentView === "cards") {
    leaveGrid.hidden = false;
    leaveTableWrap.hidden = true;
    leaveGrid.innerHTML = items
      .map(
        (item) => `
      <article class="leave-card">
        <div class="leave-card-top">
          <span class="ref-badge">${escapeHtml(item.ref)}</span>
          <span class="cat-badge">${escapeHtml(item.categoryLabel)}</span>
        </div>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="leave-card-summary">${escapeHtml(item.summary)}</p>
        <ul class="leave-meta-list">
          <li>
            <strong>Kelayakan Pegawai</strong>
            <span>${escapeHtml(item.kelayakanPegawai)}</span>
          </li>
          <li>
            <strong>Tempoh Boleh Diambil</strong>
            <span>${escapeHtml(item.tempohMaksimum)}</span>
          </li>
          <li>
            <strong>Syarat Cuti Rehat &amp; Kuasa</strong>
            <span>${
              item.requiresExhaustAnnualLeave
                ? "Wajib habis Cuti Rehat"
                : "Dikecualikan habis Cuti Rehat"
            } • ${escapeHtml(item.kuasaMelulus)}</span>
          </li>
        </ul>
        <div class="leave-card-actions">
          <button type="button" class="btn btn-outline btn-sm" data-open-modal="${item.id}">
            Lihat Syarat Penuh
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-check-elig="${escapeHtml(item.code)}">
            Semak Kelayakan
          </button>
        </div>
      </article>
    `
      )
      .join("");
  } else {
    leaveGrid.hidden = true;
    leaveTableWrap.hidden = false;
    leaveTableBody.innerHTML = items
      .map(
        (item, idx) => `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td>
          <strong>${escapeHtml(item.name)}</strong><br />
          <small style="color:var(--text-muted)">${
            item.requiresExhaustAnnualLeave
              ? "Perlu habis Cuti Rehat"
              : "Tidak perlu habis Cuti Rehat"
          }</small>
        </td>
        <td><span class="ref-badge">${escapeHtml(item.ref)}</span></td>
        <td>${escapeHtml(item.kelayakanPegawai)}</td>
        <td>${escapeHtml(item.tempohMaksimum)}</td>
        <td>${escapeHtml(item.kuasaMelulus)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm" data-open-modal="${item.id}">Butiran</button>
        </td>
      </tr>
    `
      )
      .join("");
  }
}

categoryPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    categoryPills.forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-selected", "false");
    });
    pill.classList.add("active");
    pill.setAttribute("aria-selected", "true");
    currentCategory = pill.dataset.category;
    renderCategories();
  });
});

viewButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    viewButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    currentView = btn.dataset.view;
    renderCategories();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value;
    clearSearch.hidden = currentSearch.length === 0;
    renderCategories();
  });
}

if (clearSearch) {
  clearSearch.addEventListener("click", () => {
    currentSearch = "";
    searchInput.value = "";
    clearSearch.hidden = true;
    renderCategories();
    searchInput.focus();
  });
}

if (filterNoAnnualLeave) {
  filterNoAnnualLeave.addEventListener("change", (e) => {
    onlyNoAnnualLeave = e.target.checked;
    renderCategories();
  });
}

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    currentCategory = "all";
    currentSearch = "";
    onlyNoAnnualLeave = false;
    searchInput.value = "";
    clearSearch.hidden = true;
    filterNoAnnualLeave.checked = false;
    categoryPills.forEach((p) => {
      const isAll = p.dataset.category === "all";
      p.classList.toggle("active", isAll);
      p.setAttribute("aria-selected", String(isAll));
    });
    renderCategories();
  });
}

/* ================================
   3. Detail Modal
   ================================ */
const leaveModal = document.getElementById("leaveModal");
const modalClose = document.getElementById("modalClose");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalGoElig = document.getElementById("modalGoElig");

function openModal(itemId) {
  const item = CTG_CATEGORIES.find((x) => x.id === Number(itemId));
  if (!item) return;
  activeModalItem = item;
  modalCategory.textContent = `${item.ref} • ${item.categoryLabel}`;
  modalTitle.textContent = item.name;
  modalBody.innerHTML = `
    <div class="modal-section">
      <h4>Kelayakan Pegawai</h4>
      <p>${escapeHtml(item.kelayakanPegawai)}</p>
    </div>
    <div class="modal-section">
      <h4>Tempoh Cuti &amp; Formula</h4>
      <p><strong>${escapeHtml(item.tempohMaksimum)}</strong></p>
      <p style="margin-top:0.35rem; color:var(--text-muted)">Formula: <code>${escapeHtml(item.formula)}</code></p>
    </div>
    <div class="modal-section">
      <h4>Syarat-Syarat Permohonan</h4>
      <ul>
        ${item.syarat.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-section">
      <h4>Dokumen Sokongan Diperlukan</h4>
      <p>${escapeHtml(item.dokumen)}</p>
    </div>
    <div class="modal-section">
      <h4>Kuasa Melulus &amp; Kesan Perkhidmatan</h4>
      <p><strong>Kuasa Melulus:</strong> ${escapeHtml(item.kuasaMelulus)}</p>
      <p style="margin-top:0.3rem"><strong>Kesan:</strong> ${escapeHtml(item.kesan)}</p>
    </div>
  `;
  leaveModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  leaveModal.hidden = true;
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const modalBtn = e.target.closest("[data-open-modal]");
  if (modalBtn) {
    openModal(modalBtn.getAttribute("data-open-modal"));
    return;
  }

  const eligBtn = e.target.closest("[data-check-elig]");
  if (eligBtn) {
    const code = eligBtn.getAttribute("data-check-elig");
    jumpToEligibility(code);
  }
});

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
if (leaveModal) {
  leaveModal.addEventListener("click", (e) => {
    if (e.target === leaveModal) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !leaveModal.hidden) {
    closeModal();
  }
});

if (modalGoElig) {
  modalGoElig.addEventListener("click", () => {
    if (activeModalItem) {
      const targetCode = activeModalItem.code;
      closeModal();
      jumpToEligibility(targetCode);
    }
  });
}

function jumpToEligibility(code) {
  const eligSelect = document.getElementById("eligType");
  if (eligSelect) {
    const mapped = code === "kontrak-khas" ? "sr513" : code;
    if ([...eligSelect.options].some((o) => o.value === mapped)) {
      eligSelect.value = mapped;
    }
    if (code === "kontrak-khas") {
      document.getElementById("eligStatus").value = "kontrak";
    }
    evaluateEligibility();
    document.getElementById("kelayakan-pegawai").scrollIntoView({ behavior: "smooth" });
  }
}

/* ================================
   4. Eligibility Checker
   ================================ */
const eligForm = document.getElementById("eligForm");
const eligResult = document.getElementById("eligResult");

function evaluateEligibility() {
  const type = document.getElementById("eligType").value;
  const status = document.getElementById("eligStatus").value;
  const months = Math.max(0, Number(document.getElementById("eligMonths").value) || 0);
  const gender = document.getElementById("eligGender").value;
  const annualLeave = document.getElementById("eligAnnualLeave").value;

  let bannerClass = "elig-status-pass";
  let statusTitle = "Layak Dipertimbangkan";
  let statusDesc = "Profil anda memenuhi syarat asas pekeliling, tertakluk kepada kelulusan Ketua Jabatan / Pihak Berkuasa Melulus.";
  let rujukan = "MyPPSM Ceraian SR.5.1.3";
  let tempohLayak = "Maksimum 360 hari sepanjang perkhidmatan";
  let kuasa = "Ketua Jabatan";
  const checklist = [];

  if (type === "sr513") {
    rujukan = "MyPPSM SR.5.1.3 (Perintah Am 14 & 52 Bab C)";
    const estDays = Math.min(360, Math.floor(((months * 30.4167) * 30) / 365));
    tempohLayak = months >= 6 ? `Anggaran ${estDays} hari (Had maks 360 hari)` : "0 hari (Belum cukup 6 bulan)";
    kuasa = "Ketua Jabatan";

    if (status === "kontrak") {
      bannerClass = "elig-status-warn";
      statusTitle = "Tertakluk Kepada Terma Kontrak";
      statusDesc = "Pegawai lantikan kontrak (COS) tidak tertakluk secara automatik kepada kadar penuh SR.5.1.3 dan perlu merujuk fasal perjanjian kontrak masing-masing.";
    } else if (months < 6) {
      bannerClass = "elig-status-fail";
      statusTitle = "Tidak Memenuhi Syarat Minimum (6 Bulan)";
      statusDesc = `Tempoh perkhidmatan anda (${months} bulan) kurang daripada syarat minimum 6 bulan perkhidmatan yang melayakkan.`;
    } else if (annualLeave === "ada-baki") {
      bannerClass = "elig-status-warn";
      statusTitle = "Layak Dengan Syarat: Habiskan Cuti Rehat Dahulu";
      statusDesc = "Pegawai memenuhi syarat 6 bulan berkhidmat, tetapi wajib menghabiskan kesemua Cuti Rehat berkelayakan sebelum CTG bermula.";
    }

    checklist.push("Sebab permohonan mestilah urusan persendirian yang mustahak.");
    checklist.push("Tempoh perkhidmatan minimum 6 bulan yang melayakkan.");
    checklist.push("Wajib habiskan semua Cuti Rehat layak sebelum memulakan CTG.");
    if (status === "tetap-percubaan") {
      checklist.push("Perhatian: Tempoh percubaan anda akan dibekukan sepanjang tempoh CTG.");
    }
  } else if (type === "sr514") {
    rujukan = "MyPPSM Ceraian SR.5.1.4";
    tempohLayak = "Mengikut tempoh pasangan bertugas/berkursus (> 3 bulan)";
    kuasa = "Ketua Jabatan / KSU / Pihak Berkuasa Melulus";

    if (status === "kontrak") {
      bannerClass = "elig-status-fail";
      statusTitle = "Umumnya Terhad Kepada Pegawai Tetap";
      statusDesc = "Kemudahan CTGMP di bawah SR.5.1.4 diperuntukkan kepada pegawai berjawatan tetap. Pegawai kontrak perlu menyemak dasar kontrak agensi.";
    } else {
      statusDesc = "Pegawai tetap layak dipertimbangkan jika pasangan bertugas/berkursus melebihi 3 bulan di dalam atau luar negara.";
    }

    checklist.push("Pasangan mestilah bertugas atau berkursus melebihi 3 bulan (awam, swasta atau agensi antarabangsa).");
    checklist.push("Dikecualikan daripada syarat menghabiskan Cuti Rehat terlebih dahulu.");
    checklist.push("Kemukakan permohonan sekurang-kurangnya 3 bulan sebelum tarikh mula CTG.");
    if (status === "tetap-percubaan") {
      checklist.push("Perhatian: Tempoh percubaan dibekukan sepanjang tempoh cuti dan disambung selepas lapor diri.");
    }
  } else if (type === "cma-bersambung") {
    rujukan = "MyPPSM Ceraian SR.5.2.2";
    tempohLayak = "Sehingga 1,825 hari (5 tahun) sepanjang perkhidmatan";
    kuasa = "Ketua Jabatan";

    if (gender === "lelaki") {
      bannerClass = "elig-status-fail";
      statusTitle = "Hanya Untuk Pegawai Wanita Bersalin";
      statusDesc = "CMA Bersambung Cuti Bersalin hanya terpakai kepada pegawai wanita. Pegawai lelaki boleh memilih 'CMA Tidak Terikat Cuti Bersalin'.";
    } else if (status === "kontrak") {
      bannerClass = "elig-status-warn";
      statusTitle = "Semak Terma Kontrak Semasa";
      statusDesc = "Kemudahan CMA penuh terpakai kepada pegawai tetap; pegawai kontrak tertakluk kepada ketetapan pekeliling kontrak semasa.";
    }

    checklist.push("Mesti diambil bersambung terus sejurus tamat Cuti Bersalin.");
    checklist.push("Tidak perlu menghabiskan Cuti Rehat terlebih dahulu.");
    checklist.push("Hantar Borang CMA Lampiran SR.5.2.2(A) 30 hari sebelum mula cuti.");
  } else if (type === "cma-tidak-terikat") {
    rujukan = "MyPPSM Ceraian SR.5.2.2 (Penambahbaikan SSPA)";
    tempohLayak = "Maksimum 365 hari per anak (atau hingga anak umur 5 tahun); had keseluruhan 1,825 hari";
    kuasa = "Ketua Jabatan";

    if (status === "kontrak") {
      bannerClass = "elig-status-warn";
      statusTitle = "Semak Terma Kontrak Semasa";
      statusDesc = "Pegawai kontrak perlu merujuk terma lantikan kontrak dengan BPSM jabatan masing-masing.";
    } else {
      statusDesc = "Layak dipohon oleh pegawai wanita mahupun pegawai lelaki di bawah penambahbaikan SSPA.";
    }

    checklist.push("Terpakai untuk anak kandung, tiri tanggungan, angkat sah, angkat de facto, atau anak pelihara.");
    checklist.push("Had 365 hari bagi setiap anak atau sehingga anak berusia 5 tahun (mana terdahulu).");
    checklist.push("Dikecualikan daripada syarat menghabiskan Cuti Rehat.");
  } else if (type === "cbtg") {
    rujukan = "Dasar Cuti Belajar & Latihan JPA";
    tempohLayak = "Mengikut tempoh pengajian rasmi yang diluluskan";
    kuasa = "JPA / KSU / Jawatankuasa Latihan";

    if (status !== "tetap-sah") {
      bannerClass = "elig-status-fail";
      statusTitle = "Syarat Pengesahan Perkhidmatan Diperlukan";
      statusDesc = "CBTG lazimnya mensyaratkan pegawai bertaraf tetap dan telah disahkan dalam perkhidmatan.";
    }

    checklist.push("Mestilah mempunyai surat tawaran pengajian yang diiktiraf dan sokongan Ketua Jabatan.");
    checklist.push("Tempoh pengajian tanpa gaji tidak dikira sebagai tempoh perkhidmatan berpencen.");
    checklist.push("Boleh dipertimbangkan PGT secara isyarat (maksimum 3 kali sepanjang perkhidmatan).");
  }

  eligResult.innerHTML = `
    <div class="elig-status-banner ${bannerClass}">
      <div>
        <h4>${escapeHtml(statusTitle)}</h4>
        <p>${escapeHtml(statusDesc)}</p>
      </div>
    </div>
    <div class="elig-detail-grid">
      <div class="elig-detail-box">
        <span>Rujukan Pekeliling</span>
        <strong>${escapeHtml(rujukan)}</strong>
      </div>
      <div class="elig-detail-box">
        <span>Tempoh Boleh Diambil</span>
        <strong>${escapeHtml(tempohLayak)}</strong>
      </div>
      <div class="elig-detail-box">
        <span>Kuasa Melulus</span>
        <strong>${escapeHtml(kuasa)}</strong>
      </div>
      <div class="elig-detail-box">
        <span>Tempoh Berkhidmat Dipilih</span>
        <strong>${months} bulan (${(months / 12).toFixed(1)} tahun)</strong>
      </div>
    </div>
    <h4 style="margin:0 0 0.55rem; color:var(--navy); font-size:0.92rem;">Senarai Semak Syarat Utama:</h4>
    <ul class="elig-checklist">
      ${checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
    </ul>
  `;
}

if (eligForm) {
  eligForm.addEventListener("submit", (e) => {
    e.preventDefault();
    evaluateEligibility();
  });
  ["eligType", "eligStatus", "eligMonths", "eligGender", "eligAnnualLeave"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", evaluateEligibility);
  });
}

/* ================================
   5. Interactive Calculators
   ================================ */
const calcTabs = document.querySelectorAll(".calc-tab");
const calcPanelSr513 = document.getElementById("calcPanelSr513");
const calcPanelSr522 = document.getElementById("calcPanelSr522");

calcTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    calcTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    const target = tab.dataset.calcTab;
    calcPanelSr513.hidden = target !== "sr513";
    calcPanelSr522.hidden = target !== "sr522";
  });
});

function initDefaultDates() {
  const today = new Date();
  const threeYearsAgo = new Date(today.getFullYear() - 3, today.getMonth(), today.getDate());
  const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);

  const startEl = document.getElementById("calcStartService");
  const leaveEl = document.getElementById("calcLeaveDate");
  const cmaStartEl = document.getElementById("cmaStartDate");

  if (startEl && !startEl.value) startEl.value = toIsoDate(threeYearsAgo);
  if (leaveEl && !leaveEl.value) leaveEl.value = toIsoDate(nextMonth);
  if (cmaStartEl && !cmaStartEl.value) cmaStartEl.value = toIsoDate(nextMonth);
}

function calculateSr513() {
  const startVal = document.getElementById("calcStartService").value;
  const leaveVal = document.getElementById("calcLeaveDate").value;
  const prevUsed = Math.max(0, Math.min(360, Number(document.getElementById("calcPreviousCtg").value) || 0));
  const applyDays = Math.max(1, Number(document.getElementById("calcApplyDays").value) || 1);
  const summaryEl = document.getElementById("summarySr513");

  if (!startVal || !leaveVal) return;

  const startDate = new Date(startVal + "T00:00:00");
  const leaveDate = new Date(leaveVal + "T00:00:00");
  const diffMs = leaveDate.getTime() - startDate.getTime();
  const serviceDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const approxMonths = serviceDays / 30.4375;

  // Formula rasmi: (Tempoh Perkhidmatan Melayakkan [hari] * 30) / 365
  const rawEarned = Math.floor((serviceDays * 30) / 365);
  const cappedEarned = Math.min(360, rawEarned);
  const netRemaining = Math.max(0, cappedEarned - prevUsed);
  const meetsMinimumService = serviceDays >= 180; // ~6 bulan

  const endDate = new Date(leaveDate.getTime());
  endDate.setDate(endDate.getDate() + applyDays - 1);
  const reportDate = new Date(endDate.getTime());
  reportDate.setDate(reportDate.getDate() + 1);

  const usedPercent = Math.min(100, Math.round(((prevUsed + applyDays) / 360) * 100));
  const isOver = !meetsMinimumService || applyDays > netRemaining;

  let alertHtml = "";
  if (diffMs <= 0) {
    alertHtml = `<div class="calc-alert bad"><strong>Tarikh Tidak Sah:</strong> Tarikh mula CTG mestilah selepas tarikh mula berkhidmat.</div>`;
  } else if (!meetsMinimumService) {
    alertHtml = `<div class="calc-alert bad"><strong>Belum Memenuhi Syarat Minimum 6 Bulan:</strong> Tempoh berkhidmat anda (${serviceDays} hari / ~${approxMonths.toFixed(1)} bulan) belum mencapai 6 bulan perkhidmatan yang melayakkan.</div>`;
  } else if (applyDays > netRemaining) {
    alertHtml = `<div class="calc-alert bad"><strong>Melebihi Kelayakan Semasa:</strong> Permohonan ${applyDays} hari melebihi baki kelayakan anda (${netRemaining} hari) selepas mengambil kira had 360 hari serta ${prevUsed} hari CTG terdahulu.</div>`;
  } else {
    alertHtml = `<div class="calc-alert ok"><strong>Permohonan Dalam Had Kelayakan:</strong> Anda layak memohon ${applyDays} hari CTG (${formatDateMalay(leaveDate)} hingga ${formatDateMalay(endDate)}) dan perlu melapor diri pada <strong>${formatDateMalay(reportDate)}</strong>. Baki had 360 hari selepas cuti ini ialah <strong>${netRemaining - applyDays} hari</strong>.</div>`;
  }

  summaryEl.innerHTML = `
    <div class="quota-header">
      <div>
        <span class="quota-label">Baki Kelayakan CTG Tersedia (SR.5.1.3)</span>
        <div class="quota-numbers">
          <strong>${meetsMinimumService ? netRemaining : 0}</strong>
          <span>hari layak dipohon (Had siling 360 hari)</span>
        </div>
      </div>
      <div class="quota-used-pill">
        Pernah Diambil: <strong>${prevUsed}</strong> / 360 hari
      </div>
    </div>

    <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="360" aria-valuenow="${Math.min(360, prevUsed + applyDays)}">
      <div class="progress-fill ${isOver ? "warn" : ""}" style="width: ${usedPercent}%"></div>
    </div>

    <div class="calc-metrics">
      <div class="calc-metric-item">
        <span>Tempoh Berkhidmat</span>
        <strong>${serviceDays.toLocaleString("ms-MY")} hari (~${approxMonths.toFixed(1)} bln)</strong>
      </div>
      <div class="calc-metric-item">
        <span>Kelayakan Terkumpul (Formula)</span>
        <strong>${cappedEarned} hari ${rawEarned > 360 ? "(Dihadkan 360)" : ""}</strong>
      </div>
      <div class="calc-metric-item">
        <span>Cadangan Tarikh Tamat Cuti</span>
        <strong>${diffMs > 0 ? formatDateMalay(endDate) : "-"}</strong>
      </div>
      <div class="calc-metric-item">
        <span>Kesan PGT Tahun Semasa</span>
        <strong>${applyDays > 180 ? "Melebihi 180 hari (Tiada PGT)" : "≤ 180 hari (Semak rekod tahunan)"}</strong>
      </div>
    </div>

    ${alertHtml}
  `;
}

function calculateSr522() {
  const mode = document.getElementById("cmaMode").value;
  const usedTotal = Math.max(0, Math.min(1825, Number(document.getElementById("cmaUsedTotal").value) || 0));
  const usedChild = Math.max(0, Math.min(365, Number(document.getElementById("cmaUsedChild").value) || 0));
  const startVal = document.getElementById("cmaStartDate").value;
  const reqDays = Math.max(1, Number(document.getElementById("cmaRequestDays").value) || 1);
  const summaryEl = document.getElementById("summarySr522");

  const remainingTotal = Math.max(0, 1825 - usedTotal);
  const remainingChild = mode === "tidak-terikat" ? Math.max(0, 365 - usedChild) : remainingTotal;
  const maxAllowedNow = Math.min(remainingTotal, remainingChild);
  const isOver = reqDays > maxAllowedNow;
  const pct = Math.min(100, Math.round(((usedTotal + reqDays) / 1825) * 100));

  let endStr = "-";
  let reportStr = "-";
  if (startVal) {
    const sDate = new Date(startVal + "T00:00:00");
    const eDate = new Date(sDate.getTime());
    eDate.setDate(eDate.getDate() + reqDays - 1);
    const rDate = new Date(eDate.getTime());
    rDate.setDate(rDate.getDate() + 1);
    endStr = formatDateMalay(eDate);
    reportStr = formatDateMalay(rDate);
  }

  let alertHtml = "";
  if (reqDays > remainingTotal) {
    alertHtml = `<div class="calc-alert bad"><strong>Melebihi Had 1,825 Hari:</strong> Permohonan ${reqDays} hari melebihi baki keseluruhan sepanjang perkhidmatan anda (${remainingTotal} hari).</div>`;
  } else if (mode === "tidak-terikat" && reqDays > remainingChild) {
    alertHtml = `<div class="calc-alert bad"><strong>Melebihi Had 365 Hari Per Anak:</strong> Bagi CMA Tidak Terikat Dengan Cuti Bersalin, tempoh maksimum bagi setiap anak ialah 365 hari (baki anak ini: ${remainingChild} hari).</div>`;
  } else {
    alertHtml = `<div class="calc-alert ok"><strong>Dalam Baki Kelayakan CMA:</strong> Permohonan ${reqDays} hari boleh dipertimbangkan (tamat pada ${endStr}; lapor diri <strong>${reportStr}</strong>). Baki keseluruhan selepas cuti ialah <strong>${remainingTotal - reqDays} hari</strong> daripada 1,825 hari.</div>`;
  }

  summaryEl.innerHTML = `
    <div class="quota-header">
      <div>
        <span class="quota-label">Baki Maksimum Boleh Dipohon Sekarang</span>
        <div class="quota-numbers">
          <strong>${maxAllowedNow}</strong>
          <span>hari (Siling 1,825 hari / 5 tahun)</span>
        </div>
      </div>
      <div class="quota-used-pill">
        Telah Guna: <strong>${usedTotal}</strong> / 1,825 hari
      </div>
    </div>

    <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="1825" aria-valuenow="${Math.min(1825, usedTotal + reqDays)}">
      <div class="progress-fill ${isOver ? "warn" : ""}" style="width: ${pct}%"></div>
    </div>

    <div class="calc-metrics">
      <div class="calc-metric-item">
        <span>Baki Keseluruhan (5 Tahun)</span>
        <strong>${remainingTotal} hari</strong>
      </div>
      <div class="calc-metric-item">
        <span>Had Bagi Anak Ini</span>
        <strong>${mode === "tidak-terikat" ? `${remainingChild} hari (Had 365)` : "Ikut baki 1,825 hari"}</strong>
      </div>
      <div class="calc-metric-item">
        <span>Tarikh Tamat CMA</span>
        <strong>${endStr}</strong>
      </div>
      <div class="calc-metric-item">
        <span>Pergerakan Gaji Tahunan</span>
        <strong>Layak PGT Isyarat (Maks 3 kali)</strong>
      </div>
    </div>

    ${alertHtml}
  `;
}

const calcForm513 = document.getElementById("calcForm513");
if (calcForm513) {
  calcForm513.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateSr513();
  });
  ["calcStartService", "calcLeaveDate", "calcPreviousCtg", "calcApplyDays"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calculateSr513);
  });
}

const calcForm522 = document.getElementById("calcForm522");
if (calcForm522) {
  calcForm522.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateSr522();
  });
  ["cmaMode", "cmaUsedTotal", "cmaUsedChild", "cmaStartDate", "cmaRequestDays"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calculateSr522);
  });
}

/* Initial Render */
initDefaultDates();
renderCategories();
evaluateEligibility();
calculateSr513();
calculateSr522();

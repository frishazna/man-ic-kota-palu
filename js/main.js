document.addEventListener('DOMContentLoaded', () => {
  /* =======================================================
     1. NAVBAR DROPDOWNS & MOBILE MENU
     ======================================================= */
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('navbar-menu');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const dropdownTriggers = document.querySelectorAll('[data-dropdown-trigger]');

  function closeAllDropdowns() {
    dropdownTriggers.forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      const panel = btn.parentElement?.querySelector('.navbar__dropdown');
      if (panel) panel.hidden = true;
    });
  }

  dropdownTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      closeAllDropdowns();
      if (!isExpanded) {
        btn.setAttribute('aria-expanded', 'true');
        const panel = btn.parentElement?.querySelector('.navbar__dropdown');
        if (panel) panel.hidden = false;
      }
    });
  });

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = navMenu.classList.toggle('navbar__menu--mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileMenuBtn.textContent = open ? '✕' : '☰';
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeAllDropdowns();
        navMenu.classList.remove('navbar__menu--mobile-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.textContent = '☰';
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  /* =======================================================
     2. JAJAK PENDAPAT (INTERACTIVE POLL)
     ======================================================= */
  const pollOptionsContainer = document.getElementById('poll-options');
  const pollResultsContainer = document.getElementById('poll-results');
  const pollSubmitBtn = document.getElementById('poll-submit-btn');
  const pollToggleBtn = document.getElementById('poll-toggle-btn');

  const pollLabels = {
    'sangat-baik': 'Sangat Baik',
    baik: 'Baik',
    'cukup-baik': 'Cukup Baik',
    'belum-tahu': 'Belum Tahu',
  };

  const pollVotes = {
    'sangat-baik': 68,
    baik: 24,
    'cukup-baik': 6,
    'belum-tahu': 2,
  };

  let selectedOption = 'sangat-baik';
  let hasVoted = false;
  let showingResults = false;

  function renderPollSelection() {
    if (!pollOptionsContainer) return;
    pollOptionsContainer.querySelectorAll('[data-poll-option]').forEach((btn) => {
      const id = btn.getAttribute('data-poll-option');
      const isSelected = id === selectedOption;
      btn.setAttribute('aria-checked', String(isSelected));
      btn.classList.toggle('poll-option--selected', isSelected);
      const img = btn.querySelector('img');
      if (img) {
        img.src = isSelected ? './assets/radio-checked.svg' : './assets/radio-unchecked.svg';
      }
    });
  }

  function renderPollResults() {
    if (!pollResultsContainer) return;
    const total = Object.values(pollVotes).reduce((sum, n) => sum + n, 0);
    pollResultsContainer.innerHTML = '';

    Object.entries(pollLabels).forEach(([id, label]) => {
      const count = pollVotes[id] || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;

      const row = document.createElement('div');
      row.className = 'poll-result-row';
      row.innerHTML = `
        <div class="poll-result-row__head">
          <span>${label}</span>
          <span>${pct}% (${count})</span>
        </div>
        <div class="poll-result-bar">
          <div class="poll-result-bar__fill" style="width: ${pct}%"></div>
        </div>
      `;
      pollResultsContainer.appendChild(row);
    });

    if (hasVoted) {
      const feedback = document.createElement('p');
      feedback.className = 'poll-feedback';
      feedback.textContent = 'Terima kasih atas partisipasi Anda!';
      pollResultsContainer.appendChild(feedback);
    }
  }

  function updatePollView() {
    if (!pollOptionsContainer || !pollResultsContainer || !pollToggleBtn) return;
    pollOptionsContainer.hidden = showingResults;
    pollResultsContainer.hidden = !showingResults;
    pollToggleBtn.textContent = showingResults ? 'Kembali' : 'Lihat Hasil';
    if (showingResults) {
      renderPollResults();
    }
  }

  if (pollOptionsContainer) {
    pollOptionsContainer.querySelectorAll('[data-poll-option]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedOption = btn.getAttribute('data-poll-option') || 'sangat-baik';
        renderPollSelection();
      });
    });
  }

  if (pollSubmitBtn) {
    pollSubmitBtn.addEventListener('click', () => {
      if (!hasVoted) {
        pollVotes[selectedOption] = (pollVotes[selectedOption] || 0) + 1;
        hasVoted = true;
        pollSubmitBtn.textContent = 'Sudah Memilih';
      }
      showingResults = true;
      updatePollView();
    });
  }

  if (pollToggleBtn) {
    pollToggleBtn.addEventListener('click', () => {
      showingResults = !showingResults;
      updatePollView();
    });
  }

  /* =======================================================
     3. SEARCH MODAL
     ======================================================= */
  const searchOpenBtn = document.getElementById('search-open-btn');
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const searchableItems = [
    {
      category: 'Berita',
      title: 'Khidmat dan Penuh Apresiasi, MAN IC Kota Palu Peringati Hari Guru Nasional 2026',
      href: '#berita',
    },
    {
      category: 'Berita',
      title: 'Gelar Seminar Riset Homestay 2026, MAN IC Kota Palu Uji Ketajaman Analisis 16 Tim Peneliti Muda',
      href: '#berita',
    },
    {
      category: 'Berita',
      title: 'Siapkan Ekosistem Ujian Tanpa Kendala, Proktor dan Teknisi MAN IC Kota Palu Ikuti Pelatihan Intensif',
      href: '#berita',
    },
    {
      category: 'Berita',
      title: 'Mantapkan Persiapan Asesmen Sumatif 2026/2027, MAN IC Palu Gelar Bimtek Pembelajaran Adaptif dan Ujian Digital',
      href: '#berita',
    },
    {
      category: 'Prestasi',
      title: 'Bertabur Prestasi dan Semangat Juang: Upacara Senin di MAN IC Kota Palu Diwarnai Apresiasi Capaian Nasional',
      href: '#prestasi',
    },
    {
      category: 'Layanan',
      title: 'Layanan — Standar pelayanan & e-layanan',
      href: '#layanan-cepat',
    },
    {
      category: 'Layanan',
      title: 'Survei — Kepuasan pelayanan masyarakat',
      href: '#jajak-pendapat',
    },
    {
      category: 'Layanan',
      title: 'Agenda — Jadwal & kegiatan madrasah',
      href: '#agenda',
    },
    {
      category: 'Layanan',
      title: 'Bank Data — Dokumen & data publik',
      href: '#tautan-terkait',
    },
    { category: 'Kepala Madrasah', title: 'Dr. Hj. Mardiati Rosmah, S.Ag., M.Ag', href: '#guru-staf' },
    { category: 'Guru & Staf', title: 'Januar Rachman, S.Pd, M.Pd', href: '#guru-staf' },
    { category: 'Guru & Staf', title: 'Rahmi Pertiwi, S.Pd', href: '#guru-staf' },
    { category: 'Guru & Staf', title: 'Aminuddin, S.Pd.Gr', href: '#guru-staf' },
    { category: 'Video', title: 'Studi Kolaborasi MAN IC Kota Palu 2026', href: '#video-terbaru' },
  ];

  function renderSearchResults(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchableItems.filter(
          (item) =>
            item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
        )
      : searchableItems.slice(0, 6);

    searchResults.innerHTML = '';
    if (matches.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'poll-question';
      empty.textContent = 'Tidak ada hasil yang cocok dengan pencarian Anda.';
      searchResults.appendChild(empty);
      return;
    }

    matches.forEach((item) => {
      const link = document.createElement('a');
      link.className = 'search-result-item';
      link.href = item.href;

      const tag = document.createElement('span');
      tag.className = 'search-result-item__tag';
      tag.textContent = item.category;

      const title = document.createElement('span');
      title.className = 'search-result-item__title';
      title.textContent = item.title;

      link.appendChild(tag);
      link.appendChild(title);
      link.addEventListener('click', () => closeModal(searchModal));
      searchResults.appendChild(link);
    });
  }

  if (searchOpenBtn && searchModal) {
    searchOpenBtn.addEventListener('click', () => {
      searchModal.hidden = false;
      renderSearchResults(searchInput ? searchInput.value : '');
      if (searchInput) searchInput.focus();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
  }

  /* =======================================================
     4. NEWS & VIDEO DETAIL MODALS
     ======================================================= */
  const newsModal = document.getElementById('news-modal');
  const newsModalTag = document.getElementById('news-modal-tag');
  const newsModalTitle = document.getElementById('news-modal-title');
  const newsModalDate = document.getElementById('news-modal-date');
  const newsModalExcerpt = document.getElementById('news-modal-excerpt');
  const newsModalAuthor = document.getElementById('news-modal-author');

  const videoModal = document.getElementById('video-modal');
  const videoModalTitle = document.getElementById('video-modal-title');

  function closeModal(modal) {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('[data-news-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!newsModal) return;
      if (newsModalTag) newsModalTag.textContent = trigger.getAttribute('data-news-category') || 'Berita Madrasah';
      if (newsModalTitle) newsModalTitle.textContent = trigger.getAttribute('data-news-title') || '';
      if (newsModalDate) newsModalDate.textContent = trigger.getAttribute('data-news-date') || '';
      if (newsModalExcerpt) {
        newsModalExcerpt.textContent =
          trigger.getAttribute('data-news-excerpt') ||
          'Informasi selengkapnya mengenai kegiatan dan berita terbaru MAN Insan Cendekia Kota Palu.';
      }
      const author = trigger.getAttribute('data-news-author');
      if (newsModalAuthor) {
        newsModalAuthor.textContent = author ? `Penulis: ${author}` : '';
        newsModalAuthor.hidden = !author;
      }
      newsModal.hidden = false;
    });
  });

  document.querySelectorAll('[data-video-title]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!videoModal || !videoModalTitle) return;
      videoModalTitle.textContent = trigger.getAttribute('data-video-title') || '';
      videoModal.hidden = false;
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
    backdrop.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(backdrop));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      [searchModal, newsModal, videoModal].forEach(closeModal);
    }
  });
});

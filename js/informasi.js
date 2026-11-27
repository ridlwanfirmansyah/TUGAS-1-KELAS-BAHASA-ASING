// Filter sesi berdasarkan bahasa dan tingkat kemampuan yang dipilih.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('filter-form');
  const languageFilter = document.getElementById('language-filter');
  const levelFilter = document.getElementById('level-filter');
  const cards = document.querySelectorAll('.session-card');
  const resultCount = document.getElementById('result-count');
  const emptyState = document.getElementById('empty-state');

  // Membaca parameter URL agar pilihan dari kartu Home dapat diterapkan otomatis.
  const params = new URLSearchParams(window.location.search);
  const languageFromUrl = params.get('bahasa');
  if (languageFromUrl && [...languageFilter.options].some(option => option.value === languageFromUrl)) {
    languageFilter.value = languageFromUrl;
  }

  function filterSessions() {
    const language = languageFilter.value;
    const level = levelFilter.value;
    let visible = 0;

    cards.forEach(card => {
      const languageMatch = language === 'Semua' || card.dataset.language === language;
      const levelMatch = level === 'Semua' || card.dataset.level === level;
      const showCard = languageMatch && levelMatch;
      card.hidden = !showCard;
      if (showCard) visible++;
    });

    resultCount.textContent = `Menampilkan ${visible} dari ${cards.length} sesi`;
    emptyState.hidden = visible !== 0;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    filterSessions();
  });
  languageFilter.addEventListener('change', filterSessions);
  levelFilter.addEventListener('change', filterSessions);
  form.addEventListener('reset', () => window.setTimeout(filterSessions, 0));
  filterSessions();
});

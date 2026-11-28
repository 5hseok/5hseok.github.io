(() => {
  'use strict';
  const books = JSON.parse(document.getElementById('reader-books').textContent);
  const view = window.createConceptView(books);
  const select = document.getElementById('examSelect');
  const search = document.getElementById('searchInput');
  const exams = [...new Set(books.map(book => book.exam))];
  const entries = books.map((book, index) => ({ ...book, index }));
  const byExam = exam => entries.filter(book => book.exam === exam);
  const listHash = exam => exam === exams[0] ? '#contents' : '#books-' + exam;
  function bookHash(entry) {
    const chapter = byExam(entry.exam).findIndex(item => item.index === entry.index) + 1;
    return entry.exam === 'SAP-C03' ? '#domain-' + chapter : listHash(entry.exam) + '/' + chapter;
  }
  for (const exam of exams) select.add(new Option(exam, exam));

  function openBook(index, sectionTitle) {
    const entry = entries[index];
    if (!entry) return;
    const target = typeof sectionTitle === 'string' && C03Outline.parse(entry.markdown).tasks.find(task => task.title === sectionTitle);
    const suffix = target ? '-' + target.id.split('.')[1] : '';
    history.pushState({ fromReader: true }, '', bookHash(entry) + suffix);
    render();
  }
  function renderList() {
    const term = search.value.trim().toLocaleLowerCase();
    const matches = byExam(select.value).filter(book => !term || (book.domain + ' ' + book.markdown).toLocaleLowerCase().includes(term));
    view.renderList(matches, openBook);
    document.getElementById('noBooks').hidden = matches.length > 0;
  }
  function render() {
    const hash = location.hash;
    const section = hash.match(/^#domain-(\d+)-(\d+)$/);
    const book = entries.find(entry => bookHash(entry) === (section ? '#domain-' + section[1] : hash));
    const exam = book?.exam || exams.find(item => listHash(item) === hash) || exams[0];
    if (select.value !== exam) search.value = '';
    select.value = exam;
    select.hidden = !!book;
    document.getElementById('navBack').hidden = !book;
    document.getElementById('view-library').classList.toggle('active', !book);
    document.getElementById('view-concept').classList.toggle('active', !!book);
    window.scrollTo(0, 0);
    if (!book) {
      document.getElementById('navTitle').textContent = 'CertLoop';
      document.title = exam + ' 개념집 · CertLoop';
      renderList();
      return;
    }
    document.title = book.domain + ' · CertLoop';
    const headings = view.renderBook(book.markdown, book.domain);
    view.runMermaid(document.getElementById('conceptContent'));
    if (section) {
      const target = headings.find(el => el.dataset.task === section[1] + '.' + section[2]);
      if (target) view.jumpToHeading(target.id);
    }
  }
  function closeBook() {
    if (history.state?.fromReader) history.back();
    else location.hash = listHash(select.value);
  }
  window.App = {
    closeDetail: closeBook, goHome: closeBook, openConceptDock: openBook,
    chooseExam(exam) { search.value = ''; location.hash = listHash(exam); },
    jumpToHeading: view.jumpToHeading
  };
  try { document.documentElement.dataset.theme = localStorage.getItem('aws_theme') || 'dark'; } catch {}
  search.addEventListener('input', renderList);
  window.addEventListener('hashchange', render);
  render();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(console.warn);
})();

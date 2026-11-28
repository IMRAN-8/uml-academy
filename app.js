(() => {
  'use strict';

  const COURSE = window.COURSE;
  const AUTHOR = window.AUTHOR_PROFILE || {};
  const app = document.getElementById('app');
  const moduleNav = document.getElementById('moduleNav');
  const breadcrumb = document.getElementById('breadcrumb');
  const searchInput = document.getElementById('globalSearch');
  const searchResults = document.getElementById('searchResults');
  const root = document.documentElement;
  const STORAGE_KEY = 'uml-academy-progress-v1';
  const THEME_KEY = 'uml-academy-theme-v1';
  let currentPage = 'home';
  let activePlayground = 'Use Case';
  let completed = readCompleted();

  function readCompleted() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return new Set(Array.isArray(saved) ? saved : []);
    } catch (_) { return new Set(); }
  }
  function saveCompleted() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed])); } catch (_) { /* local storage may be unavailable */ }
    updateProgress();
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function setBreadcrumb(title) {
    breadcrumb.innerHTML = `<button class="breadcrumb-home" data-page="home" aria-label="Return to home">⌂ Home</button><b>/</b><strong>${escapeHtml(title)}</strong>`;
  }
  function safeExternalUrl(value) {
    try {
      const url = new URL(String(value || '').trim());
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch (_) { return ''; }
  }
  function renderAuthorLinks() {
    const profiles = [
      ['Portfolio', AUTHOR.portfolioUrl],
      ['LinkedIn', AUTHOR.linkedinUrl],
      ['GitHub', AUTHOR.githubUrl]
    ];
    const links = profiles.map(([label, rawUrl]) => {
      const url = safeExternalUrl(rawUrl);
      return url
        ? `<a class="profile-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`
        : `<span class="profile-link profile-link-pending">${label} · add URL in profile.js</span>`;
    }).join('');
    return `<div class="profile-links">${links}</div>`;
  }
  function getModule(id) { return COURSE.modules.find(m => m.id === id); }
  function updateProgress() {
    const percent = Math.round((completed.size / COURSE.modules.length) * 100);
    document.getElementById('sideProgressText').textContent = `${percent}%`;
    document.getElementById('sideProgressBar').style.width = `${percent}%`;
    document.getElementById('sideProgressCount').textContent = `${completed.size} of ${COURSE.modules.length} modules completed`;
    if (currentPage === 'home') {
      const el = document.getElementById('homeProgressValue');
      if (el) el.textContent = `${percent}%`;
      const count = document.getElementById('homeProgressCount');
      if (count) count.textContent = `${completed.size} / ${COURSE.modules.length} modules completed`;
    }
    renderModuleNav();
  }
  function renderModuleNav() {
    const homeNav = document.getElementById('homeNav');
    if (homeNav) {
      homeNav.classList.toggle('active', currentPage === 'home');
      if (currentPage === 'home') homeNav.setAttribute('aria-current', 'page');
      else homeNav.removeAttribute('aria-current');
    }
    moduleNav.innerHTML = COURSE.modules.map(m => `
      <button class="nav-link ${currentPage === m.id ? 'active' : ''}" data-module="${m.id}">
        <span class="nav-icon">${m.icon}</span><span>${escapeHtml(m.title)}</span>
        ${completed.has(m.id) ? '<span class="nav-check">✓</span>' : `<span class="nav-number">${m.number}</span>`}
      </button>`).join('');
    moduleNav.querySelectorAll('[data-module]').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.module)));
  }
  function closeMobileNav() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobileBackdrop').classList.remove('show');
  }
  function navigate(page, hash) {
    currentPage = page;
    closeMobileNav();
    searchResults.hidden = true;
    searchInput.blur();
    if (page === 'home') renderHome();
    else if (getModule(page)) renderModule(page);
    else if (page === 'playground') renderPlayground();
    else if (page === 'glossary') renderGlossary();
    else renderAbout();
    renderModuleNav();
    if (hash) {
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.location.hash !== `#${page}`) history.replaceState(null, '', `#${page}`);
  }
  function renderHome() {
    setBreadcrumb('Overview');
    const cards = COURSE.modules.map(m => `
      <button class="module-card" data-open-module="${m.id}">
        <div class="card-top"><span class="card-icon">${m.icon}</span><span class="card-number">MODULE ${m.number}</span></div>
        <h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.short)}</p>
        <div class="card-bottom"><span>${m.duration} · ${escapeHtml(m.level)}</span><span class="card-arrow">${completed.has(m.id) ? '✓' : '↗'}</span></div>
      </button>`).join('');
    app.innerHTML = `
      <section class="hero">
        <span class="eyebrow">A practical learning path · Software engineering</span>
        <h1>Software Modeling,<br>Made Clear.</h1>
        <p>Learn UML from the ground up. Explore the theory, follow practical examples, read visual diagrams, and test what you understand.</p>
        <div class="hero-actions"><button class="btn btn-primary" id="startLearning">Start learning <span>→</span></button><button class="btn btn-secondary" data-page="playground">Open UML playground</button></div>
      </section>
      <div class="stats-row">
        <div class="stat-card"><strong>6</strong><span>Learning modules</span></div>
        <div class="stat-card"><strong>20+</strong><span>Guided lessons</span></div>
        <div class="stat-card"><strong id="homeProgressValue">${Math.round(completed.size / COURSE.modules.length * 100)}%</strong><span id="homeProgressCount">${completed.size} / ${COURSE.modules.length} modules completed</span></div>
      </div>
      <div class="section-heading"><div><div class="section-kicker">The curriculum</div><h2>Choose a learning module</h2><p>Follow the modules in order or jump directly to a topic.</p></div></div>
      <div class="module-grid">${cards}</div>
      <div class="section-heading"><div><div class="section-kicker">A simple way to learn</div><h2>Understand each idea in context</h2></div></div>
      <div class="callout"><strong>Study tip:</strong> Read the explanation first, inspect the diagram, then try to redraw the same model from memory. Use the quiz to check your understanding.</div>`;
    document.getElementById('startLearning').addEventListener('click', () => navigate(COURSE.modules[0].id));
    app.querySelectorAll('[data-open-module]').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.openModule)));
  }
  function renderDiagram(title, code) {
    const id = `diagram-${Math.random().toString(36).slice(2, 9)}`;
    return `<div class="diagram-card"><div class="diagram-header"><span>${escapeHtml(title || 'UML diagram')}</span><span>VISUAL MODEL</span></div><div class="diagram-area"><pre id="${id}" class="mermaid">${escapeHtml(code)}</pre></div></div>`;
  }
  async function renderMermaid(container = app) {
    if (!window.mermaid) {
      container.querySelectorAll('.diagram-area, #playgroundPreview').forEach(el => { el.innerHTML = '<p class="diagram-error">Diagrams need an internet connection to load the Mermaid library.</p>'; });
      return;
    }
    const theme = root.dataset.theme === 'light' ? 'default' : 'dark';
    window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme, flowchart: { curve: 'basis', useMaxWidth: true }, sequence: { useMaxWidth: true }, class: { useMaxWidth: true }, state: { useMaxWidth: true } });
    try {
      await window.mermaid.run({ nodes: [...container.querySelectorAll('pre.mermaid')] });
    } catch (err) {
      console.warn('Mermaid rendering issue:', err);
    }
  }
  function renderModule(id) {
    const m = getModule(id);
    if (!m) return renderHome();
    setBreadcrumb(m.title);
    const lessonHtml = m.lessons.map((lesson, i) => {
      const points = lesson.points?.length ? `<ul>${lesson.points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>` : '';
      const example = lesson.example ? `<div class="example-box"><div class="example-label">Example</div><p>${escapeHtml(lesson.example).replace(/\n/g, '<br>')}</p></div>` : '';
      const code = lesson.code ? `<pre class="code-sample">${escapeHtml(lesson.code)}</pre>` : '';
      const diagram = lesson.diagram ? renderDiagram(lesson.diagramTitle, lesson.diagram) : '';
      const takeaway = lesson.takeaway ? `<div class="takeaway"><strong>Remember</strong><span>${escapeHtml(lesson.takeaway)}</span></div>` : '';
      return `<section class="lesson-block" id="lesson-${i}"><span class="lesson-number">LESSON ${String(i + 1).padStart(2,'0')}</span><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.intro)}</p>${points}${example}${code}${diagram}${takeaway}</section>`;
    }).join('');
    const objectives = m.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join('');
    const toc = m.lessons.map((l, i) => `<button data-scroll-lesson="${i}">${String(i+1).padStart(2,'0')} &nbsp; ${escapeHtml(l.title)}</button>`).join('');
    app.innerHTML = `
      <div class="page-head"><span class="eyebrow">MODULE ${m.number} · ${escapeHtml(m.level)} · ${m.duration}</span><h1>${escapeHtml(m.title)}</h1><p>${escapeHtml(m.overview)}</p></div>
      <div class="callout" style="margin-bottom:20px"><strong>Learning goals</strong><ul style="margin:7px 0 0;padding-left:18px">${objectives}</ul></div>
      <div class="module-layout"><div class="lesson-main">${lessonHtml}
        <section class="quiz-card" id="module-quiz"><h3>Knowledge check</h3><p>Answer the questions, then check your result. You can retry as many times as you like.</p>
          ${m.quiz.map((q, i) => `<div class="quiz-question" data-question="${i}"><strong>${i+1}. ${escapeHtml(q.q)}</strong>${q.options.map((opt, j) => `<label class="quiz-option"><input type="radio" name="q${i}" value="${j}"><span>${escapeHtml(opt)}</span></label>`).join('')}<div class="quiz-feedback" id="feedback-${i}"></div></div>`).join('')}
          <div class="hero-actions" style="margin-top:12px"><button class="btn btn-primary" id="checkQuiz">Check answers</button><button class="btn btn-secondary" id="resetQuiz">Try again</button></div>
          <div id="quizScore" class="quiz-feedback" aria-live="polite"></div>
        </section>
        <div class="module-footer"><button class="btn btn-secondary" id="previousModule">← Previous module</button><button class="btn btn-primary" id="completeModule">${completed.has(m.id) ? 'Completed ✓' : 'Mark module complete ✓'}</button><button class="btn btn-secondary" id="nextModule">Next module →</button></div>
      </div><aside class="lesson-toc"><strong>ON THIS PAGE</strong>${toc}</aside></div>`;
    app.querySelectorAll('[data-scroll-lesson]').forEach(btn => btn.addEventListener('click', () => document.getElementById(`lesson-${btn.dataset.scrollLesson}`).scrollIntoView({behavior:'smooth'})));
    document.getElementById('checkQuiz').addEventListener('click', () => checkQuiz(m));
    document.getElementById('resetQuiz').addEventListener('click', () => resetQuiz(m));
    document.getElementById('completeModule').addEventListener('click', () => {
      completed.add(m.id); saveCompleted();
      const button = document.getElementById('completeModule');
      button.textContent = 'Completed ✓';
      button.classList.remove('btn-primary'); button.classList.add('btn-secondary');
    });
    const index = COURSE.modules.findIndex(x => x.id === m.id);
    document.getElementById('previousModule').addEventListener('click', () => navigate(COURSE.modules[Math.max(0,index-1)].id));
    document.getElementById('nextModule').addEventListener('click', () => navigate(COURSE.modules[Math.min(COURSE.modules.length-1,index+1)].id));
    renderMermaid(app);
  }
  function checkQuiz(m) {
    let correct = 0;
    let answered = 0;
    m.quiz.forEach((q, i) => {
      const selected = app.querySelector(`input[name="q${i}"]:checked`);
      const feedback = document.getElementById(`feedback-${i}`);
      feedback.className = 'quiz-feedback';
      if (!selected) { feedback.textContent = 'Choose an answer.'; return; }
      answered++;
      if (Number(selected.value) === q.answer) {
        correct++; feedback.textContent = `Correct. ${q.explain}`; feedback.classList.add('correct');
      } else {
        feedback.textContent = `Not quite. ${q.explain}`; feedback.classList.add('incorrect');
      }
    });
    const score = document.getElementById('quizScore');
    score.textContent = `Result: ${correct} out of ${m.quiz.length} correct. ${answered < m.quiz.length ? `You answered ${answered} of ${m.quiz.length}; answer the remaining questions too.` : (correct === m.quiz.length ? 'Excellent work!' : 'Review the explanations and try again.')}`;
  }
  function resetQuiz(m) {
    m.quiz.forEach((_, i) => {
      app.querySelectorAll(`input[name="q${i}"]`).forEach(input => { input.checked = false; });
      const feedback = document.getElementById(`feedback-${i}`);
      feedback.textContent = ''; feedback.className = 'quiz-feedback';
    });
    document.getElementById('quizScore').textContent = '';
  }
  function renderPlayground() {
    setBreadcrumb('UML Playground');
    const labels = Object.keys(COURSE.playground);
    app.innerHTML = `
      <div class="page-head"><span class="eyebrow">INTERACTIVE TOOL</span><h1>UML Playground</h1><p>Choose a diagram type, edit the Mermaid code, and render your own model. Start with an example, then change the names and relationships.</p></div>
      <div class="callout" style="margin-bottom:17px"><strong>How to use it:</strong> Select a sample, edit the code on the left, and press Render. This playground uses Mermaid syntax, which is a text-based way to create diagrams.</div>
      <div class="playground-layout"><div class="playground-tabs">${labels.map(label => `<button data-sample="${escapeHtml(label)}" class="${label === activePlayground ? 'active' : ''}">${escapeHtml(label)}</button>`).join('')}</div>
        <section class="playground-panel"><div class="playground-toolbar"><div><strong id="playgroundTitle">${escapeHtml(activePlayground)} diagram</strong><br><span>Editable example</span></div><div class="hero-actions"><button class="btn btn-secondary" id="resetDiagram">Reset</button><button class="btn btn-primary" id="renderDiagram">Render diagram →</button></div></div>
          <div class="playground-body"><div class="editor-wrap"><label for="diagramEditor">MERMAID SOURCE</label><textarea id="diagramEditor" spellcheck="false"></textarea></div><div class="preview-wrap"><div class="preview-label">LIVE PREVIEW</div><div id="playgroundPreview"><span style="color:var(--muted);font-size:10px">Your rendered diagram will appear here.</span></div></div></div>
        </section></div>
      <p style="color:var(--muted);font-size:10px;margin-top:13px">Note: The editor supports Mermaid diagram syntax, not every feature of a full desktop UML modeling application.</p>`;
    setPlaygroundSample(activePlayground, true);
    app.querySelectorAll('[data-sample]').forEach(btn => btn.addEventListener('click', () => {
      activePlayground = btn.dataset.sample;
      app.querySelectorAll('[data-sample]').forEach(b => b.classList.toggle('active', b.dataset.sample === activePlayground));
      setPlaygroundSample(activePlayground, true);
    }));
    document.getElementById('renderDiagram').addEventListener('click', renderPlaygroundPreview);
    document.getElementById('resetDiagram').addEventListener('click', () => setPlaygroundSample(activePlayground, true));
  }
  function setPlaygroundSample(name, render) {
    const editor = document.getElementById('diagramEditor');
    if (!editor) return;
    editor.value = COURSE.playground[name];
    document.getElementById('playgroundTitle').textContent = `${name} diagram`;
    if (render) renderPlaygroundPreview();
  }
  async function renderPlaygroundPreview() {
    const preview = document.getElementById('playgroundPreview');
    if (!preview) return;
    const source = document.getElementById('diagramEditor').value.trim();
    if (!source) { preview.textContent = 'Enter Mermaid diagram code first.'; return; }
    if (!window.mermaid) { preview.textContent = 'Mermaid needs an internet connection to load.'; return; }
    preview.innerHTML = '';
    const pre = document.createElement('pre');
    pre.className = 'mermaid';
    pre.textContent = source;
    preview.appendChild(pre);
    try {
      const theme = root.dataset.theme === 'light' ? 'default' : 'dark';
      window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme, flowchart: { curve: 'basis', useMaxWidth: true }, sequence: { useMaxWidth: true } });
      await window.mermaid.run({ nodes: [pre] });
    } catch (err) {
      preview.innerHTML = '<p class="diagram-error">Could not render this diagram. Check the Mermaid syntax, then try again.</p>';
      console.error(err);
    }
  }
  function renderGlossary() {
    setBreadcrumb('Glossary');
    const sorted = [...COURSE.glossary].sort((a,b) => a[0].localeCompare(b[0]));
    app.innerHTML = `<div class="page-head"><span class="eyebrow">QUICK REFERENCE</span><h1>UML Glossary</h1><p>Short definitions of important terms used throughout the learning modules.</p></div>
      <label class="search-box" style="width:min(420px,100%);margin-bottom:17px" for="glossarySearch"><span>⌕</span><input id="glossarySearch" type="search" placeholder="Filter glossary terms..."></label>
      <div class="glossary-list" id="glossaryList">${sorted.map(([term, def]) => `<article class="glossary-item" data-term="${escapeHtml(term.toLowerCase())}"><strong>${escapeHtml(term)}</strong><p>${escapeHtml(def)}</p></article>`).join('')}</div>`;
    document.getElementById('glossarySearch').addEventListener('input', e => {
      const term = e.target.value.trim().toLowerCase();
      app.querySelectorAll('.glossary-item').forEach(item => item.hidden = !item.dataset.term.includes(term) && !item.textContent.toLowerCase().includes(term));
    });
  }
  function renderAbout() {
    setBreadcrumb('About this course');
    app.innerHTML = `<div class="page-head"><span class="eyebrow">ABOUT THE RESOURCE</span><h1>Learn modeling by building a mental model.</h1><p>This open learning resource introduces the Software Modeling and UML topics covered in the supplied lecture slides.</p></div>
      <div class="about-grid"><section class="info-card"><h3>What this website covers</h3><p>The curriculum follows the uploaded 48-page presentation, <em>Software Modeling – UML</em>. Its main topic sequence is:</p><ul><li>Use case diagrams, use case descriptions, and advanced use case relationships</li><li>Package diagrams and dependencies</li><li>Class diagrams, associations, multiplicity, aggregation, composition, generalization, and interfaces</li><li>Sequence diagrams and interaction fragments</li><li>State diagrams and state behavior</li><li>Activity diagrams, concurrency, and swimlanes</li></ul><p>Short examples and extra practice questions have been added to make the slide concepts easier to study independently.</p></section>
      <section class="info-card"><h3>How to study</h3><ol><li>Read the theory in order.</li><li>Study the worked example.</li><li>Trace each message, relationship, or transition in the diagram.</li><li>Try the quiz without looking at the explanation.</li><li>Use the Playground to experiment.</li></ol></section>
      <section class="info-card"><h3>Source and acknowledgement</h3><p>Primary course source: the user-provided lecture PDF titled <em>Software Modeling – UML</em> (48 pages). The slides cite Lethbridge and Laganière, <em>Object-Oriented Software Engineering: Practical Software Development using UML and Java</em> (2005), among their source materials.</p><p>This website is an educational companion, not a replacement for the original lecture material or textbook. The examples are adapted or newly written for teaching.</p></section>
      <section class="info-card"><h3>Technology</h3><p>Built with HTML, CSS, and vanilla JavaScript. Mermaid.js renders the diagrams. Progress is stored in this browser only. No account or server is required.</p><p>To publish: upload the project files to a GitHub repository and enable GitHub Pages from the repository settings.</p></section>
      <section class="info-card author-card"><span class="eyebrow">ABOUT THE CREATOR</span><div class="author-heading"><div class="author-avatar">${escapeHtml((AUTHOR.name || 'I').trim().charAt(0).toUpperCase())}</div><div><h3>${escapeHtml(AUTHOR.name || 'Website creator')}</h3><p class="author-headline">${escapeHtml(AUTHOR.headline || 'Software Modeling learner')}</p></div></div><p><strong>${escapeHtml(AUTHOR.department || '')}</strong><br>${escapeHtml(AUTHOR.university || '')}<br>${escapeHtml(AUTHOR.country || '')}</p><p>This learning resource was created as an educational project to make Software Modeling and UML easier to understand through guided lessons, examples, and diagrams.</p>${renderAuthorLinks()}<p class="profile-edit-note"></p></section></div>`;
  }
  function allSearchItems() {
    const items = [];
    COURSE.modules.forEach(m => {
      items.push({ title: m.title, subtitle: `Module ${m.number} · ${m.short}`, page: m.id });
      m.lessons.forEach((l, i) => items.push({ title: l.title, subtitle: `${m.title} · Lesson ${i+1}`, page: m.id, hash: `lesson-${i}` }));
    });
    COURSE.glossary.forEach(([term, def]) => items.push({ title: term, subtitle: `Glossary · ${def}`, page: 'glossary' }));
    return items;
  }
  const searchable = allSearchItems();
  function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) { searchResults.hidden = true; return; }
    const results = searchable.filter(item => `${item.title} ${item.subtitle}`.toLowerCase().includes(query)).slice(0, 8);
    searchResults.innerHTML = results.length ? results.map((item, i) => `<button data-search-index="${i}"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.subtitle)}</small></button>`).join('') : '<div style="padding:12px;color:var(--muted);font-size:10px">No matching topics found.</div>';
    searchResults.hidden = false;
    searchResults.querySelectorAll('[data-search-index]').forEach((btn, i) => btn.addEventListener('click', () => {
      const item = results[i];
      navigate(item.page, item.hash);
    }));
  }
  searchInput.addEventListener('input', handleSearch);
  searchInput.addEventListener('keydown', e => { if (e.key === 'Escape') { searchResults.hidden = true; searchInput.value = ''; } });
  document.addEventListener('click', e => { if (!e.target.closest('.search-box') && !e.target.closest('.search-results')) searchResults.hidden = true; });
  document.addEventListener('click', e => {
    const pageBtn = e.target.closest('[data-page]');
    if (pageBtn && !pageBtn.dataset.module) navigate(pageBtn.dataset.page);
    if (e.target.closest('[data-home]')) { e.preventDefault(); navigate('home'); }
    if (e.target.closest('[data-about]')) { e.preventDefault(); navigate('about'); }
  });
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    if (currentPage === 'playground') renderPlaygroundPreview();
    else renderMermaid(app);
  });
  document.getElementById('mobileMenu').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('mobileBackdrop').classList.add('show');
  });
  document.getElementById('mobileBackdrop').addEventListener('click', closeMobileNav);
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); searchInput.focus(); }
  });
  try { root.dataset.theme = localStorage.getItem(THEME_KEY) || 'dark'; } catch (_) { root.dataset.theme = 'dark'; }
  const initial = window.location.hash.replace('#','');
  updateProgress();
  navigate(getModule(initial) || ['playground','glossary','about'].includes(initial) ? initial : 'home');
})();

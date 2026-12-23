const symbols = {
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  home: '<path d="m3 10 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  quiz: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10l1 1 2-2m2 1h2m-7 6 1 1 2-2m2 1h2"/>',
  cards: '<rect x="6" y="6" width="14" height="15" rx="2"/><path d="M3 16V5a2 2 0 0 1 2-2h11m-6 8h6m-6 4h4"/>',
  bulb: '<path d="M9 18h6m-5 3h4m-5-6c0-1-.7-1.3-1.5-2.2A5.5 5.5 0 1 1 17.5 8c0 2.2-.8 3.4-2 4.8-.8.9-1.5 1.2-1.5 2.2"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5m4-2v7"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-1a7 5 0 0 1 14 0v1"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  cross: '<path d="m6 6 12 12m0-12L6 18"/>',
  flip: '<path d="M4 11a8 8 0 0 1 15-2m0-5v5h-5m6 4a8 8 0 0 1-15 2m0 5v-5h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
}

const total = 40;
const subjects = {
  philosophy: {
    prefix: '',
    label: 'Triết học',
    name: 'Triết học Mác – Lênin',
    heading: ['Ôn tập Triết học', 'Mác – Lênin'],
    intro: 'Luyện câu hỏi theo dạng đề, ôn nhanh bằng flashcard và nối các khái niệm qua từ khóa.',
    bank: [...questions, ...extraQuestions, ...newPhilosophyQuestions, ...philosophyScenarios],
    quotas: [8, 8, 14, 10],
    original: questions,
    topics, flashcards, notes,
    tips: philosophyExamTips,
    storageKey: 'cong-on-triet-v1',
    sources: [
      ['Giáo trình trong thư mục', 'GIÁO TRÌNH TRIẾT HỌC MÁC - LÊNIN - 2026.pdf'],
      ['Đề cương ĐHQG-HCM', 'https://courses.vnuhcm.edu.vn/clients/courses/159?locale=en'],
      ['Câu tham khảo ĐH Duy Tân', 'https://xhnv.duytan.edu.vn/activities-4gow4/he-thong-cau-hoi-trac-nghiem-tham-khao-chuong-oteg7'],
      ['Đề tham khảo CA3 của Bộ Công an', 'https://cdn.hvcsnd.edu.vn/uploads/2025/05/16/9/CA3-1747222356655.pdf#page=4'],
    ],
  },
  law: {
    prefix: 'phap-luat/',
    label: 'Pháp luật đại cương',
    name: 'Pháp luật đại cương',
    heading: ['Ôn tập Pháp luật', 'đại cương'],
    intro: 'Luyện trắc nghiệm theo sáu chương của học phần SP1007, có tình huống và căn cứ trong lời giải.',
    bank: [...lawQuestions, ...lawFinalPractice, ...lawAdditionalQuestions],
    quotas: [7, 8, 9, 7, 5, 4],
    topics: lawTopics,
    flashcards: lawFlashcards,
    notes: lawNotes,
    tips: lawExamTips,
    workedExamples: lawWorkedExamples,
    theory: lawTheory,
    storageKey: 'cong-on-phap-luat-sp1007-v1',
    sources: lawSources,
  },
};

const modes = [
  { id: 'bai-test', label: 'Bài test', icon: 'quiz', color: 'green', title: 'Bài test 40 câu',
    count: subject => `Ngân hàng ${subject.bank.length} câu`, description: 'Mỗi đề lấy 40 câu. Chọn đáp án để xem lời giải ngay.', action: 'Vào phòng thi' },
  { id: 'flashcard', label: 'Flashcard', icon: 'cards', color: 'purple', title: 'Flashcard',
    count: subject => `${subject.flashcards.length} thẻ`, description: 'Tự nhẩm đáp án, lật thẻ để kiểm tra rồi đánh dấu thẻ đã nhớ.', action: 'Mở bộ thẻ' },
  { id: 'meo-nho', label: 'Mẹo nhớ', icon: 'bulb', color: 'gold', title: 'Mẹo nhớ & liên kết',
    count: subject => `${subject.notes.length + subject.tips.length + (subject.workedExamples?.length ?? 0)} mục`, description: 'Nhớ từ khóa, nhận ra bẫy và phân biệt các lựa chọn gần nghĩa.', action: 'Xem mẹo nhớ' },
];

const home = { id: 'tong-quan', label: 'Tổng quan', icon: 'home' };
const theoryMode = {
  id: 'ly-thuyet', label: 'Lý thuyết', icon: 'book', color: 'blue', title: 'Lý thuyết',
  count: course => `${course.theory.length} chương`,
  description: 'Đọc trọng tâm SP1007 theo chương, có ví dụ và điều luật để tra lại.',
  action: 'Đọc lý thuyết',
};
const letters = ['A', 'B', 'C', 'D'];
const main = document.querySelector('main');
const studyState = new Map();
let subject;
let progress;
let deck;

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const selected = Math.floor(Math.random() * (i + 1));
    [items[i], items[selected]] = [items[selected], items[i]];
  }
  return items;
}

function createAttempt(course, previous = [], seen = []) {
  const previousIds = new Set(previous);
  const seenIds = new Set(seen);
  const priority = id => previousIds.has(id) ? 2 : seenIds.has(id) ? 1 : 0;
  return shuffle(course.quotas.flatMap((quota, topic) => {
    const pool = course.bank.flatMap((item, id) => item[0] === topic ? [id] : []);
    return shuffle(pool).sort((a, b) => priority(a) - priority(b)).slice(0, quota);
  }));
}

function questionIds(value, size) {
  return Array.isArray(value)
    ? [...new Set(value.filter(id => Number.isInteger(id) && id >= 0 && id < size))]
    : [];
}

function loadProgress(course) {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(course.storageKey)) || {};
  } catch {
    // Study modes remain usable when browser storage is unavailable.
  }
  let answers = Array.isArray(saved.answers)
    ? saved.answers.slice(0, total).map(value => Number.isInteger(value) && value >= 0 && value < letters.length ? value : null)
    : [];
  const storedIds = questionIds(saved.attempt, course.bank.length);
  const hasValidAttempt = storedIds.length === total && saved.attempt.length === total;
  let attempt = storedIds;
  if (!hasValidAttempt) {
    if (course.original && saved.attempt === undefined && answers.some(value => value !== null)) {
      // Before the bank was expanded, a saved answer index always referred to the fixed original order.
      attempt = course.original.map((_, id) => id);
    } else {
      attempt = createAttempt(course);
      answers = [];
    }
  }
  const cursor = Number.isInteger(saved.cursor) ? saved.cursor : 0;
  const complete = answers.length === total && answers.every(value => value !== null);
  const startedAt = Number.isFinite(saved.startedAt) && saved.startedAt > 0 ? saved.startedAt : null;
  return {
    attempt,
    seen: [...new Set([...questionIds(saved.seen, course.bank.length), ...attempt])],
    answers,
    cursor: Math.max(0, Math.min(complete ? total : total - 1, cursor)),
    startedAt,
    finishedAt: complete && cursor === total && startedAt && saved.finishedAt >= startedAt && Number.isFinite(saved.finishedAt)
      ? saved.finishedAt : null,
    best: Number.isInteger(saved.best) && saved.best >= 0 && saved.best <= total ? saved.best : null,
    known: Array.isArray(saved.known)
      ? questionIds(saved.known, course.flashcards.length)
      : [],
  };
}

function saveProgress() {
  try {
    localStorage.setItem(subject.storageKey, JSON.stringify(progress));
  } catch {
    // The current tab still keeps progress in memory.
  }
}

function availableModes(course) {
  return course.theory ? [theoryMode, ...modes] : modes;
}

function getRoute() {
  const hash = location.hash.slice(1);
  const course = hash === 'phap-luat' || hash.startsWith(subjects.law.prefix) ? subjects.law : subjects.philosophy;
  const [pageId, chapterId] = hash.slice(course.prefix.length).split('/');
  const page = availableModes(course).find(link => link.id === pageId) || home;
  const chapter = Number(chapterId) - 1;
  return { course, page, chapter: course.theory?.[chapter] ? chapter : 0 };
}

function activateSubject(course) {
  if (subject === course) return;
  subject = course;
  if (studyState.has(course)) {
    ({ progress, deck } = studyState.get(course));
    return;
  }
  progress = loadProgress(course);
  deck = { topic: 'all', current: 0, flipped: false };
  studyState.set(course, { progress, deck });
  saveProgress();
}

function pageLink(id, course = subject) {
  const pageId = id === theoryMode.id && !course.theory ? home.id : id;
  return `#${course.prefix}${pageId}`;
}

function chapterLink(index) {
  return pageLink(`${theoryMode.id}/${index + 1}`);
}

function renderNavigation(page) {
  document.querySelector('#sidebar').innerHTML = `
    <a class="brand" href="${pageLink(home.id)}">
      <span class="brand-icon">${icon('book')}</span>
      <span><strong>Cổng ôn tập</strong><small>Triết học & Pháp luật</small></span>
    </a>
    <div class="eyebrow nav-label">Điều hướng</div>
    <nav aria-label="Các trang ôn tập"${subject.theory ? ' class="nav-with-theory"' : ''}>
      ${[home, ...availableModes(subject)].map(link => `<a class="nav-link" href="${pageLink(link.id)}" ${page === link ? 'aria-current="page"' : ''}>${icon(link.icon)}<span>${link.label}</span></a>`).join('')}
    </nav>
    <div class="sidebar-foot">
      <span class="avatar">${icon('user')}</span>
      <span><strong>Tiến độ cá nhân</strong><small>Lưu trên trình duyệt</small></span>
    </div>`;
  document.querySelector('#topbar').innerHTML = `
    <div class="crumbs"><a href="${pageLink(home.id)}">${subject.name}</a>${icon('chevron')}<strong>${page.label}</strong></div>
    <nav class="subject-switch" aria-label="Chọn môn học">
      ${Object.values(subjects).map(course => `<a href="${pageLink(page.id, course)}" ${subject === course ? 'aria-current="true"' : ''}>${course.label}</a>`).join('')}
    </nav>`;
}

function getQuizAction() {
  if (progress.cursor === total) return 'Xem kết quả';
  return progress.startedAt || answeredCount() ? 'Tiếp tục bài test' : 'Bắt đầu bài test';
}

function renderHome() {
  return `
    <section class="hero ${subject === subjects.law ? 'law-hero' : ''}">
      <div>
        <div class="eyebrow">${icon('cap')} Ôn thi học phần</div>
        <h1>${subject.heading[0]}<br><em>${subject.heading[1]}</em></h1>
        <p>${subject.intro}</p>
        <a class="btn light" href="${pageLink('bai-test')}">${getQuizAction()} ${icon('arrow')}</a>
      </div>
    </section>
    <section aria-labelledby="study-modes">
      <div class="section-head"><div><h2 id="study-modes">Chọn cách ôn tập</h2></div></div>
      <div class="mode-grid${subject.theory ? ' mode-grid-four' : ''}">
        ${availableModes(subject).map(mode => `<a class="mode-card" href="${pageLink(mode.id)}">
          <div class="mode-top"><span class="tile ${mode.color}">${icon(mode.icon)}</span><span class="chip">${mode.count(subject)}</span></div>
          <h3>${mode.title}</h3><p>${mode.description}</p>
          <span class="card-link">${mode.id === 'bai-test' ? getQuizAction() : mode.action} ${icon('arrow')}</span>
        </a>`).join('')}
      </div>
    </section>
    <div class="overview">
      <section class="panel">
        <h2>Chuyên đề trọng tâm</h2>
        <ul class="topic-list">${subject.topics.map((topic, i) => `<li><span class="dot dot-${i}"></span>${topic}</li>`).join('')}</ul>
      </section>
      <section class="panel">
        <h2>Tiến độ của bạn</h2>
        <div class="metric-row"><span>Điểm cao nhất</span><strong>${progress.best === null ? 'Chưa có kết quả' : `${progress.best}/${total}`}</strong></div>
        <div class="metric-row"><span>Flashcard đã nhớ</span><strong>${progress.known.length}/${subject.flashcards.length} thẻ</strong></div>
      </section>
    </div>`;
}

function pageHeading(title, subtitle) {
  return `<div class="page-head"><h1 class="page-title">${title}</h1><p>${subtitle}</p></div>`;
}

function correctAt(index) {
  return subject.bank[progress.attempt[index]][2].findIndex(([, reason]) => reason === null);
}

function scoreAttempt() {
  return progress.answers.filter((answer, index) => answer === correctAt(index)).length;
}

function hasAnswer(index) {
  return Number.isInteger(progress.answers[index]);
}

function answeredCount() {
  return progress.answers.filter(Number.isInteger).length;
}

function elapsedTime() {
  const seconds = Math.max(0, Math.floor(((progress.finishedAt ?? Date.now()) - progress.startedAt) / 1000));
  const hours = Math.floor(seconds / 3600);
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60];
  if (hours) parts.unshift(hours);
  return parts.map(part => String(part).padStart(2, '0')).join(':');
}

function updateTimer() {
  const timer = main.querySelector('#quiz-time');
  if (timer) timer.textContent = elapsedTime();
}

function questionSource(topic, article, source = topic) {
  if (subject !== subjects.law) return '';
  const [name, url] = subject.sources[source];
  return `<p class="source-line">${article ? `<b>${article}</b> · ` : ''}<a href="${url}" target="_blank" rel="noopener">${name}</a></p>`;
}

function explainDistractors(options, selected) {
  return `<ul class="choice-explanations">${options.map(([, reason], index) => reason ? `
    <li><b>${letters[index]}${index === selected ? ' · Bạn chọn' : ''}</b><span>${reason}</span></li>` : '').join('')}</ul>`;
}

function renderQuiz() {
  if (progress.cursor === total) return renderResults();
  if (progress.startedAt === null) {
    progress.startedAt = Date.now();
    saveProgress();
  }
  const index = progress.cursor;
  const [topic, prompt, options, explanation, article, source] = subject.bank[progress.attempt[index]];
  const selected = progress.answers[index];
  const answered = hasAnswer(index);
  const correct = correctAt(index);
  const right = selected === correct;
  const score = scoreAttempt();
  const completed = answeredCount();

  return `
    ${pageHeading('Bài test 40 câu', `${subject.name} · Ngân hàng ${subject.bank.length} câu. Chọn đáp án để xem lời giải.`)}
    <div class="quiz-layout">
      <section class="panel quiz-card" aria-labelledby="question">
        <div class="quiz-meta">
          <strong>Câu ${index + 1} / ${total}</strong><span class="chip">${subject.topics[topic]}</span>
          <div class="quiz-clock" title="Thời gian từ lúc mở đề đến khi xem kết quả">${icon('clock')} <span class="sr-only">Thời gian làm bài</span><span id="quiz-time" role="timer">${elapsedTime()}</span></div>
        </div>
        <div class="progress" role="progressbar" aria-label="Số câu đã trả lời" aria-valuenow="${completed}" aria-valuemax="${total}"><span style="width:${completed / total * 100}%"></span></div>
        <h2 id="question" tabindex="-1">${prompt}</h2>
        <div class="options">${options.map(([value], i) => {
          const state = answered && i === correct ? 'right' : answered && i === selected ? 'wrong' : '';
          return `<button type="button" class="option ${state}" data-answer="${i}" ${answered ? 'disabled' : ''}>
            <span class="letter">${letters[i]}</span><span>${value}</span>
            ${state ? icon(state === 'right' ? 'check' : 'cross') : ''}
          </button>`;
        }).join('')}</div>
        ${answered ? `<div class="feedback ${right ? '' : 'wrong'}" id="feedback" tabindex="-1">
          <strong>${right ? 'Chính xác!' : `Chưa đúng. Đáp án đúng là ${letters[correct]}.`}</strong>
          ${subject !== subjects.law && !right ? `<p><b>Vì sao không chọn ${letters[selected]}?</b> ${options[selected][1]}</p>` : ''}
          <p>${explanation}</p>
          ${subject === subjects.law ? explainDistractors(options, selected) : ''}
          ${questionSource(topic, article, source)}
        </div>` : ''}
        <div class="quiz-footer">
          <small>Phím tắt A, B, C hoặc D</small>
          <button type="button" class="btn" data-action="next" ${answered ? '' : 'disabled'}>
            ${completed === total ? 'Xem kết quả' : index + 1 === total ? 'Đến câu chưa làm' : 'Câu tiếp theo'} ${icon('arrow')}
          </button>
        </div>
      </section>
      <aside class="panel" aria-label="Tiến độ làm bài">
        <h2>Tiến độ bài test</h2>
        <div class="metric-row"><span>Đã trả lời</span><strong>${completed}/${total}</strong></div>
        <div class="metric-row"><span>Số câu đúng</span><strong>${score}</strong></div>
        <div class="question-grid" aria-label="Chuyển đến câu hỏi">${progress.attempt.map((_, i) => {
          const status = !hasAnswer(i) ? '' : progress.answers[i] === correctAt(i) ? 'right' : 'wrong';
          const label = status === 'right' ? 'đúng' : status === 'wrong' ? 'sai' : 'chưa trả lời';
          return `<button type="button" class="${status}" data-question="${i}" ${index === i ? 'aria-current="step"' : ''} aria-label="Câu ${i + 1}, ${label}" title="Câu ${i + 1}, ${label}">${i + 1}</button>`;
        }).join('')}</div>
        <div class="legend"><span class="good">✓ Đúng</span><span class="bad">✕ Sai</span><span class="muted">○ Chưa làm</span></div>
        <div class="quiz-attempt-actions">
          <button type="button" class="btn secondary" data-action="retry">${icon('flip')} Bắt đầu làm lại</button>
          <button type="button" class="btn secondary" data-action="restart">Làm đề khác ${icon('arrow')}</button>
        </div>
        <a class="practice-link" href="${pageLink('meo-nho')}">${icon('bulb')} Mẹo làm bài ${icon('arrow')}</a>
        ${subject.theory ? `<a class="practice-link" href="${chapterLink(topic)}">${icon('book')} Lý thuyết chương này ${icon('arrow')}</a>` : ''}
      </aside>
    </div>`;
}

function renderResults() {
  const wrong = progress.attempt.map((_, i) => i).filter(i => progress.answers[i] !== correctAt(i));
  const score = total - wrong.length;
  const byTopic = subject.topics.map((name, topic) => {
    const indexes = progress.attempt.map((_, i) => i).filter(i => subject.bank[progress.attempt[i]][0] === topic);
    if (!indexes.length) return '';
    const correct = indexes.filter(i => progress.answers[i] === correctAt(i)).length;
    return `<span class="chip">${name} · ${correct}/${indexes.length}</span>`;
  }).join('');
  return `
    ${pageHeading('Kết quả bài test', 'Xem điểm theo chuyên đề và ôn lại những câu còn nhầm.')}
    <section class="panel result-summary" aria-label="Điểm bài test">
      <strong class="score">${score}/${total}</strong>
      <p><b>${score} câu đúng</b> · ${wrong.length} câu sai<br><span class="muted">Tỷ lệ đúng ${(score / total * 100).toLocaleString('vi-VN')}%${progress.finishedAt ? ` · Thời gian ${elapsedTime()}` : ''}</span></p>
      <div class="result-actions">
        <button class="btn secondary" type="button" data-action="retry">${icon('flip')} Làm lại đề này</button>
        <button class="btn" type="button" data-action="restart">Làm đề khác ${icon('arrow')}</button>
      </div>
    </section>
    <section class="panel">
      <h2>Điểm theo chuyên đề</h2><div class="result-by-topic">${byTopic}</div>
    </section>
    <section aria-labelledby="review-title">
      <div class="section-head"><h2 id="review-title">Ôn lại câu sai</h2></div>
      <div class="review-list">${wrong.length ? wrong.map(i => {
        const [topic, prompt, options, explanation, article, source] = subject.bank[progress.attempt[i]];
        const selected = progress.answers[i];
        const correct = correctAt(i);
        return `<details><summary>Câu ${i + 1} · ${prompt}</summary>
          <p><b>Bạn chọn ${letters[selected]}.</b> ${options[selected][0]}</p>
          <p><b>Đáp án ${letters[correct]}.</b> ${options[correct][0]}</p>
          <p><b>Lý do.</b> ${subject === subjects.law ? '' : options[selected][1]} ${explanation}</p>
          ${subject === subjects.law ? explainDistractors(options, selected) : ''}
          ${questionSource(topic, article, source)}
        </details>`;
      }).join('') : '<p class="panel">Bạn đã trả lời đúng toàn bộ 40 câu.</p>'}</div>
    </section>`;
}

function getDeck() {
  return subject.flashcards.map((card, id) => ({ card, id }))
    .filter(({ card }) => deck.topic === 'all' || card[0] === Number(deck.topic));
}

function renderFlashcards() {
  const filtered = getDeck();
  const { card: [topic, question, answer, extra], id } = filtered[deck.current];
  const known = progress.known.includes(id);
  return `
    ${pageHeading('Flashcard', 'Tự trả lời trước, rồi lật thẻ để kiểm tra trí nhớ.')}
    <section class="deck" aria-label="Bộ flashcard">
      <div class="deck-toolbar">
        <label class="filter">Chuyên đề
          <select id="deck-topic"><option value="all">Tất cả chuyên đề</option>
          ${subject.topics.map((name, i) => `<option value="${i}" ${deck.topic === String(i) ? 'selected' : ''}>${name}</option>`).join('')}
          </select>
        </label>
        <span class="chip">${filtered.filter(entry => progress.known.includes(entry.id)).length}/${filtered.length} thẻ đã nhớ</span>
      </div>
      <button class="flash ${deck.flipped ? 'flipped' : ''}" type="button" data-action="flip">
        <span class="eyebrow">${deck.flipped ? 'Đáp án' : 'Câu hỏi'} · ${subject.topics[topic]}</span>
        <span><span class="face">${deck.flipped ? answer : question}</span>${deck.flipped ? `<span class="extra">${extra}</span>` : ''}</span>
        <span class="flip-label">${icon('flip')}${deck.flipped ? 'Lật về câu hỏi' : 'Lật để xem đáp án'}</span>
      </button>
      <div class="deck-controls">
        <strong>Thẻ ${deck.current + 1} / ${filtered.length}</strong>
        <div class="deck-buttons">
          <button class="btn secondary" type="button" data-action="previous-card" ${deck.current === 0 ? 'disabled' : ''}>${icon('left')} Thẻ trước</button>
          <button class="btn secondary" type="button" data-action="known" aria-pressed="${known}">${icon('check')} ${known ? 'Đã nhớ · Bỏ dấu' : 'Đánh dấu đã nhớ'}</button>
          <button class="btn" type="button" data-action="next-card" ${deck.current + 1 === filtered.length ? 'disabled' : ''}>Thẻ sau ${icon('arrow')}</button>
        </div>
      </div>
    </section>`;
}

function renderNotes() {
  const examples = subject.workedExamples;
  return `
    ${pageHeading('Mẹo nhớ & liên kết', `${subject.name} · Nhận diện từ khóa, loại đáp án nhiễu và luyện cách đọc đề.`)}
    ${examples ? `<section class="worked-examples-section" aria-labelledby="worked-examples-title">
      <div class="section-head"><h2 id="worked-examples-title">Ví dụ tính từng bước</h2></div>
      <div class="notes-grid worked-examples">${examples.map(([topic, title, given, steps, answer, article, source]) => `
        <details class="panel worked-example">
          <summary>${title}</summary>
          <p>${given}</p>
          <ol>${steps.map(step => `<li>${step}</li>`).join('')}</ol>
          <p><strong>${answer}</strong></p>
          ${questionSource(topic, article, source)}
        </details>`).join('')}</div>
    </section>` : ''}
    <section class="panel exam-tips" aria-labelledby="exam-tips-title">
      <h2 id="exam-tips-title">${icon('bulb')} Cách làm bài trắc nghiệm</h2>
      <div class="tips-grid">${subject.tips.map(([title, method, example]) => `<article>
        <h3>${title}</h3><p>${method}</p><p class="tip-example">${example}</p>
      </article>`).join('')}</div>
    </section>
    <section aria-labelledby="concept-links">
      <div class="section-head"><h2 id="concept-links">Nối từ khóa với khái niệm</h2></div>
      <div class="notes-grid">${subject.notes.map(note => `<article class="panel note">
      <span class="chip"><span class="dot dot-${note.topic}"></span>${subject.topics[note.topic]}</span>
      <h3>${note.title}</h3><p>${note.hint}</p>
      <div class="chain">${note.chain.map(item => `<span>${item}</span>`).join(icon('arrow'))}</div>
      <dl class="pairs">${note.pairs.map(([clue, meaning]) => `<div><dt>${clue}</dt><dd>${meaning}</dd></div>`).join('')}</dl>
      ${note.article ? questionSource(note.topic, note.article, note.source) : ''}
      </article>`).join('')}</div>
    </section>
    <section class="panel study-sources" aria-labelledby="study-sources-title">
      <h2 id="study-sources-title">Tài liệu ôn tập</h2>
      ${subject === subjects.law ? `<p class="source-line">Ngân hàng có câu viết lại theo dạng đề cuối kỳ SP1007 HK211 công khai, trong phạm vi chuẩn đầu ra học phần.</p>
        <p class="source-line">Mốc văn bản dùng để ôn là tháng 12/2026. Khi đề cho một thời điểm khác, hãy đối chiếu ngày hiệu lực của văn bản.</p>
        <p class="source-line">Các mốc chuyển tiếp cần phân biệt
          · <a href="https://mps.gov.vn/chinh-sach-phap-luat/bai-viet/quoc-hoi-thong-qua-bo-luat-hinh-su-sua-doi-co-hieu-luc-thi-hanh-tu-ngay-01-3-2027-1795189759" target="_blank" rel="noopener">Bộ luật Hình sự 2026 từ 01/03/2027</a>
          · <a href="https://vanban.chinhphu.vn/?docid=220665&amp;pageid=27160" target="_blank" rel="noopener">Luật sửa đổi Bộ luật Lao động từ 01/03/2027</a>
        </p>` : ''}
      <ul>${subject.sources.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${name}</a></li>`).join('')}</ul>
    </section>`;
}

function renderTheory(index) {
  const chapter = subject.theory[index];
  return `
    ${pageHeading('Lý thuyết SP1007', 'Chọn chương để đọc khái niệm, cách phân biệt và phần cần nhớ khi làm bài.')}
    <div class="theory-layout">
      <nav class="panel theory-outline" aria-label="Mục lục lý thuyết">
        <h2>Sáu chương ôn thi</h2>
        ${subject.theory.map((item, i) => `<a href="${chapterLink(i)}" ${i === index ? 'aria-current="page"' : ''}>
          <span class="theory-number">${i + 1}</span><span>${item.title}</span>
        </a>`).join('')}
      </nav>
      <article class="theory-chapter" aria-labelledby="theory-chapter-title">
        <header class="panel theory-banner">
          <span class="eyebrow">Chương ${index + 1}</span>
          <h2 id="theory-chapter-title" tabindex="-1">${chapter.title}</h2>
          <p>${chapter.focus}</p>
        </header>
        ${chapter.sections.map(([heading, entries]) => `<section class="panel theory-section">
          <h3>${heading}</h3>
          <dl>${entries.map(([term, explanation]) => `<div><dt>${term}</dt><dd>${explanation}</dd></div>`).join('')}</dl>
        </section>`).join('')}
        <footer class="panel theory-references">
          <h3>Tài liệu đối chiếu</h3>
          <ul>${chapter.references.map(reference => {
            const [name, url] = typeof reference === 'number' ? subject.sources[reference] : reference;
            return `<li><a href="${url}" target="_blank" rel="noopener">${name}</a></li>`;
          }).join('')}</ul>
          <p class="source-line">Thứ tự chương theo <a href="${subject.sources[0][1]}" target="_blank" rel="noopener">chuẩn đầu ra SP1007</a>. <a href="${lawLectureFolder}" target="_blank" rel="noopener">Thư mục video</a> có cách đánh số khác ở một số bài. Mốc văn bản dùng để ôn là tháng 12/2026.</p>
        </footer>
        <nav class="theory-pagination" aria-label="Chuyển chương">
          ${index > 0 ? `<a class="btn secondary" href="${chapterLink(index - 1)}">${icon('left')} Chương trước</a>` : ''}
          ${index + 1 < subject.theory.length ? `<a class="btn" href="${chapterLink(index + 1)}">Chương tiếp theo ${icon('arrow')}</a>` : ''}
        </nav>
      </article>
    </div>`;
}

function render({ navigation = false, focus } = {}) {
  const { course, page, chapter } = getRoute();
  activateSubject(course);
  if (navigation) {
    renderNavigation(page);
    document.title = `${page.label} | ${subject.name}`;
    window.scrollTo(0, 0);
  }
  const views = {
    'tong-quan': renderHome,
    'bai-test': renderQuiz,
    flashcard: renderFlashcards,
    'meo-nho': renderNotes,
    'ly-thuyet': renderTheory,
  };
  main.innerHTML = views[page.id](chapter);
  if (focus && page === theoryMode) focus = '#theory-chapter-title';
  if (focus) (main.querySelector(focus) || main).focus();
}

function answerQuestion(choice) {
  if (progress.cursor >= total || hasAnswer(progress.cursor)) return;
  progress.answers[progress.cursor] = choice;
  saveProgress();
  render({ focus: '#feedback' });
}

function openQuestion(index) {
  progress.cursor = index;
  saveProgress();
  render({ focus: '#question' });
}

main.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.dataset.answer !== undefined) {
    answerQuestion(Number(button.dataset.answer));
    return;
  }
  if (button.dataset.question !== undefined) {
    openQuestion(Number(button.dataset.question));
    return;
  }
  const action = button.dataset.action;
  if (action === 'next') {
    if (!hasAnswer(progress.cursor)) return;
    if (answeredCount() === total) {
      const score = scoreAttempt();
      progress.best = Math.max(progress.best ?? 0, score);
      progress.finishedAt = Date.now();
      window.scrollTo(0, 0);
      openQuestion(total);
    } else {
      const next = progress.cursor + 1;
      openQuestion(next < total ? next : progress.attempt.findIndex((_, index) => !hasAnswer(index)));
    }
  } else if (action === 'restart' || action === 'retry') {
    if (progress.cursor < total && answeredCount()) {
      const prompt = action === 'restart' ? 'Chuyển sang đề khác?' : 'Làm lại đề này từ câu 1?';
      if (!window.confirm(`${prompt} Các đáp án của lượt hiện tại sẽ được xóa.`)) return;
    }
    if (action === 'restart') {
      const seen = progress.seen.length === subject.bank.length ? [] : progress.seen;
      progress.attempt = createAttempt(subject, progress.attempt, seen);
      progress.seen = [...new Set([...seen, ...progress.attempt])];
    }
    progress.answers = [];
    progress.startedAt = Date.now();
    progress.finishedAt = null;
    window.scrollTo(0, 0);
    openQuestion(0);
  } else if (action === 'flip') {
    deck.flipped = !deck.flipped;
    render({ focus: '[data-action="flip"]' });
  } else if (action === 'known') {
    const { id } = getDeck()[deck.current];
    progress.known = progress.known.includes(id) ? progress.known.filter(value => value !== id) : [...progress.known, id];
    saveProgress();
    render({ focus: '[data-action="known"]' });
  } else if (action === 'previous-card' || action === 'next-card') {
    deck.current += action === 'previous-card' ? -1 : 1;
    deck.flipped = false;
    render({ focus: '[data-action="flip"]' });
  }
});

main.addEventListener('change', event => {
  if (event.target.id !== 'deck-topic') return;
  deck.topic = event.target.value;
  deck.current = 0;
  deck.flipped = false;
  render({ focus: '#deck-topic' });
});

document.addEventListener('keydown', event => {
  if (getRoute().page.id !== 'bai-test' || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const choice = letters.indexOf(event.key.toUpperCase());
  if (choice >= 0) answerQuestion(choice);
  if (event.key === 'Enter' && event.target.id === 'feedback') {
    event.preventDefault();
    main.querySelector('[data-action="next"]').click();
  }
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render({ navigation: true, focus: 'h1' }));
render({ navigation: true });
window.setInterval(updateTimer, 1000);

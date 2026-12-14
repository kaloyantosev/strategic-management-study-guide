(function () {
  "use strict";
  const CHAPTER_ORDER = [1, 2, 3, 4, 6, 7, 5, 10];
  const CHAPTERS = (window.STUDY_CHAPTERS || []).sort((a, b) => {
    const ia = CHAPTER_ORDER.indexOf(a.number), ib = CHAPTER_ORDER.indexOf(b.number);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
  const app = document.getElementById("app");
  const menu = document.getElementById("menu");
  const crumb = document.getElementById("crumb");
  const chapterSelect = document.getElementById("chapterSelect");

  /* ---------------- Storage ---------------- */
  const STORE_KEY = "smsg-progress-v1";
  let store = {};
  try { store = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} };
  const chStore = (id) => (store[id] = store[id] || { done: {}, known: {}, quizBest: null, drills: {} });

  /* ---------------- Final Exam Mode (BUS4048 Review Sheet Subset) ---------------- */
  const EXAM_SUBSET = {
    ch1:  { topics: ["t1", "t2", "t3", "t4", "t7", "t8"], hideDrills: ["ex-ch1-csr"] },
    ch2:  { topics: ["t1", "t2", "t3", "t4", "t5", "t7", "t8", "t9", "t11"], hideDrills: [] },
    ch3:  { topics: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9"], hideDrills: [] },
    ch4:  { topics: ["t1", "t2", "t3", "t4", "t5", "t6", "t9", "t10"], hideDrills: [] },
    ch5:  { topics: ["t1", "t2", "t3", "t4", "t5", "t6"], hideDrills: ["ex-ch5-ilc", "ex-ch5-ret"] },
    ch6:  { topics: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"], hideDrills: ["ex-ch6-mot"] },
    ch7:  { topics: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9"], hideDrills: [] },
    ch10: { topics: ["t1", "t2", "t3", "t4"], hideDrills: ["ex-ch10-bnd", "ex-ch10-rel", "ex-ch10-amb"] }
  };
  const isExamMode = () => store.examMode !== false; // ON by default
  const isTopicOnExam = (ch, topicId) => !EXAM_SUBSET[ch.id] || EXAM_SUBSET[ch.id].topics.includes(topicId);
  const activeTopics = (ch) => (isExamMode() && EXAM_SUBSET[ch.id] ? ch.topics.filter((t) => EXAM_SUBSET[ch.id].topics.includes(t.id)) : ch.topics);
  const activeQuiz = (ch) => {
    if (!isExamMode() || !EXAM_SUBSET[ch.id]) return ch.quiz;
    const allowed = new Set(EXAM_SUBSET[ch.id].topics);
    return ch.quiz.filter((q) => allowed.has(q.topic));
  };
  const activeExercises = (ch) => {
    if (!isExamMode() || !EXAM_SUBSET[ch.id]) return ch.exercises;
    const hidden = new Set(EXAM_SUBSET[ch.id].hideDrills || []);
    return ch.exercises.filter((e) => !hidden.has(e.id));
  };
  const examModeBtn = document.getElementById("examModeBtn");
  function updateExamToggleUI() {
    if (!examModeBtn) return;
    const on = isExamMode();
    examModeBtn.classList.toggle("on", on);
    examModeBtn.innerHTML = `<span>🎯 Final Exam Mode</span><span class="pill">${on ? "ON" : "FULL"}</span>`;
  }
  if (examModeBtn) {
    examModeBtn.onclick = () => {
      store.examMode = !isExamMode();
      save();
      updateExamToggleUI();
      render();
    };
  }
  updateExamToggleUI();

  /* ---------------- Theme ---------------- */
  const themeBtn = document.getElementById("themeBtn");
  const applyTheme = (t) => { document.documentElement.setAttribute("data-theme", t); themeBtn.textContent = t === "dark" ? "☀️" : "🌙"; };
  applyTheme(store.theme || "light");
  themeBtn.onclick = () => { store.theme = store.theme === "dark" ? "light" : "dark"; applyTheme(store.theme); save(); };
  document.getElementById("menuBtn").onclick = () => document.body.classList.toggle("menu-open");

  /* ---------------- Helpers ---------------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const strip = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent || ""; };
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const icons = ["🧭", "📡", "🔮", "🧩", "🌍", "🤖", "🚪", "⚖️", "🔁", "🕸️", "🗺️", "📘", "📗", "📙"];
  const topicIcon = (ch, id) => icons[ch.topics.findIndex((t) => t.id === id) % icons.length];
  const topicById = (ch, id) => ch.topics.find((t) => t.id === id);

  function tableHTML(t) {
    let h = "";
    if (t.title) h += `<div class="tbl-title">${t.title}</div>`;
    if (t.caption) h += `<p class="tbl-caption">${t.caption}</p>`;
    h += `<div class="table-wrap"><table><thead><tr>${t.headers.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>`;
    h += t.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
    return h + "</tbody></table></div>";
  }

  function allFlashcards(ch) {
    const cards = [];
    const topics = activeTopics(ch);
    const allowed = new Set(topics.map((t) => t.id));
    topics.forEach((t) => (t.definitions || []).forEach((d) => cards.push({ topic: t.id, front: d.term, back: d.def, kind: "Definition" })));
    (ch.extraFlashcards || []).filter((c) => allowed.has(c.topic)).forEach((c) => cards.push(Object.assign({ kind: "Concept" }, c)));
    cards.forEach((c) => (c.key = c.topic + "::" + strip(c.front)));
    return cards;
  }

  /* ---------------- Navigation ---------------- */
  let current = CHAPTERS[0];

  function buildChapterSelect() {
    chapterSelect.innerHTML = CHAPTERS.map((c) => `<option value="${c.id}">Chapter ${c.number}: ${esc(c.title)}</option>`).join("");
    chapterSelect.onchange = () => { location.hash = `#/${chapterSelect.value}/overview`; };
  }

  function buildMenu(route) {
    const ch = current, st = chStore(ch.id);
    const topics = activeTopics(ch);
    const hiddenCount = ch.topics.length - topics.length;
    const link = (href, inner, active, cls = "") => `<a href="${href}" class="${active ? "active" : ""} ${cls}">${inner}</a>`;
    let h = `<div class="group">Start</div>`;
    h += link(`#/${ch.id}/overview`, `<span class="ico">🏠</span>Chapter Overview`, route.view === "overview");
    h += `<div class="group">${isExamMode() ? "Final Exam Topics" : "All Topics"}</div>`;
    topics.forEach((t, i) => {
      h += link(`#/${ch.id}/topic/${t.id}`, `<span class="num">${st.done[t.id] ? "✓" : i + 1}</span>${esc(t.short)}`, route.view === "topic" && route.id === t.id, st.done[t.id] ? "done" : "");
    });
    if (isExamMode() && hiddenCount > 0) {
      h += `<div class="menu-note">${hiddenCount} extra textbook topic${hiddenCount > 1 ? "s" : ""} hidden. <button type="button" id="showAllTopicsBtn">Show full book</button></div>`;
    }
    h += `<div class="group">Practice</div>`;
    h += link(`#/${ch.id}/megaquiz`, `<span class="ico">🏆</span>All-Chapters Exam Quiz`, route.view === "megaquiz");
    h += link(`#/${ch.id}/finalcase`, `<span class="ico">📄</span>Final Exam Case Study`, route.view === "finalcase");
    h += link(`#/${ch.id}/flashcards`, `<span class="ico">🃏</span>Flashcards`, route.view === "flashcards");
    h += link(`#/${ch.id}/quiz`, `<span class="ico">📝</span>Practice Quiz (Ch. ${ch.number})`, route.view === "quiz");
    h += link(`#/${ch.id}/exercises`, `<span class="ico">🏋️</span>Exercises & Cases`, route.view === "exercises");
    h += `<div class="group">Review</div>`;
    h += link(`#/${ch.id}/search`, `<span class="ico">🔍</span>Search All Chapters`, route.view === "search");
    h += link(`#/${ch.id}/glossary`, `<span class="ico">🔎</span>Glossary (searchable)`, route.view === "glossary");
    h += link(`#/${ch.id}/cheatsheet`, `<span class="ico">⚡</span>Exam Cheat Sheet`, route.view === "cheatsheet");
    menu.innerHTML = h;
    const showAllBtn = document.getElementById("showAllTopicsBtn");
    if (showAllBtn) showAllBtn.onclick = () => { store.examMode = false; save(); updateExamToggleUI(); render(); };
    const done = topics.filter((t) => st.done[t.id]).length;
    document.getElementById("progressText").textContent = `${done} of ${topics.length} ${isExamMode() ? "exam " : ""}topics studied`;
    document.getElementById("progressFill").style.width = `${topics.length ? (done / topics.length) * 100 : 0}%`;
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const parts = pathPart.split("/");
    const params = new URLSearchParams(queryPart || "");
    if (parts[0] === "search" || parts[0] === "megaquiz" || parts[0] === "finalcase") {
      return { ch: current || CHAPTERS[0], view: parts[0], id: null, q: params.get("q") || "" };
    }
    const ch = CHAPTERS.find((c) => c.id === parts[0]) || CHAPTERS[0];
    return { ch, view: parts[1] || "overview", id: parts[2], q: params.get("q") || "" };
  }

  function render() {
    if (!CHAPTERS.length) { app.innerHTML = "<p>No chapters loaded.</p>"; return; }
    const route = parseRoute();
    current = route.ch;
    chapterSelect.value = current.id;
    document.body.classList.remove("menu-open");
    buildMenu(route);
    const label = route.view === "search" ? "Global Smart Search · All Chapters" : route.view === "megaquiz" ? "🏆 All-Chapters Final Exam Quiz" : route.view === "finalcase" ? "📄 BUS4048 Integrative Final Exam Case" : `Chapter ${current.number} · ${current.title}`;
    const views = { overview: renderOverview, topic: renderTopic, flashcards: renderFlashcards, quiz: renderQuiz, megaquiz: renderMegaQuiz, finalcase: renderFinalCase, exercises: renderExercises, glossary: renderGlossary, cheatsheet: renderCheatsheet, search: renderSearch };
    (views[route.view] || renderOverview)(route);
    crumb.textContent = label;
    if (route.view !== "search") window.scrollTo(0, 0);
  }

  /* ---------------- Overview ---------------- */
  function renderOverview() {
    const ch = current, st = chStore(ch.id);
    const topics = activeTopics(ch);
    const qList = activeQuiz(ch);
    const exList = activeExercises(ch);
    const done = topics.filter((t) => st.done[t.id]).length;
    const cards = allFlashcards(ch);
    const known = cards.filter((c) => st.known[c.key]).length;
    const drills = exList.filter((e) => e.type === "drill");
    const drillsDone = drills.filter((d) => st.drills[d.id] != null).length;
    const hiddenCount = ch.topics.length - topics.length;
    const examBanner = isExamMode()
      ? `<div class="exam-banner">🎯 Final Exam Mode ON · ${hiddenCount === 0 ? `All ${topics.length} topics in Ch. ${ch.number} are on the Final Exam` : `Focused on ${topics.length} of ${ch.topics.length} topics (${hiddenCount} non-exam hidden)`}</div>`
      : "";
    let h = `<div class="hero"><span class="badge" style="background:rgba(255,255,255,.2);color:#fff">Chapter ${ch.number}</span>
      <h1>${ch.title}</h1><p>${ch.tagline}</p>${examBanner}</div>`;
    h += `<div class="stats" style="margin-top:16px">
      <div class="stat"><b>${done}/${topics.length}</b><span>${isExamMode() ? "Exam topics" : "Topics"} studied</span></div>
      <div class="stat"><b>${known}/${cards.length}</b><span>Flashcards mastered</span></div>
      <div class="stat"><b>${st.quizBest == null ? "—" : st.quizBest + "%"}</b><span>Best quiz score</span></div>
      <div class="stat"><b>${drillsDone}/${drills.length}</b><span>Drills attempted</span></div></div>`;
    h += `<div class="card"><h2><span class="h-ico">🗺️</span>The Big Picture</h2>${ch.bigPicture}</div>`;
    const activeSet = new Set(topics.map((t) => t.id));
    const visLOs = isExamMode() ? ch.objectives.filter((o) => o.topics.some((id) => activeSet.has(id))) : ch.objectives;
    h += `<div class="card"><h2><span class="h-ico">🎯</span>Learning Objectives</h2><ul class="lo-list">${visLOs
      .map((o) => {
        const linked = o.topics.filter((id) => !isExamMode() || activeSet.has(id));
        return `<li><span class="badge">${o.code}</span><div>${o.text}<span class="links">${linked.map((id) => `<a href="#/${ch.id}/topic/${id}">→ ${esc(topicById(ch, id).short)}</a>`).join("")}</span></div></li>`;
      })
      .join("")}</ul></div>`;
    if (ch.openingCase) h += `<div class="card example"><h2><span class="h-ico">📰</span>Opening Case — ${ch.openingCase.title}</h2>${ch.openingCase.html}</div>`;
    h += `<h2 style="margin-top:28px">📚 ${isExamMode() ? "Final Exam Topics" : "Topics"}</h2><div class="grid">${topics
      .map((t, i) => `<a class="tile ${st.done[t.id] ? "done" : ""}" href="#/${ch.id}/topic/${t.id}"><div class="t-top"><span class="badge">${t.lo}</span>${isTopicOnExam(ch, t.id) ? '<span class="badge exam-ok">🎯 On Final</span>' : '<span class="badge exam-extra">Extra</span>'}${st.done[t.id] ? '<span class="check">✓ Studied</span>' : ""}</div>
        <h3>${topicIcon(ch, t.id)} ${i + 1}. ${esc(t.short)}</h3><p>${esc(strip(t.summary).split(". ")[0])}.</p></a>`)
      .join("")}</div>`;
    h += `<h2 style="margin-top:28px">🏋️ Practice</h2><div class="grid">
      <a class="tile" href="#/${ch.id}/flashcards"><h3>🃏 Flashcards</h3><p>${cards.length} cards — flip, shuffle, and track what you know.</p></a>
      <a class="tile" href="#/${ch.id}/quiz"><h3>📝 Practice Quiz</h3><p>${qList.length} exam-style multiple-choice questions with explanations.</p></a>
      <a class="tile" href="#/${ch.id}/exercises"><h3>🏋️ Exercises & Cases</h3><p>${exList.length} drills and mini-cases with model answers.</p></a>
      <a class="tile" href="#/${ch.id}/cheatsheet"><h3>⚡ Cheat Sheet</h3><p>One-page last-minute review (printable).</p></a></div>`;
    if (ch.careerTips) h += `<div class="card soft"><h2><span class="h-ico">💼</span>Reflecting on Career Implications</h2>${tableHTML({ headers: ["Idea", "What to do"], rows: ch.careerTips.map((c) => [`<strong>${c.title}</strong>`, c.text]) })}</div>`;
    app.innerHTML = h;
  }

  /* ---------------- Topic page ---------------- */
  function renderTopic(route) {
    const ch = current, st = chStore(ch.id);
    const list = activeTopics(ch);
    let idx = list.findIndex((t) => t.id === route.id);
    const t = idx >= 0 ? list[idx] : (topicById(ch, route.id) || list[0]);
    const displayList = idx >= 0 ? list : ch.topics;
    if (idx < 0) idx = displayList.findIndex((x) => x.id === t.id);
    const examTag = isTopicOnExam(ch, t.id)
      ? `<span class="badge exam-ok">🎯 On Final Exam</span>`
      : `<span class="badge exam-extra">📘 Extra Textbook Topic (Not on Review Sheet)</span>`;
    let h = `<span class="badge">${t.lo}</span> <span class="badge amber">Topic ${idx + 1} of ${displayList.length}</span> ${examTag}
      <h1>${topicIcon(ch, t.id)} ${t.title}</h1>`;
    h += `<div class="card summary-card"><h2><span class="h-ico">💡</span>In Plain Language</h2><p class="summary">${t.summary}</p></div>`;
    h += `<div class="card"><h2><span class="h-ico">📌</span>Key Points</h2><ul class="keypoints">${t.keyPoints.map((k, i) => `<li data-n="${i + 1}">${k}</li>`).join("")}</ul></div>`;
    if (t.visual) h += `<div class="card visual"><h2><span class="h-ico">🖼️</span>Visual</h2>${t.visual}</div>`;
    const hasDefs = t.definitions && t.definitions.length;
    const hasAids = t.formulas && t.formulas.length;
    const hasTables = t.tables && t.tables.length;
    if (hasDefs || hasAids || hasTables) {
      h += `<div class="card concept-hub"><h2><span class="h-ico">📚</span>Terms, Concept Breakdown &amp; Memory Aids</h2>`;
      if (hasDefs) {
        h += `<div class="hub-sub">📖 Must-Know Terms</div><div class="table-wrap"><table><thead><tr><th>Term</th><th>What It Means</th></tr></thead><tbody>${t.definitions
          .map((d) => `<tr><td class="term">${d.term}</td><td>${d.def}</td></tr>`).join("")}</tbody></table></div>`;
      }
      if (hasAids) {
        h += `<div class="hub-sub">🧠 Memory Aids &amp; Key Frameworks</div><div class="formulas">${t.formulas
          .map((f) => `<div class="formula"><div class="f-name">${f.name}</div><div class="f-eq">${esc(f.formula)}</div><div class="f-ex">${f.explain}</div></div>`).join("")}</div>`;
      }
      if (hasTables) {
        h += `<div class="hub-sub">🧩 How It Works &amp; Detailed Breakdown</div>${t.tables.map(tableHTML).join("")}`;
      }
      h += `</div>`;
    }
    if (t.deepDive) h += `<div class="card soft"><h2><span class="h-ico">🔬</span>Strategy Spotlights (Deep Dive)</h2>${t.deepDive}</div>`;
    const ex = t.example;
    if (ex) {
      h += `<div class="card example"><h2><span class="h-ico">🧪</span>${ex.title}</h2>`;
      if (ex.context) h += `<p>${ex.context}</p>`;
      if (ex.table) h += tableHTML(ex.table);
      if (ex.steps) h += `<ol>${ex.steps.map((s) => `<li>${s}</li>`).join("")}</ol>`;
      if (ex.takeaway) h += `<div class="takeaway"><strong>Takeaway:</strong> ${ex.takeaway}</div>`;
      h += `</div>`;
    }
    if (t.examTip) h += `<div class="tip"><span class="t-ico">🎯</span><div><strong>Exam tip:</strong> ${t.examTip}</div></div>`;
    const qs = ch.quiz.filter((q) => q.topic === t.id);
    if (qs.length) h += `<div class="card"><h2><span class="h-ico">✅</span>Quick Check</h2><div id="quickcheck"></div></div>`;
    h += `<div class="btn-row"><button class="btn ${st.done[t.id] ? "ghost" : "good"}" id="markDone">${st.done[t.id] ? "✓ Studied — click to unmark" : "Mark topic as studied"}</button>
      <a class="btn ghost" href="#/${ch.id}/flashcards?topic=${t.id}" id="fcLink">🃏 Flashcards for this topic</a></div>`;
    const prev = displayList[idx - 1], next = displayList[idx + 1];
    h += `<div class="pager">${prev ? `<a href="#/${ch.id}/topic/${prev.id}"><span class="pg"><small>← Previous</small>${esc(prev.short)}</span></a>` : "<span></span>"}
      ${next ? `<a href="#/${ch.id}/topic/${next.id}"><span class="pg next"><small>Next →</small>${esc(next.short)}</span></a>` : `<a href="#/${ch.id}/flashcards"><span class="pg next"><small>Next →</small>Practice with flashcards</span></a>`}</div>`;
    app.innerHTML = h;
    document.getElementById("markDone").onclick = () => { st.done[t.id] = !st.done[t.id]; save(); render(); };
    document.getElementById("fcLink").onclick = (e) => { e.preventDefault(); fcTopicPref = t.id; location.hash = `#/${ch.id}/flashcards`; };
    if (qs.length) renderQuickCheck(document.getElementById("quickcheck"), qs.slice(0, 3));
  }

  function shuffleQuestionOptions(q) {
    const idxs = shuffle(q.options.map((_, idx) => idx));
    return Object.assign({}, q, {
      options: idxs.map((idx) => q.options[idx]),
      answer: idxs.indexOf(q.answer)
    });
  }

  function renderQuickCheck(el, rawQs) {
    const qs = rawQs.map(shuffleQuestionOptions);
    el.innerHTML = qs.map((q, qi) => `<div class="case-q"><div class="qq">${qi + 1}. ${q.q}</div>${q.options.map((o, oi) => `<button class="q-opt" data-q="${qi}" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join("")}<div class="q-explain" id="qcx${qi}" style="display:none"></div></div>`).join("");
    el.querySelectorAll(".q-opt").forEach((b) => (b.onclick = () => {
      const qi = +b.dataset.q, oi = +b.dataset.o, q = qs[qi];
      el.querySelectorAll(`.q-opt[data-q="${qi}"]`).forEach((x) => { x.disabled = true; if (+x.dataset.o === q.answer) x.classList.add("correct"); });
      if (oi !== q.answer) b.classList.add("wrong");
      const ex = document.getElementById("qcx" + qi);
      ex.style.display = "block";
      ex.innerHTML = `${oi === q.answer ? "✅ <strong>Correct!</strong>" : "❌ <strong>Not quite.</strong>"} ${q.explain}`;
    }));
  }

  /* ---------------- Flashcards ---------------- */
  let fcTopicPref = "all";
  function renderFlashcards() {
    const ch = current, st = chStore(ch.id);
    const topics = activeTopics(ch);
    const all = allFlashcards(ch);
    let state = { topic: fcTopicPref, onlyUnknown: false, deck: [], i: 0, flipped: false, reverse: false };
    fcTopicPref = "all";
    const build = () => {
      state.deck = all.filter((c) => (state.topic === "all" || c.topic === state.topic) && (!state.onlyUnknown || !st.known[c.key]));
      state.i = 0; state.flipped = false;
    };
    build();
    app.innerHTML = `<h1>🃏 Flashcards</h1><p class="lead">${isExamMode() ? "🎯 <strong>Final Exam Mode ON</strong> — filtered to your professor’s review sheet. " : ""}Click the card (or press <b>Space</b>) to flip. Use <b>←</b>/<b>→</b> to move, <b>K</b> = I know it, <b>A</b> = study again.</p>
      <div class="card"><div class="fc-controls">
        <select class="inp" id="fcTopic"><option value="all">All ${isExamMode() ? "exam " : ""}topics (${all.length} cards)</option>${topics.map((t, i) => `<option value="${t.id}">${i + 1}. ${esc(t.short)}</option>`).join("")}</select>
        <label><input type="checkbox" id="fcUnknown" /> Only cards I don’t know yet</label>
        <label><input type="checkbox" id="fcReverse" /> Show definition first</label>
        <button class="btn ghost" id="fcShuffle">🔀 Shuffle</button>
        <button class="btn ghost" id="fcReset">↺ Reset progress</button>
      </div></div>
      <div id="fcArea"></div>`;
    const area = document.getElementById("fcArea");
    const draw = () => {
      const known = all.filter((c) => st.known[c.key]).length;
      if (!state.deck.length) {
        area.innerHTML = `<div class="card" style="text-align:center"><div class="score-big">🎉</div><h2 style="justify-content:center">No cards here!</h2><p>${state.onlyUnknown ? "You’ve marked every card in this set as known. Uncheck the filter to review them all." : "No cards for this selection."}</p></div>`;
        return;
      }
      const c = state.deck[state.i];
      const t = topicById(ch, c.topic);
      const front = state.reverse ? c.back : c.front, back = state.reverse ? c.front : c.back;
      area.innerHTML = `<div class="fc-meta">Card ${state.i + 1} of ${state.deck.length} · Mastered ${known}/${all.length}</div>
        <div class="progress-bar" style="max-width:680px;margin:6px auto 0"><div style="width:${((state.i + 1) / state.deck.length) * 100}%"></div></div>
        <div class="flashcard ${state.flipped ? "flipped" : ""}" id="fc"><div class="fc-inner">
          <div class="fc-face fc-front" style="${state.reverse ? "font-size:17px;font-weight:500" : ""}"><span class="fc-tag">${c.kind} · ${esc(t.short)} ${st.known[c.key] ? "· ✓ known" : ""}</span>${front}<span class="fc-hint">click to flip</span></div>
          <div class="fc-face fc-back" style="${state.reverse ? "font-size:22px;font-weight:700" : ""}"><span class="fc-tag">Answer</span>${back}</div>
        </div></div>
        <div class="fc-actions">
          <button class="btn ghost" id="fcPrev">← Prev</button>
          <button class="btn bad" id="fcAgain">↻ Study again</button>
          <button class="btn good" id="fcKnow">✓ I know it</button>
          <button class="btn ghost" id="fcNext">Next →</button>
        </div>`;
      document.getElementById("fc").onclick = flip;
      document.getElementById("fcPrev").onclick = prev;
      document.getElementById("fcNext").onclick = next;
      document.getElementById("fcKnow").onclick = () => mark(true);
      document.getElementById("fcAgain").onclick = () => mark(false);
    };
    const flip = () => { state.flipped = !state.flipped; document.getElementById("fc").classList.toggle("flipped", state.flipped); };
    const next = () => { if (!state.deck.length) return; state.i = (state.i + 1) % state.deck.length; state.flipped = false; draw(); };
    const prev = () => { if (!state.deck.length) return; state.i = (state.i - 1 + state.deck.length) % state.deck.length; state.flipped = false; draw(); };
    const mark = (k) => {
      const c = state.deck[state.i];
      if (k) st.known[c.key] = true; else delete st.known[c.key];
      save();
      if (state.onlyUnknown && k) { state.deck.splice(state.i, 1); if (state.i >= state.deck.length) state.i = 0; state.flipped = false; draw(); }
      else next();
    };
    const sel = document.getElementById("fcTopic");
    sel.value = state.topic;
    sel.onchange = () => { state.topic = sel.value; build(); draw(); };
    document.getElementById("fcUnknown").onchange = (e) => { state.onlyUnknown = e.target.checked; build(); draw(); };
    document.getElementById("fcReverse").onchange = (e) => { state.reverse = e.target.checked; state.flipped = false; draw(); };
    document.getElementById("fcShuffle").onclick = () => { state.deck = shuffle(state.deck); state.i = 0; state.flipped = false; draw(); };
    document.getElementById("fcReset").onclick = () => { if (confirm("Reset all flashcard progress for this chapter?")) { st.known = {}; save(); build(); draw(); } };
    keyHandler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space") { e.preventDefault(); flip(); }
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key.toLowerCase() === "k") mark(true);
      else if (e.key.toLowerCase() === "a") mark(false);
    };
    draw();
  }
  let keyHandler = null;
  document.addEventListener("keydown", (e) => { if (keyHandler && parseRoute().view === "flashcards") keyHandler(e); });

  /* ---------------- Quiz ---------------- */
  function renderQuiz() {
    const ch = current, st = chStore(ch.id);
    const topics = activeTopics(ch);
    const qList = activeQuiz(ch);
    app.innerHTML = `<h1>📝 Practice Quiz</h1><p class="lead">${isExamMode() ? `🎯 <strong>Final Exam Mode ON</strong> — ${qList.length} questions matching your professor’s review sheet.` : "Exam-style multiple-choice questions with instant feedback and explanations."}</p>
      <div class="card"><div class="fc-controls">
        <label>Topic: <select class="inp" id="qzTopic"><option value="all">All ${isExamMode() ? "exam " : ""}topics (${qList.length})</option>${topics.map((t, i) => `<option value="${t.id}">${i + 1}. ${esc(t.short)}</option>`).join("")}</select></label>
        <label>Questions: <select class="inp" id="qzCount"><option value="10">10</option><option value="20">20</option><option value="all" selected>All</option></select></label>
        <button class="btn" id="qzStart">▶ Start quiz</button>
      </div><p style="margin:10px 0 0;color:var(--muted);font-size:14px">Best score (full-chapter quizzes): <strong>${st.quizBest == null ? "not yet taken" : st.quizBest + "%"}</strong></p></div>
      <div id="qzArea"></div>`;
    document.getElementById("qzStart").onclick = () => {
      const topic = document.getElementById("qzTopic").value;
      const count = document.getElementById("qzCount").value;
      let qs = shuffle(qList.filter((q) => topic === "all" || q.topic === topic));
      if (count !== "all") qs = qs.slice(0, +count);
      runQuiz(qs, topic === "all");
    };
  }

  function runQuiz(rawQs, counts) {
    const qs = rawQs.map(shuffleQuestionOptions);
    const ch = current, st = chStore(ch.id);
    const area = document.getElementById("qzArea");
    let i = 0, score = 0; const missed = [];
    const show = () => {
      if (i >= qs.length) {
        const pct = Math.round((score / qs.length) * 100);
        if (counts && (st.quizBest == null || pct > st.quizBest)) { st.quizBest = pct; save(); }
        const msg = pct >= 90 ? "Outstanding — exam ready! 🏆" : pct >= 75 ? "Strong work! Review the misses below. 💪" : pct >= 50 ? "Getting there — revisit the topics below. 📚" : "Keep going — re-read the topics and try flashcards. 🌱";
        area.innerHTML = `<div class="card" style="text-align:center"><div class="score-big">${pct}%</div><p><strong>${score} / ${qs.length}</strong> correct · ${msg}</p>
          <div class="btn-row" style="justify-content:center"><button class="btn" id="qzAgain">↻ Retake (reshuffled)</button>${missed.length ? '<button class="btn ghost" id="qzMissed">Retry only missed</button>' : ""}</div></div>
          ${missed.length ? `<div class="card"><h2>Review your misses</h2>${missed.map((q) => `<div class="case-q"><div class="qq">${q.q}</div><div>✅ <strong>${q.options[q.answer]}</strong></div><div class="q-explain">${q.explain} <a href="#/${ch.id}/topic/${q.topic}">→ Review: ${esc(topicById(ch, q.topic).short)}</a></div></div>`).join("")}</div>` : ""}`;
        document.getElementById("qzAgain").onclick = () => runQuiz(shuffle(qs), counts);
        if (missed.length) document.getElementById("qzMissed").onclick = () => runQuiz(shuffle(missed), false);
        return;
      }
      const q = qs[i];
      area.innerHTML = `<div class="card"><div class="q-progress"><span>Question ${i + 1} of ${qs.length}</span><span>Score: ${score}</span></div>
        <div class="progress-bar"><div style="width:${(i / qs.length) * 100}%"></div></div>
        <p style="margin-top:14px"><span class="badge">${esc(topicById(ch, q.topic).short)}</span></p>
        <h3 style="font-size:18px">${q.q}</h3>
        ${q.options.map((o, oi) => `<button class="q-opt" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join("")}
        <div id="qzFb"></div></div>`;
      area.querySelectorAll(".q-opt").forEach((b) => (b.onclick = () => {
        const oi = +b.dataset.o;
        area.querySelectorAll(".q-opt").forEach((x) => { x.disabled = true; if (+x.dataset.o === q.answer) x.classList.add("correct"); });
        if (oi === q.answer) score++; else { b.classList.add("wrong"); missed.push(q); }
        document.getElementById("qzFb").innerHTML = `<div class="q-explain">${oi === q.answer ? "✅ <strong>Correct!</strong>" : "❌ <strong>Not quite.</strong>"} ${q.explain}</div>
          <div class="btn-row"><button class="btn" id="qzNext">${i + 1 < qs.length ? "Next question →" : "See results"}</button></div>`;
        document.getElementById("qzNext").onclick = () => { i++; show(); };
      }));
    };
    show();
  }

  /* ---------------- All-Chapters Mega Quiz ---------------- */
  function renderMegaQuiz() {
    const pools = CHAPTERS.map((c) => ({ ch: c, qs: activeQuiz(c) }));
    const totalAvail = pools.reduce((s, p) => s + p.qs.length, 0);
    const best = store.megaQuizBest;

    app.innerHTML = `<h1>🏆 All-Chapters Final Exam Quiz</h1>
      <p class="lead">${isExamMode() ? `🎯 <strong>Final Exam Mode ON</strong> — draws from all <strong>${totalAvail} exam-subset questions</strong> across all ${CHAPTERS.length} chapters.` : `Full Textbook Mode — draws from all <strong>${totalAvail} questions</strong> across all ${CHAPTERS.length} chapters.`}</p>
      <div class="card">
        <div class="mq-head">
          <strong>Select chapters to include:</strong>
          <div class="mq-quick"><button type="button" class="sr-pill" id="mqAll">Select all</button><button type="button" class="sr-pill" id="mqNone">Clear</button></div>
        </div>
        <div class="mq-chs" id="mqChs">${pools.map((p) => `<label class="mq-chip"><input type="checkbox" value="${p.ch.id}" checked /><span><strong>Ch. ${p.ch.number}</strong> <small>(${p.qs.length})</small></span></label>`).join("")}</div>
        <div class="fc-controls" style="margin-top:14px">
          <label>Questions:
            <select class="inp" id="mqCount">
              <option value="20">20 (Quick warm-up)</option>
              <option value="35" selected>35 (Final Exam length)</option>
              <option value="50">50 (Deep review)</option>
              <option value="all">All selected (<span id="mqAvail">${totalAvail}</span>)</option>
            </select>
          </label>
          <button class="btn" id="mqStart">▶ Start All-Chapters Quiz</button>
        </div>
        <p style="margin:10px 0 0;color:var(--muted);font-size:14px">Balanced evenly across selected chapters · Best score: <strong>${best == null ? "not yet taken" : best + "%"}</strong></p>
      </div>
      <div id="mqArea"></div>`;

    const boxes = () => Array.from(document.querySelectorAll("#mqChs input[type=checkbox]"));
    const updateAvail = () => {
      const sel = new Set(boxes().filter((b) => b.checked).map((b) => b.value));
      const n = pools.filter((p) => sel.has(p.ch.id)).reduce((s, p) => s + p.qs.length, 0);
      const allOpt = document.querySelector('#mqCount option[value="all"]');
      if (allOpt) allOpt.textContent = `All selected (${n})`;
    };
    boxes().forEach((b) => (b.onchange = updateAvail));
    document.getElementById("mqAll").onclick = () => { boxes().forEach((b) => (b.checked = true)); updateAvail(); };
    document.getElementById("mqNone").onclick = () => { boxes().forEach((b) => (b.checked = false)); updateAvail(); };

    const sampleBalanced = (selectedIds, countVal) => {
      const buckets = pools
        .filter((p) => selectedIds.has(p.ch.id))
        .map((p) => shuffle(p.qs.map((q) => Object.assign({ _ch: p.ch }, q))));
      const flatAll = buckets.reduce((acc, b) => acc.concat(b), []);
      if (countVal === "all" || +countVal >= flatAll.length) return shuffle(flatAll);
      const target = +countVal;
      const picked = [];
      let round = 0;
      while (picked.length < target) {
        let added = false;
        for (let bi = 0; bi < buckets.length && picked.length < target; bi++) {
          if (round < buckets[bi].length) { picked.push(buckets[bi][round]); added = true; }
        }
        if (!added) break;
        round++;
      }
      return shuffle(picked);
    };

    document.getElementById("mqStart").onclick = () => {
      const sel = new Set(boxes().filter((b) => b.checked).map((b) => b.value));
      if (!sel.size) { alert("Please select at least one chapter."); return; }
      const countVal = document.getElementById("mqCount").value;
      const qs = sampleBalanced(sel, countVal);
      runMegaQuiz(qs, sel.size === CHAPTERS.length, () => sampleBalanced(sel, countVal));
    };
  }

  function runMegaQuiz(rawQs, countsForBest, resampleFn) {
    const qs = rawQs.map((q) => Object.assign(shuffleQuestionOptions(q), { _ch: q._ch }));
    const area = document.getElementById("mqArea");
    let i = 0, score = 0;
    const missed = [];
    const byCh = {};
    qs.forEach((q) => {
      const id = q._ch.id;
      if (!byCh[id]) byCh[id] = { ch: q._ch, right: 0, total: 0 };
      byCh[id].total++;
    });

    const show = () => {
      if (i >= qs.length) {
        const pct = Math.round((score / qs.length) * 100);
        if (countsForBest && (store.megaQuizBest == null || pct > store.megaQuizBest)) { store.megaQuizBest = pct; save(); }
        const msg = pct >= 90 ? "Outstanding — Final Exam ready! 🏆" : pct >= 75 ? "Strong work! Focus on your lowest chapters below. 💪" : pct >= 50 ? "Getting there — review the weak chapters below. 📚" : "Good practice run — review the missed topics below. 🌱";
        const breakdownRows = CHAPTERS
          .filter((c) => byCh[c.id])
          .map((c) => {
            const b = byCh[c.id];
            const cpct = Math.round((b.right / b.total) * 100);
            const cls = cpct >= 80 ? "hi" : cpct < 60 ? "lo" : "";
            return [`<strong>Ch. ${c.number}: ${esc(c.title)}</strong>`, `${b.right} / ${b.total}`, `<span class="${cls}"><strong>${cpct}%</strong></span>`, `<a href="#/${c.id}/overview">Review Ch. ${c.number} →</a>`];
          });
        area.innerHTML = `<div class="card" style="text-align:center"><div class="score-big">${pct}%</div><p><strong>${score} / ${qs.length}</strong> correct across ${Object.keys(byCh).length} chapters · ${msg}</p>
          <div class="btn-row" style="justify-content:center">
            <button class="btn" id="mqAgain">↻ New random set</button>
            ${missed.length ? '<button class="btn ghost" id="mqMissed">Retry only missed (' + missed.length + ')</button>' : ""}
          </div></div>
          <div class="card"><h2>📊 Score Breakdown by Chapter</h2>${tableHTML({ headers: ["Chapter", "Score", "%", "Action"], rows: breakdownRows })}</div>
          ${missed.length ? `<div class="card"><h2>Review your misses</h2>${missed.map((q) => `<div class="case-q"><div class="qq"><span class="badge">Ch. ${q._ch.number}</span> ${q.q}</div><div>✅ <strong>${q.options[q.answer]}</strong></div><div class="q-explain">${q.explain} <a href="#/${q._ch.id}/topic/${q.topic}">→ Review: Ch. ${q._ch.number} · ${esc(topicById(q._ch, q.topic).short)}</a></div></div>`).join("")}</div>` : ""}`;
        document.getElementById("mqAgain").onclick = () => runMegaQuiz(resampleFn ? resampleFn() : shuffle(qs), countsForBest, resampleFn);
        if (missed.length) document.getElementById("mqMissed").onclick = () => runMegaQuiz(shuffle(missed), false, resampleFn);
        return;
      }
      const q = qs[i];
      area.innerHTML = `<div class="card"><div class="q-progress"><span>Question ${i + 1} of ${qs.length}</span><span>Score: ${score}</span></div>
        <div class="progress-bar"><div style="width:${(i / qs.length) * 100}%"></div></div>
        <p style="margin-top:14px"><span class="badge" style="background:var(--primary);color:#fff">Ch. ${q._ch.number}</span> <span class="badge">${esc(topicById(q._ch, q.topic).short)}</span></p>
        <h3 style="font-size:18px">${q.q}</h3>
        ${q.options.map((o, oi) => `<button class="q-opt" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join("")}
        <div id="mqFb"></div></div>`;
      area.querySelectorAll(".q-opt").forEach((b) => (b.onclick = () => {
        const oi = +b.dataset.o;
        area.querySelectorAll(".q-opt").forEach((x) => { x.disabled = true; if (+x.dataset.o === q.answer) x.classList.add("correct"); });
        if (oi === q.answer) { score++; byCh[q._ch.id].right++; } else { b.classList.add("wrong"); missed.push(q); }
        document.getElementById("mqFb").innerHTML = `<div class="q-explain">${oi === q.answer ? "✅ <strong>Correct!</strong>" : "❌ <strong>Not quite.</strong>"} ${q.explain}</div>
          <div class="btn-row"><button class="btn" id="mqNext">${i + 1 < qs.length ? "Next question →" : "See results & chapter breakdown"}</button></div>`;
        document.getElementById("mqNext").onclick = () => { i++; show(); };
      }));
    };
    show();
  }

  /* ---------------- Integrative Final Exam Case Study ---------------- */
  function renderFinalCase() {
    const fc = window.FINAL_EXAM_CASE;
    if (!fc) { app.innerHTML = `<div class="card"><h2>Final Exam Case not loaded</h2></div>`; return; }
    const best = store.finalCaseBest;
    let h = `<div class="hero">
        <span class="badge" style="background:rgba(255,255,255,.2);color:#fff">BUS4048 Final Exam Simulation</span>
        <h1>📄 ${fc.title}</h1>
        <p>${fc.subtitle}</p>
        <div class="exam-banner">⏱ ${fc.readingTime}${best != null ? ` · Best MCQ Score: ${best}%` : ""}</div>
      </div>`;

    h += `<div class="card case-doc" style="margin-top:18px">
        <div class="case-doc-head">
          <h2 style="margin:0"><span class="h-ico">📖</span>Case Study (Read First — Toggle Anytime During Quiz)</h2>
          <button type="button" class="btn ghost" id="toggleCaseDoc">Collapse case ▲</button>
        </div>
        <div id="caseDocBody" class="case-doc-body">
          ${fc.sections.map((s) => `<div class="case-sec"><h3>${s.heading}</h3>${s.html}</div>`).join("")}
        </div>
      </div>`;

    h += `<div class="card">
        <h2><span class="h-ico">📝</span>Part A: Case-Based Multiple Choice (${fc.questions.length} Questions · All 8 Chapters)</h2>
        <p style="margin-top:0;color:var(--muted)">Every question tests applying a concept from Chapters 1, 2, 3, 4, 6, 7, 5, or 10 directly to the NordicGlow case. Answer choices are shuffled automatically.</p>
        <div class="btn-row">
          <button class="btn" id="fcStartOrder">▶ Start Case Quiz (in case order)</button>
          <button class="btn ghost" id="fcStartShuffle">🔀 Start Case Quiz (shuffled)</button>
        </div>
      </div>
      <div id="fcQuizArea"></div>`;

    h += `<div class="card" style="margin-top:20px">
        <h2><span class="h-ico">✍️</span>Part B: Brief Open-Ended Exam Prompts (No Essays — Short &amp; To the Point)</h2>
        <p style="margin-top:0;color:var(--muted)">Practice writing concise, bullet-point answers just like on your paper exam, then reveal the model answer to check your reasoning.</p>
        ${fc.openEnded.map((oe, oi) => `<div class="case-q">
          <div class="qq">${oe.q}</div>
          <textarea class="inp" placeholder="Write a brief, to-the-point answer (2–4 bullets)…"></textarea>
          <div class="btn-row" style="margin-top:6px"><button class="btn ghost" data-fcrev="${oi}">👀 Reveal model answer</button></div>
          <div class="reveal" id="fcrv-${oi}"><strong>Model answer:</strong> ${oe.model}</div>
        </div>`).join("")}
      </div>`;

    app.innerHTML = h;

    const docBody = document.getElementById("caseDocBody");
    const toggleBtn = document.getElementById("toggleCaseDoc");
    toggleBtn.onclick = () => {
      const hidden = docBody.classList.toggle("collapsed");
      toggleBtn.textContent = hidden ? "Expand case ▼" : "Collapse case ▲";
    };

    app.querySelectorAll("[data-fcrev]").forEach((b) => {
      b.onclick = () => {
        const r = document.getElementById("fcrv-" + b.dataset.fcrev);
        r.classList.toggle("show");
        b.textContent = r.classList.contains("show") ? "🙈 Hide model answer" : "👀 Reveal model answer";
      };
    });

    const startCaseQuiz = (rawQs, isFullRun) => {
      const qs = rawQs.map((q) => Object.assign(shuffleQuestionOptions(q), { ch: q.ch }));
      const area = document.getElementById("fcQuizArea");
      let i = 0, score = 0;
      const missed = [];
      const byCh = {};
      qs.forEach((q) => {
        if (!byCh[q.ch]) byCh[q.ch] = { chNum: q.ch, right: 0, total: 0 };
        byCh[q.ch].total++;
      });

      const show = () => {
        if (i >= qs.length) {
          const pct = Math.round((score / qs.length) * 100);
          if (isFullRun && (store.finalCaseBest == null || pct > store.finalCaseBest)) { store.finalCaseBest = pct; save(); }
          const msg = pct >= 90 ? "Exam-day mastery! 🏆" : pct >= 75 ? "Strong case analysis! Review any misses below. 💪" : pct >= 50 ? "Solid run — review the weak chapters below. 📚" : "Good warm-up — re-read the case and review the misses below. 🌱";
          const rows = CHAPTER_ORDER
            .filter((num) => byCh[num])
            .map((num) => {
              const b = byCh[num];
              const chObj = CHAPTERS.find((c) => c.number === num);
              const cpct = Math.round((b.right / b.total) * 100);
              const cls = cpct >= 80 ? "hi" : cpct < 60 ? "lo" : "";
              return [`<strong>Ch. ${num}${chObj ? `: ${esc(chObj.title)}` : ""}</strong>`, `${b.right} / ${b.total}`, `<span class="${cls}"><strong>${cpct}%</strong></span>`, chObj ? `<a href="#/${chObj.id}/overview">Review Ch. ${num} →</a>` : ""];
            });
          area.innerHTML = `<div class="card" style="text-align:center"><div class="score-big">${pct}%</div><p><strong>${score} / ${qs.length}</strong> correct · ${msg}</p>
            <div class="btn-row" style="justify-content:center">
              <button class="btn" id="fcAgain">↻ Retake case quiz</button>
              ${missed.length ? `<button class="btn ghost" id="fcMissed">Retry only missed (${missed.length})</button>` : ""}
            </div></div>
            <div class="card"><h2>📊 Case Score Breakdown by Chapter</h2>${tableHTML({ headers: ["Chapter", "Score", "%", "Action"], rows })}</div>
            ${missed.length ? `<div class="card"><h2>Review your misses</h2>${missed.map((q) => {
              const chObj = CHAPTERS.find((c) => c.number === q.ch);
              const tObj = chObj ? topicById(chObj, q.topic) : null;
              return `<div class="case-q"><div class="qq"><span class="badge">Ch. ${q.ch}</span> ${q.q}</div><div>✅ <strong>${q.options[q.answer]}</strong></div><div class="q-explain">${q.explain}${chObj && tObj ? ` <a href="#/${chObj.id}/topic/${q.topic}">→ Review: Ch. ${q.ch} · ${esc(tObj.short)}</a>` : ""}</div></div>`;
            }).join("")}</div>` : ""}`;
          document.getElementById("fcAgain").onclick = () => startCaseQuiz(fc.questions.slice(), true);
          if (missed.length) document.getElementById("fcMissed").onclick = () => startCaseQuiz(shuffle(missed), false);
          return;
        }
        const q = qs[i];
        const chObj = CHAPTERS.find((c) => c.number === q.ch);
        const tObj = chObj ? topicById(chObj, q.topic) : null;
        area.innerHTML = `<div class="card"><div class="q-progress"><span>Case Question ${i + 1} of ${qs.length}</span><span>Score: ${score}</span></div>
          <div class="progress-bar"><div style="width:${(i / qs.length) * 100}%"></div></div>
          <p style="margin-top:14px"><span class="badge" style="background:var(--primary);color:#fff">Ch. ${q.ch}</span>${tObj ? ` <span class="badge">${esc(tObj.short)}</span>` : ""}</p>
          <h3 style="font-size:18px">${q.q}</h3>
          ${q.options.map((o, oi) => `<button class="q-opt" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join("")}
          <div id="fcFb"></div></div>`;
        area.querySelectorAll(".q-opt").forEach((b) => (b.onclick = () => {
          const oi = +b.dataset.o;
          area.querySelectorAll(".q-opt").forEach((x) => { x.disabled = true; if (+x.dataset.o === q.answer) x.classList.add("correct"); });
          if (oi === q.answer) { score++; byCh[q.ch].right++; } else { b.classList.add("wrong"); missed.push(q); }
          document.getElementById("fcFb").innerHTML = `<div class="q-explain">${oi === q.answer ? "✅ <strong>Correct!</strong>" : "❌ <strong>Not quite.</strong>"} ${q.explain}</div>
            <div class="btn-row"><button class="btn" id="fcNext">${i + 1 < qs.length ? "Next question →" : "See results & chapter breakdown"}</button></div>`;
          document.getElementById("fcNext").onclick = () => { i++; show(); };
        }));
      };
      show();
      area.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.getElementById("fcStartOrder").onclick = () => startCaseQuiz(fc.questions.slice(), true);
    document.getElementById("fcStartShuffle").onclick = () => startCaseQuiz(shuffle(fc.questions), true);
  }

  /* ---------------- Exercises ---------------- */
  function renderExercises() {
    const ch = current, st = chStore(ch.id);
    const exList = activeExercises(ch);
    let h = `<h1>🏋️ Exercises & Mini-Cases</h1><p class="lead">${isExamMode() ? "🎯 <strong>Final Exam Mode ON</strong> — showing drills & cases aligned with your review sheet. " : ""}Drills give instant scoring; cases let you write an answer and compare it with a model answer.</p>
      <div class="ex-nav">${exList.map((e) => `<a href="#" data-jump="${e.id}">${e.type === "drill" ? "🎯" : "📄"} ${esc(e.title)}</a>`).join("")}</div>`;
    exList.forEach((e) => {
      h += `<div class="card" id="${e.id}"><h2><span class="h-ico">${e.type === "drill" ? "🎯" : "📄"}</span>${e.title}</h2>`;
      if (e.type === "drill") {
        const best = st.drills[e.id];
        h += `<p>${e.intro}</p>${best != null ? `<p class="tbl-caption">Best score: <strong>${best}%</strong></p>` : ""}
          <div class="drill" data-ex="${e.id}">${e.items.map((it, ii) => `<div class="ex-item" data-i="${ii}"><div class="ex-text">${ii + 1}. ${it.text}</div>
            <div class="seg">${e.options.map((o) => `<button data-v="${esc(o)}">${o}</button>`).join("")}</div><div class="ex-feedback"></div></div>`).join("")}</div>
          <div class="btn-row"><button class="btn" data-check="${e.id}">Check answers</button><button class="btn ghost" data-reset="${e.id}">Reset</button><span class="ex-score" id="score-${e.id}"></span></div>`;
      } else {
        h += `<div>${e.scenario}</div>${e.questions.map((q, qi) => `<div class="case-q"><div class="qq">${q.q}</div>
          <textarea class="inp" placeholder="Write your answer here (saved only while the page is open)…"></textarea>
          <div class="btn-row" style="margin-top:6px"><button class="btn ghost" data-reveal="${e.id}-${qi}">👀 Reveal model answer</button></div>
          <div class="reveal" id="rv-${e.id}-${qi}"><strong>Model answer:</strong> ${q.model}</div></div>`).join("")}`;
      }
      h += `</div>`;
    });
    app.innerHTML = h;
    app.querySelectorAll("[data-jump]").forEach((a) => (a.onclick = (ev) => { ev.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: "smooth" }); }));
    app.querySelectorAll(".seg button").forEach((b) => (b.onclick = () => {
      const seg = b.parentElement;
      if (seg.dataset.locked) return;
      seg.querySelectorAll("button").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
    }));
    app.querySelectorAll("[data-check]").forEach((b) => (b.onclick = () => {
      const e = ch.exercises.find((x) => x.id === b.dataset.check);
      const rows = app.querySelectorAll(`.drill[data-ex="${e.id}"] .ex-item`);
      let correct = 0, answered = 0;
      rows.forEach((row) => {
        const it = e.items[+row.dataset.i];
        const seg = row.querySelector(".seg");
        const sel = seg.querySelector("button.sel");
        seg.dataset.locked = "1";
        seg.querySelectorAll("button").forEach((x) => { x.classList.remove("right", "wrongsel"); if (x.dataset.v === it.answer) x.classList.add("right"); });
        const fb = row.querySelector(".ex-feedback");
        if (sel) answered++;
        if (sel && sel.dataset.v === it.answer) { correct++; fb.innerHTML = it.explain ? `✅ ${it.explain}` : "✅ Correct"; }
        else { if (sel) sel.classList.add("wrongsel"); fb.innerHTML = `${sel ? "❌" : "⚪ Not answered —"} Correct answer: <strong>${it.answer}</strong>${it.explain ? ". " + it.explain : ""}`; }
      });
      const pct = Math.round((correct / e.items.length) * 100);
      document.getElementById("score-" + e.id).textContent = `Score: ${correct}/${e.items.length} (${pct}%)${answered < e.items.length ? ` · ${e.items.length - answered} unanswered` : ""}`;
      if (st.drills[e.id] == null || pct > st.drills[e.id]) { st.drills[e.id] = pct; save(); buildMenu(parseRoute()); }
    }));
    app.querySelectorAll("[data-reset]").forEach((b) => (b.onclick = () => {
      const id = b.dataset.reset;
      app.querySelectorAll(`.drill[data-ex="${id}"] .ex-item`).forEach((row) => {
        const seg = row.querySelector(".seg"); delete seg.dataset.locked;
        seg.querySelectorAll("button").forEach((x) => x.classList.remove("sel", "right", "wrongsel"));
        row.querySelector(".ex-feedback").innerHTML = "";
      });
      document.getElementById("score-" + id).textContent = "";
    }));
    app.querySelectorAll("[data-reveal]").forEach((b) => (b.onclick = () => {
      const r = document.getElementById("rv-" + b.dataset.reveal);
      r.classList.toggle("show");
      b.textContent = r.classList.contains("show") ? "🙈 Hide model answer" : "👀 Reveal model answer";
    }));
  }

  /* ---------------- Glossary ---------------- */
  function renderGlossary() {
    const ch = current;
    const topics = activeTopics(ch);
    const terms = [];
    topics.forEach((t) => t.definitions.forEach((d) => terms.push({ term: d.term, def: d.def, t })));
    terms.sort((a, b) => strip(a.term).localeCompare(strip(b.term)));
    app.innerHTML = `<h1>🔎 Glossary</h1><p class="lead">${terms.length} ${isExamMode() ? "Final Exam " : ""}key terms from Chapter ${ch.number}. Type to filter.</p>
      <input class="search" id="gq" placeholder="Search terms or definitions… e.g. “switching”, “integration”, “scenario”" />
      <div class="card" style="padding:0;overflow:hidden"><div class="table-wrap" style="border:0;margin:0"><table><thead><tr><th>Term</th><th>Definition</th><th>Topic</th></tr></thead><tbody id="gbody"></tbody></table></div></div>`;
    const body = document.getElementById("gbody");
    const draw = (q) => {
      const ql = q.trim().toLowerCase();
      const hl = (s) => { if (!ql) return s; const re = new RegExp("(" + ql.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"); return s.replace(re, "<mark>$1</mark>"); };
      const rows = terms.filter((x) => !ql || (strip(x.term) + " " + strip(x.def)).toLowerCase().includes(ql));
      body.innerHTML = rows.length ? rows.map((x) => `<tr><td class="term">${hl(esc(strip(x.term)))}</td><td>${hl(esc(strip(x.def)))}</td><td><a href="#/${ch.id}/topic/${x.t.id}">${esc(x.t.short)}</a></td></tr>`).join("") : `<tr><td colspan="3">No matches.</td></tr>`;
    };
    const gq = document.getElementById("gq");
    gq.oninput = () => draw(gq.value);
    draw("");
    gq.focus();
  }

  /* ---------------- Cheat sheet ---------------- */
  function renderCheatsheet() {
    const ch = current;
    const topics = activeTopics(ch);
    const activeSet = new Set(topics.map((t) => t.id));
    const visLOs = isExamMode() ? ch.objectives.filter((o) => o.topics.some((id) => activeSet.has(id))) : ch.objectives;
    let h = `<h1>⚡ Exam Cheat Sheet — Chapter ${ch.number}</h1><p class="lead">${isExamMode() ? "🎯 <strong>Final Exam Mode ON</strong> — last-minute review of your professor’s exam subset." : "Last-minute review of every topic."} <button class="btn ghost" onclick="window.print()">🖨️ Print</button></p>`;
    h += `<div class="card"><h2>Learning objectives → topics</h2>${tableHTML({ headers: ["LO", "Objective", "Topics"], rows: visLOs.map((o) => [`<strong style="white-space:nowrap">${o.code}</strong>`, o.text, o.topics.filter((id) => !isExamMode() || activeSet.has(id)).map((id) => `<a class="topic-pill" href="#/${ch.id}/topic/${id}">${esc(topicById(ch, id).short)}</a>`).join(" ")]) })}</div>`;
    topics.forEach((t, i) => {
      h += `<div class="card"><h2><span class="h-ico">${topicIcon(ch, t.id)}</span>${i + 1}. ${t.title}</h2><p>${t.summary}</p>`;
      if (t.formulas && t.formulas.length) h += `<div class="formulas">${t.formulas.map((f) => `<div class="formula"><div class="f-name">${f.name}</div><div class="f-eq">${esc(f.formula)}</div></div>`).join("")}</div>`;
      h += `<p style="margin-top:10px"><strong>Must-know terms:</strong> ${t.definitions.map((d) => d.term).join(" · ")}</p>`;
      if (t.examTip) h += `<div class="tip" style="margin-bottom:0"><span class="t-ico">🎯</span><div>${t.examTip}</div></div>`;
      h += `</div>`;
    });
    app.innerHTML = h;
  }

  /* ---------------- Global Smart Search ---------------- */
  const STOP_WORDS = new Set(["a","an","the","and","or","of","in","on","for","to","is","are","was","were","be","by","with","as","at","from","about","what","does","do","mean","means","has","have","contains","contain","among","between","how","why","can","it","its","this","that","their","your","our"]);
  const SEARCH_ALIASES = {
    vrin: ["vris", "rare", "inimitable", "nonsubstitutable"],
    vrio: ["vris", "rare", "inimitable"],
    pestel: ["general", "environment", "demographic", "sociocultural", "political", "technological", "economic", "global"],
    pest: ["general", "environment", "political", "economic", "technological"],
    rbv: ["resource", "based", "view"],
    ma: ["mergers", "acquisitions"],
    jv: ["joint", "ventures", "alliances"],
    wos: ["wholly", "owned", "subsidiaries"],
    csr: ["social", "responsibility"],
    sbu: ["strategic", "business", "unit"]
  };
  const normText = (s) => String(s || "").toLowerCase().replace(/[\u2010-\u2015-]/g, " ").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const tokenizeQuery = (q) => {
    const raw = normText(q).split(" ").filter(Boolean);
    const meaningful = raw.filter((w) => w.length > 1 && !STOP_WORDS.has(w));
    return meaningful.length ? meaningful : raw;
  };
  const expandToken = (tk) => [tk].concat(SEARCH_ALIASES[tk] || []);
  const textHasToken = (normStr, tk) => expandToken(tk).some((alt) => normStr.includes(alt));
  const highlightTokens = (text, tokens) => {
    let out = esc(text);
    const expanded = [];
    tokens.forEach((tk) => expandToken(tk).forEach((w) => { if (w.length >= 2) expanded.push(w); }));
    const uniq = Array.from(new Set(expanded)).sort((a, b) => b.length - a.length);
    if (!uniq.length) return out;
    const re = new RegExp("(" + uniq.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    return out.replace(re, "<mark>$1</mark>");
  };

  function runSmartSearch(query, scope) {
    const qNorm = normText(query);
    if (!qNorm) return [];
    const tokens = tokenizeQuery(query);
    const chs = scope === "current" ? [current] : CHAPTERS;
    const hits = [];

    const scoreField = (rawStr, weight) => {
      const n = normText(strip(rawStr));
      if (!n) return 0;
      let sc = 0;
      if (n.includes(qNorm)) sc += weight * 3;
      let matched = 0;
      tokens.forEach((tk) => { if (textHasToken(n, tk)) { matched++; sc += weight; } });
      if (tokens.length > 1 && matched === tokens.length) sc += weight * 2;
      return sc;
    };

    const matchesAny = (rawStr) => {
      const n = normText(strip(rawStr));
      if (!n) return false;
      if (n.includes(qNorm)) return true;
      const m = tokens.filter((tk) => textHasToken(n, tk)).length;
      return m >= Math.min(tokens.length, Math.max(1, Math.ceil(tokens.length * 0.6)));
    };

    chs.forEach((ch) => {
      ch.topics.forEach((t) => {
        const onExam = isTopicOnExam(ch, t.id);
        if (isExamMode() && scope === "exam" && !onExam) return;

        let score = 0;
        score += scoreField(t.title, 30);
        score += scoreField(t.short, 28);
        score += scoreField(t.summary, 14);

        const matchedDefs = [];
        (t.definitions || []).forEach((d) => {
          const ds = scoreField(d.term, 32) + scoreField(d.def, 12);
          if (ds > 0) {
            score += ds;
            if (matchesAny(d.term + " " + d.def)) matchedDefs.push({ d, ds });
          }
        });

        const matchedKps = [];
        (t.keyPoints || []).forEach((kp) => {
          const ks = scoreField(kp, 15);
          if (ks > 0) {
            score += ks;
            if (matchesAny(kp)) matchedKps.push({ kp, ks });
          }
        });

        const matchedFormulas = [];
        (t.formulas || []).forEach((f) => {
          const fs = scoreField(f.name + " " + f.formula + " " + f.explain, 18);
          if (fs > 0) {
            score += fs;
            if (matchesAny(f.name + " " + f.formula + " " + f.explain)) matchedFormulas.push(f);
          }
        });

        const matchedTables = [];
        (t.tables || []).forEach((tb) => {
          const tblText = (tb.title || "") + " " + (tb.headers || []).join(" ") + " " + (tb.rows || []).map((r) => r.join(" ")).join(" ");
          const ts = scoreField(tblText, 10);
          if (ts > 0) {
            score += ts;
            if (matchesAny(tblText)) matchedTables.push(tb);
          }
        });

        let matchedExample = null;
        if (t.example) {
          const exText = (t.example.title || "") + " " + (t.example.context || "") + " " + (t.example.steps || []).join(" ") + " " + (t.example.takeaway || "");
          const es = scoreField(exText, 12);
          if (es > 0) {
            score += es;
            if (matchesAny(exText)) matchedExample = t.example;
          }
        }

        if (t.examTip) score += scoreField(t.examTip, 10);

        // Require meaningful token coverage for multi-word queries so noise doesn't flood results
        const allTopicText = normText(strip(
          [t.title, t.short, t.summary, (t.keyPoints || []).join(" "), (t.definitions || []).map((d) => d.term + " " + d.def).join(" "),
           (t.formulas || []).map((f) => f.name + " " + f.formula + " " + f.explain).join(" "),
           (t.tables || []).map((tb) => (tb.title || "") + " " + (tb.rows || []).map((r) => r.join(" ")).join(" ")).join(" "),
           t.example ? (t.example.title + " " + (t.example.context || "") + " " + (t.example.steps || []).join(" ")) : "",
           t.examTip || ""].join(" ")
        ));
        const covered = tokens.filter((tk) => textHasToken(allTopicText, tk)).length;
        if (tokens.length >= 2 && covered < Math.ceil(tokens.length * 0.6)) return;
        if (score <= 0) return;
        if (covered === tokens.length) score += 45;
        if (onExam) score += 8;

        matchedDefs.sort((a, b) => b.ds - a.ds);
        matchedKps.sort((a, b) => b.ks - a.ks);
        hits.push({
          ch, t, onExam, score,
          matchedDefs: matchedDefs.map((x) => x.d),
          matchedKps: matchedKps.map((x) => x.kp),
          matchedFormulas,
          matchedTables,
          matchedExample
        });
      });
    });

    hits.sort((a, b) => b.score - a.score);
    return hits;
  }

  let searchScope = "all"; // "all" | "exam" | "current"
  function renderSearch(route) {
    const topInput = document.getElementById("topSearchInput");
    const initialQ = route.q || (topInput ? topInput.value : "") || "";
    if (topInput && topInput.value !== initialQ) topInput.value = initialQ;

    app.innerHTML = `<h1>🔍 Smart Study Search</h1>
      <p class="lead">Type any concept, framework, company, or topic from your professor’s review sheet — get the exact explanation, key points, definitions, and tables across all ${CHAPTERS.length} chapters immediately.</p>
      <div class="sr-bar">
        <input class="search" id="srInput" type="search" value="${esc(initialQ)}" placeholder="Try: “Interrelationships among Value-Chain Activities”, “VRIN”, “stakeholder symbiosis”, “Porter’s Diamond”…" />
      </div>
      <div class="sr-filters" id="srFilters">
        <button class="sr-pill ${searchScope === "all" ? "active" : ""}" data-scope="all">All ${CHAPTERS.length} Chapters</button>
        <button class="sr-pill ${searchScope === "exam" ? "active" : ""}" data-scope="exam">🎯 Final Exam Subset Only</button>
        <button class="sr-pill ${searchScope === "current" ? "active" : ""}" data-scope="current">Only Ch. ${current.number}</button>
      </div>
      <div id="srResults"></div>`;

    const inp = document.getElementById("srInput");
    const resEl = document.getElementById("srResults");

    const draw = () => {
      const q = inp.value.trim();
      if (topInput && topInput.value !== inp.value) topInput.value = inp.value;
      if (!q) {
        const examples = [
          "Interrelationships among Value-Chain Activities",
          "VRIN Framework",
          "Stakeholder symbiosis",
          "Porter's Five Forces",
          "Pooled negotiating power",
          "Transnational strategy",
          "Matrix structure",
          "Dynamic capabilities"
        ];
        resEl.innerHTML = `<div class="card"><h2>✨ Quick Exam Lookups</h2><p style="margin-top:0;color:var(--muted)">Click any example below or type anything you want explained:</p>
          <div class="sr-suggest">${examples.map((ex) => `<button type="button" data-try="${esc(ex)}">🔍 ${esc(ex)}</button>`).join("")}</div></div>`;
        resEl.querySelectorAll("[data-try]").forEach((b) => {
          b.onclick = () => { inp.value = b.dataset.try; draw(); };
        });
        return;
      }

      const tokens = tokenizeQuery(q);
      const hits = runSmartSearch(q, searchScope);
      if (!hits.length) {
        resEl.innerHTML = `<div class="card"><h2>No exact matches for “${esc(q)}”</h2><p>Try shorter keywords (e.g., <em>“value chain”</em>, <em>“matrix”</em>, <em>“vertical integration”</em>) or switch the filter to <strong>All ${CHAPTERS.length} Chapters</strong>.</p></div>`;
        return;
      }

      let out = `<p style="color:var(--muted);font-size:14px;margin:0 0 12px">Found <strong>${hits.length}</strong> matching topic${hits.length > 1 ? "s" : ""} for <strong>“${esc(q)}”</strong> — showing instant explanations below:</p>`;
      hits.slice(0, 12).forEach((h, idx) => {
        const kpsToShow = h.matchedKps.length ? h.matchedKps.slice(0, 4) : (h.t.keyPoints || []).slice(0, 3);
        const defsToShow = h.matchedDefs.length ? h.matchedDefs.slice(0, 3) : (idx === 0 ? (h.t.definitions || []).slice(0, 3) : []);
        out += `<div class="sr-card ${idx === 0 ? "top-hit" : ""}">
          <div class="sr-head">
            <div class="sr-badges">
              ${idx === 0 ? '<span class="badge" style="background:var(--primary);color:#fff">★ Best Match</span>' : ""}
              <span class="badge">Ch. ${h.ch.number}</span>
              <span class="badge amber">${esc(h.t.lo)}</span>
              ${h.onExam ? '<span class="badge exam-ok">🎯 On Final</span>' : '<span class="badge exam-extra">Extra</span>'}
            </div>
            <a class="btn ghost" style="padding:5px 11px;font-size:13px" href="#/${h.ch.id}/topic/${h.t.id}">Open full topic →</a>
          </div>
          <div class="sr-title"><a href="#/${h.ch.id}/topic/${h.t.id}">${topicIcon(h.ch, h.t.id)} ${highlightTokens(h.t.title, tokens)}</a></div>
          <p class="sr-summary">${highlightTokens(strip(h.t.summary), tokens)}</p>`;

        if (defsToShow.length) {
          out += `<div class="sr-subhead">📖 Key Definitions</div>`;
          defsToShow.forEach((d) => {
            out += `<div class="sr-def-box"><strong>${highlightTokens(strip(d.term), tokens)}:</strong> ${highlightTokens(strip(d.def), tokens)}</div>`;
          });
        }
        if (kpsToShow.length) {
          out += `<div class="sr-subhead">📌 What It Contains / Key Points</div><ul class="sr-list">${kpsToShow.map((kp) => `<li>${highlightTokens(strip(kp), tokens)}</li>`).join("")}</ul>`;
        }
        if (h.matchedFormulas.length) {
          out += `<div class="sr-subhead">🧠 Memory Aid / Framework</div>`;
          h.matchedFormulas.slice(0, 2).forEach((f) => {
            out += `<div class="sr-def-box"><strong>${highlightTokens(strip(f.name), tokens)}:</strong> <strong>${esc(f.formula)}</strong> — ${highlightTokens(strip(f.explain), tokens)}</div>`;
          });
        }
        if (h.matchedExample) {
          out += `<div class="sr-subhead">🧪 Applied Case</div><div class="sr-def-box"><strong>${highlightTokens(strip(h.matchedExample.title), tokens)}</strong><br/>${highlightTokens(strip(h.matchedExample.takeaway || h.matchedExample.context || ""), tokens)}</div>`;
        }
        if (h.matchedTables.length && idx === 0) {
          out += `<div class="sr-subhead">📊 Related Table</div>${tableHTML(h.matchedTables[0])}`;
        }
        out += `</div>`;
      });
      resEl.innerHTML = out;
    };

    inp.oninput = () => draw();
    document.querySelectorAll("#srFilters .sr-pill").forEach((b) => {
      b.onclick = () => {
        searchScope = b.dataset.scope;
        document.querySelectorAll("#srFilters .sr-pill").forEach((x) => x.classList.toggle("active", x === b));
        draw();
      };
    });
    draw();
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  }

  /* ---------------- Topbar Global Search Wire-Up ---------------- */
  const topSearchForm = document.getElementById("topSearchForm");
  const topSearchInput = document.getElementById("topSearchInput");
  if (topSearchForm && topSearchInput) {
    topSearchForm.onsubmit = (e) => {
      e.preventDefault();
      const q = topSearchInput.value.trim();
      location.hash = `#/${current.id}/search?q=${encodeURIComponent(q)}`;
    };
    topSearchInput.oninput = () => {
      const q = topSearchInput.value;
      if (parseRoute().view === "search") {
        const srInput = document.getElementById("srInput");
        if (srInput && srInput.value !== q) {
          srInput.value = q;
          srInput.dispatchEvent(new Event("input"));
        }
      }
    };
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        topSearchInput.focus();
        topSearchInput.select();
      } else if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        topSearchInput.focus();
      }
    });
  }

  /* ---------------- Init ---------------- */
  buildChapterSelect();
  window.addEventListener("hashchange", render);
  render();
})();

/* Sheroz Shakir portfolio: terminal view, detailed recruiter view and classic resume view. */
(function () {
  "use strict";
  var P = window.PORTFOLIO;
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Floating icons ---------- */
  var positions = [
    ["6%","4%"],["10%","22%"],["4%","44%"],["12%","66%"],["8%","88%"],
    ["26%","10%"],["30%","32%"],["22%","54%"],["34%","76%"],["28%","92%"],
    ["50%","6%"],["54%","28%"],["46%","50%"],["58%","72%"],["50%","94%"],
    ["74%","8%"],["70%","30%"],["78%","52%"],["72%","74%"],["80%","90%"],
    ["90%","18%"],["92%","60%"]
  ];
  var anims = ["anim-float","anim-float-alt","anim-drift-1","anim-drift-2","anim-drift-3","anim-drift-4","anim-drift-5","anim-drift-6"];
  (function () {
    var host = $("#bg-icons");
    P.bgIcons.forEach(function (name, i) {
      var pos = positions[i % positions.length];
      var img = document.createElement("img");
      img.src = "assets/icons/" + name + ".svg";
      img.alt = "";
      img.loading = "lazy";
      img.className = anims[i % anims.length];
      img.style.top = pos[0];
      img.style.left = pos[1];
      img.onerror = function () { img.style.display = "none"; };
      host.appendChild(img);
    });
  })();

  /* ---------- Shared content rendering ---------- */
  function chips(el, list, cls) { if (el) el.innerHTML = list.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join(""); }
  chips($("#hero-chips"), P.heroChips);
  chips($("#classic-chips"), P.heroChips);
  chips($("#core-stack"), P.coreStack);

  var sg = $("#skill-groups");
  if (sg) sg.innerHTML = P.skills.map(function (s) { return "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.items) + "</p></div>"; }).join("");
  function list(el, arr) { if (el) el.innerHTML = arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); }
  list($("#strengths"), P.strengths);
  list($("#architecture"), P.architecture);

  var vg = $("#value-grid");
  if (vg) vg.innerHTML = P.values.map(function (v) {
    return '<div class="value-card"><div class="value-emoji" aria-hidden="true">' + v.emoji + '</div><div class="value-title">' + esc(v.title) + '</div><div class="value-desc">' + esc(v.desc) + "</div></div>";
  }).join("");

  function tags(arr) { return '<div class="tag-row">' + arr.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>"; }

  var pg = $("#project-grid");
  if (pg) pg.innerHTML = P.projects.map(function (p) {
    var inner = '<p class="project-kind">' + esc(p.kind) + "</p><h3>" + esc(p.name) + '</h3><p class="desc">' + esc(p.description) + "</p>" + tags(p.tags) +
      (p.url ? '<span class="repo">View on GitHub →</span>' : "");
    return p.url ? '<a class="project" href="' + esc(p.url) + '" rel="noopener">' + inner + "</a>" : '<article class="project">' + inner + "</article>";
  }).join("");

  var cp = $("#classic-projects");
  if (cp) cp.innerHTML = P.projects.map(function (p) {
    var inner = "<h3>" + esc(p.name) + "</h3><p>" + esc(p.description) + "</p>" + tags(p.tags);
    return p.url ? '<a class="classic-card" href="' + esc(p.url) + '" rel="noopener">' + inner + "</a>" : '<article class="classic-card">' + inner + "</article>";
  }).join("");

  function expHtml(e, classic) {
    return '<p class="' + (classic ? "role" : "exp-role") + '">' + esc(e.role) + ' <span class="at">@ ' + esc(e.company) + "</span></p>" +
      '<p class="' + (classic ? "period" : "exp-period") + '">' + esc(e.period) + "</p>" +
      "<ul>" + e.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
      (classic ? tags(e.tags) : "");
  }
  var el = $("#exp-list");
  if (el) el.innerHTML = P.experience.map(function (e) { return "<article>" + expHtml(e, false) + "</article>"; }).join("");
  var ce = $("#classic-exp");
  if (ce) ce.innerHTML = P.experience.map(function (e) { return '<article class="classic-card">' + expHtml(e, true) + "</article>"; }).join("");

  $$(".year").forEach(function (y) { y.textContent = String(new Date().getFullYear()); });

  /* ---------- Impact hover / tap ---------- */
  (function () {
    var grid = $("#impact-grid"), overlay = $("#impact-overlay"), card = $("#impact-card");
    if (!grid) return;
    grid.innerHTML = P.impact.map(function (m, i) {
      return '<button type="button" class="impact-item" data-i="' + i + '"><span class="impact-fill"></span><span class="impact-inner"><span class="impact-value">' + esc(m.value) + '</span><span class="impact-short">' + esc(m.short) + "</span></span></button>";
    }).join("");
    var timer = null, typer = null, current = null;
    function show(m) {
      current = m;
      overlay.hidden = false;
      overlay.innerHTML = '<div class="big">' + esc(m.value) + '</div><div class="txt"><span class="typed"></span><span class="caret"></span></div>';
      var typed = $(".typed", overlay), n = 0;
      clearInterval(typer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { typed.textContent = m.long; return; }
      typer = setInterval(function () {
        n++;
        typed.textContent = m.long.slice(0, n);
        if (n >= m.long.length) clearInterval(typer);
      }, 18);
    }
    function hide() { clearTimeout(timer); clearInterval(typer); overlay.hidden = true; current = null; }
    $$(".impact-item", grid).forEach(function (b) {
      var m = P.impact[+b.dataset.i];
      b.addEventListener("mouseenter", function () { clearTimeout(timer); timer = setTimeout(function () { show(m); }, 300); });
      b.addEventListener("click", function () { clearTimeout(timer); if (current === m) hide(); else show(m); });
    });
    card.addEventListener("mouseleave", hide);
    overlay.addEventListener("click", hide);
    card.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  })();

  /* ---------- Views ---------- */
  var classicReturn = "terminal";
  function pauseVideos(scope) { $$("video", scope).forEach(function (v) { try { v.pause(); } catch (e) {} }); }
  function setView(v, opts) {
    opts = opts || {};
    var prev = root.getAttribute("data-view");
    if (prev === "detail" && v !== "detail") pauseVideos($("#view-detail"));
    root.setAttribute("data-view", v);
    store.set("view", v);
    if (!opts.keepHash) {
      var hash = v === "detail" ? "#detail" : "";
      if (location.hash !== hash) history.replaceState(null, "", location.pathname + location.search + hash);
    }
    if (v === "terminal") setTimeout(focusInput, 30);
    if (v === "detail") window.scrollTo(0, 0);
  }
  function openClassic() {
    classicReturn = root.getAttribute("data-view") === "detail" ? "detail" : "terminal";
    root.setAttribute("data-classic", "1");
    var c = $("#view-classic");
    c.scrollTop = 0;
    setActiveTab("c-about");
    history.replaceState(null, "", location.pathname + location.search + "#classic");
    var back = $(".classic-back"); if (back) back.focus({ preventScroll: true });
  }
  function closeClassic() {
    pauseVideos($("#view-classic"));
    root.removeAttribute("data-classic");
    setView(classicReturn);
  }
  function setActiveTab(id) { $$(".classic-tab").forEach(function (t) { t.classList.toggle("is-active", t.dataset.target === id); }); }
  $$(".classic-tab").forEach(function (t) {
    t.addEventListener("click", function () {
      var target = document.getElementById(t.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveTab(t.dataset.target);
    });
  });
  // Highlight nav tab while scrolling the classic view
  (function () {
    var c = $("#view-classic");
    var map = { "c-about": "c-about", "c-intro": "c-about", "c-work": "c-work", "c-projects": "c-projects", "c-education": "c-projects", "c-contact": "c-contact" };
    c.addEventListener("scroll", function () {
      var best = null;
      ["c-about", "c-intro", "c-work", "c-projects", "c-education", "c-contact"].forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.offsetTop - c.scrollTop <= 120) best = id;
      });
      if (c.scrollTop + c.clientHeight >= c.scrollHeight - 4) best = "c-contact";
      if (best) setActiveTab(map[best]);
    }, { passive: true });
  })();

  /* ---------- Terminal ---------- */
  var stage = $("#term-stage"), term = $("#terminal"), body = $("#terminal-body"), tabsEl = $("#tabs"), tabNew = $("#tab-new");
  var state = { minimised: false, maximised: false };
  var tabs = [], activeId = null, nextTab = 1, nextId = 1;

  function newTabState() { return { id: nextId++, n: nextTab++, lines: [], history: [], historyIndex: -1, input: "" }; }

  var ALIASES = {
    about: "about", me: "about", bio: "about",
    work: "work", jobs: "work", experience: "work", exp: "work",
    project: "projects", projects: "projects", side: "projects",
    contact: "contact", connect: "contact", links: "contact",
    skills: "skills", skill: "skills", stack: "skills",
    education: "education", cert: "education", certification: "education",
    video: "video", intro: "video",
    resume: "resume", cv: "resume"
  };
  var SECTIONS = ["about", "work", "projects", "contact", "skills", "education", "video", "resume"];
  var COMPLETIONS = ["help", "clear", "exit", "about", "work", "projects", "contact", "skills", "education", "video", "resume",
    "curl /about", "curl /work", "curl /projects", "curl /contact", "cat about", "cat work", "cat projects", "cat contact",
    "docker run about", "docker exec -it c work", "git clone about", "git checkout contact", "kubectl get info | grep about",
    "less work", "head projects", "tail contact"];
  var tabCycle = { list: [], idx: -1 };

  function resolve(x) { return x ? (ALIASES[x.toLowerCase()] || null) : null; }

  function parse(raw) {
    var t = raw.trim();
    if (!t) return { action: "none" };
    var o = t.toLowerCase(), r = o.split(/\s+/), d = r[0];
    if (["help", "?", "ls", "commands"].indexOf(o) !== -1) return { action: "section", section: "help" };
    if (["clear", "cls", "reset"].indexOf(o) !== -1) return { action: "clear" };
    if (["exit", "quit", "q"].indexOf(o) !== -1) return { action: "exit" };
    if (ALIASES[o]) return { action: "section", section: ALIASES[o] };
    if (d === "curl") {
      var l = (r[1] || "").split("/").filter(Boolean).pop();
      return { action: "section", section: resolve(l) || "help" };
    }
    if (d === "kubectl") {
      var n = r.indexOf("grep");
      return { action: "section", section: n !== -1 && r[n + 1] ? (resolve(r[n + 1]) || "help") : "help" };
    }
    if (d === "docker" || d === "git") {
      for (var i = 1; i < r.length; i++) { var s = resolve(r[i]); if (s) return { action: "section", section: s }; }
      return { action: "section", section: "help" };
    }
    if (["cat", "less", "head", "tail"].indexOf(d) !== -1) return { action: "section", section: resolve(r[1]) || "help" };
    if (d === "open" && r[1]) {
      var s2 = resolve(r[1]);
      if (s2 === "resume") return { action: "open", what: "resume" };
      if (s2 === "video") return { action: "section", section: "video" };
      if (r[1] === "github") return { action: "open", what: "github" };
      if (r[1] === "linkedin") return { action: "open", what: "linkedin" };
      if (r[1] === "detail") return { action: "detail" };
      if (r[1] === "classic") return { action: "classic" };
    }
    if (o === "detail") return { action: "detail" };
    if (o === "classic") return { action: "classic" };
    if (d === "echo") return { action: "echo", text: t.slice(5) };
    if (d === "sudo" || o === "whoami") return { action: "whoami" };
    return { action: "section", section: "unknown" };
  }

  var link = function (href, text, dl) { return '<a href="' + esc(href) + '"' + (dl ? " download" : (/^https?:/.test(href) ? ' rel="noopener"' : "")) + ">" + esc(text) + "</a>"; };

  function renderSection(sec) {
    var h = function (t) { return '<div class="tg-heading">' + t + "</div>"; };
    if (sec === "help") {
      return '<div class="t-out"><div class="tg-heading mb1">Available commands:</div><pre>Available commands:\n\n' +
        "  Direct:\n" +
        "    about | work | projects | contact\n" +
        "    skills | education | video | resume\n" +
        "    help | ? | ls | commands\n" +
        "    clear | cls | reset\n" +
        "    exit | quit | q\n\n" +
        "  curl /about | curl /work | curl /projects | curl /contact\n" +
        "  kubectl get info | grep <section>\n" +
        "  docker run <section> | docker exec -it c <section>\n" +
        "  git clone <section> | git checkout <section>\n" +
        "  cat <section> | less <section> | head <section> | tail <section>\n\n" +
        "  Shortcuts: Tab cycles commands · ↑/↓ walks through history</pre></div>";
    }
    if (sec === "unknown") return '<div class="t-out tg-error">zsh: command not found. Type <span class="tg-heading">help</span> for available commands.</div>';
    if (sec === "about") {
      return '<div class="t-out"><div class="tg-cyan blk"># ' + esc(P.name) + " — " + esc(P.title) + "</div>" +
        '<p class="tg-text">' + esc(P.bio) + "</p>" +
        '<div class="blk">' + h("## Engineering strengths") + "<ul>" + P.strengths.map(function (s) { return "<li>- " + esc(s) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="blk">' + h("## How I work") + "<ul>" + P.values.map(function (v) { return "<li>" + v.emoji + " " + esc(v.title) + ": " + esc(v.desc) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="blk">' + h("## Stack") + '<div class="tg-text">' + esc(P.heroChips.join(", ")) + "</div></div>" +
        '<div class="blk">' + h("## Platform & architecture work") + "<ul>" + P.architecture.map(function (s) { return "<li>- " + esc(s) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="blk">' + h("## Selected impact") + "<ul>" + P.impact.map(function (m) { return "<li>- " + esc(m.value) + " · " + esc(m.short) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="tg-muted">' + esc(P.location) + " · Remote freelance projects welcome.</div></div>";
    }
    if (sec === "work") {
      return '<div class="t-out">' + P.experience.map(function (e) {
        return '<div class="blk"><div class="tg-cyan">' + esc(e.role) + ' <span class="tg-muted">@</span> ' + esc(e.company) + "</div>" +
          '<div class="tg-muted">' + esc(e.period) + "</div>" +
          "<ul>" + e.highlights.map(function (x) { return "<li>→ " + esc(x) + "</li>"; }).join("") + "</ul>" +
          '<div class="tg-link">[' + esc(e.tags.join(", ")) + "]</div></div>";
      }).join("") + "</div>";
    }
    if (sec === "projects") {
      return '<div class="t-out">' + P.projects.map(function (p) {
        return '<div class="blk"><div class="tg-cyan">' + esc(p.name) + "</div>" +
          '<div class="tg-text">' + esc(p.description) + "</div>" +
          '<div class="tg-muted">tags: ' + esc(p.tags.join(", ")) + "</div>" +
          (p.url ? '<div>' + link(p.url, p.url.replace("https://", "")) + "</div>" : "") + "</div>";
      }).join("") + '<div class="tg-muted">More: ' + link("https://github.com/sheroz10?tab=repositories", "github.com/sheroz10") + "</div></div>";
    }
    if (sec === "contact") {
      return '<div class="t-out"><div class="tg-heading mb1">## Let\'s connect</div>' +
        '<p class="tg-text">Available for remote freelance work in DevOps, cloud infrastructure and full stack development.</p>' +
        '<div class="tg-text">Email: ' + link("mailto:" + P.email, P.email) + "</div>" +
        '<div class="tg-text">GitHub: ' + link(P.github, P.github) + "</div>" +
        '<div class="tg-text">LinkedIn: ' + link(P.linkedin, P.linkedin) + "</div>" +
        '<div class="tg-text">CV: ' + link(P.cv, "Download " + P.cv, true) + "</div>" +
        '<div class="tg-text">Location: ' + esc(P.location) + " · Remote</div></div>";
    }
    if (sec === "skills") {
      return '<div class="t-out">' + P.skills.map(function (s) {
        return '<div><span class="tg-heading">' + esc(s.title) + ':</span> <span class="tg-text">' + esc(s.items) + "</span></div>";
      }).join("") + "</div>";
    }
    if (sec === "education") {
      return '<div class="t-out">' + P.education.map(function (e) {
        return '<div class="blk"><div class="tg-cyan">' + esc(e.title) + '</div><div class="tg-text">' + esc(e.org) + "</div>" + (e.meta ? '<div class="tg-muted">' + esc(e.meta) + "</div>" : "") + "</div>";
      }).join("") + "</div>";
    }
    if (sec === "video") {
      return '<div class="t-out"><div class="tg-cyan"># A quick introduction</div><div class="tg-muted">Under a minute on what I do, key highlights and selected projects.</div>' +
        '<video controls preload="metadata" playsinline poster="assets/intro-poster.jpg"><source src="' + esc(P.video) + '" type="video/mp4">' + link(P.video, "Download the intro video") + "</video></div>";
    }
    if (sec === "resume") {
      return '<div class="t-out"><div class="tg-text">CV (PDF): ' + link(P.cv, "Download " + P.cv, true) + '</div><div class="tg-muted">Or open the ' + '<button type="button" class="link-btn t-classic" data-action="classic">classic resume view</button>.</div></div>';
    }
    return "";
  }

  var PROMPT = P.shortName + "@portfolio ~ % ";

  function activeTab() { return tabs.filter(function (t) { return t.id === activeId; })[0]; }

  function renderTabs() {
    tabsEl.innerHTML = tabs.map(function (t) {
      return '<div class="tab' + (t.id === activeId ? " is-active" : "") + '" role="tab" aria-selected="' + (t.id === activeId) + '">' +
        '<button type="button" class="tab-label" data-tab="' + t.id + '">bash ' + t.n + "</button>" +
        '<button type="button" class="tab-close" data-close-tab="' + t.id + '" title="Close tab" aria-label="Close bash ' + t.n + '">×</button></div>';
    }).join("");
    tabNew.disabled = tabs.length >= 5;
  }

  function renderBody() {
    var t = activeTab();
    if (!t) return;
    var html = '<div class="t-banner"># ' + esc(P.name) + " — " + esc(P.title) + '</div>' +
      '<div class="t-hint">Type <span class="h">help</span> to see available commands.</div>';
    t.lines.forEach(function (l) {
      html += '<div class="t-line">' + (l.kind === "command"
        ? '<div class="t-cmd"><span class="tg-prompt">' + esc(PROMPT) + '</span><span class="tg-text">' + esc(l.text) + "</span></div>"
        : l.html) + "</div>";
    });
    html += '<form class="t-form" autocomplete="off"><label class="tg-prompt" for="term-input">' + esc(PROMPT) + '</label>' +
      '<input id="term-input" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Terminal command" style="font-size:16px" value="' + esc(t.input) + '"></form>';
    body.innerHTML = html;
    var form = $("form", body), input = $("input", body);
    form.addEventListener("submit", function (e) { e.preventDefault(); run(input.value); });
    input.addEventListener("input", function () { t.input = input.value; tabCycle.idx = -1; });
    input.addEventListener("keydown", onKey);
    body.scrollTop = body.scrollHeight;
  }

  function focusInput() {
    var input = $("#term-input");
    if (input && root.getAttribute("data-view") !== "detail" && !root.hasAttribute("data-classic") && !state.minimised) {
      try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
    }
  }

  function onKey(e) {
    var t = activeTab(), input = e.target;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!t.history.length) return;
      var i = t.historyIndex < 0 ? t.history.length - 1 : Math.max(0, t.historyIndex - 1);
      t.historyIndex = i; t.input = t.history[i]; input.value = t.input;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (t.historyIndex < 0) return;
      var j = t.historyIndex + 1;
      if (j >= t.history.length) { t.historyIndex = -1; t.input = ""; }
      else { t.historyIndex = j; t.input = t.history[j]; }
      input.value = t.input;
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (tabCycle.idx === -1) {
        var pre = input.value.trim().toLowerCase();
        tabCycle.list = pre ? COMPLETIONS.filter(function (c) { return c.indexOf(pre) === 0; }) : COMPLETIONS.slice();
        if (!tabCycle.list.length) return;
      }
      tabCycle.idx = (tabCycle.idx + 1) % tabCycle.list.length;
      t.input = tabCycle.list[tabCycle.idx];
      input.value = t.input;
    }
  }

  function run(raw) {
    var t = activeTab();
    var text = raw;
    t.input = "";
    if (text.trim()) { t.history.push(text); }
    t.historyIndex = -1;
    tabCycle.idx = -1;
    if (!text.trim()) { renderBody(); focusInput(); return; }
    t.lines.push({ kind: "command", text: text });
    var a = parse(text);
    if (a.action === "clear") { t.lines = []; }
    else if (a.action === "exit") { renderBody(); closeTerminal(); return; }
    else if (a.action === "detail") { renderBody(); setView("detail"); return; }
    else if (a.action === "classic") { renderBody(); openClassic(); return; }
    else if (a.action === "open") {
      var href = a.what === "resume" ? P.cv : a.what === "github" ? P.github : P.linkedin;
      t.lines.push({ kind: "out", html: '<div class="t-out tg-text">Opening ' + esc(href) + " …</div>" });
      if (a.what === "resume") { var dl = document.createElement("a"); dl.href = P.cv; dl.download = ""; document.body.appendChild(dl); dl.click(); dl.remove(); }
      else window.open(href, "_blank", "noopener");
    }
    else if (a.action === "echo") t.lines.push({ kind: "out", html: '<div class="t-out tg-text">' + esc(a.text) + "</div>" });
    else if (a.action === "whoami") t.lines.push({ kind: "out", html: '<div class="t-out tg-text">' + esc(P.shortName) + " — " + esc(P.title) + ", " + esc(P.location.toLowerCase()) + ".</div>" });
    else if (a.action === "section") t.lines.push({ kind: "out", html: renderSection(a.section) });
    renderBody();
    focusInput();
  }

  function addTab() {
    if (tabs.length >= 5) return;
    var t = newTabState();
    tabs.push(t); activeId = t.id;
    renderTabs(); renderBody(); focusInput();
  }
  function closeTab(id) {
    if (tabs.length <= 1) { closeTerminal(); return; }
    var idx = tabs.findIndex(function (t) { return t.id === id; });
    tabs = tabs.filter(function (t) { return t.id !== id; });
    if (id === activeId) activeId = (tabs[Math.max(0, idx - 1)] || tabs[0]).id;
    renderTabs(); renderBody(); focusInput();
  }

  function closeTerminal() { state.minimised = false; state.maximised = false; applyTermState(); setView("detail"); }
  function minimise() { state.minimised = true; state.maximised = false; applyTermState(); }
  function restore() { state.minimised = false; applyTermState(); focusInput(); }
  function toggleMax() { state.maximised = !state.maximised; applyTermState(); focusInput(); }
  function applyTermState() {
    stage.hidden = state.minimised;
    $("#minimised-stage").hidden = !state.minimised;
    $("#dock").hidden = !state.minimised;
    stage.classList.toggle("is-max", state.maximised);
    var mx = $(".light-max");
    mx.setAttribute("aria-label", state.maximised ? "Restore size" : "Maximise");
    mx.title = state.maximised ? "Restore size" : "Maximise";
  }

  tabsEl.addEventListener("click", function (e) {
    var c = e.target.closest("[data-close-tab]");
    if (c) { closeTab(+c.dataset.closeTab); return; }
    var s = e.target.closest("[data-tab]");
    if (s) { activeId = +s.dataset.tab; renderTabs(); renderBody(); focusInput(); }
  });
  tabNew.addEventListener("click", addTab);
  body.addEventListener("click", function (e) {
    if (e.target.closest("a, button, video, input")) return;
    focusInput();
  });
  $("#dock").addEventListener("click", restore);

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var a = b.dataset.action;
    if (a === "detail") { state.minimised = false; applyTermState(); setView("detail"); }
    else if (a === "terminal") { restore(); setView("terminal"); }
    else if (a === "classic") openClassic();
    else if (a === "classic-back") closeClassic();
    else if (a === "close") closeTerminal();
    else if (a === "minimise") minimise();
    else if (a === "maximise") toggleMax();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.hasAttribute("data-classic")) closeClassic();
    else if (e.key === "Escape" && state.maximised) toggleMax();
  });

  window.addEventListener("hashchange", function () {
    var h = location.hash.replace("#", "");
    if (h === "classic") { if (!root.hasAttribute("data-classic")) openClassic(); }
    else {
      if (root.hasAttribute("data-classic")) { pauseVideos($("#view-classic")); root.removeAttribute("data-classic"); }
      setView(h === "detail" ? "detail" : "terminal", { keepHash: true });
    }
  });

  // init
  var first = newTabState();
  tabs.push(first); activeId = first.id;
  renderTabs(); renderBody();
  var initial = root.getAttribute("data-view") || "terminal";
  if (root.hasAttribute("data-classic")) classicReturn = initial === "detail" ? "detail" : "terminal";
  if (initial === "terminal") setTimeout(focusInput, 50);
})();

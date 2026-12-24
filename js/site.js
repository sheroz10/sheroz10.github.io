(function () {
  "use strict";
  var D = document.documentElement;
  var BASE = document.body.dataset.base || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SEASONS = ["winter", "spring", "monsoon", "summer"];
  var HINTS = {
    winter: "Winter haze. Move across the scene to clear the air.",
    spring: "Kite season. Click the sky to fly a kite, then steer it.",
    monsoon: "Monsoon. Your cursor is an umbrella.",
    summer: "Summer. Birds circle in the heat. Get close and they scatter."
  };
  var KEY = "ss-theme";
  function saved() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function store(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var seasonMode = saved().season ? "manual" : "auto";

  /* theme controls */
  var timeBtn = document.querySelector("[data-time-toggle]");
  var seasonLabel = document.querySelector("[data-season-label]");
  function syncControls() {
    if (timeBtn) timeBtn.setAttribute("aria-label", D.dataset.time === "day" ? "Switch to night" : "Switch to day");
    if (seasonLabel) seasonLabel.textContent = D.dataset.season.charAt(0).toUpperCase() + D.dataset.season.slice(1);
    document.querySelectorAll(".menu button[data-season]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.season === D.dataset.season || (b.dataset.season === "auto" && seasonMode === "auto")));
    });
  }
  function setTime(t) { D.dataset.time = t; var s = saved(); s.time = t; store(s); syncControls(); }
  function autoSeason() { var m = new Date().getMonth() + 1; return m >= 10 || m <= 2 ? "winter" : m <= 4 ? "spring" : m <= 6 ? "summer" : "monsoon"; }
  function setSeason(s) {
    var st = saved();
    if (s === "auto") { seasonMode = "auto"; delete st.season; D.dataset.season = autoSeason(); }
    else if (SEASONS.indexOf(s) >= 0) { seasonMode = "manual"; st.season = s; D.dataset.season = s; }
    else return false;
    store(st); syncControls();
    document.dispatchEvent(new CustomEvent("seasonchange"));
    return true;
  }
  if (timeBtn) timeBtn.addEventListener("click", function () { setTime(D.dataset.time === "day" ? "night" : "day"); });
  document.querySelectorAll(".menu button[data-season]").forEach(function (b) {
    b.addEventListener("click", function () { setSeason(b.dataset.season); var d = b.closest("details"); if (d) d.open = false; });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.season[open], details.nav-mobile[open]").forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
  });
  syncControls();

  /* hero weather canvas */
  var hero = document.querySelector("[data-hero]");
  var cv = hero && hero.querySelector(".play-canvas");
  var hint = hero && hero.querySelector("[data-play-hint]");
  if (cv && !reduce) {
    var ctx = cv.getContext("2d");
    var W = 0, H = 0, R = 1;
    var ptr = { x: -999, y: -999, inside: false };
    var coarse = matchMedia("(pointer: coarse)").matches;
    var haze, drops, kites, birds;
    /* winter haze: vertical gradient like the reference (light at the top, denser toward the ground) */
    var hc0;
    function hazeFill() {
      var c = D.dataset.time === "night" ? "58,50,92" : "196,202,226";
      var g = hc0.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "rgba(" + c + ",.18)"); g.addColorStop(.45, "rgba(" + c + ",.55)"); g.addColorStop(1, "rgba(" + c + ",.86)");
      return g;
    }
    function reset() {
      haze = document.createElement("canvas"); haze.width = cv.width; haze.height = cv.height;
      var hc = haze.getContext("2d"); hc.setTransform(R, 0, 0, R, 0, 0); hc0 = hc;
      hc.fillStyle = hazeFill(); hc.fillRect(0, 0, W, H);
      drops = Array.from({ length: Math.min(Math.round(W / (coarse ? 14 : 9)), 170) }, function () { return { x: Math.random() * W, y: Math.random() * H, l: 10 + Math.random() * 14, v: 7 + Math.random() * 5 }; });
      var KC = [["#ffb627", "#e63946"], ["#1c3fd1", "#ffb627"], ["#ff3d7f", "#ffffff"], ["#19c37d", "#ffb627"]];
      kites = Array.from({ length: coarse ? 2 : 3 }, function (_, i) { var c = KC[i % KC.length]; return { x: W * (0.45 + Math.random() * 0.5), y: H * (0.1 + Math.random() * 0.35), c1: c[0], c2: c[1], p: Math.random() * 6.28 }; });
      birds = Array.from({ length: coarse ? 4 : 7 }, function () { return { x: Math.random() * W, y: H * (0.08 + Math.random() * 0.3), v: 0.4 + Math.random() * 0.6, p: Math.random() * 6.28, dir: Math.random() > .5 ? 1 : -1 }; });
      if (hint) hint.textContent = HINTS[D.dataset.season] || "";
    }
    function size() {
      var r = hero.getBoundingClientRect();
      R = Math.min(devicePixelRatio || 1, 2); W = Math.round(r.width); H = Math.round(r.height);
      cv.width = Math.round(W * R); cv.height = Math.round(H * R); ctx.setTransform(R, 0, 0, R, 0, 0);
      reset();
    }
    function clearHaze(x, y) {
      var hc = haze.getContext("2d"); hc.setTransform(R, 0, 0, R, 0, 0); hc0 = hc;
      hc.globalCompositeOperation = "destination-out";
      var rr = coarse ? 62 : 80;
      var g = hc.createRadialGradient(x, y, 0, x, y, rr);
      g.addColorStop(0, "rgba(0,0,0,.9)"); g.addColorStop(.6, "rgba(0,0,0,.45)"); g.addColorStop(1, "rgba(0,0,0,0)");
      hc.fillStyle = g; hc.beginPath(); hc.arc(x, y, rr, 0, 6.29); hc.fill();
      hc.globalCompositeOperation = "source-over";
    }
    function drawKite(k) {
      ctx.save(); ctx.translate(k.x, k.y);
      ctx.strokeStyle = D.dataset.time === "night" ? "rgba(255,240,210,.35)" : "rgba(40,30,20,.35)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, 16); ctx.quadraticCurveTo((W * .6 - k.x) * .2 + 20, (H * .86 - k.y) * .5, W * .6 - k.x, H * .86 - k.y); ctx.stroke();
      ctx.fillStyle = k.c2; ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(-6, 26); ctx.lineTo(6, 26); ctx.closePath(); ctx.fill();
      ctx.fillStyle = k.c1; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(16, 0); ctx.lineTo(0, 16); ctx.lineTo(-16, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = k.c2; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(16, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(40,25,10,.55)"; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 16); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(0, -9, 16, 0); ctx.stroke();
      ctx.restore();
    }
    var t0 = performance.now();
    function frame(t) {
      var dt = Math.min(40, t - t0); t0 = t;
      ctx.clearRect(0, 0, W, H);
      var s = D.dataset.season;
      if (s === "winter") {
        var hc = haze.getContext("2d");
        hc.setTransform(R, 0, 0, R, 0, 0);
        hc.globalAlpha = Math.min(1, 0.0045 * dt / 16); hc.fillStyle = hazeFill();
        hc.fillRect(0, 0, W, H); hc.globalAlpha = 1;
        if (ptr.inside) clearHaze(ptr.x, ptr.y);
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(haze, 0, 0); ctx.restore();
      } else if (s === "monsoon") {
        ctx.strokeStyle = D.dataset.time === "night" ? "rgba(160,220,230,.45)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 1.2;
        drops.forEach(function (d) {
          d.y += d.v * dt / 16; d.x -= 1.2 * dt / 16;
          if (ptr.inside && Math.abs(d.x - ptr.x) < 46 && d.y > ptr.y - 30 && d.y < ptr.y + 6) { d.y = -20; d.x = Math.random() * W; }
          if (d.y > H) { d.y = -20; d.x = Math.random() * W; }
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 2, d.y + d.l); ctx.stroke();
        });
        if (ptr.inside) {
          ctx.fillStyle = "#e63946"; ctx.strokeStyle = "#1b1b3a"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 44, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#ffb703"; ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 44, Math.PI * 1.25, Math.PI * 1.5); ctx.lineTo(ptr.x, ptr.y); ctx.fill();
          ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 44, Math.PI * 1.75, Math.PI * 2); ctx.lineTo(ptr.x, ptr.y); ctx.fill();
          ctx.strokeStyle = "#1b1b3a"; ctx.beginPath(); ctx.moveTo(ptr.x, ptr.y); ctx.lineTo(ptr.x, ptr.y + 40); ctx.quadraticCurveTo(ptr.x, ptr.y + 50, ptr.x - 8, ptr.y + 46); ctx.stroke();
        }
      } else if (s === "spring") {
        kites.forEach(function (k) {
          k.p += dt / 900;
          if (ptr.inside) { k.x += (ptr.x - k.x) * 0.01; k.y += (ptr.y - 60 - k.y) * 0.01; }
          k.x += Math.sin(k.p) * 0.4; k.y += Math.cos(k.p * .7) * 0.3;
          drawKite(k);
        });
      } else if (s === "summer") {
        ctx.strokeStyle = D.dataset.time === "night" ? "rgba(255,230,180,.8)" : "rgba(40,30,60,.75)"; ctx.lineWidth = 2;
        birds.forEach(function (b) {
          b.p += dt / 200; b.x += b.v * b.dir * dt / 16;
          if (ptr.inside && Math.hypot(b.x - ptr.x, b.y - ptr.y) < 90) { b.dir = b.x < ptr.x ? -1 : 1; b.v = Math.min(3, b.v + 0.2); }
          else b.v += (0.6 - b.v) * 0.01;
          if (b.x > W + 20) b.x = -20; if (b.x < -20) b.x = W + 20;
          var f = Math.sin(b.p) * 5;
          ctx.beginPath(); ctx.moveTo(b.x - 9, b.y + f * .3); ctx.quadraticCurveTo(b.x - 4, b.y - 5 - f, b.x, b.y); ctx.quadraticCurveTo(b.x + 4, b.y - 5 - f, b.x + 9, b.y + f * .3); ctx.stroke();
        });
      }
      requestAnimationFrame(frame);
    }
    function local(e) { var r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    hero.addEventListener("pointermove", function (e) { var p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.inside = true; });
    hero.addEventListener("pointerleave", function () { ptr.inside = false; });
    hero.addEventListener("pointerdown", function (e) {
      var p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.inside = true;
      if (D.dataset.season === "winter") clearHaze(p.x, p.y);
      if (D.dataset.season === "spring" && !e.target.closest("a,button")) kites.push({ x: p.x, y: Math.max(40, p.y), c1: "#e63946", c2: "#ffb703", p: Math.random() * 6 });
    });
    document.addEventListener("seasonchange", function () { reset(); });
    new MutationObserver(function () { reset(); }).observe(D, { attributes: true, attributeFilter: ["data-time"] });
    addEventListener("resize", size);
    size(); requestAnimationFrame(frame);
  }

  /* cluster map data (used by terminal too) */
  var NODES = [
    { key: "services", label: "Services", href: "services.html" }, { key: "experience", label: "Experience", href: "experience.html" },
    { key: "projects", label: "Projects", href: "projects.html" }, { key: "certifications", label: "Certs", href: "certifications.html" },
    { key: "education", label: "Education", href: "education.html" }, { key: "journey", label: "Journey", href: "journey.html" },
    { key: "about", label: "About", href: "about.html" }
  ];
  function visited() { try { return JSON.parse(localStorage.getItem("ss-cluster") || "[]") || []; } catch (e) { return []; } }

  /* terminal */
  var term = document.querySelector("[data-terminal]");
  var out = term && term.querySelector("[data-term-out]");
  var form = term && term.querySelector("[data-term-form]");
  var input = term && term.querySelector("[data-term-in]");
  var PAGES = { home: "index.html", about: "about.html", experience: "experience.html", journey: "journey.html", projects: "projects.html", services: "services.html", certifications: "certifications.html", education: "education.html", contact: "contact.html", cv: "cv.html" };
  var hist = [], hi = 0;
  function line(text, cls) { var d = document.createElement("div"); if (cls) d.className = cls; d.textContent = text; out.appendChild(d); out.scrollTop = out.scrollHeight; return d; }
  function lineHTML(html) { var d = document.createElement("div"); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var DATA = window.SITE || {};
  function welcome() { out.innerHTML = ""; line("Welcome to Sheroz Shakir's terminal.", "hi"); line("Type help to see what you can do. Try kubectl get certs."); }
  function run(raw) {
    var cmd = raw.trim().replace(/\s+/g, " ");
    line("$ " + cmd, "cmd");
    if (!cmd) return;
    var c = cmd.toLowerCase();
    if (c === "help") {
      line("commands", "hi");
      [["whoami", "who is this"], ["cat bio", "the short version"], ["ls", "list sections"], ["cd <section>", "go there, e.g. cd experience"],
       ["kubectl get certs", "certifications"], ["kubectl get jobs", "experience, newest first"], ["kubectl get nodes", "your cluster map progress"],
       ["theme day|night", "switch the lights"], ["season <name>", "winter, spring, monsoon, summer"], ["cv", "read the CV"], ["download cv", "save the CV PDF"],
       ["contact --now", "start a conversation"], ["clear · exit", ""]].forEach(function (r) { line("  " + r[0].padEnd(22) + r[1]); });
    } else if (c === "whoami") { line(DATA.name + " · " + DATA.role + " · " + DATA.location); }
    else if (c === "cat bio" || c === "bio") { line(DATA.bio); }
    else if (c === "ls") { line(Object.keys(PAGES).join("   ")); }
    else if (c.indexOf("cd ") === 0) { var s = c.slice(3).replace(/^\//, ""); if (PAGES[s]) { line("→ " + s); location.href = BASE + PAGES[s]; } else line("cd: no such section: " + s, "warn"); }
    else if (c === "kubectl get certs") { line("NAME                                     ISSUER          STATUS", "hi"); (DATA.certs || []).forEach(function (x) { line(x.name.padEnd(41) + x.issuer.padEnd(16) + "Certified"); }); }
    else if (c === "kubectl get jobs") { line("COMPANY         ROLE                                                     PERIOD", "hi"); (DATA.jobs || []).forEach(function (j) { line(j.company.padEnd(16) + j.role.padEnd(57) + j.period); }); }
    else if (c === "kubectl get nodes") { var v = visited(); line("NAME             STATUS", "hi"); NODES.forEach(function (n) { line(n.label.padEnd(17) + (v.indexOf(n.key) >= 0 ? "Ready" : "NotReady")); }); }
    else if (c.indexOf("theme ") === 0) { var t = c.slice(6); if (t === "day" || t === "night") { setTime(t); line("Switched to " + t + "."); } else line("usage: theme day|night", "warn"); }
    else if (c.indexOf("season ") === 0) { var sn = c.slice(7); if (setSeason(sn)) line("Season set to " + sn + "."); else line("usage: season winter|spring|monsoon|summer|auto", "warn"); }
    else if (c === "cv" || c === "cat cv") { location.href = BASE + "cv.html"; }
    else if (c === "download cv" || c === "resume") { lineHTML('<a href="' + BASE + 'Sheroz_Shakir_DevOps_Resume.pdf" download>Download the CV (PDF)</a>'); }
    else if (c === "contact" || c === "contact --now") { lineHTML('Email: <a href="mailto:' + esc(DATA.email) + '">' + esc(DATA.email) + '</a> · <a href="' + BASE + 'contact.html">contact page</a>'); }
    else if (c === "github") { lineHTML('<a href="' + esc(DATA.github) + '" target="_blank" rel="noopener">' + esc(DATA.github) + '</a>'); }
    else if (c === "clear") { out.innerHTML = ""; }
    else if (c === "exit") { closeTerm(); }
    else if (c === "sudo" || c.indexOf("sudo ") === 0) { line("Nice try. This cluster is read-only for visitors.", "warn"); }
    else line("command not found: " + cmd + " (try help)", "warn");
  }
  function openTerm() { if (!term) return; if (!out.childNodes.length) welcome(); if (typeof term.showModal === "function") term.showModal(); else term.setAttribute("open", ""); setTimeout(function () { input.focus(); }, 30); }
  function closeTerm() { if (!term) return; if (typeof term.close === "function") term.close(); else term.removeAttribute("open"); }
  if (term) {
    form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; if (v.trim()) { hist.push(v); hi = hist.length; } run(v); input.value = ""; });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); }
      if (e.key === "ArrowDown") { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ""; } e.preventDefault(); }
    });
    term.querySelector("[data-term-close]").addEventListener("click", closeTerm);
    term.addEventListener("click", function (e) { if (e.target === term) closeTerm(); });
    document.querySelectorAll("[data-open-terminal]").forEach(function (b) { b.hidden = false; b.addEventListener("click", openTerm); });
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (e.key === String.fromCharCode(96) && tag !== "input" && tag !== "textarea") { e.preventDefault(); term.open ? closeTerm() : openTerm(); }
    });
  }

  /* cluster map */
  var cm = document.querySelector("[data-cluster]");
  var page = document.body.dataset.page || "";
  if (cm) {
    var v = visited();
    if (NODES.some(function (n) { return n.key === page; }) && v.indexOf(page) < 0) { v.push(page); try { localStorage.setItem("ss-cluster", JSON.stringify(v)); } catch (e) {} }
    cm.hidden = false;
    var cx = 120, cy = 86, rad = 62;
    var svg = '<svg viewBox="0 0 240 176" class="map" role="img" aria-label="Cluster map">';
    NODES.forEach(function (n, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / NODES.length; n.x = cx + rad * Math.cos(a); n.y = cy + rad * Math.sin(a); svg += '<line class="edge" x1="' + cx + '" y1="' + cy + '" x2="' + n.x.toFixed(1) + '" y2="' + n.y.toFixed(1) + '"/>'; });
    svg += '<circle class="cp" cx="' + cx + '" cy="' + cy + '" r="15"/><text class="cp-t" x="' + cx + '" y="' + (cy + 3) + '" text-anchor="middle">k8s</text>';
    NODES.forEach(function (n) {
      var ly = n.y < cy - 10 ? n.y - 14 : n.y + 22;
      svg += '<a href="' + BASE + n.href + '" data-cm-node="' + n.key + '"' + (v.indexOf(n.key) >= 0 ? ' class="on"' : "") + '><circle class="node" cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="9"/><text class="lbl" x="' + n.x.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle">' + n.label + "</text></a>";
    });
    svg += "</svg>";
    var panel = cm.querySelector("[data-cm-panel]");
    panel.insertAdjacentHTML("afterbegin", svg);
    var count = v.length;
    cm.querySelector("[data-cm-count]").textContent = count + "/" + NODES.length;
    cm.querySelector("[data-cm-state]").textContent = count + "/" + NODES.length + " nodes ready";
    var fab = cm.querySelector("[data-cm-fab]");
    if (count === NODES.length) { fab.classList.add("healthy"); panel.querySelector("[data-cm-talk]").hidden = false; }
    fab.addEventListener("click", function () { var open = panel.hidden; panel.hidden = !open; fab.setAttribute("aria-expanded", String(open)); });
    panel.querySelector("[data-cm-close]").addEventListener("click", function () { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); });
    panel.querySelector("[data-cm-reset]").addEventListener("click", function () { try { localStorage.removeItem("ss-cluster"); } catch (e) {} location.reload(); });
    var toast = cm.querySelector("[data-cm-toast]");
    if (NODES.some(function (n) { return n.key === page; })) {
      toast.textContent = count === NODES.length ? "Cluster healthy: every node is ready." : "Node " + page + " is ready (" + count + "/" + NODES.length + ").";
      toast.classList.add("show"); setTimeout(function () { toast.classList.remove("show"); }, 3500);
    }
  }

  /* arcade */
  function setupCanvas(c) {
    var r = c.getBoundingClientRect(), R2 = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.round(r.width * R2); c.height = Math.round(r.height * R2);
    var x = c.getContext("2d"); x.setTransform(R2, 0, 0, R2, 0, 0);
    return { ctx: x, w: r.width, h: r.height };
  }
  document.querySelectorAll(".game").forEach(function (game) {
    var kind = game.dataset.game, canvas = game.querySelector("canvas"), cover = game.querySelector("[data-cover]"), over = game.querySelector("[data-over]");
    var running = false, raf = 0;
    function end(title, text) {
      running = false; cancelAnimationFrame(raf);
      over.querySelector("[data-over-title]").textContent = title; over.querySelector("[data-over-text]").textContent = text;
      over.hidden = false;
    }
    function start() { cover.hidden = true; over.hidden = true; running = true; canvas.focus({ preventScroll: true }); if (kind === "firewall") firewall(); else pods(); }
    game.querySelector("[data-play]").addEventListener("click", start);
    game.querySelector("[data-again]").addEventListener("click", start);

    function firewall() {
      var s = setupCanvas(canvas), ctx = s.ctx, w = s.w, h = s.h;
      var items = [], score = 0, lives = 3, t = 30, last = performance.now(), spawn = 0;
      function loop(now) {
        if (!running) return;
        var dt = Math.min(50, now - last) / 1000; last = now; t -= dt; spawn -= dt;
        if (spawn <= 0) { spawn = 0.55 + Math.random() * 0.5; items.push({ x: w + 20, y: 30 + Math.random() * (h - 60), bad: Math.random() < 0.6, v: 70 + Math.random() * 60 + (30 - t) * 2, hit: false }); }
        items.forEach(function (it) { it.x -= it.v * dt; });
        items = items.filter(function (it) { if (it.x < 44 && !it.hit) { if (!it.bad) score += 1; else lives -= 1; return false; } return !it.hit && it.x > -20; });
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "#1c3fd1"; ctx.lineWidth = 4; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(48, 8); ctx.lineTo(48, h - 8); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#19c37d"; ctx.beginPath(); ctx.arc(24, h / 2, 14, 0, 6.29); ctx.fill();
        items.forEach(function (it) {
          ctx.save(); ctx.translate(it.x, it.y);
          if (it.bad) { ctx.fillStyle = "#e63946"; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(14, 0); ctx.lineTo(0, 14); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill(); }
          else { ctx.fillStyle = "#1c3fd1"; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 6.29); ctx.fill(); }
          ctx.restore();
        });
        ctx.fillStyle = D.dataset.time === "night" ? "#fff" : "#1b1b3a"; ctx.font = "700 13px 'JetBrains Mono', monospace";
        ctx.fillText("Score " + score + "   Lives " + Math.max(0, lives) + "   " + Math.ceil(Math.max(0, t)) + "s", 60, 20);
        if (lives <= 0) return end("Gate breached", "Too many attacks got through. Score " + score + ".");
        if (t <= 0) return end("Shift over", "You scored " + score + ". Security that stops attacks without stopping the business.");
        raf = requestAnimationFrame(loop);
      }
      canvas.onpointerdown = function (e) {
        var r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        items.forEach(function (it) { if (!it.hit && Math.hypot(it.x - x, it.y - y) < 22) { it.hit = true; if (it.bad) score += 2; else { score -= 2; lives -= 1; } } });
      };
      raf = requestAnimationFrame(loop);
    }

    function pods() {
      var s = setupCanvas(canvas), ctx = s.ctx, w = s.w, h = s.h;
      var px = w / 2, healed = 0, t = 30, last = performance.now(), falls = [], spawn = 0;
      var keys = {};
      function key(e, down) { if (e.key === "ArrowLeft" || e.key === "a") keys.l = down; if (e.key === "ArrowRight" || e.key === "d") keys.r = down; }
      canvas.onkeydown = function (e) { key(e, true); };
      canvas.onkeyup = function (e) { key(e, false); };
      canvas.onpointermove = function (e) { var r = canvas.getBoundingClientRect(); px = e.clientX - r.left; };
      function loop(now) {
        if (!running) return;
        var dt = Math.min(50, now - last) / 1000; last = now; t -= dt; spawn -= dt;
        if (keys.l) px -= 260 * dt; if (keys.r) px += 260 * dt; px = Math.max(24, Math.min(w - 24, px));
        if (spawn <= 0) { spawn = 0.7; falls.push({ x: 20 + Math.random() * (w - 40), y: -20, heal: Math.random() < 0.7, v: 90 + Math.random() * 70 }); }
        falls.forEach(function (f) { f.y += f.v * dt; });
        falls = falls.filter(function (f) {
          if (f.y > h - 44 && f.y < h - 8 && Math.abs(f.x - px) < 30) { if (f.heal) healed++; else healed = Math.max(0, healed - 1); return false; }
          return f.y < h + 20;
        });
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = D.dataset.time === "night" ? "#fff" : "#1b1b3a"; ctx.font = "700 13px 'JetBrains Mono', monospace";
        ctx.fillText("Healed " + healed + "   " + Math.ceil(Math.max(0, t)) + "s", 12, 20);
        falls.forEach(function (f) {
          ctx.save(); ctx.translate(f.x, f.y);
          if (f.heal) { ctx.fillStyle = "#19c37d"; ctx.fillRect(-11, -11, 22, 22); ctx.fillStyle = "#fff"; ctx.font = "800 14px Inter, sans-serif"; ctx.fillText("+", -4, 5); }
          else { ctx.fillStyle = "#e63946"; ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(13, 0); ctx.lineTo(0, 13); ctx.lineTo(-13, 0); ctx.closePath(); ctx.fill(); }
          ctx.restore();
        });
        ctx.fillStyle = "#326ce5"; ctx.strokeStyle = "#1b1b3a"; ctx.lineWidth = 2;
        ctx.beginPath(); for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; var X = px + 22 * Math.cos(a), Y = h - 28 + 22 * Math.sin(a); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.closePath(); ctx.fill(); ctx.stroke();
        if (t <= 0) return end("Reconciled", "You healed " + healed + " pods. Kubernetes keeps what you declare running.");
        raf = requestAnimationFrame(loop);
      }
      raf = requestAnimationFrame(loop);
    }
  });
})();

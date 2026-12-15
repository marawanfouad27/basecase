(function () {
  var D = window.DATA;
  var S = D.student;
  var gap = D.gaps[0];
  var qi = 0;
  var answered = false;

  function $(id) { return document.getElementById(id); }
  function m(v) { return v == null ? "\u2014" : v.toFixed(2); }
  function track(id) { return D.tracks[id] || id; }

  var CRUMBS = {
    "screen-start": "Start",
    "screen-question": "Check",
    "screen-result": "Result",
    "screen-gap": "Gap 1 of 3",
    "screen-report": "Report"
  };

  function crumbFor(id) {
    if (id === "screen-gap") return "Gap 1 of " + D.gaps.length;
    return CRUMBS[id];
  }

  function show(id) {
    var screens = document.querySelectorAll(".screen");
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.toggle("active", screens[i].id === id);
    }
    $("crumb").textContent = S.id + " \u00B7 " + crumbFor(id);
    window.scrollTo(0, 0);
  }

  /* ---------- 1. start ---------- */

  function renderStart() {
    $("start-id").textContent = "Student " + S.id;
    $("start-meta").textContent = S.skills_assessed + " of " + S.skills_total +
      " skills assessed \u00B7 " + S.questions + " questions over " + S.sittings + " sittings";
    $("start-mean").textContent = m(S.mean_mastery);
    $("start-side").innerHTML = "average mastery<br>" + S.gap_count +
      " gaps under the " + S.gap_line.toFixed(2) + " line<br>" + S.accuracy_pct + "% answered correctly";
    $("start-skill").textContent = gap.name;
    $("start-skillid").textContent = gap.skill + " \u00B7 " + track(gap.track) + " \u00B7 level " + gap.level;
    $("start-why").textContent = D.start_why;
    $("start-check").textContent = D.check.questions + " questions \u00B7 about " + D.check.minutes + " minutes";
    $("start-foot").textContent = "First sitting " + S.first + " \u00B7 last " + S.last;
  }

  /* ---------- 2. question ---------- */

  function renderQuestion() {
    var q = D.questions[qi];
    answered = false;
    $("q-count").textContent = "Question " + (qi + 1) + " of " + D.questions.length;
    $("q-item").textContent = q.id;
    $("q-skill").textContent = q.skill + " \u00B7 " + gap.name + " \u00B7 level " + q.level;

    var prog = $("q-progress");
    prog.innerHTML = "";
    for (var i = 0; i < D.questions.length; i++) {
      var seg = document.createElement("div");
      seg.className = "seg" + (i <= qi ? " done" : "");
      prog.appendChild(seg);
    }

    $("q-stem").textContent = q.stem;
    $("q-code").textContent = q.code;
    $("q-code").hidden = !q.code;
    $("q-prompt").textContent = q.prompt;

    var box = $("q-options");
    box.innerHTML = "";
    q.options.forEach(function (opt, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (opt.mono ? " mono" : "");
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "ABCD".charAt(idx);
      var text = document.createElement("span");
      text.className = "opt-text";
      text.textContent = opt.text;
      b.appendChild(badge);
      b.appendChild(text);
      b.addEventListener("click", function () { answer(idx); });
      box.appendChild(b);
    });

    var fb = $("q-feedback");
    fb.hidden = true;
    fb.className = "feedback";
    fb.innerHTML = "";
    $("q-next").hidden = true;
    show("screen-question");
  }

  function answer(idx) {
    if (answered) return;
    answered = true;
    var q = D.questions[qi];
    var chosen = q.options[idx];
    var buttons = $("q-options").children;

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].disabled = true;
      if (q.options[i].correct) buttons[i].classList.add("correct");
      if (i === idx && !chosen.correct) buttons[i].classList.add("wrong");
    }

    var fb = $("q-feedback");
    fb.hidden = false;
    fb.className = "feedback " + (chosen.correct ? "ok" : "no");
    fb.innerHTML = "";
    var head = document.createElement("strong");
    head.textContent = chosen.correct ? "Right" : "Not this one";
    var body = document.createElement("span");
    body.textContent = chosen.why;
    fb.appendChild(head);
    fb.appendChild(body);

    var next = $("q-next");
    next.hidden = false;
    next.textContent = qi === D.questions.length - 1 ? "See the result" : "Next question";
  }

  function nextQuestion() {
    if (!answered) return;
    if (qi < D.questions.length - 1) {
      qi++;
      renderQuestion();
    } else {
      show("screen-result");
    }
  }

  /* ---------- 3. result ---------- */

  function renderResult() {
    $("r-mean").textContent = m(S.mean_mastery);
    $("r-side").innerHTML = "average mastery<br>" + S.gap_count +
      " gaps under " + S.gap_line.toFixed(2) + "<br>" + S.questions +
      " questions \u00B7 " + S.accuracy_pct + "% correct";

    $("r-step").textContent = "Step 1 of " + D.gaps.length;
    $("r-pill").textContent = m(gap.mastery);
    $("r-skill").textContent = gap.name;
    $("r-skillid").textContent = gap.skill + " \u00B7 " + track(gap.track) + " \u00B7 level " + gap.level;

    $("r-why").textContent = D.step.why;

    $("r-action").textContent = gap.action;

    var blocks = $("r-blocks");
    blocks.innerHTML = "";
    for (var bi = 0; bi < S.gap_count; bi++) {
      var b = document.createElement("div");
      b.className = "blk" + (bi < D.step.blocks_on ? " on" : "");
      blocks.appendChild(b);
    }

    $("r-blocks-label").textContent = D.step.blocks_on + " of your " + S.gap_count + " gaps";
    $("r-meta").textContent = D.check.questions + " of the " + D.bank.questions +
      " questions in the bank \u00B7 about " + D.check.minutes + " minutes";

    var after = $("r-after");
    after.innerHTML = "";
    D.gaps.slice(1, 3).forEach(function (g) {
      var row = document.createElement("div");
      row.className = "row";
      var num = document.createElement("span");
      num.className = "num";
      num.textContent = g.rank;
      var name = document.createElement("span");
      name.className = "name";
      name.textContent = g.name;
      var val = document.createElement("span");
      val.className = "val";
      val.textContent = m(g.mastery);
      row.appendChild(num); row.appendChild(name); row.appendChild(val);
      after.appendChild(row);
    });
    var rest = D.gaps.length - 3;
    if (rest > 0) {
      var more = document.createElement("p");
      more.className = "note";
      more.textContent = rest + " more gaps in the full report.";
      after.appendChild(more);
    }
  }

  /* ---------- 4. gap detail ---------- */

  function tagFor(v) {
    if (v == null) return "not assessed";
    if (v >= 0.75) return "solid";
    if (v >= 0.60) return "above the line";
    return "gap";
  }

  function renderGap() {
    $("g-title").textContent = gap.name;
    $("g-meta").textContent = gap.skill + " \u00B7 " + track(gap.track) + " \u00B7 level " + gap.level;

    var chain = $("g-chain");
    chain.innerHTML = "";
    D.chain.forEach(function (c, i) {
      var row = document.createElement("div");
      row.className = "chain-item" + (i === 0 ? " self" : "");
      row.appendChild(mainLine(c.skill, c.name, m(c.mastery)));
      row.appendChild(subLine(i === 0
        ? "this gap \u00B7 below the " + S.gap_line.toFixed(2) + " line"
        : "sits on " + c.sits_on + " \u00B7 below the line"));
      chain.appendChild(row);
    });

    $("g-chainnote").textContent = D.chain_note;
    $("g-outside").textContent = D.outside_note;

    $("g-focus").textContent = gap.focus;
    $("g-action").textContent = gap.action;
    $("btn-gap-start").textContent = "Start the " + D.check.questions + " questions";
  }

  function mainLine(id, name, val) {
    var line = document.createElement("div");
    line.className = "item-main";
    var i = document.createElement("span"); i.className = "id"; i.textContent = id;
    var n = document.createElement("span"); n.className = "name"; n.textContent = name;
    var v = document.createElement("span"); v.className = "val"; v.textContent = val;
    line.appendChild(i); line.appendChild(n); line.appendChild(v);
    return line;
  }

  function subLine(text) {
    var d = document.createElement("div");
    d.className = "item-sub";
    d.textContent = text;
    return d;
  }

  /* ---------- 5. report ---------- */

  function renderReport() {
    $("p-id").textContent = "Student " + S.id;
    $("p-meta").textContent = S.questions + " questions over " + S.sittings +
      " sittings, first on " + S.first + " \u00B7 " + S.skills_assessed + " of " +
      S.skills_total + " skills assessed";

    var stats = $("p-stats");
    stats.innerHTML = "";
    [
      [m(S.mean_mastery), "mean mastery"],
      [String(S.gap_count), "gaps below " + S.gap_line.toFixed(2)],
      [String(S.questions), "questions answered"],
      [S.accuracy_pct + "%", "answered correctly"]
    ].forEach(function (pair) {
      var d = document.createElement("div");
      d.className = "stat";
      var n = document.createElement("div"); n.className = "n"; n.textContent = pair[0];
      var k = document.createElement("div"); k.className = "k"; k.textContent = pair[1];
      d.appendChild(n); d.appendChild(k);
      stats.appendChild(d);
    });

    $("p-skills-title").textContent = "Mastery on every skill touched (" + D.skills.length + ")";
    var list = $("p-skills");
    list.innerHTML = "";
    D.skills.forEach(function (s) {
      var line = document.createElement("div");
      line.className = "skill-line" + (s.gap ? " gap" : "");
      var sid = document.createElement("span"); sid.className = "sid"; sid.textContent = s.skill;
      var nm = document.createElement("span"); nm.className = "sname"; nm.textContent = s.name;
      var bar = document.createElement("span"); bar.className = "bar";
      var fill = document.createElement("span");
      fill.style.width = Math.round(s.mastery * 100) + "%";
      bar.appendChild(fill);
      var val = document.createElement("span"); val.className = "sval"; val.textContent = m(s.mastery);
      line.appendChild(sid); line.appendChild(nm); line.appendChild(bar); line.appendChild(val);
      list.appendChild(line);
    });

    var gaps = $("p-gaps");
    gaps.innerHTML = "";
    D.gaps.forEach(function (g) {
      var line = document.createElement("div");
      line.className = "skill-line gap";
      var sid = document.createElement("span"); sid.className = "sid"; sid.textContent = g.skill;
      var nm = document.createElement("span"); nm.className = "sname";
      nm.textContent = g.name + (g.cause
        ? " \u2014 sits on " + g.cause.name + " " + m(g.cause.mastery)
        : " \u2014 nothing measurable behind it");
      var val = document.createElement("span"); val.className = "sval"; val.textContent = m(g.mastery);
      line.appendChild(sid); line.appendChild(nm); line.appendChild(val);
      gaps.appendChild(line);
    });

    $("p-note").textContent = "Mastery is an estimate from the student's own answers, not a grade: " +
      "on students the model never saw it is off by " + S.rmse.toFixed(4) +
      " on average (RMSE), so two skills closer than that are level. A gap means the model expects " +
      "under " + Math.round(S.gap_line * 100) + "% right at that skill.";
  }

  /* ---------- wiring ---------- */

  $("btn-start").addEventListener("click", function () { qi = 0; renderQuestion(); });
  $("q-next").addEventListener("click", nextQuestion);
  $("btn-open-gap").addEventListener("click", function () { show("screen-gap"); });
  $("btn-gap-start").addEventListener("click", function () { qi = 0; renderQuestion(); });
  $("btn-gap-back").addEventListener("click", function () { show("screen-result"); });
  $("btn-report").addEventListener("click", function () { show("screen-report"); });
  $("btn-report-back").addEventListener("click", function () { show("screen-result"); });

  renderStart();
  renderResult();
  renderGap();
  renderReport();
  show("screen-start");
})();

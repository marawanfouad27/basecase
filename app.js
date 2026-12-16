(function () {
  var D = window.DATA;
  var S = D.student;
  var gap = D.gaps[0];
  var qi = 0;
  var round = [];
  var practiceBySkill = Object.create(null);
  var lastBySkill = Object.create(null);
  var skillById = Object.create(null);
  var recentKey = "basecase-practice-last-v1";
  try { Object.assign(lastBySkill, JSON.parse(sessionStorage.getItem(recentKey) || "{}")); }
  catch (_) { /* In-memory history still works if storage is unavailable. */ }
  D.catalog.skills.forEach(function (skill) { skillById[skill.id] = skill; });
  (window.PRACTICE || []).forEach(function (q) {
    if (!practiceBySkill[q.skill]) practiceBySkill[q.skill] = [];
    practiceBySkill[q.skill].push(q);
  });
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
    $("start-foot").textContent = "First sitting " + S.first + " \u00B7 last " + S.last;
  }

  /* ---------- 2. question ---------- */

  function buildTopicPicker() {
    var picker = $("topic-tracks");
    D.catalog.tracks.forEach(function (track) {
      var group = document.createElement("details");
      group.className = "topic-group";
      group.name = "basecase-tracks";
      var title = document.createElement("summary");
      var titleText = document.createElement("strong");
      titleText.textContent = track.name;
      var count = document.createElement("span");
      count.className = "track-count";
      count.textContent = track.skills.length + " skills";
      title.append(titleText, count);
      group.appendChild(title);
      var list = document.createElement("div");
      list.className = "topic-list";
      track.skills.forEach(function (id) {
        var button = document.createElement("button");
        button.className = "topic-button";
        button.type = "button";
        button.dataset.skill = id;
        button.textContent = skillById[id].name;
        button.disabled = !practiceBySkill[id] || practiceBySkill[id].length !== 20;
        if (button.disabled) button.textContent += " (in progress)";
        button.addEventListener("click", function () { startRound(id); });
        list.appendChild(button);
      });
      group.appendChild(list);
      picker.appendChild(group);
    });
    var ready = Object.keys(practiceBySkill).filter(function (id) { return practiceBySkill[id].length === 20; }).length;
    $("topic-preview-note").hidden = ready === D.catalog.skills.length;
    $("topic-preview-note").textContent = "Work-in-progress preview: " + ready + " of " + D.catalog.skills.length + " skill banks ready.";
  }

  function shuffle(values, limit) {
    var a = values.slice();
    var n = limit == null ? a.length : limit;
    for (var i = 0; i < n; i++) {
      var j = i + Math.floor(Math.random() * (a.length - i));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a.slice(0, n);
  }

  function startRound(id) {
    var bank = practiceBySkill[id];
    if (!bank || bank.length !== 20) return;
    var last = Array.isArray(lastBySkill[id]) ? lastBySkill[id] : [];
    var count = D.check.questions;
    var newItems = bank.filter(function (q) { return last.indexOf(q.id) < 0; });
    var selected = shuffle(newItems.length >= count ? newItems : bank, count);
    lastBySkill[id] = selected.map(function (q) { return q.id; });
    try { sessionStorage.setItem(recentKey, JSON.stringify(lastBySkill)); }
    catch (_) { /* Keep the in-memory copy when session storage is unavailable. */ }
    round = selected.map(function (q) {
      return { question: q, options: shuffle(q.options) };
    });
    qi = 0;
    renderQuestion();
  }

  function renderQuestion() {
    var q = round[qi].question;
    answered = false;
    $("q-count").textContent = "Question " + (qi + 1) + " of " + round.length;
    $("q-item").textContent = q.id;
    $("q-skill").textContent = skillById[q.skill].name;

    var prog = $("q-progress");
    prog.innerHTML = "";
    for (var i = 0; i < round.length; i++) {
      var seg = document.createElement("div");
      seg.className = "seg" + (i <= qi ? " done" : "");
      prog.appendChild(seg);
    }

    $("q-stem").textContent = q.stem;
    var code = q.code;
    var fixture = "";
    if (/^DBS_/.test(q.skill) && /^\w+ \([^\n]*(?:row|shown)[^\n]*\)\n/i.test(code)) {
      var queryAt = code.search(/\n\n(?=(?:SELECT|WITH|EXPLAIN)\b)/i);
      fixture = queryAt < 0 ? code : code.slice(0, queryAt);
      code = queryAt < 0 ? "" : code.slice(queryAt + 2);
    }
    $("q-data").hidden = !fixture;
    $("q-data").open = false;
    $("q-fixture").textContent = fixture;
    $("q-code").textContent = code;
    $("q-code").hidden = !code;
    $("q-prompt").textContent = q.prompt;
    $("q-output-key").hidden = !/^(PRG_04|PRG_05)$/.test(q.skill) || !q.options.some(function (o) { return / \/ /.test(o.text); });

    var box = $("q-options");
    box.innerHTML = "";
    round[qi].options.forEach(function (opt, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (opt.text.indexOf("\n") >= 0 ? " mono" : "");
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
    $("q-skill").focus({preventScroll: true});
  }

  function answer(idx) {
    if (answered) return;
    answered = true;
    var options = round[qi].options;
    var chosen = options[idx];
    var buttons = $("q-options").children;

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].disabled = true;
      if (options[i].correct) buttons[i].classList.add("correct");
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
    next.textContent = qi === round.length - 1 ? "See sample result" : "Next question";
  }

  function nextQuestion() {
    if (!answered) return;
    if (qi < round.length - 1) {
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

    $("r-why").textContent = D.step.why.replace("your six gaps", "the student’s six gaps");

    $("r-action").textContent = gap.action;

    var blocks = $("r-blocks");
    blocks.innerHTML = "";
    for (var bi = 0; bi < S.gap_count; bi++) {
      var b = document.createElement("div");
      b.className = "blk" + (bi < D.step.blocks_on ? " on" : "");
      blocks.appendChild(b);
    }

    $("r-blocks-label").textContent = D.step.blocks_on + " of the student’s " + S.gap_count + " gaps";
    $("r-meta").textContent = "Based on the demo student\u2019s data, not this practice round.";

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
    var line60 = Math.round(S.gap_line * 100) + "% line";
    var withCause = D.gaps.filter(function (g) { return g.cause; }).length;
    var sum = document.createElement("div");
    sum.className = "gap-summary";
    sum.textContent = withCause + " of the " + D.gaps.length +
      " gaps sit on another skill that is under the line" +
      (withCause === D.gaps.length ? "." :
        "; the other " + (D.gaps.length - withCause) + " have nothing under them and are down on their own.");
    gaps.appendChild(sum);
    D.gaps.forEach(function (g) {
      var line = document.createElement("div");
      line.className = "skill-line gap";
      var sid = document.createElement("span"); sid.className = "sid"; sid.textContent = g.skill;
      var nm = document.createElement("span"); nm.className = "sname"; nm.textContent = g.name;
      var sits = document.createElement("span"); sits.className = "gap-sits";
      sits.textContent = g.cause
        ? " \u2014 sits on " + g.cause.name + " " + m(g.cause.mastery)
        : " \u2014 nothing measurable behind it";
      nm.appendChild(sits);
      var cause = document.createElement("span"); cause.className = "gap-cause";
      cause.textContent = g.cause
        ? "sits on " + g.cause.name + " at " + m(g.cause.mastery) + ", which is under the " + line60
        : "nothing under it is under the line, so this one is down on its own";
      var val = document.createElement("span"); val.className = "sval"; val.textContent = m(g.mastery);
      line.appendChild(sid); line.appendChild(nm); line.appendChild(cause); line.appendChild(val);
      gaps.appendChild(line);
    });

    $("p-note").textContent = "Mastery is an estimate from the student's own answers, not a grade: " +
      "on students the model never saw it is off by " + S.rmse.toFixed(4) +
      " on average (RMSE), so two skills closer than that are level. A gap means the model expects " +
      "under " + Math.round(S.gap_line * 100) + "% right at that skill.";
  }

  /* ---------- wiring ---------- */

  function goToTopics() {
    qi = 0;
    answered = false;
    round = [];
    show("screen-start");
    $("demo-title").focus({preventScroll: true});
  }

  $("btn-sample").addEventListener("click", function () { show("screen-result"); });
  $("btn-result-home").addEventListener("click", goToTopics);
  $("q-next").addEventListener("click", nextQuestion);
  $("btn-q-home").addEventListener("click", goToTopics);
  $("btn-open-gap").addEventListener("click", function () { show("screen-gap"); });
  $("btn-gap-start").addEventListener("click", goToTopics);
  $("btn-gap-back").addEventListener("click", function () { show("screen-result"); });
  $("btn-report").addEventListener("click", function () { show("screen-report"); });
  $("btn-report-back").addEventListener("click", function () { show("screen-result"); });

  buildTopicPicker();
  renderStart();
  renderResult();
  renderGap();
  renderReport();
  show("screen-start");

  /* the desktop sidebar switches views without touching the round in progress */
  window.__show = show;
})();

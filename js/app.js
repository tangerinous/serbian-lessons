(function () {
  var app = document.getElementById('app');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function say(sr) { return '<button class="say" data-say="' + esc(sr).replace(/"/g, '&quot;') + '" title="Послушать">🔊</button>'; }

  function home() {
    var html = '<h1>Сербский для работы</h1><p class="muted">Базовый курс для поиска работы в ресторанах, на стройке, в отелях, на складе и в магазинах. Без лишних исключений: только то, что нужно сразу.</p>' +
      '<div class="row"><a class="btn" href="#/cards">🃏 Карточки: повторение словаря</a></div>';
    var lastModule = null;
    window.COURSE_META.forEach(function (m) {
      if (m.module !== lastModule) { html += '<div class="module">' + esc(m.module) + '</div>'; lastModule = m.module; }
      var ready = !!window.LESSONS[m.id];
      var r = Storage2.quizResult(m.id);
      var badge = !ready ? '<span class="badge">скоро</span>' :
        r ? '<span class="badge ' + (r.best / r.total >= 0.7 ? 'pass' : 'fail') + '">тест: ' + r.best + '/' + r.total + '</span>' : '<span class="badge">не пройден</span>';
      html += '<a class="lesson-item' + (ready ? '' : ' off') + '" href="#/lesson/' + m.id + '"><span class="n">' + m.id + '</span>' +
        '<span class="t">' + esc(m.title) + '<small>' + esc(m.topic) + '</small></span>' + badge + '</a>';
    });
    var fr = Storage2.quizResult('final');
    var fbadge = fr ? '<span class="badge ' + (fr.best / fr.total >= 0.7 ? 'pass' : 'fail') + '">лучший: ' + fr.best + '/' + fr.total + '</span>' : '<span class="badge">не пройден</span>';
    html += '<div class="module">Итог</div><a class="lesson-item" href="#/final"><span class="n">★</span>' +
      '<span class="t">Итоговый тест<small>30 вопросов из всех уроков, зачёт от 70%</small></span>' + fbadge + '</a>';
    app.innerHTML = html;
  }

  function lesson(id, tab) {
    var L = window.LESSONS[id];
    if (!L) { app.innerHTML = '<p>Урок ещё не готов.</p><a class="btn" href="#/">Назад</a>'; return; }
    tab = tab || 'dialog';
    var tabs = [['dialog', 'Диалог'], ['grammar', 'Грамматика'], ['phrases', 'Фразы'], ['vocab', 'Словарь']];
    var html = '<a href="#/" class="muted">← Все уроки</a><h1>Урок ' + id + '. ' + esc(L.title) + '</h1>' +
      '<div class="card"><b>Цели урока</b><ul>' + L.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div>' +
      '<div class="tabs">' + tabs.map(function (t) { return '<button class="tab' + (t[0] === tab ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    var body = '';
    if (tab === 'dialog') {
      body = '<div class="card dlg"><h3>' + esc(L.dialog.title) + '</h3>' + L.dialog.lines.map(function (l) {
        return '<p><span class="who">' + esc(l.who) + ':</span><span class="sr">' + esc(l.sr) + '</span> ' + say(l.sr) + '<span class="ru">' + esc(l.ru) + '</span></p>';
      }).join('') + '</div>';
    } else if (tab === 'grammar') {
      body = L.grammar.map(function (g) { return '<div class="card"><h3>' + g.title + '</h3>' + g.html + '</div>'; }).join('');
    } else if (tab === 'phrases') {
      body = '<div class="card">' + L.phrases.map(function (p) {
        return '<div class="list-item"><div class="l"><span class="sr">' + esc(p.sr) + '</span> ' + say(p.sr) +
          (p.pron ? '<div class="pron">[' + esc(p.pron) + ']</div>' : '') + '</div><div>' + esc(p.ru) + '</div></div>';
      }).join('') + '</div>';
    } else {
      body = '<p class="muted">Словарь не входит в тест. Выучить его удобно в режиме карточек.</p><div class="card">' + L.vocab.map(function (v) {
        return '<div class="list-item"><div class="l"><span class="sr">' + esc(v.sr) + '</span> ' + say(v.sr) +
          (v.ex ? '<div class="pron">' + esc(v.ex) + ' — ' + esc(v.exRu) + '</div>' : '') + '</div><div>' + esc(v.ru) + '</div></div>';
      }).join('') + '</div>';
    }
    html += body + '<div class="row" style="margin-top:20px"><a class="btn" href="#/quiz/' + id + '">📝 Пройти тест (10 вопросов)</a><a class="btn sec" href="#/cards/' + id + '">🃏 Карточки урока</a></div>';
    app.innerHTML = html;
    app.querySelectorAll('.tab').forEach(function (b) {
      b.onclick = function () { lesson(id, b.getAttribute('data-tab')); };
    });
  }

  function route() {
    var parts = (location.hash.slice(1) || '/').split('/').filter(Boolean);
    window.scrollTo(0, 0);
    if (!parts.length) return home();
    if (parts[0] === 'lesson') return lesson(+parts[1]);
    if (parts[0] === 'quiz') {
      if (!window.LESSONS[+parts[1]]) return home();
      return Quiz.start(app, +parts[1]);
    }
    if (parts[0] === 'final') return Quiz.start(app, 'final');
    if (parts[0] === 'cards') return Flashcards.setup(app, parts[1] !== undefined ? +parts[1] : null);
    home();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (b) TTS.speak(b.getAttribute('data-say'));
  });
  window.addEventListener('hashchange', route);
  route();
})();

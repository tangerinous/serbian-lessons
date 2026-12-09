(function () {
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var FINAL_SIZE = 30;

  function buildFinal() {
    var pools = Object.keys(window.LESSONS).map(function (id) {
      return shuffle(window.LESSONS[id].quiz.map(function (q) {
        var c = Object.assign({}, q); c._lesson = +id; return c;
      }));
    });
    pools = shuffle(pools);
    var picked = [], round = 0;
    while (picked.length < FINAL_SIZE) {
      var added = false;
      for (var i = 0; i < pools.length && picked.length < FINAL_SIZE; i++) {
        if (pools[i][round]) { picked.push(pools[i][round]); added = true; }
      }
      if (!added) break;
      round++;
    }
    return shuffle(picked);
  }

  function start(root, lessonId, onExit) {
    var isFinal = lessonId === 'final';
    var lesson, qs;
    if (isFinal) {
      lesson = { title: 'Итоговый тест по всему курсу' };
      qs = buildFinal();
    } else {
      lesson = window.LESSONS[lessonId];
      qs = lesson.quiz;
    }
    var idx = 0, score = 0, mistakes = [];

    function head() {
      return '<h2>Тест: ' + esc(lesson.title) + '</h2>' +
        '<div class="muted">Вопрос ' + (idx + 1) + ' из ' + qs.length + '</div>' +
        '<div class="progressbar"><i style="width:' + (idx / qs.length * 100) + '%"></i></div>';
    }

    function finishQuestion(ok, q, correctText) {
      if (ok) score++; else mistakes.push({ q: q.q, rule: q.rule, correct: correctText, lesson: q._lesson });
    }

    function nextBtn() {
      var last = idx === qs.length - 1;
      return '<p><button class="btn" id="next">' + (last ? 'Показать результат' : 'Дальше →') + '</button></p>';
    }

    function bindNext() {
      document.getElementById('next').onclick = function () { idx++; idx < qs.length ? render() : result(); };
    }

    function renderChoice(q) {
      var opts = shuffle(q.options);
      root.innerHTML = head() + '<div class="card"><div class="qtext">' + q.q + '</div><div id="opts"></div><div id="fb"></div></div>';
      var box = document.getElementById('opts');
      var answered = false;
      opts.forEach(function (o) {
        var b = document.createElement('button');
        b.className = 'opt';
        b.innerHTML = o.t;
        b.onclick = function () {
          if (answered) return;
          answered = true;
          var all = box.querySelectorAll('.opt');
          opts.forEach(function (oo, i) {
            all[i].disabled = true;
            var cls = oo.ok ? 'right' : (oo === o ? 'wrong' : '');
            if (cls) all[i].classList.add(cls);
            all[i].innerHTML = oo.t + '<span class="why">' + (oo.ok ? '✅ ' : (oo === o ? '❌ ' : '✖ ')) + oo.why + '</span>';
          });
          var correct = opts.filter(function (x) { return x.ok; })[0];
          finishQuestion(o.ok, q, correct.t);
          var fb = document.getElementById('fb');
          fb.innerHTML = (q.rule ? '<div class="tip">📘 Правило: ' + q.rule + '</div>' : '') + nextBtn();
          bindNext();
        };
        box.appendChild(b);
      });
    }

    function renderTF(q) {
      root.innerHTML = head() + '<div class="card"><div class="qtext">' + q.q + '</div>' +
        '<div class="row"><button class="btn sec" data-v="1">Верно</button><button class="btn sec" data-v="0">Неверно</button></div><div id="fb"></div></div>';
      var done = false;
      root.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = function () {
          if (done) return; done = true;
          var v = b.getAttribute('data-v') === '1';
          var ok = v === q.answer;
          root.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; });
          finishQuestion(ok, q, q.answer ? 'Верно' : 'Неверно');
          document.getElementById('fb').innerHTML =
            '<div class="explain ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ Правильно. ' : '❌ Неправильно. Верный ответ: «' + (q.answer ? 'Верно' : 'Неверно') + '». ') + q.why + '</div>' +
            (q.rule ? '<div class="tip">📘 Правило: ' + q.rule + '</div>' : '') + nextBtn();
          bindNext();
        };
      });
    }

    function renderOrder(q) {
      var words = shuffle(q.words.concat(q.extra || []));
      var picked = [];
      root.innerHTML = head() + '<div class="card"><div class="qtext">' + q.q + '</div>' +
        '<div class="answer-line"><div class="chips" id="line"></div></div>' +
        '<div class="chips" id="bank"></div>' +
        '<div class="row"><button class="btn" id="check">Проверить</button><button class="btn sec" id="clear">Сбросить</button></div><div id="fb"></div></div>';
      var bank = document.getElementById('bank'), line = document.getElementById('line');
      var done = false;
      function draw() {
        bank.innerHTML = ''; line.innerHTML = '';
        words.forEach(function (w, i) {
          var c = document.createElement('button');
          c.className = 'chip' + (picked.indexOf(i) >= 0 ? ' used' : '');
          c.textContent = w;
          c.onclick = function () { if (done) return; picked.push(i); draw(); };
          bank.appendChild(c);
        });
        picked.forEach(function (i, pos) {
          var c = document.createElement('button');
          c.className = 'chip'; c.textContent = words[i];
          c.onclick = function () { if (done) return; picked.splice(pos, 1); draw(); };
          line.appendChild(c);
        });
      }
      draw();
      document.getElementById('clear').onclick = function () { if (!done) { picked = []; draw(); } };
      document.getElementById('check').onclick = function () {
        if (done || !picked.length) return; done = true;
        var got = picked.map(function (i) { return words[i]; }).join(' ');
        var ok = got === q.words.join(' ');
        finishQuestion(ok, q, q.words.join(' '));
        document.getElementById('fb').innerHTML =
          '<div class="explain ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ Правильно: <b>' + esc(got) + '</b>. ' : '❌ Вы собрали: «' + esc(got) + '». Верно: <b>' + esc(q.words.join(' ')) + '</b>. ') + q.why + '</div>' +
          (q.rule ? '<div class="tip">📘 Правило: ' + q.rule + '</div>' : '') + nextBtn();
        bindNext();
      };
    }

    function render() {
      var q = qs[idx];
      if (q.type === 'tf') renderTF(q);
      else if (q.type === 'order') renderOrder(q);
      else renderChoice(q);
      window.scrollTo(0, 0);
    }

    function result() {
      Storage2.saveQuiz(lessonId, score, qs.length);
      var pass = score / qs.length >= 0.7;
      var html = '<h2>Результат</h2><div class="card"><div class="score">' + score + ' / ' + qs.length + '</div>' +
        '<p>' + (pass ? (isFinal ? '🎉 Курс пройден! Вы готовы к базовому общению на работе.' : '🎉 Зачёт! Можно переходить дальше.') :
          (isFinal ? 'Нужно минимум 70% (' + Math.ceil(qs.length * 0.7) + ' из ' + qs.length + '). Повторите уроки, где были ошибки, и попробуйте ещё раз.' :
            'Нужно минимум 7 из 10. Перечитайте урок и попробуйте ещё раз.')) + '</p>';
      if (isFinal && mistakes.length) {
        var weak = {};
        mistakes.forEach(function (m) { weak[m.lesson] = (weak[m.lesson] || 0) + 1; });
        html += '<h3>Что повторить</h3><p>' + Object.keys(weak).sort(function (a, b) { return a - b; }).map(function (id) {
          return '<a class="badge fail" href="#/lesson/' + id + '">Урок ' + id + ': ' + weak[id] + ' ' + (weak[id] === 1 ? 'ошибка' : 'ошибок') + '</a>';
        }).join(' ') + '</p>';
      }
      if (mistakes.length) {
        html += '<h3>Ваши ошибки</h3>';
        mistakes.forEach(function (m) {
          html += '<div class="mist"><div>' + m.q + '</div><div class="muted">Правильно: <b>' + m.correct + '</b></div>' + (m.rule ? '<div class="pron">📘 ' + m.rule + '</div>' : '') +
            (isFinal ? '<div class="pron"><a href="#/lesson/' + m.lesson + '">Урок ' + m.lesson + '</a></div>' : '') + '</div>';
        });
      }
      html += '<div class="row"><button class="btn" id="again">Пройти заново</button>' +
        (isFinal ? '' : '<a class="btn sec" href="#/lesson/' + lessonId + '">К уроку</a><a class="btn sec" href="#/cards/' + lessonId + '">Карточки</a>') +
        '<a class="btn sec" href="#/">Все уроки</a></div></div>';
      root.innerHTML = html;
      document.getElementById('again').onclick = function () { start(root, lessonId, onExit); };
      window.scrollTo(0, 0);
    }

    render();
  }

  window.Quiz = { start: start };
})();

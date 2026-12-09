(function () {
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function readyLessons() {
    return window.COURSE_META.filter(function (m) { return window.LESSONS[m.id]; });
  }

  function allCards(ids, withPhrases) {
    var out = [];
    ids.forEach(function (id) {
      var L = window.LESSONS[id];
      L.vocab.forEach(function (v, i) {
        out.push({ id: id + ':v' + i, sr: v.sr, ru: v.ru, ex: v.ex, exRu: v.exRu });
      });
      if (withPhrases) L.phrases.forEach(function (p, i) {
        out.push({ id: id + ':p' + i, sr: p.sr, ru: p.ru, ex: '', exRu: '' });
      });
    });
    return out;
  }

  function setup(root, preselect) {
    var ready = readyLessons();
    var html = '<h1>Карточки</h1><p class="muted">Повторение словаря по урокам. Отметка «знаю» двигает слово вверх по коробкам (1→3), «не знаю» возвращает в 1-ю.</p>' +
      '<div class="card"><h3>Какие уроки повторять</h3><div class="checks">';
    ready.forEach(function (m) {
      var checked = preselect === null || preselect === m.id ? 'checked' : '';
      html += '<label><input type="checkbox" class="ls" value="' + m.id + '" ' + checked + '> Урок ' + m.id + '. ' + esc(m.title) + '</label>';
    });
    html += '</div><h3>Настройки</h3><div class="checks">' +
      '<label>Направление: <select id="dir"><option value="sr">Сербский → русский</option><option value="ru">Русский → сербский</option></select></label>' +
      '<label><input type="checkbox" id="weak"> Только слабые (не выученные до коробки 3)</label>' +
      '<label><input type="checkbox" id="phr"> Добавить полезные фразы</label></div>' +
      '<p><button class="btn" id="go">Начать</button></p></div>';
    root.innerHTML = html;
    document.getElementById('go').onclick = function () {
      var ids = Array.prototype.map.call(root.querySelectorAll('.ls:checked'), function (c) { return +c.value; });
      if (!ids.length) { alert('Выберите хотя бы один урок'); return; }
      run(root, ids, document.getElementById('dir').value, document.getElementById('weak').checked, document.getElementById('phr').checked);
    };
  }

  function run(root, ids, dir, weakOnly, phrases) {
    var cards = allCards(ids, phrases);
    cards.forEach(function (c) { c.box = Storage2.box(c.id) || 1; });
    if (weakOnly) cards = cards.filter(function (c) { return c.box < 3; });
    if (!cards.length) {
      root.innerHTML = '<div class="card"><p>🎉 Нет слабых карточек в выбранных уроках.</p><a class="btn" href="#/cards">Назад</a></div>';
      return;
    }
    var queue = shuffle(cards).sort(function (a, b) { return a.box - b.box; });
    var total = queue.length, known = 0, flipped = false;

    function front(c) { return dir === 'sr' ? c.sr : c.ru; }
    function back(c) { return dir === 'sr' ? c.ru : c.sr; }

    function key(e) {
      if (!document.getElementById('flip')) { document.removeEventListener('keydown', key); return; }
      if (e.code === 'Space') { e.preventDefault(); flip(); }
      else if (flipped && e.code === 'ArrowRight') answer(true);
      else if (flipped && e.code === 'ArrowLeft') answer(false);
    }
    document.addEventListener('keydown', key);

    function flip() { if (!flipped) { flipped = true; draw(); } }

    function answer(ok) {
      var c = queue.shift();
      if (ok) { c.box = Math.min(3, c.box + 1); known++; } else { c.box = 1; queue.push(c); }
      Storage2.setBox(c.id, c.box);
      flipped = false;
      draw();
    }

    function draw() {
      if (!queue.length) {
        root.innerHTML = '<div class="card"><h2>Готово 🎉</h2><p>Карточек пройдено: ' + total + '.</p><div class="row"><a class="btn" href="#/cards">Ещё раз</a><a class="btn sec" href="#/">К урокам</a></div></div>';
        return;
      }
      var c = queue[0];
      var inner = '<div class="fc-big">' + esc(front(c)) + '</div>';
      if (flipped) {
        inner += '<div class="fc-big" style="color:var(--accent);margin-top:14px">' + esc(back(c)) + '</div>';
        if (c.ex) inner += '<div class="fc-ex">' + esc(c.ex) + '<br><span class="pron">' + esc(c.exRu) + '</span></div>';
      } else {
        inner += '<div class="fc-hint">нажмите или пробел, чтобы перевернуть</div>';
      }
      var srText = c.sr;
      root.innerHTML = '<h1>Карточки</h1>' +
        '<div class="stat"><span>Осталось: ' + queue.length + '</span><span>Выучено в сессии: ' + known + ' / ' + total + '</span><span>Коробка: ' + c.box + ' из 3</span></div>' +
        '<div class="progressbar"><i style="width:' + (known / total * 100) + '%"></i></div>' +
        '<div class="fc"><div class="fc-inner" id="flip">' + inner + '</div></div>' +
        '<div class="row"><button class="btn sec" id="say">🔊 Послушать</button>' +
        (flipped ? '<button class="btn bad" id="no">Не знаю</button><button class="btn ok" id="yes">Знаю</button>' : '<button class="btn" id="show">Показать ответ</button>') +
        '<a class="btn sec" href="#/cards">Выйти</a></div>' +
        '<p class="muted">Клавиши: пробел — перевернуть, ← не знаю, → знаю.</p>';
      document.getElementById('flip').onclick = flip;
      document.getElementById('say').onclick = function () { TTS.speak(srText); };
      if (flipped) {
        document.getElementById('no').onclick = function () { answer(false); };
        document.getElementById('yes').onclick = function () { answer(true); };
      } else {
        document.getElementById('show').onclick = flip;
      }
    }
    draw();
  }

  window.Flashcards = { setup: setup };
})();

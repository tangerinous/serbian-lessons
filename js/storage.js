(function () {
  var KEY = 'srpski_za_posao_v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { quiz: {}, cards: {} }; }
    catch (e) { return { quiz: {}, cards: {} }; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  window.Storage2 = {
    quizResult: function (id) { return load().quiz[id] || null; },
    saveQuiz: function (id, score, total) {
      var s = load(), prev = s.quiz[id];
      s.quiz[id] = { last: score, best: Math.max(score, prev ? prev.best : 0), total: total, tries: (prev ? prev.tries : 0) + 1 };
      save(s);
    },
    box: function (cardId) { return load().cards[cardId] || 0; },
    setBox: function (cardId, box) { var s = load(); s.cards[cardId] = box; save(s); },
    reset: function () { save({ quiz: {}, cards: {} }); }
  };
})();

(function () {
  function pickVoice() {
    var vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    return vs.find(function (v) { return /^sr/i.test(v.lang); }) ||
           vs.find(function (v) { return /^(hr|bs)/i.test(v.lang); }) || null;
  }
  window.TTS = {
    available: !!window.speechSynthesis,
    speak: function (text) {
      if (!window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(text);
      var v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'sr-RS'; }
      u.rate = 0.9;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    }
  };
  if (window.speechSynthesis) speechSynthesis.getVoices();
})();

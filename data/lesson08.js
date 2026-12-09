window.LESSONS[8] = {
  title: 'Вчера',
  goals: [
    'Рассказать, что вы делали вчера: <b>radio sam / radila sam</b>',
    'Образовывать прошедшее время почти от любого глагола',
    'Знать несколько частых исключений: <b>išao, došao, bio, imao, mogao</b>',
    'Сказать, что опоздали, забыли или не поняли'
  ],
  dialog: {
    title: 'Как прошёл вчерашний день?',
    lines: [
      { who: 'Marko', sr: 'Kako je bilo juče?', ru: 'Как прошёл вчерашний день?' },
      { who: 'Ivan', sr: 'Dobro. Radio sam od osam do četiri.', ru: 'Хорошо. Я работал с восьми до четырёх.' },
      { who: 'Marko', sr: 'Da li ste imali pauzu?', ru: 'У вас был перерыв?' },
      { who: 'Ivan', sr: 'Da, imao sam pauzu. Jeo sam u kuhinji.', ru: 'Да, был. Я ел на кухне.' },
      { who: 'Marko', sr: 'Juče je bilo puno posla.', ru: 'Вчера было много работы.' },
      { who: 'Ivan', sr: 'Znam. Nisam imao vremena.', ru: 'Знаю. У меня не было времени.' }
    ]
  },
  grammar: [
    {
      title: 'Как образуется прошедшее время',
      html: '<p>Прошедшее время = <b>действие в форме на -o / -la</b> + <b>sam, si, je, smo, ste, su</b> (форма biti из урока 1).</p>' +
        '<p>Образуем действие так: отбрасываем <b>-ti</b> у глагола и добавляем:</p>' +
        '<ul><li>мужчина: <b>-o</b> — <i>raditi → radi + o = <b>radio</b></i></li>' +
        '<li>женщина: <b>-la</b> — <i>raditi → radi + la = <b>radila</b></i></li></ul>' +
        '<table><tr><th>Лицо</th><th>Говорит мужчина</th><th>Говорит женщина</th></tr>' +
        '<tr><td>ja</td><td>radio <b>sam</b></td><td>radila <b>sam</b></td></tr>' +
        '<tr><td>ti</td><td>radio <b>si</b></td><td>radila <b>si</b></td></tr>' +
        '<tr><td>on / ona</td><td>radio <b>je</b></td><td>radila <b>je</b></td></tr>' +
        '<tr><td>mi</td><td colspan="2">radili / radile <b>smo</b></td></tr>' +
        '<tr><td>vi</td><td colspan="2">radili / radile <b>ste</b></td></tr>' +
        '<tr><td>oni</td><td colspan="2">radili / radile <b>su</b></td></tr></table>' +
        '<div class="tip"><b>Важно:</b> форма «-o / -la» зависит от <b>пола говорящего</b>. Мужчина говорит <i>Radio sam</i>, женщина — <i>Radila sam</i>. Во множественном числе: <b>-li</b> (мужчины или смешанная группа), <b>-le</b> (только женщины).</div>' +
        '<div class="note">Вежливое «vi» к одному человеку тоже ставят во множественное число: <i>Da li ste radili juče?</i></div>'
    },
    {
      title: 'Ещё примеры по тому же правилу',
      html: '<table><tr><th>Глагол</th><th>Он / она</th></tr>' +
        '<tr><td>kuvati (готовить)</td><td>kuvao / kuvala</td></tr>' +
        '<tr><td>čistiti (убирать)</td><td>čistio / čistila</td></tr>' +
        '<tr><td>govoriti (говорить)</td><td>govorio / govorila</td></tr>' +
        '<tr><td>dolaziti (приходить)</td><td>dolazio / dolazila</td></tr>' +
        '<tr><td>tražiti (искать)</td><td>tražio / tražila</td></tr>' +
        '<tr><td>razumeti (понимать)</td><td>razumeo / razumela</td></tr>' +
        '<tr><td>čekati (ждать)</td><td>čekao / čekala</td></tr></table>'
    },
    {
      title: 'Частые исключения — просто запомнить',
      html: '<table><tr><th>Глагол</th><th>Он</th><th>Она</th></tr>' +
        '<tr><td>biti (быть)</td><td>bio</td><td>bila</td></tr>' +
        '<tr><td>ići (идти)</td><td>išao</td><td>išla</td></tr>' +
        '<tr><td>doći (прийти)</td><td>došao</td><td>došla</td></tr>' +
        '<tr><td>imati (иметь)</td><td>imao</td><td>imala</td></tr>' +
        '<tr><td>moći (мочь)</td><td>mogao</td><td>mogla</td></tr>' +
        '<tr><td>jesti (есть)</td><td>jeo</td><td>jela</td></tr>' +
        '<tr><td>piti (пить)</td><td>pio</td><td>pila</td></tr>' +
        '<tr><td>videti (видеть)</td><td>video</td><td>videla</td></tr>' +
        '<tr><td>reći (сказать)</td><td>rekao</td><td>rekla</td></tr></table>' +
        '<p>Остальные глаголы строятся по обычному правилу.</p>'
    },
    {
      title: 'Отрицание, вопрос, порядок слов',
      html: '<ul><li><b>Отрицание:</b> <b>nisam / nisi / nije / nismo / niste / nisu</b> + действие: <i>Nisam radio. Nisam imala vremena.</i></li>' +
        '<li><b>Вопрос:</b> <i>Da li si radio juče?</i></li>' +
        '<li><b>Порядок слов:</b> <b>sam, si, je…</b> не могут стоять в начале предложения. <i>Juče sam radio</i> или <i>Radio sam juče</i>, но не «Sam radio juče».</li></ul>' +
        '<p>Слова времени: <b>juče</b> (вчера), <b>prekjuče</b> (позавчера), <b>jutros</b> (сегодня утром), <b>sinoć</b> (вчера вечером), <b>pre dva dana</b> (два дня назад), <b>pre mesec dana</b> (месяц назад).</p>'
    }
  ],
  phrases: [
    { sr: 'Juče sam radio / radila', ru: 'Вчера я работал / работала', pron: 'юче сам радио / радила' },
    { sr: 'Nisam radio juče', ru: 'Вчера я не работал', pron: 'нисам радио юче' },
    { sr: 'Šta ste radili juče?', ru: 'Что вы делали вчера?', pron: 'шта сте радили юче' },
    { sr: 'Kako je bilo?', ru: 'Как было?', pron: 'како е било' },
    { sr: 'Kasnio sam / Kasnila sam', ru: 'Я опоздал / опоздала', pron: 'каснио сам / каснила сам' },
    { sr: 'Zaboravio sam / Zaboravila sam', ru: 'Я забыл / забыла', pron: 'заборавио сам / заборавила сам' },
    { sr: 'Nisam razumeo / razumela', ru: 'Я не понял / поняла', pron: 'нисам разумео / разумела' },
    { sr: 'Završio sam / Završila sam', ru: 'Я закончил / закончила', pron: 'завршио сам / завршила сам' },
    { sr: 'Bio sam bolestan / Bila sam bolesna', ru: 'Я был болен / была больна', pron: 'био сам болестан / била сам болесна' },
    { sr: 'Bio sam na gradilištu', ru: 'Я был на стройке', pron: 'био сам на градилишту' },
    { sr: 'Imao sam problem', ru: 'У меня была проблема', pron: 'имао сам проблем' },
    { sr: 'Dobio sam platu', ru: 'Я получил зарплату', pron: 'добио сам плату' },
    { sr: 'Nisam imao vremena', ru: 'У меня не было времени', pron: 'нисам имао времена' },
    { sr: 'Došao sam na vreme', ru: 'Я пришёл вовремя', pron: 'дошао сам на време' }
  ],
  vocab: [
    { sr: 'juče', ru: 'вчера', ex: 'Juče sam radio.', exRu: 'Вчера я работал.' },
    { sr: 'prekjuče', ru: 'позавчера', ex: 'Prekjuče nisam radio.', exRu: 'Позавчера я не работал.' },
    { sr: 'jutros', ru: 'сегодня утром', ex: 'Jutros sam kasnio.', exRu: 'Сегодня утром я опоздал.' },
    { sr: 'sinoć', ru: 'вчера вечером', ex: 'Sinoć sam radio.', exRu: 'Вчера вечером я работал.' },
    { sr: 'pre dva dana', ru: 'два дня назад', ex: 'Došao sam pre dva dana.', exRu: 'Я приехал два дня назад.' },
    { sr: 'pre mesec dana', ru: 'месяц назад', ex: 'Počeo sam pre mesec dana.', exRu: 'Я начал месяц назад.' },
    { sr: 'biti (bio / bila)', ru: 'быть (был / была)', ex: 'Bio sam tamo.', exRu: 'Я был там.' },
    { sr: 'ići (išao / išla)', ru: 'идти (шёл / шла)', ex: 'Išao sam na posao.', exRu: 'Я шёл на работу.' },
    { sr: 'doći (došao / došla)', ru: 'прийти (пришёл / пришла)', ex: 'Došla sam na vreme.', exRu: 'Я пришла вовремя.' },
    { sr: 'imati (imao / imala)', ru: 'иметь (имел / имела)', ex: 'Imala sam pauzu.', exRu: 'У меня был перерыв.' },
    { sr: 'moći (mogao / mogla)', ru: 'мочь (мог / могла)', ex: 'Nisam mogao da dođem.', exRu: 'Я не смог прийти.' },
    { sr: 'jesti (jeo / jela)', ru: 'есть (ел / ела)', ex: 'Jeo sam u kuhinji.', exRu: 'Я ел на кухне.' },
    { sr: 'piti (pio / pila)', ru: 'пить (пил / пила)', ex: 'Pio sam vodu.', exRu: 'Я пил воду.' },
    { sr: 'videti (video / videla)', ru: 'видеть (видел / видела)', ex: 'Videla sam šefa.', exRu: 'Я видела шефа.' },
    { sr: 'reći (rekao / rekla)', ru: 'сказать (сказал / сказала)', ex: 'Šef je rekao: u redu.', exRu: 'Шеф сказал: хорошо.' },
    { sr: 'dobiti (dobio / dobila)', ru: 'получить (получил / получила)', ex: 'Dobio sam platu.', exRu: 'Я получил зарплату.' },
    { sr: 'početi (počeo / počela)', ru: 'начать (начал / начала)', ex: 'Počela sam juče.', exRu: 'Я начала вчера.' },
    { sr: 'završiti (završio / završila)', ru: 'закончить (закончил / закончила)', ex: 'Završio sam u četiri.', exRu: 'Я закончил в четыре.' },
    { sr: 'zaboraviti (zaboravio / zaboravila)', ru: 'забыть (забыл / забыла)', ex: 'Zaboravio sam ključ.', exRu: 'Я забыл ключ.' },
    { sr: 'kasniti (kasnio / kasnila)', ru: 'опоздать (опоздал / опоздала)', ex: 'Kasnila sam deset minuta.', exRu: 'Я опоздала на десять минут.' },
    { sr: 'bolestan / bolesna', ru: 'больной / больная', ex: 'Bio sam bolestan.', exRu: 'Я был болен.' },
    { sr: 'puno / mnogo', ru: 'много', ex: 'Juče je bilo puno posla.', exRu: 'Вчера было много работы.' },
    { sr: 'već', ru: 'уже', ex: 'Već sam završio.', exRu: 'Я уже закончил.' },
    { sr: 'još', ru: 'ещё', ex: 'Još radim.', exRu: 'Я ещё работаю.' },
    { sr: 'jednom', ru: 'один раз, однажды', ex: 'Radio sam tamo jednom.', exRu: 'Я работал там один раз.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>Ja ___ juče radio.</b> (Вчера я работал.)',
      options: [
        { t: 'sam', ok: true, why: 'Верно. С «ja» — <b>sam</b>.' },
        { t: 'si', ok: false, why: '<b>si</b> — «ti».' },
        { t: 'je', ok: false, why: '<b>je</b> — «on / ona».' },
        { t: 'smo', ok: false, why: '<b>smo</b> — «mi».' }
      ],
      rule: 'Прошедшее время = -o / -la + sam, si, je, smo, ste, su.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Ti ___ radio juče?</b> (Ты работал вчера?)',
      options: [
        { t: 'si', ok: true, why: 'Верно. С «ti» — <b>si</b>.' },
        { t: 'sam', ok: false, why: '<b>sam</b> — только «ja».' },
        { t: 'ste', ok: false, why: '<b>ste</b> — «vi».' },
        { t: 'su', ok: false, why: '<b>su</b> — «oni».' }
      ],
      rule: 'Прошедшее время = -o / -la + sam, si, je, smo, ste, su.'
    },
    {
      type: 'choice', q: 'Мужчина говорит: «Я вчера готовил». Выберите форму: <b>Juče sam ___.</b>',
      options: [
        { t: 'kuvao', ok: true, why: 'Верно. «Kuvati» → убираем -ti, добавляем -o: kuvao.' },
        { t: 'kuvala', ok: false, why: '<b>kuvala</b> — форма, которую использует женщина.' },
        { t: 'kuvam', ok: false, why: '<b>kuvam</b> — настоящее время («я готовлю»).' },
        { t: 'kuvati', ok: false, why: '<b>kuvati</b> — начальная форма (инфинитив).' }
      ],
      rule: 'Муж.: -o; жен.: -la.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ona je ___ juče.</b> (Она работала вчера.)',
      options: [
        { t: 'radila', ok: true, why: 'Верно. Женщина — окончание -la.' },
        { t: 'radio', ok: false, why: '<b>radio</b> — мужской род.' },
        { t: 'radi', ok: false, why: '<b>radi</b> — настоящее время.' },
        { t: 'radili', ok: false, why: '<b>radili</b> — множественное число.' }
      ],
      rule: 'Муж.: -o; жен.: -la; мн.: -li / -le.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Mi ___ radili juče.</b> (Мы работали вчера.)',
      options: [
        { t: 'smo', ok: true, why: 'Верно. С «mi» — <b>smo</b>.' },
        { t: 'su', ok: false, why: '<b>su</b> — «oni».' },
        { t: 'ste', ok: false, why: '<b>ste</b> — «vi».' },
        { t: 'sam', ok: false, why: '<b>sam</b> — «ja».' }
      ],
      rule: 'Прошедшее время = -o / -la + sam, si, je, smo, ste, su.'
    },
    {
      type: 'choice', q: 'Мужчина говорит: «Я вчера ходил на работу». Выберите форму: <b>Juče sam ___ na posao.</b>',
      options: [
        { t: 'išao', ok: true, why: 'Верно. «Ići» — исключение: išao (м.), išla (ж.).' },
        { t: 'idio', ok: false, why: 'Было бы по правилу, но «ići» относится к исключениям.' },
        { t: 'idem', ok: false, why: '<b>idem</b> — настоящее время.' },
        { t: 'išla', ok: false, why: '<b>išla</b> — женская форма.' }
      ],
      rule: 'Исключения: bio/bila, išao/išla, došao/došla, imao/imala, mogao/mogla.'
    },
    {
      type: 'choice', q: 'Как сказать «<b>Вчера я не работал</b>» (говорит мужчина)?',
      options: [
        { t: 'Juče nisam radio.', ok: true, why: 'Верно. nisam + radio.' },
        { t: 'Juče ne sam radio.', ok: false, why: '«Ne» с глаголом biti не отделяется: <b>nisam</b>.' },
        { t: 'Juče nisam radim.', ok: false, why: 'После «nisam» нужна форма на -o («radio»), а не настоящее время.' },
        { t: 'Juče nije radio.', ok: false, why: '<b>nije</b> — «он не», а нужно «я не» (<b>nisam</b>).' }
      ],
      rule: 'nisam / nisi / nije… + radio / radila.'
    },
    {
      type: 'tf', q: 'Женщина говорит о себе: <b>Juče sam radio.</b> Это правильно.',
      answer: false,
      why: 'Нет. Женщина говорит <b>radila sam</b>. Форма -o / -la показывает пол говорящего.',
      rule: 'Муж.: -o; жен.: -la.'
    },
    {
      type: 'choice', q: 'Какое предложение построено правильно?',
      options: [
        { t: 'Juče sam radio.', ok: true, why: 'Верно. «Sam» стоит на втором месте.' },
        { t: 'Sam radio juče.', ok: false, why: '«Sam» не может быть в начале предложения.' },
        { t: 'Sam juče radio.', ok: false, why: '«Sam» не может быть первым словом.' },
        { t: 'Radio juče sam.', ok: false, why: '«Sam» должно стоять сразу после первого слова или группы слов.' }
      ],
      rule: 'sam, si, je… не бывают в начале предложения.'
    },
    {
      type: 'order', q: 'Составьте предложение (говорит мужчина): <b>«Вчера я работал на кухне»</b>',
      words: ['Juče', 'sam', 'radio', 'u', 'kuhinji'], extra: ['radila', 'je'],
      why: 'Juče + sam + radio + u kuhinji. «radila» — женская форма, «je» — это «он / она».',
      rule: 'Муж.: -o; жен.: -la; «sam» — на втором месте.'
    }
  ]
};

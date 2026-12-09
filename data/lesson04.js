window.LESSONS[4] = {
  title: 'Вопросы и отрицание',
  goals: [
    'Задавать вопросы: <b>ko, šta, gde, kada, kako, koliko</b>',
    'Задавать вопросы «да/нет» с <b>da li</b>',
    'Строить отрицание: <b>ne</b> + глагол, <b>nemam</b>',
    'Понимать двойное отрицание: <b>Ništa ne razumem</b>'
  ],
  dialog: {
    title: 'Первый день: вопросы о смене',
    lines: [
      { who: 'Ivan', sr: 'Izvinite, gde je toalet?', ru: 'Извините, где туалет?' },
      { who: 'Marko', sr: 'Toalet je tamo.', ru: 'Туалет там.' },
      { who: 'Ivan', sr: 'Hvala. Kada počinje smena?', ru: 'Спасибо. Когда начинается смена?' },
      { who: 'Marko', sr: 'Smena počinje u osam sati.', ru: 'Смена начинается в восемь часов.' },
      { who: 'Ivan', sr: 'A kada se završava?', ru: 'А когда заканчивается?' },
      { who: 'Marko', sr: 'U četiri. Imate li pitanja?', ru: 'В четыре. У вас есть вопросы?' },
      { who: 'Ivan', sr: 'Ne, nemam pitanja. Hvala.', ru: 'Нет, вопросов нет. Спасибо.' }
    ]
  },
  grammar: [
    {
      title: 'Вопросительные слова',
      html: '<table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>' +
        '<tr><td><b>ko</b></td><td>кто</td><td>Ko je to?</td></tr>' +
        '<tr><td><b>šta</b></td><td>что</td><td>Šta radite?</td></tr>' +
        '<tr><td><b>gde</b></td><td>где</td><td>Gde je kuhinja?</td></tr>' +
        '<tr><td><b>kada</b></td><td>когда</td><td>Kada počinje smena?</td></tr>' +
        '<tr><td><b>kako</b></td><td>как</td><td>Kako se zovete?</td></tr>' +
        '<tr><td><b>koliko</b></td><td>сколько</td><td>Koliko košta?</td></tr>' +
        '<tr><td><b>zašto</b></td><td>почему</td><td>Zašto radite sutra?</td></tr>' +
        '<tr><td><b>odakle</b></td><td>откуда</td><td>Odakle ste?</td></tr></table>' +
        '<p>Вопросительное слово ставится в начало, остальное как в обычном предложении.</p>'
    },
    {
      title: 'Вопрос «да или нет»',
      html: '<p>Два простых способа:</p>' +
        '<ul><li><b>Da li</b> + предложение: <i>Da li radite ovde?</i> (Вы работаете здесь?)</li>' +
        '<li><b>Глагол + li</b>: <i>Radite li ovde?</i> (чуть более официально). Так сказали и в диалоге: <i>Imate li pitanja?</i></li></ul>' +
        '<p>В разговоре можно задать вопрос и просто интонацией: <i>Govorite srpski?</i></p>' +
        '<p>Ответы: <b>da</b> (да), <b>ne</b> (нет), <b>možda</b> (может быть), <b>naravno</b> (конечно).</p>'
    },
    {
      title: 'Отрицание: ne + глагол',
      html: '<p>Просто ставим <b>ne</b> перед глаголом: <i>Ne radim. Ne razumem. Ne znam.</i></p>' +
        '<div class="note"><b>Два исключения, как и с «biti»:</b><br>' +
        '• <b>imati</b> склеивается с «ne»: <b>nemam, nemaš, nema, nemamo, nemate, nemaju</b>. Не «ne imam».<br>' +
        '• <b>nema</b> = «нет, отсутствует»: <i>Nema problema.</i> (Нет проблем.)</div>' +
        '<p>После «nemam» слово немного меняется: <i>nemam pitanja, nemam problema, nemam vremena</i>. Пока запоминайте такие фразы целиком, в уроке 5 разберём подробнее.</p>'
    },
    {
      title: 'Двойное отрицание',
      html: '<p>В русском: «я ничего <b>не</b> понимаю». В сербском так же: «ne» нужно обязательно.</p>' +
        '<table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>' +
        '<tr><td><b>niko</b></td><td>никто</td><td>Niko ne radi.</td></tr>' +
        '<tr><td><b>ništa</b></td><td>ничего</td><td>Ništa ne razumem.</td></tr>' +
        '<tr><td><b>nikad</b></td><td>никогда</td><td>Nikad ne kasnim.</td></tr>' +
        '<tr><td><b>nigde</b></td><td>нигде</td><td>Nigde ne radim.</td></tr></table>' +
        '<div class="tip">Ставьте «ne» прямо перед глаголом. Порядок «Ništa ne razumem» или «Ne razumem ništa» оба правильные.</div>'
    }
  ],
  phrases: [
    { sr: 'Šta je ovo?', ru: 'Что это?', pron: 'шта е ово' },
    { sr: 'Ko je to?', ru: 'Кто это?', pron: 'ко е то' },
    { sr: 'Gde je toalet?', ru: 'Где туалет?', pron: 'где е тоалет' },
    { sr: 'Kada počinje smena?', ru: 'Когда начинается смена?', pron: 'када починье смена' },
    { sr: 'Kada se završava smena?', ru: 'Когда заканчивается смена?', pron: 'када се завршава смена' },
    { sr: 'Koliko košta?', ru: 'Сколько стоит?', pron: 'колико кошта' },
    { sr: 'Kako se kaže… na srpskom?', ru: 'Как сказать… по-сербски?', pron: 'како се каже на српском' },
    { sr: 'Šta znači ova reč?', ru: 'Что значит это слово?', pron: 'шта значи ова реч' },
    { sr: 'Da li radite ovde?', ru: 'Вы работаете здесь?', pron: 'да ли радите овде' },
    { sr: 'Da li govorite ruski?', ru: 'Вы говорите по-русски?', pron: 'да ли говорите руски' },
    { sr: 'Imate li pitanja?', ru: 'У вас есть вопросы?', pron: 'имате ли питаня' },
    { sr: 'Nemam pitanja', ru: 'У меня нет вопросов', pron: 'немам питаня' },
    { sr: 'Ništa ne razumem', ru: 'Я ничего не понимаю', pron: 'ништа не разумем' },
    { sr: 'Nema problema', ru: 'Нет проблем', pron: 'нема проблема' }
  ],
  vocab: [
    { sr: 'ko', ru: 'кто', ex: 'Ko je šef?', exRu: 'Кто начальник?' },
    { sr: 'šta', ru: 'что', ex: 'Šta je ovo?', exRu: 'Что это?' },
    { sr: 'gde', ru: 'где', ex: 'Gde je kasa?', exRu: 'Где касса?' },
    { sr: 'kada', ru: 'когда', ex: 'Kada radite?', exRu: 'Когда вы работаете?' },
    { sr: 'kako', ru: 'как', ex: 'Kako ste?', exRu: 'Как вы?' },
    { sr: 'koliko', ru: 'сколько', ex: 'Koliko je to?', exRu: 'Сколько это?' },
    { sr: 'zašto', ru: 'почему, зачем', ex: 'Zašto ne radite?', exRu: 'Почему вы не работаете?' },
    { sr: 'odakle', ru: 'откуда', ex: 'Odakle ste?', exRu: 'Откуда вы?' },
    { sr: 'da li', ru: '(вопросительная частица)', ex: 'Da li radite danas?', exRu: 'Вы работаете сегодня?' },
    { sr: 'možda', ru: 'может быть', ex: 'Možda sutra.', exRu: 'Может быть, завтра.' },
    { sr: 'naravno', ru: 'конечно', ex: 'Naravno, nema problema.', exRu: 'Конечно, нет проблем.' },
    { sr: 'niko', ru: 'никто', ex: 'Niko ne radi.', exRu: 'Никто не работает.' },
    { sr: 'ništa', ru: 'ничего', ex: 'Ništa ne razumem.', exRu: 'Ничего не понимаю.' },
    { sr: 'nikad', ru: 'никогда', ex: 'Nikad ne kasnim.', exRu: 'Я никогда не опаздываю.' },
    { sr: 'nigde', ru: 'нигде', ex: 'Nigde ne radim.', exRu: 'Я нигде не работаю.' },
    { sr: 'toalet', ru: 'туалет', ex: 'Gde je toalet?', exRu: 'Где туалет?' },
    { sr: 'ulaz', ru: 'вход', ex: 'Ulaz je tamo.', exRu: 'Вход там.' },
    { sr: 'izlaz', ru: 'выход', ex: 'Izlaz je ovde.', exRu: 'Выход здесь.' },
    { sr: 'početi (počinje)', ru: 'начаться (начинается)', ex: 'Smena počinje u osam.', exRu: 'Смена начинается в восемь.' },
    { sr: 'završiti se (završava se)', ru: 'закончиться (заканчивается)', ex: 'Smena se završava u četiri.', exRu: 'Смена заканчивается в четыре.' },
    { sr: 'koštati (košta)', ru: 'стоить (стоит)', ex: 'Koliko košta kafa?', exRu: 'Сколько стоит кофе?' },
    { sr: 'značiti (znači)', ru: 'значить', ex: 'Šta znači „smena“?', exRu: 'Что значит «смена»?' },
    { sr: 'reći (kaže)', ru: 'сказать (говорит)', ex: 'Kako se kaže „work“?', exRu: 'Как сказать «work»?' },
    { sr: 'rano', ru: 'рано', ex: 'Počinjem rano.', exRu: 'Я начинаю рано.' },
    { sr: 'kasno', ru: 'поздно', ex: 'Ne radim kasno.', exRu: 'Я не работаю поздно.' },
    { sr: 'na vreme', ru: 'вовремя', ex: 'Dolazim na vreme.', exRu: 'Я прихожу вовремя.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>___ je to?</b> (Кто это?)',
      options: [
        { t: 'Ko', ok: true, why: 'Верно. «Ko» спрашивает о человеке.' },
        { t: 'Šta', ok: false, why: '«Šta» — «что» (о предмете). «Šta je to?» = «Что это?».' },
        { t: 'Gde', ok: false, why: '«Gde» — «где».' },
        { t: 'Kada', ok: false, why: '«Kada» — «когда».' }
      ],
      rule: 'ko — кто, šta — что, gde — где, kada — когда.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>___ radite?</b> (Где вы работаете?)',
      options: [
        { t: 'Gde', ok: true, why: 'Верно. «Gde» — «где».' },
        { t: 'Odakle', ok: false, why: '«Odakle» — «откуда». «Odakle radite?» было бы «Откуда вы работаете?».' },
        { t: 'Kako', ok: false, why: '«Kako» — «как» (Kako radite? = «Как вы работаете?»).' },
        { t: 'Zašto', ok: false, why: '«Zašto» — «почему».' }
      ],
      rule: 'gde — где, odakle — откуда, kako — как.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>___ počinje smena?</b> (Когда начинается смена?)',
      options: [
        { t: 'Kada', ok: true, why: 'Верно. «Kada» — «когда».' },
        { t: 'Koliko', ok: false, why: '«Koliko» — «сколько».' },
        { t: 'Zašto', ok: false, why: '«Zašto» — «почему».' },
        { t: 'Kako', ok: false, why: '«Kako» — «как».' }
      ],
      rule: 'kada — когда, koliko — сколько.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>___ košta kafa?</b> (Сколько стоит кофе?)',
      options: [
        { t: 'Koliko', ok: true, why: 'Верно. «Koliko» — «сколько».' },
        { t: 'Kada', ok: false, why: '«Kada» — «когда».' },
        { t: 'Ko', ok: false, why: '«Ko» — «кто».' },
        { t: 'Odakle', ok: false, why: '«Odakle» — «откуда».' }
      ],
      rule: 'koliko — сколько.'
    },
    {
      type: 'choice', q: 'Как спросить «Вы работаете здесь?» (ответ: да или нет)',
      options: [
        { t: 'Da li radite ovde?', ok: true, why: 'Верно. «Da li» в начале превращает предложение в вопрос «да/нет».' },
        { t: 'Šta radite ovde?', ok: false, why: 'Это «Что вы здесь делаете?». Ответом будет не «да/нет».' },
        { t: 'Ko radite ovde?', ok: false, why: '«Ko» — «кто», и формы «radite» (вы) и «ko» не сочетаются.' },
        { t: 'Radite da li ovde?', ok: false, why: '«Da li» всегда стоит в начале вопроса.' }
      ],
      rule: 'Da li + предложение, или глагол + li (Radite li ovde?).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Ja ___ razumem.</b> (Я не понимаю.)',
      options: [
        { t: 'ne', ok: true, why: 'Верно. Перед обычным глаголом ставим «ne».' },
        { t: 'nisam', ok: false, why: '<b>nisam</b> — только отрицание от «biti» (я не есть…). С другими глаголами — «ne».' },
        { t: 'nije', ok: false, why: '<b>nije</b> — «он/она не есть», и опять только для biti.' },
        { t: 'ni', ok: false, why: '«ni» — это отдельное слово «ни…», в таком виде здесь не подходит.' }
      ],
      rule: 'ne + глагол. Исключения: nisam (biti), nemam (imati).'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ problema.</b> (У меня нет проблем.)',
      options: [
        { t: 'nemam', ok: true, why: 'Верно. «Ne» + «imam» склеиваются: nemam. Слово после «nemam» тоже меняется (problem → problema), пока запомните как готовую фразу.' },
        { t: 'ne imam', ok: false, why: 'Раздельно писать нельзя, «ne» с глаголом imati склеивается в <b>nemam</b>.' },
        { t: 'nisam', ok: false, why: '<b>nisam</b> — отрицание от «biti» (быть), а не от «imati» (иметь).' },
        { t: 'nema', ok: false, why: '<b>nema</b> — форма «он/она». Для «ja» нужно nemam.' }
      ],
      rule: 'nemam, nemaš, nema, nemamo, nemate, nemaju.'
    },
    {
      type: 'choice', q: 'Как сказать «Я ничего не понимаю»?',
      options: [
        { t: 'Ništa ne razumem.', ok: true, why: 'Верно. Как и в русском, рядом с «ništa» обязательно нужно «ne».' },
        { t: 'Ništa razumem.', ok: false, why: 'Без «ne» предложение неверное. В сербском двойное отрицание обязательно.' },
        { t: 'Razumem ništa.', ok: false, why: 'Здесь нет «ne» перед глаголом, так нельзя. Правильно: «Ne razumem ništa».' },
        { t: 'Ne razumem nešto.', ok: false, why: '«Nešto» — «что-то». Получилось «Я не понимаю что-то».' }
      ],
      rule: 'ništa / niko / nikad / nigde + ne + глагол.'
    },
    {
      type: 'tf', q: 'Фраза <b>Niko ne radi</b> означает «Никто не работает».',
      answer: true,
      why: 'Да. «Niko» — «никто», «ne radi» — «не работает». Двойное отрицание здесь обязательно, как и в русском.',
      rule: 'niko ne + глагол.'
    },
    {
      type: 'order', q: 'Составьте вопрос: <b>«Вы работаете здесь?»</b>',
      words: ['Da', 'li', 'radite', 'ovde'], extra: ['šta', 'ko'],
      why: '«Da li» + radite (vi) + ovde. Лишние «šta» (что) и «ko» (кто) превращали бы вопрос в другой.',
      rule: 'Da li + предложение.'
    }
  ]
};

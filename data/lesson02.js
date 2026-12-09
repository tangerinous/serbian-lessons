window.LESSONS[2] = {
  title: 'Я и моя работа',
  goals: [
    'Определять род слова: мужской, женский, средний',
    'Образовывать множественное число самых частых слов',
    'Говорить «мой / моя / моё», «наш / наша / наше»',
    'Показать и назвать предметы на рабочем месте: <b>Ovo je…, Ovo su…</b>'
  ],
  dialog: {
    title: 'Знакомство с командой',
    lines: [
      { who: 'Marko', sr: 'Ovo je Ana. Ona je naša konobarica.', ru: 'Это Ана. Она наша официантка.' },
      { who: 'Ivan', sr: 'Drago mi je, Ana.', ru: 'Приятно познакомиться, Ана.' },
      { who: 'Ana', sr: 'Drago mi je. Ovo je naša kuhinja. Kuhinja je velika.', ru: 'Мне тоже. Это наша кухня. Кухня большая.' },
      { who: 'Marko', sr: 'Ovo je Petar. On je naš kuvar.', ru: 'Это Петар. Он наш повар.' },
      { who: 'Petar', sr: 'Dobar dan! Dobro došli!', ru: 'Добрый день! Добро пожаловать!' },
      { who: 'Ivan', sr: 'Hvala! Restoran je mali, ali lep.', ru: 'Спасибо! Ресторан маленький, но красивый.' }
    ]
  },
  grammar: [
    {
      title: 'Три рода',
      html: '<p>У каждого существительного в сербском есть род. Его почти всегда видно по последней букве:</p>' +
        '<table><tr><th>Род</th><th>Окончание</th><th>Примеры</th></tr>' +
        '<tr><td><b>мужской</b></td><td>согласная</td><td>restoran, konobar, šef, nož</td></tr>' +
        '<tr><td><b>женский</b></td><td>-a</td><td>kafa, plata, kuhinja, smena</td></tr>' +
        '<tr><td><b>средний</b></td><td>-o, -e</td><td>pivo, mleko, mesto, ulje</td></tr></table>' +
        '<div class="note"><b>Исключения, которые нужно просто запомнить:</b> <i>gazda</i> (хозяин) и <i>kolega</i> (коллега) оканчиваются на -a, но это <b>мужчины</b>. <i>posao</i> (работа) и <i>sto</i> (стол) оканчиваются на -o, но тоже <b>мужского рода</b>.</div>'
    },
    {
      title: 'Множественное число',
      html: '<table><tr><th>Род</th><th>Было → стало</th><th>Примеры</th></tr>' +
        '<tr><td>мужской</td><td>+ <b>-i</b></td><td>konobar → konobari, restoran → restorani</td></tr>' +
        '<tr><td>женский</td><td>-a → <b>-e</b></td><td>kafa → kafe, plata → plate, kuhinja → kuhinje</td></tr>' +
        '<tr><td>средний</td><td>-o / -e → <b>-a</b></td><td>pivo → piva, mleko → mleka, mesto → mesta</td></tr></table>' +
        '<div class="note">Несколько слов меняются особо, их стоит запомнить как есть: <i>radnik → radnici</i> (k → c), <i>šef → šefovi</i>, <i>posao → poslovi</i>.</div>'
    },
    {
      title: 'Ovo je… / Ovo su…',
      html: '<p><b>Ovo je</b> + одно (это…), <b>Ovo su</b> + много (это…).</p>' +
        '<p><i>Ovo je kuhinja. Ovo su kuhinje. Ovo je moj šef. Ovo su moje kolege.</i></p>'
    },
    {
      title: 'Мой, наш, большой: слово подстраивается под род',
      html: '<table><tr><th></th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th></tr>' +
        '<tr><td>мой</td><td><b>moj</b> šef</td><td><b>moja</b> kuhinja</td><td><b>moje</b> mesto</td></tr>' +
        '<tr><td>наш</td><td><b>naš</b> restoran</td><td><b>naša</b> smena</td><td><b>naše</b> pivo</td></tr>' +
        '<tr><td>ваш</td><td><b>vaš</b> šef</td><td><b>vaša</b> plata</td><td><b>vaše</b> mesto</td></tr>' +
        '<tr><td>новый</td><td><b>novi</b> radnik</td><td><b>nova</b> radnica</td><td><b>novo</b> mesto</td></tr>' +
        '<tr><td>большой</td><td><b>veliki</b> restoran</td><td><b>velika</b> kuhinja</td><td><b>veliko</b> gradilište</td></tr></table>' +
        '<div class="tip">Ориентир: у мужского слова «moj / novi», у женского «moja / nova», у среднего «moje / novo». Так же меняются <i>mali / mala / malo</i> и <i>stari / stara / staro</i>.</div>'
    }
  ],
  phrases: [
    { sr: 'Ovo je moj šef', ru: 'Это мой начальник', pron: 'ово е мой шеф' },
    { sr: 'Ovo je moja koleginica', ru: 'Это моя коллега (женщина)', pron: 'ово е моя колегиница' },
    { sr: 'Ovo su moje kolege', ru: 'Это мои коллеги', pron: 'ово су мойе колеге' },
    { sr: 'Ovo je naš restoran', ru: 'Это наш ресторан', pron: 'ово е наш ресторан' },
    { sr: 'Dobro došli!', ru: 'Добро пожаловать!', pron: 'добро дошли' },
    { sr: 'Moje ime je Ivan', ru: 'Меня зовут Иван', pron: 'мойе име е иван' },
    { sr: 'Moje prezime je Petrov', ru: 'Моя фамилия Петров', pron: 'мойе прэзиме е петров' },
    { sr: 'Ja sam radnik', ru: 'Я работник', pron: 'я сам радник' },
    { sr: 'Ja sam radnica', ru: 'Я работница', pron: 'я сам радница' },
    { sr: 'U redu', ru: 'Хорошо, в порядке, ладно', pron: 'у реду' },
    { sr: 'Nema problema', ru: 'Нет проблем', pron: 'нема проблема' },
    { sr: 'Ovo je moj broj telefona', ru: 'Это мой номер телефона', pron: 'ово е мой брой телефона' }
  ],
  vocab: [
    { sr: 'sto', ru: 'стол (м.р.)', ex: 'Sto je veliki.', exRu: 'Стол большой.' },
    { sr: 'stolica', ru: 'стул (ж.р.)', ex: 'Stolica je nova.', exRu: 'Стул новый.' },
    { sr: 'tanjir', ru: 'тарелка (м.р.)', ex: 'Tanjir je tamo.', exRu: 'Тарелка там.' },
    { sr: 'čaša', ru: 'стакан, бокал (ж.р.)', ex: 'Čaša je mala.', exRu: 'Стакан маленький.' },
    { sr: 'nož', ru: 'нож (м.р.)', ex: 'Ovo je moj nož.', exRu: 'Это мой нож.' },
    { sr: 'kašika', ru: 'ложка (ж.р.)', ex: 'Ovo je moja kašika.', exRu: 'Это моя ложка.' },
    { sr: 'viljuška', ru: 'вилка (ж.р.)', ex: 'Viljuška je ovde.', exRu: 'Вилка здесь.' },
    { sr: 'kasa', ru: 'касса (ж.р.)', ex: 'Kasa je tamo.', exRu: 'Касса там.' },
    { sr: 'smena', ru: 'смена (ж.р.)', ex: 'Ovo je moja smena.', exRu: 'Это моя смена.' },
    { sr: 'soba', ru: 'комната, номер (ж.р.)', ex: 'Soba je velika.', exRu: 'Комната большая.' },
    { sr: 'hotel', ru: 'отель (м.р.)', ex: 'Ovo je naš hotel.', exRu: 'Это наш отель.' },
    { sr: 'prodavnica', ru: 'магазин (ж.р.)', ex: 'Prodavnica je mala.', exRu: 'Магазин маленький.' },
    { sr: 'mašina', ru: 'машина, станок (ж.р.)', ex: 'Mašina je nova.', exRu: 'Станок новый.' },
    { sr: 'alat', ru: 'инструмент (м.р.)', ex: 'Ovo je moj alat.', exRu: 'Это мой инструмент.' },
    { sr: 'gradilište', ru: 'стройка (ср.р.)', ex: 'Gradilište je veliko.', exRu: 'Стройка большая.' },
    { sr: 'mesto', ru: 'место (ср.р.)', ex: 'Ovo je moje mesto.', exRu: 'Это моё место.' },
    { sr: 'vino', ru: 'вино (ср.р.)', ex: 'Vino je tamo.', exRu: 'Вино там.' },
    { sr: 'jaje', ru: 'яйцо (ср.р.)', ex: 'Jaje je staro.', exRu: 'Яйцо старое.' },
    { sr: 'ulje', ru: 'масло растительное (ср.р.)', ex: 'Ulje je ovde.', exRu: 'Масло здесь.' },
    { sr: 'veliki / velika / veliko', ru: 'большой', ex: 'Ovo je veliki restoran.', exRu: 'Это большой ресторан.' },
    { sr: 'mali / mala / malo', ru: 'маленький', ex: 'Ovo je mala soba.', exRu: 'Это маленькая комната.' },
    { sr: 'novi / nova / novo', ru: 'новый', ex: 'Ovo je novi radnik.', exRu: 'Это новый работник.' },
    { sr: 'stari / stara / staro', ru: 'старый', ex: 'Ovo je stara mašina.', exRu: 'Это старый станок.' },
    { sr: 'moj / moja / moje', ru: 'мой / моя / моё', ex: 'Ovo je moj šef.', exRu: 'Это мой начальник.' },
    { sr: 'naš / naša / naše', ru: 'наш / наша / наше', ex: 'Ovo je naša kuhinja.', exRu: 'Это наша кухня.' },
    { sr: 'vaš / vaša / vaše', ru: 'ваш / ваша / ваше', ex: 'Ovo je vaša smena.', exRu: 'Это ваша смена.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Какого рода слово <b>plata</b> (зарплата)?',
      options: [
        { t: 'Женский', ok: true, why: 'Верно. Окончание -a обычно означает женский род: <i>kafa, plata, kuhinja</i>.' },
        { t: 'Мужской', ok: false, why: 'Мужской род — это слова на согласную (<i>restoran, šef</i>), а plata оканчивается на -a.' },
        { t: 'Средний', ok: false, why: 'Средний род оканчивается на -o или -e (<i>pivo, mesto</i>).' }
      ],
      rule: 'Мужской — согласная, женский — -a, средний — -o / -e.'
    },
    {
      type: 'choice', q: 'Какого рода слово <b>restoran</b>?',
      options: [
        { t: 'Мужской', ok: true, why: 'Верно. Слова на согласную — мужского рода.' },
        { t: 'Женский', ok: false, why: 'Женский род оканчивается на -a.' },
        { t: 'Средний', ok: false, why: 'Средний род оканчивается на -o или -e.' }
      ],
      rule: 'Мужской — согласная, женский — -a, средний — -o / -e.'
    },
    {
      type: 'choice', q: 'Какого рода слово <b>pivo</b> (пиво)?',
      options: [
        { t: 'Средний', ok: true, why: 'Верно. Окончание -o: <i>pivo, mleko, vino</i>.' },
        { t: 'Мужской', ok: false, why: 'Мужской род — слова на согласную. (Исключения <i>posao</i> и <i>sto</i> только запомнить.)' },
        { t: 'Женский', ok: false, why: 'Женский род оканчивается на -a.' }
      ],
      rule: 'Мужской — согласная, женский — -a, средний — -o / -e.'
    },
    {
      type: 'tf', q: 'Слово <b>gazda</b> (хозяин) — женского рода, потому что оканчивается на -a.',
      answer: false,
      why: 'Это исключение: <i>gazda</i> и <i>kolega</i> оканчиваются на -a, но обозначают мужчин и относятся к мужскому роду. Поэтому: <i>moj gazda</i>, а не «moja gazda».',
      rule: 'Исключения: gazda, kolega (м.р.), posao, sto (м.р.).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Ovo je ___ kuhinja.</b> (Это моя кухня.)',
      options: [
        { t: 'moja', ok: true, why: 'Верно. Kuhinja — женский род, значит «moja».' },
        { t: 'moj', ok: false, why: '«moj» — для мужского рода (moj šef).' },
        { t: 'moje', ok: false, why: '«moje» — для среднего рода (moje mesto).' }
      ],
      rule: 'moj (м.р.), moja (ж.р.), moje (ср.р.).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Ovo je ___ pivo.</b> (Это наше пиво.)',
      options: [
        { t: 'naše', ok: true, why: 'Верно. Pivo — средний род, поэтому «naše».' },
        { t: 'naš', ok: false, why: '«naš» — для мужского рода (naš restoran).' },
        { t: 'naša', ok: false, why: '«naša» — для женского рода (naša smena).' }
      ],
      rule: 'naš (м.р.), naša (ж.р.), naše (ср.р.).'
    },
    {
      type: 'choice', q: 'Множественное число от <b>konobar</b> (официант):',
      options: [
        { t: 'konobari', ok: true, why: 'Верно. Мужской род: добавляем -i.' },
        { t: 'konobare', ok: false, why: 'Окончание -e бывает у женского рода (<i>kafe</i>), но не у мужского.' },
        { t: 'konobara', ok: false, why: 'Окончание -a бывает у среднего рода во мн. ч. (<i>piva</i>), а у мужского — -i.' }
      ],
      rule: 'м.р. +i; ж.р. -a → -e; ср.р. -o/-e → -a.'
    },
    {
      type: 'choice', q: 'Множественное число от <b>kafa</b> (кофе, чашка):',
      options: [
        { t: 'kafe', ok: true, why: 'Верно. Женский род: -a меняется на -e.' },
        { t: 'kafi', ok: false, why: 'Окончание -i у мужского рода (<i>konobari</i>).' },
        { t: 'kafa', ok: false, why: 'Форма не изменилась, значит, это ед. число.' }
      ],
      rule: 'м.р. +i; ж.р. -a → -e; ср.р. -o/-e → -a.'
    },
    {
      type: 'choice', q: 'Множественное число от <b>pivo</b> (пиво):',
      options: [
        { t: 'piva', ok: true, why: 'Верно. Средний род: -o меняется на -a.' },
        { t: 'pive', ok: false, why: 'Окончание -e бывает у женского рода (<i>kafe</i>).' },
        { t: 'pivi', ok: false, why: 'Окончание -i у мужского рода (<i>konobari</i>).' }
      ],
      rule: 'м.р. +i; ж.р. -a → -e; ср.р. -o/-e → -a.'
    },
    {
      type: 'order', q: 'Составьте предложение: <b>«Это моя коллега»</b> (женщина)',
      words: ['Ovo', 'je', 'moja', 'koleginica'], extra: ['moj', 'moje'],
      why: 'Koleginica — женский род, поэтому «moja». «moj» подходит для мужского рода, «moje» — для среднего.',
      rule: 'moj (м.р.), moja (ж.р.), moje (ср.р.).'
    }
  ]
};

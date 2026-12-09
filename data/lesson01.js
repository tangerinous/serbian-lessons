window.LESSONS[1] = {
  title: 'Знакомство и приветствия',
  goals: [
    'Представиться и спросить, как зовут человека',
    'Знать личные местоимения и глагол <b>biti</b> (быть) в настоящем времени',
    'Различать «ты» (ti) и «вы» (vi) в общении с коллегами и начальником',
    'Сказать, откуда вы и кем работаете'
  ],
  dialog: {
    title: 'Новый работник в ресторане',
    lines: [
      { who: 'Marko', sr: 'Dobar dan! Ja sam Marko. Ja sam menadžer.', ru: 'Добрый день! Я Марко. Я менеджер.' },
      { who: 'Ivan', sr: 'Dobar dan! Ja sam Ivan. Drago mi je.', ru: 'Добрый день! Я Иван. Приятно познакомиться.' },
      { who: 'Marko', sr: 'Drago mi je. Odakle ste?', ru: 'Мне тоже приятно. Откуда вы?' },
      { who: 'Ivan', sr: 'Ja sam iz Rusije. A vi?', ru: 'Я из России. А вы?' },
      { who: 'Marko', sr: 'Ja sam iz Beograda. Vi ste novi radnik?', ru: 'Я из Белграда. Вы новый работник?' },
      { who: 'Ivan', sr: 'Da, ja sam novi radnik. Gde je kuhinja?', ru: 'Да, я новый работник. Где кухня?' },
      { who: 'Marko', sr: 'Kuhinja je tamo.', ru: 'Кухня там.' },
      { who: 'Ivan', sr: 'Hvala!', ru: 'Спасибо!' },
      { who: 'Marko', sr: 'Nema na čemu.', ru: 'Не за что.' }
    ]
  },
  grammar: [
    {
      title: 'Личные местоимения',
      html: '<table><tr><th>ед. число</th><th></th><th>мн. число</th><th></th></tr>' +
        '<tr><td><b>ja</b></td><td>я</td><td><b>mi</b></td><td>мы</td></tr>' +
        '<tr><td><b>ti</b></td><td>ты</td><td><b>vi</b></td><td>вы</td></tr>' +
        '<tr><td><b>on / ona / ono</b></td><td>он / она / оно</td><td><b>oni</b></td><td>они</td></tr></table>' +
        '<div class="tip"><b>Ti или vi?</b> «Ti» говорят друзьям и коллегам вашего уровня, часто сразу же. «Vi» говорят начальнику, владельцу, клиенту, пожилому человеку и любому незнакомому. На работе сначала всегда выбирайте <b>vi</b>, и вас никто не осудит. Переходят на «ti» по предложению старшего.</div>'
    },
    {
      title: 'Глагол <i>biti</i> (быть)',
      html: '<table><tr><th>Лицо</th><th>Форма</th><th>Пример</th></tr>' +
        '<tr><td>ja</td><td><b>sam</b></td><td>Ja sam Ivan.</td></tr>' +
        '<tr><td>ti</td><td><b>si</b></td><td>Ti si kuvar.</td></tr>' +
        '<tr><td>on / ona / ono</td><td><b>je</b></td><td>Marko je menadžer.</td></tr>' +
        '<tr><td>mi</td><td><b>smo</b></td><td>Mi smo kolege.</td></tr>' +
        '<tr><td>vi</td><td><b>ste</b></td><td>Vi ste šef.</td></tr>' +
        '<tr><td>oni</td><td><b>su</b></td><td>Oni su konobari.</td></tr></table>' +
        '<p>В русском «я повар» говорят без глагола. В сербском <b>глагол обязателен</b>: <i>Ja sam kuvar</i> («я есть повар»).</p>'
    },
    {
      title: 'Отрицание: <i>nisam, nisi, nije…</i>',
      html: '<p>К глаголу <b>biti</b> «не» приклеивается спереди: <b>ni</b>- + форма.</p>' +
        '<table><tr><th>ja</th><th>ti</th><th>on/ona</th><th>mi</th><th>vi</th><th>oni</th></tr>' +
        '<tr><td><b>nisam</b></td><td><b>nisi</b></td><td><b>nije</b></td><td><b>nismo</b></td><td><b>niste</b></td><td><b>nisu</b></td></tr></table>' +
        '<p>Пример: <i>Ja nisam konobar. Ja sam kuvar.</i></p>'
    },
    {
      title: 'Профессия: мужчина и женщина',
      html: '<p>Название профессии часто меняется по роду (подробнее про род будет в уроке 2):</p>' +
        '<table><tr><th>Он</th><th>Она</th></tr>' +
        '<tr><td>konobar</td><td>konobarica</td></tr>' +
        '<tr><td>kuvar</td><td>kuvarica</td></tr>' +
        '<tr><td>radnik</td><td>radnica</td></tr>' +
        '<tr><td>kolega</td><td>koleginica</td></tr></table>' +
        '<div class="note">Не нужно запоминать «правило»: учите профессии парами, как в таблице.</div>'
    }
  ],
  phrases: [
    { sr: 'Drago mi je', ru: 'Приятно познакомиться', pron: 'драго ми е' },
    { sr: 'Kako se zovete?', ru: 'Как вас зовут?', pron: 'како се зовете' },
    { sr: 'Zovem se Ivan', ru: 'Меня зовут Иван', pron: 'зовем се иван' },
    { sr: 'Odakle ste?', ru: 'Откуда вы?', pron: 'одакле сте' },
    { sr: 'Ja sam iz Rusije', ru: 'Я из России', pron: 'йа сам из русийе' },
    { sr: 'Kako ste?', ru: 'Как поживаете?', pron: 'како сте' },
    { sr: 'Dobro sam, hvala. A vi?', ru: 'Хорошо, спасибо. А вы?', pron: 'добро сам хвала а ви' },
    { sr: 'Nema na čemu', ru: 'Не за что', pron: 'нема на чему' },
    { sr: 'Izvinite, ne razumem', ru: 'Извините, я не понимаю', pron: 'извините не разумем' },
    { sr: 'Možete li da ponovite?', ru: 'Можете повторить?', pron: 'можете ли да поновите' },
    { sr: 'Govorim malo srpski', ru: 'Я немного говорю по-сербски', pron: 'говорим мало српски' },
    { sr: 'Ja sam novi radnik', ru: 'Я новый работник', pron: 'йа сам нови радник' },
    { sr: 'Gde je kuhinja?', ru: 'Где кухня?', pron: 'где е кухиня' }
  ],
  vocab: [
    { sr: 'ime', ru: 'имя', ex: 'Moje ime je Ivan.', exRu: 'Меня зовут Иван.' },
    { sr: 'prezime', ru: 'фамилия', ex: 'Kako je vaše prezime?', exRu: 'Какая у вас фамилия?' },
    { sr: 'radnik / radnica', ru: 'работник / работница', ex: 'Ja sam novi radnik.', exRu: 'Я новый работник.' },
    { sr: 'konobar / konobarica', ru: 'официант / официантка', ex: 'Ona je konobarica.', exRu: 'Она официантка.' },
    { sr: 'kuvar / kuvarica', ru: 'повар', ex: 'On je kuvar.', exRu: 'Он повар.' },
    { sr: 'menadžer', ru: 'менеджер', ex: 'Marko je menadžer.', exRu: 'Марко менеджер.' },
    { sr: 'šef', ru: 'начальник', ex: 'Šef je u kuhinji.', exRu: 'Шеф на кухне.' },
    { sr: 'gazda', ru: 'хозяин, владелец', ex: 'Gazda je tamo.', exRu: 'Владелец там.' },
    { sr: 'kolega / koleginica', ru: 'коллега', ex: 'Mi smo kolege.', exRu: 'Мы коллеги.' },
    { sr: 'restoran', ru: 'ресторан', ex: 'Restoran je lep.', exRu: 'Ресторан красивый.' },
    { sr: 'kuhinja', ru: 'кухня', ex: 'Kuhinja je tamo.', exRu: 'Кухня там.' },
    { sr: 'posao', ru: 'работа', ex: 'Ovo je moj posao.', exRu: 'Это моя работа.' },
    { sr: 'novi / nova', ru: 'новый / новая', ex: 'Ona je nova radnica.', exRu: 'Она новая работница.' },
    { sr: 'ovde', ru: 'здесь', ex: 'Ja sam ovde.', exRu: 'Я здесь.' },
    { sr: 'tamo', ru: 'там', ex: 'Šef je tamo.', exRu: 'Шеф там.' },
    { sr: 'gde', ru: 'где', ex: 'Gde je Marko?', exRu: 'Где Марко?' },
    { sr: 'iz', ru: 'из', ex: 'Ja sam iz Rusije.', exRu: 'Я из России.' },
    { sr: 'Srbija', ru: 'Сербия', ex: 'Ja sam u Srbiji.', exRu: 'Я в Сербии.' },
    { sr: 'Beograd', ru: 'Белград', ex: 'Marko je iz Beograda.', exRu: 'Марко из Белграда.' },
    { sr: 'Novi Sad', ru: 'Нови-Сад', ex: 'Novi Sad je lep grad.', exRu: 'Нови-Сад красивый город.' },
    { sr: 'Rusija', ru: 'Россия', ex: 'Ja sam iz Rusije.', exRu: 'Я из России.' },
    { sr: 'Ukrajina', ru: 'Украина', ex: 'Ona je iz Ukrajine.', exRu: 'Она из Украины.' },
    { sr: 'Belorusija', ru: 'Беларусь', ex: 'On je iz Belorusije.', exRu: 'Он из Беларуси.' },
    { sr: 'dobro', ru: 'хорошо', ex: 'Dobro sam.', exRu: 'Я в порядке.' },
    { sr: 'loše', ru: 'плохо', ex: 'Nije loše.', exRu: 'Неплохо.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ Ivan.</b>',
      options: [
        { t: 'sam', ok: true, why: 'Верно. С «ja» всегда <b>sam</b>.' },
        { t: 'si', ok: false, why: '<b>si</b> — форма для «ti» (ты).' },
        { t: 'je', ok: false, why: '<b>je</b> — форма для «on / ona / ono».' },
        { t: 'smo', ok: false, why: '<b>smo</b> — форма для «mi» (мы).' }
      ],
      rule: 'ja sam, ti si, on/ona je, mi smo, vi ste, oni su.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ti ___ novi radnik.</b>',
      options: [
        { t: 'si', ok: true, why: 'Верно. С «ti» — <b>si</b>.' },
        { t: 'sam', ok: false, why: '<b>sam</b> — только для «ja».' },
        { t: 'ste', ok: false, why: '<b>ste</b> — для «vi» (вы).' },
        { t: 'su', ok: false, why: '<b>su</b> — для «oni» (они).' }
      ],
      rule: 'ja sam, ti si, on/ona je, mi smo, vi ste, oni su.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Marko ___ menadžer.</b>',
      options: [
        { t: 'je', ok: true, why: 'Верно. Marko = «on», значит <b>je</b>.' },
        { t: 'su', ok: false, why: '<b>su</b> — для множественного числа (они). Marko — один человек.' },
        { t: 'si', ok: false, why: '<b>si</b> — только для «ti».' },
        { t: 'ste', ok: false, why: '<b>ste</b> — для «vi».' }
      ],
      rule: 'Одно лицо в 3-м лице (он/она/оно, имя) — всегда <b>je</b>.'
    },
    {
      type: 'choice', q: 'Вы говорите с начальником. Как правильно спросить: «Вы новый работник?»',
      options: [
        { t: 'Vi ste novi radnik?', ok: true, why: 'Верно. Начальнику говорим «vi», а к «vi» относится <b>ste</b>.' },
        { t: 'Ti si novi radnik?', ok: false, why: 'Грамматически верно, но «ti» начальнику звучит грубо. Нужно «vi».' },
        { t: 'Vi si novi radnik?', ok: false, why: 'Ошибка: «si» идёт только с «ti», а с «vi» — <b>ste</b>.' },
        { t: 'Vi je novi radnik?', ok: false, why: 'Ошибка: <b>je</b> — форма для «он/она», а не для «vi».' }
      ],
      rule: 'vi + ste. «Vi» — для начальника, клиента и незнакомых.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Vi ___ šef?</b> (Вы — начальник?)',
      options: [
        { t: 'ste', ok: true, why: 'Верно. «Vi ste».' },
        { t: 'smo', ok: false, why: '<b>smo</b> — только с «mi» (мы).' },
        { t: 'sam', ok: false, why: '<b>sam</b> — только с «ja».' },
        { t: 'je', ok: false, why: '<b>je</b> — с «on / ona / ono».' }
      ],
      rule: 'ja sam, ti si, on/ona je, mi smo, vi ste, oni su.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Oni ___ konobari.</b>',
      options: [
        { t: 'su', ok: true, why: 'Верно. С «oni» — <b>su</b>.' },
        { t: 'je', ok: false, why: '<b>je</b> — для одного человека.' },
        { t: 'smo', ok: false, why: '<b>smo</b> — это «мы».' },
        { t: 'ste', ok: false, why: '<b>ste</b> — это «вы».' }
      ],
      rule: 'oni su.'
    },
    {
      type: 'choice', q: 'Как сказать: «Я не повар»?',
      options: [
        { t: 'Ja nisam kuvar.', ok: true, why: 'Верно. <b>ni</b>- + <b>sam</b> = <b>nisam</b>.' },
        { t: 'Ja ne sam kuvar.', ok: false, why: 'С глаголом «biti» «ne» не отделяется, получается одно слово: <b>nisam</b>.' },
        { t: 'Ja nije kuvar.', ok: false, why: '<b>nije</b> — отрицание для «on/ona», а для «ja» нужно <b>nisam</b>.' },
        { t: 'Ja nisi kuvar.', ok: false, why: '<b>nisi</b> — отрицание для «ti».' }
      ],
      rule: 'nisam, nisi, nije, nismo, niste, nisu.'
    },
    {
      type: 'choice', q: 'Вы впервые встретили владельца ресторана. Как лучше поздороваться?',
      options: [
        { t: 'Dobar dan, drago mi je.', ok: true, why: 'Верно. Нейтрально, вежливо и подходит для первой встречи.' },
        { t: 'Ćao, šta ima?', ok: false, why: 'Слишком по-свойски: так говорят друзьям, а не владельцу.' },
        { t: 'Zdravo, ti si gazda?', ok: false, why: 'Здесь сразу две проблемы: слишком фамильярно и «ti» вместо «vi».' },
        { t: 'Hvala, doviđenja.', ok: false, why: 'Это «спасибо, до свидания». Так прощаются, а не знакомятся.' }
      ],
      rule: 'С начальником и незнакомыми: «Dobar dan» и «vi».'
    },
    {
      type: 'tf', q: 'Форма <b>je</b> подходит и для «on», и для «ona», и для «ono».',
      answer: true,
      why: 'Да. В 3-м лице единственного числа форма одна: <i>On je…, Ona je…, Ono je…</i>. Меняются только имя и род слов вокруг.',
      rule: 'on/ona/ono je.'
    },
    {
      type: 'order', q: 'Составьте предложение: <b>«Мы коллеги»</b>',
      words: ['Mi', 'smo', 'kolege'], extra: ['je', 'su'],
      why: 'Mi (мы) + <b>smo</b> (форма biti для «mi») + kolege (коллеги). Лишние слова <i>je</i> и <i>su</i> — это формы для «он» и «они».',
      rule: 'mi smo.'
    }
  ]
};

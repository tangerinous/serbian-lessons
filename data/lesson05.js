window.LESSONS[5] = {
  title: 'Мне нужно, я хочу, у меня есть',
  goals: [
    'Сказать, что у вас есть, чего хотите и что вам нужно',
    'Изменять слово после глагола (<b>винительный падеж</b>): kafa → kafu',
    'Уметь вежливо заказать и попросить: <b>Želim… / Treba mi…</b>',
    'Сказать «нет»: <b>neću, nemam</b>'
  ],
  dialog: {
    title: 'Поиск работы: разговор с менеджером',
    lines: [
      { who: 'Ivan', sr: 'Dobar dan. Tražim posao. Imate li posla?', ru: 'Добрый день. Я ищу работу. У вас есть работа?' },
      { who: 'Marko', sr: 'Imamo. Imate li iskustva?', ru: 'Есть. У вас есть опыт?' },
      { who: 'Ivan', sr: 'Da, imam iskustva. Radim kao kuvar.', ru: 'Да, у меня есть опыт. Я работаю поваром.' },
      { who: 'Marko', sr: 'Imate li radnu dozvolu?', ru: 'У вас есть разрешение на работу?' },
      { who: 'Ivan', sr: 'Imam radnu dozvolu.', ru: 'У меня есть разрешение на работу.' },
      { who: 'Marko', sr: 'Odlično. Treba nam kuvar.', ru: 'Отлично. Нам нужен повар.' },
      { who: 'Ivan', sr: 'Hvala! Hoću da radim ovde.', ru: 'Спасибо! Я хочу работать здесь.' }
    ]
  },
  grammar: [
    {
      title: 'Объект после глагола: винительный падеж',
      html: '<p>Когда после глагола идёт предмет («у меня есть <b>кофе</b>», «я вижу <b>кухню</b>»), слово женского рода меняет окончание: <b>-a → -u</b>. Остальные, как правило, <b>не меняются</b>.</p>' +
        '<table><tr><th>Род</th><th>Что происходит</th><th>Пример</th></tr>' +
        '<tr><td>женский</td><td><b>-a → -u</b></td><td>Imam kafu. Vidim kuhinju. Imam platu.</td></tr>' +
        '<tr><td>мужской (предмет)</td><td>без изменений</td><td>Vidim restoran. Imam alat.</td></tr>' +
        '<tr><td>средний</td><td>без изменений</td><td>Imam pivo. Vidim gradilište.</td></tr></table>' +
        '<div class="note">Люди и животные мужского рода: добавляется <b>-a</b>: <i>Vidim šefa. Čekam konobara.</i> Слова <i>kolega</i> и <i>gazda</i> меняются как женские: <i>kolegu, gazdu</i>.</div>'
    },
    {
      title: 'Хочу: hteti и želeti',
      html: '<table><tr><th>ja</th><th>ti</th><th>on/ona</th><th>mi</th><th>vi</th><th>oni</th></tr>' +
        '<tr><td><b>hoću</b></td><td><b>hoćeš</b></td><td><b>hoće</b></td><td><b>hoćemo</b></td><td><b>hoćete</b></td><td><b>hoće</b></td></tr></table>' +
        '<p>Отрицание склеивается с глаголом: <b>neću, nećeš, neće, nećemo, nećete, neće</b>.</p>' +
        '<p><b>Hoću</b> звучит прямо, почти требовательно. Для заказа и просьб удобнее вежливое <b>želim</b> (я желаю): <i>Želim kafu, molim.</i></p>' +
        '<p>С глаголом: <i>Hoću da radim. Želim da radim.</i> («да» + настоящее время).</p>'
    },
    {
      title: 'Мне нужно: treba mi',
      html: '<p>Конструкция «<b>мне</b> нужно <b>что-то</b>»: <b>treba</b> + кому + что. «Кому» — короткое слово, «что» — без изменений:</p>' +
        '<table><tr><th>Кому</th><th>Слово</th></tr>' +
        '<tr><td>мне</td><td><b>mi</b></td></tr>' +
        '<tr><td>тебе</td><td><b>ti</b></td></tr>' +
        '<tr><td>ему / ей</td><td><b>mu</b> / <b>joj</b></td></tr>' +
        '<tr><td>нам</td><td><b>nam</b></td></tr>' +
        '<tr><td>вам</td><td><b>vam</b></td></tr>' +
        '<tr><td>им</td><td><b>im</b></td></tr></table>' +
        '<p><i>Treba mi posao. Treba mi radna dozvola. Treba nam kuvar. Treba vam pomoć?</i></p>' +
        '<p>Если нужно несколько предметов, <b>treba → trebaju</b>: <i>Trebaju mi rukavice.</i></p>'
    },
    {
      title: 'Нет чего-то: nemam + …',
      html: '<p>После <b>nemam / nema</b> слово принимает другую форму. Не нужно разбирать правило, запомните готовые формы:</p>' +
        '<table><tr><th>Есть</th><th>Нет</th></tr>' +
        '<tr><td>posao</td><td>nemam <b>posla</b></td></tr>' +
        '<tr><td>vreme</td><td>nemam <b>vremena</b></td></tr>' +
        '<tr><td>iskustvo</td><td>nemam <b>iskustva</b></td></tr>' +
        '<tr><td>problem</td><td>nemam <b>problema</b></td></tr>' +
        '<tr><td>dozvola</td><td>nemam <b>dozvole</b></td></tr></table>' +
        '<p>Ориентир: мужской и средний род получают <b>-a</b>, женский меняет <b>-a → -e</b>.</p>'
    }
  ],
  phrases: [
    { sr: 'Želim kafu, molim', ru: 'Я хочу кофе, пожалуйста', pron: 'желим кафу молим' },
    { sr: 'Tražim posao', ru: 'Я ищу работу', pron: 'тражим посао' },
    { sr: 'Imate li posla?', ru: 'У вас есть работа?', pron: 'имате ли посла' },
    { sr: 'Imam iskustva', ru: 'У меня есть опыт', pron: 'имам искуства' },
    { sr: 'Nemam iskustva', ru: 'У меня нет опыта', pron: 'немам искуства' },
    { sr: 'Imam radnu dozvolu', ru: 'У меня есть разрешение на работу', pron: 'имам радну дозволу' },
    { sr: 'Hoću da radim', ru: 'Я хочу работать', pron: 'хочу да радим' },
    { sr: 'Treba mi posao', ru: 'Мне нужна работа', pron: 'треба ми посао' },
    { sr: 'Treba mi pomoć', ru: 'Мне нужна помощь', pron: 'треба ми помочь' },
    { sr: 'Treba mi pauza', ru: 'Мне нужен перерыв', pron: 'треба ми пауза' },
    { sr: 'Trebaju mi rukavice', ru: 'Мне нужны перчатки', pron: 'требаю ми рукавице' },
    { sr: 'Nemam vremena', ru: 'У меня нет времени', pron: 'немам времена' },
    { sr: 'Neću', ru: 'Не хочу', pron: 'нечу' },
    { sr: 'Ne treba mi', ru: 'Мне не нужно', pron: 'не треба ми' }
  ],
  vocab: [
    { sr: 'iskustvo', ru: 'опыт', ex: 'Imam iskustvo.', exRu: 'У меня есть опыт.' },
    { sr: 'pomoć', ru: 'помощь (ж.р.)', ex: 'Treba mi pomoć.', exRu: 'Мне нужна помощь.' },
    { sr: 'pauza', ru: 'перерыв, пауза', ex: 'Imam pauzu.', exRu: 'У меня перерыв.' },
    { sr: 'rukavice', ru: 'перчатки (мн.ч.)', ex: 'Trebaju mi rukavice.', exRu: 'Мне нужны перчатки.' },
    { sr: 'kaciga', ru: 'каска', ex: 'Treba mi kaciga.', exRu: 'Мне нужна каска.' },
    { sr: 'uniforma', ru: 'форма (одежда)', ex: 'Imam uniformu.', exRu: 'У меня есть форма.' },
    { sr: 'ključ', ru: 'ключ', ex: 'Imam ključ.', exRu: 'У меня есть ключ.' },
    { sr: 'telefon', ru: 'телефон', ex: 'Imam telefon.', exRu: 'У меня есть телефон.' },
    { sr: 'broj', ru: 'номер, число', ex: 'Imam vaš broj.', exRu: 'У меня есть ваш номер.' },
    { sr: 'adresa', ru: 'адрес', ex: 'Imam adresu.', exRu: 'У меня есть адрес.' },
    { sr: 'dokument', ru: 'документ', ex: 'Imam dokument.', exRu: 'У меня есть документ.' },
    { sr: 'pasoš', ru: 'загранпаспорт', ex: 'Imam pasoš.', exRu: 'У меня есть паспорт.' },
    { sr: 'radna dozvola', ru: 'разрешение на работу', ex: 'Imam radnu dozvolu.', exRu: 'У меня есть разрешение на работу.' },
    { sr: 'boravak', ru: 'пребывание, ВНЖ (в разговоре)', ex: 'Imam boravak.', exRu: 'У меня есть ВНЖ.' },
    { sr: 'ugovor', ru: 'договор', ex: 'Imam ugovor.', exRu: 'У меня есть договор.' },
    { sr: 'novac', ru: 'деньги', ex: 'Treba mi novac.', exRu: 'Мне нужны деньги.' },
    { sr: 'dinar', ru: 'динар (валюта)', ex: 'Plata je u dinarima.', exRu: 'Зарплата в динарах.' },
    { sr: 'evro', ru: 'евро', ex: 'Imam evre.', exRu: 'У меня есть евро.' },
    { sr: 'vreme', ru: 'время', ex: 'Nemam vremena.', exRu: 'У меня нет времени.' },
    { sr: 'problem', ru: 'проблема', ex: 'Imam problem.', exRu: 'У меня проблема.' },
    { sr: 'pitanje', ru: 'вопрос', ex: 'Imam pitanje.', exRu: 'У меня есть вопрос.' },
    { sr: 'odgovor', ru: 'ответ', ex: 'Treba mi odgovor.', exRu: 'Мне нужен ответ.' },
    { sr: 'želeti (želim)', ru: 'желать, хотеть (вежливо)', ex: 'Želim kafu.', exRu: 'Я хочу кофе.' },
    { sr: 'hteti (hoću)', ru: 'хотеть', ex: 'Hoću da radim.', exRu: 'Я хочу работать.' },
    { sr: 'trebati (treba)', ru: 'быть нужным', ex: 'Treba mi pomoć.', exRu: 'Мне нужна помощь.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>Imam ___.</b> (У меня есть кофе.)',
      options: [
        { t: 'kafu', ok: true, why: 'Верно. «Kafa» — женский род, после глагола -a меняется на -u.' },
        { t: 'kafa', ok: false, why: 'Так слово выглядит в начале предложения (<i>Kafa je tamo</i>). После глагола нужна форма <b>kafu</b>.' },
        { t: 'kafe', ok: false, why: '<b>kafe</b> — множественное число (<i>kafe</i> = несколько кофе).' },
        { t: 'kafi', ok: false, why: 'Такой формы в сербском нет.' }
      ],
      rule: 'Женский род после глагола: -a → -u.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Vidim ___.</b> (Я вижу кухню.)',
      options: [
        { t: 'kuhinju', ok: true, why: 'Верно. Kuhinja → kuhinju.' },
        { t: 'kuhinja', ok: false, why: 'Начальная форма. После глагола нужно -u.' },
        { t: 'kuhinje', ok: false, why: 'Это множественное число (кухни) или форма после «nemam».' },
        { t: 'kuhinji', ok: false, why: 'Это форма «в кухне» (<i>u kuhinji</i>), а не объект действия.' }
      ],
      rule: 'Женский род после глагола: -a → -u.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Vidim ___.</b> (Я вижу ресторан.)',
      options: [
        { t: 'restoran', ok: true, why: 'Верно. Мужской род, предмет: слово не меняется.' },
        { t: 'restorana', ok: false, why: 'Окончание -a добавляется только к людям и животным (<i>šefa</i>), не к предметам.' },
        { t: 'restoranu', ok: false, why: '<b>restoranu</b> — это «в ресторане» (<i>u restoranu</i>).' },
        { t: 'restorane', ok: false, why: 'Такая форма не подходит здесь.' }
      ],
      rule: 'Предмет мужского рода и средний род не меняются.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ kafu.</b> (Я хочу кофе.)',
      options: [
        { t: 'hoću', ok: true, why: 'Верно. Для «ja» — <b>hoću</b>.' },
        { t: 'hoćeš', ok: false, why: '<b>hoćeš</b> — «ti».' },
        { t: 'hoće', ok: false, why: '<b>hoće</b> — «on / ona / oni».' },
        { t: 'hoćemo', ok: false, why: '<b>hoćemo</b> — «mi».' }
      ],
      rule: 'hoću, hoćeš, hoće, hoćemo, hoćete, hoće.'
    },
    {
      type: 'choice', q: 'Какая фраза лучше всего подходит для вежливого заказа в кафе?',
      options: [
        { t: 'Želim kafu, molim.', ok: true, why: 'Верно. «Želim» + «molim» звучит вежливо и нейтрально.' },
        { t: 'Hoću kafu!', ok: false, why: 'Слишком прямо, звучит как требование. Лучше «želim».' },
        { t: 'Kafa!', ok: false, why: 'Просто слово без глагола и без «molim» звучит грубо.' },
        { t: 'Imam kafu.', ok: false, why: 'Это «У меня есть кофе». Заказ так не делают.' }
      ],
      rule: 'Для просьб и заказов: Želim… + molim.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>___ mi radna dozvola.</b> (Мне нужно разрешение на работу.)',
      options: [
        { t: 'Treba', ok: true, why: 'Верно. «Dozvola» одна, поэтому <b>treba</b> (ед. число).' },
        { t: 'Trebaju', ok: false, why: '<b>trebaju</b> — когда предметов несколько.' },
        { t: 'Trebam', ok: false, why: 'Такая форма относится к другому смыслу («я нужен»).' },
        { t: 'Imam', ok: false, why: 'Imam значит «у меня есть», а нам нужно «мне нужно».' }
      ],
      rule: 'Treba mi + одно; trebaju mi + много.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>___ mi rukavice.</b> (Мне нужны перчатки.)',
      options: [
        { t: 'Trebaju', ok: true, why: 'Верно. «Rukavice» — множественное число, значит <b>trebaju</b>.' },
        { t: 'Treba', ok: false, why: '<b>treba</b> — для одного предмета.' },
        { t: 'Hoćete', ok: false, why: 'Это «вы хотите», совсем другой смысл.' },
        { t: 'Imaju', ok: false, why: '<b>imaju</b> — «они имеют», а нужно «мне нужны».' }
      ],
      rule: 'Treba mi + одно; trebaju mi + много.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Nemam ___.</b> (У меня нет времени.)',
      options: [
        { t: 'vremena', ok: true, why: 'Верно. После «nemam» слово меняется: vreme → vremena.' },
        { t: 'vreme', ok: false, why: 'Начальная форма. После «nemam» нужно vremena.' },
        { t: 'vremenu', ok: false, why: '<b>vremenu</b> — другая форма, она нужна после других слов.' },
        { t: 'vremenom', ok: false, why: '<b>vremenom</b> — это «временем» (орудие), здесь не подходит.' }
      ],
      rule: 'nemam + vremena / posla / iskustva / problema / kafe.'
    },
    {
      type: 'tf', q: 'Фраза <b>Neću kafu</b> означает «Я не хочу кофе».',
      answer: true,
      why: 'Да. «Ne» + «hoću» склеиваются в <b>neću</b> (так же, как «nemam» и «nisam»).',
      rule: 'neću, nećeš, neće, nećemo, nećete, neće.'
    },
    {
      type: 'order', q: 'Составьте предложение: <b>«Я хочу новую работу»</b> (вежливо, «posao» — мужской род)',
      words: ['Želim', 'novi', 'posao'], extra: ['novu', 'posla'],
      why: '«Posao» — мужской род, предмет, поэтому не меняется, значит и «novi» остаётся «novi». «Novu» нужен женскому роду (<i>novu kafu</i>), «posla» — это форма после «nemam».',
      rule: 'Предмет мужского рода после глагола не меняется.'
    }
  ]
};

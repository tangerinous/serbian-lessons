window.LESSONS[13] = {
  title: 'Склад и доставка',
  goals: [
    'Говорить о товаре, количестве и повреждениях',
    'Использовать порядковые числа: <b>prvi, drugi, treći</b> (этажи, смены)',
    'Спрашивать и отвечать <b>ima / nema</b> («есть / нет»)',
    'Понимать приказы на складе: <b>Istovarite, Potpišite, Pakujte</b>'
  ],
  dialog: {
    title: 'Разгрузка на складе',
    lines: [
      { who: 'Ivan', sr: 'Dobar dan! Imam isporuku za magacin.', ru: 'Добрый день! У меня доставка для склада.' },
      { who: 'Nenad', sr: 'Izvolite. Koliko paketa ima?', ru: 'Пожалуйста. Сколько посылок?' },
      { who: 'Ivan', sr: 'Ima dvadeset paketa.', ru: 'Двадцать посылок.' },
      { who: 'Nenad', sr: 'Istovarite ih na paletu, molim.', ru: 'Разгрузите их на паллету, пожалуйста.' },
      { who: 'Nenad', sr: 'Nedostaje jedan paket.', ru: 'Не хватает одной посылки.' },
      { who: 'Ivan', sr: 'Nije moguće. Brojao sam dvadeset.', ru: 'Не может быть. Я считал двадцать.' },
      { who: 'Nenad', sr: 'Dobro. Potpišite ovde, molim.', ru: 'Хорошо. Подпишите здесь, пожалуйста.' },
      { who: 'Ivan', sr: 'Hvala. Prijatan dan!', ru: 'Спасибо. Хорошего дня!' }
    ]
  },
  grammar: [
    {
      title: 'Порядковые числа',
      html: '<table><tr><th>1-й</th><th>2-й</th><th>3-й</th><th>4-й</th><th>5-й</th><th>6-й</th><th>7-й</th><th>8-й</th><th>9-й</th><th>10-й</th></tr>' +
        '<tr><td>prvi</td><td>drugi</td><td>treći</td><td>četvrti</td><td>peti</td><td>šesti</td><td>sedmi</td><td>osmi</td><td>deveti</td><td>deseti</td></tr></table>' +
        '<p>Слово меняется по роду, как «novi / nova / novo»: <i>prvi sprat</i> (м.р.), <i>prva smena</i> (ж.р.), <i>treće mesto</i> (ср.р.).</p>' +
        '<p><b>Где?</b> Для мужского и среднего рода добавляем <b>-om</b>: <i>na prvom spratu, na drugom spratu, na trećem spratu</i>.</p>' +
        '<div class="tip">Для этажей и смен этого достаточно: <i>Soba je na trećem spratu. Radim drugu smenu.</i></div>'
    },
    {
      title: 'Есть / нет: ima, nema',
      html: '<table><tr><th>Фраза</th><th>Значение</th></tr>' +
        '<tr><td><b>Ima</b> posla.</td><td>Работа есть.</td></tr>' +
        '<tr><td><b>Ima li</b> mesta?</td><td>Есть ли место?</td></tr>' +
        '<tr><td><b>Nema</b> problema.</td><td>Проблем нет.</td></tr>' +
        '<tr><td><b>Nema</b> na stanju.</td><td>Нет в наличии.</td></tr>' +
        '<tr><td><b>Ima</b> dvadeset paketa.</td><td>Есть двадцать посылок.</td></tr>' +
        '<tr><td><b>Nedostaje</b> jedan paket.</td><td>Не хватает одной посылки.</td></tr></table>' +
        '<p>После <b>ima / nema</b> слово ставится в форму «как после nemam» (урок 5): <i>posla, mesta, problema, paketa</i>.</p>'
    },
    {
      title: 'Глаголы на -ovati: pakujem',
      html: '<p>Глаголы на <b>-ovati</b> спрягаются с <b>-uj-</b>:</p>' +
        '<table><tr><th>ja</th><th>ti</th><th>on/ona</th><th>mi</th><th>vi</th><th>oni</th></tr>' +
        '<tr><td><b>pakujem</b></td><td><b>pakuješ</b></td><td><b>pakuje</b></td><td><b>pakujemo</b></td><td><b>pakujete</b></td><td><b>pakuju</b></td></tr></table>' +
        '<p>Так же: <i>kupovati → kupujem</i>, <i>skenirati → skeniram</i> (этот — на -am). Приказ на «вы»: <i>Pakujte. Istovarite. Utovarite. Potpišite.</i></p>'
    },
    {
      title: 'Вес и количество',
      html: '<p><b>kilogram</b>, <b>tona</b>, <b>komad</b> (штука), <b>paket</b>, <b>kutija</b> (коробка).</p>' +
        '<p>Как со словом «metar»: <i>dva kilograma</i> (2–4), <i>pet kilograma</i> (5+). <i>Koliko kilograma?</i> — Сколько килограммов?</p>'
    }
  ],
  phrases: [
    { sr: 'Imam isporuku', ru: 'У меня доставка', pron: 'имам испоруку' },
    { sr: 'Gde da istovarim?', ru: 'Куда мне разгрузить?', pron: 'где да истоварим' },
    { sr: 'Istovarite ovde, molim', ru: 'Разгрузите здесь, пожалуйста', pron: 'истоварите овде молим' },
    { sr: 'Koliko paketa ima?', ru: 'Сколько посылок?', pron: 'колико пакета има' },
    { sr: 'Ima dvadeset paketa', ru: 'Двадцать посылок', pron: 'има двадесет пакета' },
    { sr: 'Nedostaje jedan paket', ru: 'Не хватает одной посылки', pron: 'недостайе йедан пакет' },
    { sr: 'Paket je oštećen', ru: 'Посылка повреждена', pron: 'пакет е оштечьен' },
    { sr: 'Potpišite ovde, molim', ru: 'Подпишите здесь, пожалуйста', pron: 'потпишите овде молим' },
    { sr: 'Gde je viljuškar?', ru: 'Где погрузчик?', pron: 'где е вилюшкар' },
    { sr: 'Imate li otpremnicu?', ru: 'У вас есть накладная?', pron: 'имате ли отпремницу' },
    { sr: 'Koja je adresa?', ru: 'Какой адрес?', pron: 'коя е адреса' },
    { sr: 'Soba je na trećem spratu', ru: 'Комната на третьем этаже', pron: 'соба е на тречьем спрату' },
    { sr: 'Ima li na stanju?', ru: 'Есть в наличии?', pron: 'има ли на станьу' },
    { sr: 'Nema na stanju', ru: 'Нет в наличии', pron: 'нема на станьу' },
    { sr: 'Brojim kutije', ru: 'Я считаю коробки', pron: 'бройим кутийе' }
  ],
  vocab: [
    { sr: 'skladište', ru: 'склад (помещение)', ex: 'Skladište je veliko.', exRu: 'Склад большой.' },
    { sr: 'roba', ru: 'товар', ex: 'Roba je ovde.', exRu: 'Товар здесь.' },
    { sr: 'paket', ru: 'посылка, пакет', ex: 'Paket je težak.', exRu: 'Посылка тяжёлая.' },
    { sr: 'kutija', ru: 'коробка', ex: 'Kutija je mala.', exRu: 'Коробка маленькая.' },
    { sr: 'paleta', ru: 'паллета', ex: 'Roba je na paleti.', exRu: 'Товар на паллете.' },
    { sr: 'viljuškar', ru: 'погрузчик', ex: 'Gde je viljuškar?', exRu: 'Где погрузчик?' },
    { sr: 'kombi', ru: 'микроавтобус, фургон', ex: 'Vozim kombi.', exRu: 'Я вожу фургон.' },
    { sr: 'vozač', ru: 'водитель', ex: 'Ja sam vozač.', exRu: 'Я водитель.' },
    { sr: 'kurir', ru: 'курьер', ex: 'On je kurir.', exRu: 'Он курьер.' },
    { sr: 'isporuka', ru: 'доставка, поставка', ex: 'Imam isporuku.', exRu: 'У меня доставка.' },
    { sr: 'narudžbina', ru: 'заказ (товара)', ex: 'Imam narudžbinu.', exRu: 'У меня есть заказ.' },
    { sr: 'otpremnica', ru: 'накладная', ex: 'Treba mi otpremnica.', exRu: 'Мне нужна накладная.' },
    { sr: 'potpis', ru: 'подпись', ex: 'Treba mi potpis.', exRu: 'Мне нужна подпись.' },
    { sr: 'polica', ru: 'полка', ex: 'Roba je na polici.', exRu: 'Товар на полке.' },
    { sr: 'red', ru: 'ряд; очередь', ex: 'Paket je u redu pet.', exRu: 'Посылка в пятом ряду.' },
    { sr: 'težina', ru: 'вес', ex: 'Težina je pet kilograma.', exRu: 'Вес пять килограммов.' },
    { sr: 'kilogram', ru: 'килограмм', ex: 'Dva kilograma.', exRu: 'Два килограмма.' },
    { sr: 'tona', ru: 'тонна', ex: 'Kamion nosi pet tona.', exRu: 'Грузовик везёт пять тонн.' },
    { sr: 'komad', ru: 'штука', ex: 'Pet komada.', exRu: 'Пять штук.' },
    { sr: 'količina', ru: 'количество', ex: 'Koja je količina?', exRu: 'Какое количество?' },
    { sr: 'popis / inventura', ru: 'инвентаризация', ex: 'Danas je inventura.', exRu: 'Сегодня инвентаризация.' },
    { sr: 'na stanju', ru: 'в наличии', ex: 'Nema na stanju.', exRu: 'Нет в наличии.' },
    { sr: 'oštećen / oštećena / oštećeno', ru: 'повреждённый', ex: 'Paket je oštećen.', exRu: 'Посылка повреждена.' },
    { sr: 'nedostaje', ru: 'не хватает', ex: 'Nedostaje jedna kutija.', exRu: 'Не хватает одной коробки.' },
    { sr: 'utovariti (utovarim)', ru: 'погрузить', ex: 'Utovarite robu.', exRu: 'Погрузите товар.' },
    { sr: 'istovariti (istovarim)', ru: 'разгрузить', ex: 'Istovarite kamion.', exRu: 'Разгрузите грузовик.' },
    { sr: 'pakovati (pakujem)', ru: 'упаковывать', ex: 'Pakujem pakete.', exRu: 'Я упаковываю посылки.' },
    { sr: 'brojati (brojim)', ru: 'считать', ex: 'Brojim kutije.', exRu: 'Я считаю коробки.' },
    { sr: 'skenirati (skeniram)', ru: 'сканировать', ex: 'Skeniram paket.', exRu: 'Я сканирую посылку.' },
    { sr: 'slagati (slažem)', ru: 'складывать, укладывать', ex: 'Slažem kutije.', exRu: 'Я укладываю коробки.' },
    { sr: 'potpisati (potpišem)', ru: 'подписать', ex: 'Potpišite ovde.', exRu: 'Подпишите здесь.' },
    { sr: 'prvi / drugi / treći', ru: 'первый / второй / третий', ex: 'Na trećem spratu.', exRu: 'На третьем этаже.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>Soba je na ___ spratu.</b> (Комната на третьем этаже.)',
      options: [
        { t: 'trećem', ok: true, why: 'Верно. «Где?» + мужской род → окончание -om: na trećem spratu.' },
        { t: 'treći', ok: false, why: '<b>treći</b> — начальная форма (<i>treći sprat</i>), после «na» нужно «trećem».' },
        { t: 'treća', ok: false, why: '<b>treća</b> — женский род (<i>treća smena</i>).' },
        { t: 'tri', ok: false, why: '<b>tri</b> — «три» (количественное число).' }
      ],
      rule: 'prvi, drugi, treći…; где? м.р./ср.р. + -om.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Radim ___ smenu.</b> (Я работаю во вторую смену.)',
      options: [
        { t: 'drugu', ok: true, why: 'Верно. «Smena» — женский род, после глагола -a → -u: drugu smenu.' },
        { t: 'druga', ok: false, why: '<b>druga</b> — начальная форма (<i>druga smena je ovde</i>).' },
        { t: 'drugi', ok: false, why: '<b>drugi</b> — мужской род.' },
        { t: 'drugo', ok: false, why: '<b>drugo</b> — средний род.' }
      ],
      rule: 'Порядковое меняется по роду и падежу, как «novi / nova».'
    },
    {
      type: 'choice', q: 'Что значит вопрос <b>Ima li mesta?</b>',
      options: [
        { t: 'Есть ли место?', ok: true, why: 'Верно. «Ima li» = «есть ли», «mesta» — форма после ima.' },
        { t: 'Какое это место?', ok: false, why: '«Какое место» — «Koje je to mesto?».' },
        { t: 'У вас есть работа?', ok: false, why: '«Работа» — <i>posao</i> / <i>posla</i>.' },
        { t: 'Сколько стоит место?', ok: false, why: '«Сколько стоит» — <i>koliko košta</i>.' }
      ],
      rule: 'Ima / nema + родительный (posla, mesta, problema).'
    },
    {
      type: 'choice', q: 'Что значит <b>Nedostaje jedan paket</b>?',
      options: [
        { t: 'Не хватает одной посылки', ok: true, why: 'Верно. «Nedostaje» — не хватает.' },
        { t: 'Одна посылка лишняя', ok: false, why: 'Здесь говорится о нехватке, а не о лишнем.' },
        { t: 'Одна посылка повреждена', ok: false, why: '«Повреждена» — <i>oštećen</i>.' },
        { t: 'Одна посылка тяжёлая', ok: false, why: '«Тяжёлая» — <i>težak</i>.' }
      ],
      rule: 'nedostaje = не хватает.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ pakete.</b> (Я упаковываю посылки.)',
      options: [
        { t: 'pakujem', ok: true, why: 'Верно. Глаголы на -ovati: pakovati → pakujem.' },
        { t: 'pakovam', ok: false, why: 'Форма -am не подходит к глаголам на -ovati.' },
        { t: 'pakujam', ok: false, why: 'Окончание: -uj + -em, а не -am.' },
        { t: 'pakovim', ok: false, why: 'Основа меняется на -uj-: pakujem.' }
      ],
      rule: '-ovati → -ujem, -uješ, -uje, -ujemo, -ujete, -uju.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Pet ___.</b> (Пять килограммов.)',
      options: [
        { t: 'kilograma', ok: true, why: 'Верно. После 5 и больше — «kilograma».' },
        { t: 'kilogram', ok: false, why: '<b>kilogram</b> — один килограмм.' },
        { t: 'kilograme', ok: false, why: 'Такой формы для килограмма не используется.' },
        { t: 'kilogrami', ok: false, why: 'Такой формы нет.' }
      ],
      rule: 'dva kilograma (2–4), pet kilograma (5+).'
    },
    {
      type: 'choice', q: 'Что значит <b>Gde da istovarim?</b>',
      options: [
        { t: 'Куда мне разгрузить?', ok: true, why: 'Верно. «Gde da» + настоящее время = «где / куда мне…».' },
        { t: 'Где погрузчик?', ok: false, why: 'Погрузчик — <i>viljuškar</i>.' },
        { t: 'Когда разгружать?', ok: false, why: '«Когда» — <i>kada</i>.' },
        { t: 'Кто разгружает?', ok: false, why: '«Кто» — <i>ko</i>.' }
      ],
      rule: 'Gde da + настоящее время = где / куда мне…'
    },
    {
      type: 'choice', q: 'Что значит <b>Potpišite ovde</b>?',
      options: [
        { t: 'Подпишите здесь', ok: true, why: 'Верно. «Potpišite» — приказ на «вы» от «potpisati».' },
        { t: 'Подождите здесь', ok: false, why: '«Подождите» — <i>sačekajte</i>.' },
        { t: 'Заплатите здесь', ok: false, why: '«Заплатите» — <i>platite</i>.' },
        { t: 'Возьмите здесь', ok: false, why: '«Возьмите» — <i>uzmite</i>.' }
      ],
      rule: 'Приказ на «вы»: -ite / -ajte.'
    },
    {
      type: 'tf', q: 'Фраза <b>Nema na stanju</b> означает «Нет в наличии».',
      answer: true,
      why: 'Да. «Na stanju» — «в наличии», а «nema» — «нет».',
      rule: 'na stanju = в наличии.'
    },
    {
      type: 'order', q: 'Составьте приказ: <b>«Разгрузите их на паллету, пожалуйста»</b>',
      words: ['Istovarite', 'ih', 'na', 'paletu', 'molim'], extra: ['paleta', 'im'],
      why: '«Ih» — «их» (кого? что?), «paletu» — после «na» с направлением (-a → -u). «Im» — «им» (кому?), «paleta» — начальная форма.',
      rule: 'Кого? ih; куда? ж.р. -a → -u.'
    }
  ]
};

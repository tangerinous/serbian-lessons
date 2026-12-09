window.LESSONS[7] = {
  title: 'Где? Куда?',
  goals: [
    'Различать «где?» (<b>gde</b>) и «куда?» (<b>kuda</b>)',
    'Использовать <b>u</b> и <b>na</b> с нужной формой слова',
    'Спросить дорогу и понять ответ',
    'Назвать, откуда вы идёте и где живёте: <b>iz, do, od</b>'
  ],
  dialog: {
    title: 'Как дойти до ресторана?',
    lines: [
      { who: 'Ivan', sr: 'Izvinite, kako da dođem do restorana?', ru: 'Извините, как мне дойти до ресторана?' },
      { who: 'Prolaznik', sr: 'Idite pravo, pa skrenite levo. Restoran je pored banke.', ru: 'Идите прямо, потом поверните налево. Ресторан рядом с банком.' },
      { who: 'Ivan', sr: 'Da li je daleko?', ru: 'Это далеко?' },
      { who: 'Prolaznik', sr: 'Nije. Pet minuta peške.', ru: 'Нет. Пять минут пешком.' },
      { who: 'Ivan', sr: 'Hvala! Ja sam novi radnik. Idem na posao u restoran.', ru: 'Спасибо! Я новый работник. Иду на работу в ресторан.' },
      { who: 'Prolaznik', sr: 'Srećno!', ru: 'Удачи!' }
    ]
  },
  grammar: [
    {
      title: 'Два вопроса: gde? и kuda?',
      html: '<table><tr><th>Вопрос</th><th>Значение</th><th>Пример</th></tr>' +
        '<tr><td><b>Gde?</b></td><td>где (я нахожусь)</td><td>Radim <b>u restoranu</b>.</td></tr>' +
        '<tr><td><b>Kuda?</b></td><td>куда (я иду)</td><td>Idem <b>u restoran</b>.</td></tr></table>' +
        '<p>Сербский различает их окончанием слова. Для «куда» вы уже знаете правило: оно <b>как после глагола</b> (урок 5).</p>'
    },
    {
      title: 'Куда? — как в уроке 5',
      html: '<table><tr><th>Род</th><th>Правило</th><th>Пример</th></tr>' +
        '<tr><td>женский</td><td>-a → <b>-u</b></td><td>Idem u kuhinju. Idem u banku. Idem na stanicu.</td></tr>' +
        '<tr><td>мужской</td><td>без изменений</td><td>Idem u restoran. Idem u grad. Idem na posao.</td></tr>' +
        '<tr><td>средний</td><td>без изменений</td><td>Idem na gradilište. Idem u mesto.</td></tr></table>'
    },
    {
      title: 'Где? — новая форма',
      html: '<table><tr><th>Род</th><th>Правило</th><th>Пример</th></tr>' +
        '<tr><td>мужской</td><td>+ <b>-u</b></td><td>u restoran<b>u</b>, u hotel<b>u</b>, u grad<b>u</b>, u centr<b>u</b></td></tr>' +
        '<tr><td>средний</td><td>-o / -e → <b>-u</b></td><td>na gradilišt<b>u</b>, u mest<b>u</b></td></tr>' +
        '<tr><td>женский</td><td>-a → <b>-i</b></td><td>u kuhinj<b>i</b>, u sob<b>i</b>, u prodavnic<b>i</b>, u smen<b>i</b></td></tr></table>' +
        '<div class="note">Пара слов запомнить: <i>banka → u <b>banci</b></i>, <i>posao → na <b>poslu</b></i> («на работе»). Сравните: <i>Idem <b>na posao</b></i> (иду на работу) — <i>Ja sam <b>na poslu</b></i> (я на работе).</div>' +
        '<p>Сравните: <i>Radim <b>u kuhinji</b></i> (где) — <i>Idem <b>u kuhinju</b></i> (куда).</p>'
    },
    {
      title: 'U или na?',
      html: '<table><tr><th><b>u</b> (внутри, в помещении)</th><th><b>na</b> (на поверхности, на объекте, на мероприятии)</th></tr>' +
        '<tr><td>u restoranu, u hotelu, u kuhinji,<br>u prodavnici, u banci, u sobi,<br>u magacinu (на складе), u gradu</td>' +
        '<td>na gradilištu, na poslu, na stanici,<br>na aerodromu, na kasi,<br>na spratu (на этаже), na ulici</td></tr></table>' +
        '<div class="tip">Не нужно выводить правило. Учите готовые пары, как в таблице: «na gradilištu», «na poslu», «na kasi».</div>'
    },
    {
      title: 'Откуда и до: iz, od, do, pored, ispred',
      html: '<p>После этих слов используется форма, которую вы уже видели после <b>nemam</b>: <b>+a</b> для мужского и среднего рода, <b>-a → -e</b> для женского.</p>' +
        '<table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>' +
        '<tr><td><b>iz</b></td><td>из</td><td>Dolazim iz hotela. Dolazim iz kuhinje.</td></tr>' +
        '<tr><td><b>do</b></td><td>до</td><td>Idem do restorana. Do stanice je blizu.</td></tr>' +
        '<tr><td><b>od</b></td><td>от, с</td><td>od ponedeljka, od centra</td></tr>' +
        '<tr><td><b>pored</b></td><td>рядом с</td><td>pored banke</td></tr>' +
        '<tr><td><b>ispred</b></td><td>перед</td><td>ispred restorana</td></tr></table>' +
        '<p>Помните: <i>Ja sam iz Rusije</i>, <i>Marko je iz Beograda</i>.</p>'
    },
    {
      title: 'Направления и транспорт',
      html: '<p><b>pravo</b> (прямо), <b>levo</b> (налево), <b>desno</b> (направо), <b>blizu</b> (близко), <b>daleko</b> (далеко).</p>' +
        '<p>Приказы, которые вы услышите: <i>Idite pravo. Skrenite levo. Skrenite desno.</i></p>' +
        '<p>«Как добраться»: <i>Idem autobusom</i> (на автобусе), <i>Idem peške</i> (пешком).</p>'
    }
  ],
  phrases: [
    { sr: 'Kako da dođem do restorana?', ru: 'Как мне дойти до ресторана?', pron: 'како да доджем до ресторана' },
    { sr: 'Gde je autobuska stanica?', ru: 'Где автобусная остановка / станция?', pron: 'где е автобуска станица' },
    { sr: 'Idite pravo', ru: 'Идите прямо', pron: 'идите право' },
    { sr: 'Skrenite levo', ru: 'Поверните налево', pron: 'скрените лево' },
    { sr: 'Skrenite desno', ru: 'Поверните направо', pron: 'скрените десно' },
    { sr: 'Da li je daleko?', ru: 'Это далеко?', pron: 'да ли е далеко' },
    { sr: 'Nije daleko', ru: 'Недалеко', pron: 'нийе далеко' },
    { sr: 'Pet minuta peške', ru: 'Пять минут пешком', pron: 'пет минута пешке' },
    { sr: 'Koji autobus ide do centra?', ru: 'Какой автобус идёт до центра?', pron: 'койи автобус иде до центра' },
    { sr: 'Idem autobusom na posao', ru: 'Я еду на работу на автобусе', pron: 'идем автобусом на посао' },
    { sr: 'Ja sam na poslu', ru: 'Я на работе', pron: 'я сам на послу' },
    { sr: 'Živim u Beogradu', ru: 'Я живу в Белграде', pron: 'живим у београду' },
    { sr: 'Stanujem blizu posla', ru: 'Я живу недалеко от работы', pron: 'станујем близу посла' },
    { sr: 'Izvinite, kasnim', ru: 'Извините, я опаздываю', pron: 'извините касним' },
    { sr: 'Srećno!', ru: 'Удачи!', pron: 'срэчно' }
  ],
  vocab: [
    { sr: 'levo', ru: 'налево, слева', ex: 'Skrenite levo.', exRu: 'Поверните налево.' },
    { sr: 'desno', ru: 'направо, справа', ex: 'Skrenite desno.', exRu: 'Поверните направо.' },
    { sr: 'pravo', ru: 'прямо', ex: 'Idite pravo.', exRu: 'Идите прямо.' },
    { sr: 'blizu', ru: 'близко', ex: 'Stanica je blizu.', exRu: 'Остановка близко.' },
    { sr: 'daleko', ru: 'далеко', ex: 'Da li je daleko?', exRu: 'Это далеко?' },
    { sr: 'pored', ru: 'рядом с', ex: 'Pored banke.', exRu: 'Рядом с банком.' },
    { sr: 'ispred', ru: 'перед, напротив', ex: 'Ispred restorana.', exRu: 'Перед рестораном.' },
    { sr: 'iza', ru: 'за, позади', ex: 'Iza zgrade.', exRu: 'За зданием.' },
    { sr: 'ulica', ru: 'улица', ex: 'Ulica je lepa.', exRu: 'Улица красивая.' },
    { sr: 'grad', ru: 'город', ex: 'Živim u gradu.', exRu: 'Я живу в городе.' },
    { sr: 'centar', ru: 'центр', ex: 'Radim u centru.', exRu: 'Я работаю в центре.' },
    { sr: 'banka', ru: 'банк', ex: 'Idem u banku.', exRu: 'Я иду в банк.' },
    { sr: 'stanica', ru: 'станция, остановка', ex: 'Čekam na stanici.', exRu: 'Я жду на остановке.' },
    { sr: 'autobus', ru: 'автобус', ex: 'Autobus kasni.', exRu: 'Автобус опаздывает.' },
    { sr: 'tramvaj', ru: 'трамвай', ex: 'Idem tramvajem.', exRu: 'Я еду на трамвае.' },
    { sr: 'taksi', ru: 'такси', ex: 'Idem taksijem.', exRu: 'Я еду на такси.' },
    { sr: 'voz', ru: 'поезд', ex: 'Voz je tamo.', exRu: 'Поезд там.' },
    { sr: 'aerodrom', ru: 'аэропорт', ex: 'Radim na aerodromu.', exRu: 'Я работаю в аэропорту.' },
    { sr: 'zgrada', ru: 'здание, дом', ex: 'Zgrada je nova.', exRu: 'Здание новое.' },
    { sr: 'sprat', ru: 'этаж', ex: 'Soba je na spratu.', exRu: 'Комната на этаже.' },
    { sr: 'stan', ru: 'квартира', ex: 'Imam stan.', exRu: 'У меня есть квартира.' },
    { sr: 'magacin', ru: 'склад', ex: 'Radim u magacinu.', exRu: 'Я работаю на складе.' },
    { sr: 'peške', ru: 'пешком', ex: 'Idem peške.', exRu: 'Я иду пешком.' },
    { sr: 'živeti (živim)', ru: 'жить', ex: 'Živim u Beogradu.', exRu: 'Я живу в Белграде.' },
    { sr: 'stanovati (stanujem)', ru: 'проживать, снимать жильё', ex: 'Stanujem blizu posla.', exRu: 'Я живу недалеко от работы.' },
    { sr: 'kasniti (kasnim)', ru: 'опаздывать', ex: 'Kasnim petnaest minuta.', exRu: 'Я опаздываю на пятнадцать минут.' },
    { sr: 'Srećno!', ru: 'Удачи!', ex: 'Srećno na poslu!', exRu: 'Удачи на работе!' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>Radim ___ gradilištu.</b> (Я работаю на стройке.)',
      options: [
        { t: 'na', ok: true, why: 'Верно. Для стройки говорят «na gradilištu».' },
        { t: 'u', ok: false, why: '«U» — внутри помещения (u restoranu). Для стройки принято «na».' },
        { t: 'iz', ok: false, why: '«Iz» — «из» (откуда).' },
        { t: 'do', ok: false, why: '«Do» — «до».' }
      ],
      rule: 'u — помещения (restoran, hotel); na — gradilište, posao, stanica, kasa.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Radim u ___.</b> (Я работаю на кухне.)',
      options: [
        { t: 'kuhinji', ok: true, why: 'Верно. «Где?» + женский род: -a → -i.' },
        { t: 'kuhinju', ok: false, why: '<b>kuhinju</b> — «куда?» (<i>idem u kuhinju</i>).' },
        { t: 'kuhinja', ok: false, why: 'Начальная форма не подходит после предлога.' },
        { t: 'kuhinje', ok: false, why: '<b>kuhinje</b> — «из кухни» (<i>iz kuhinje</i>).' }
      ],
      rule: 'Где? — ж.р.: -a → -i; м.р. и ср.р.: -u.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Radim u ___.</b> (Я работаю в отеле.)',
      options: [
        { t: 'hotelu', ok: true, why: 'Верно. «Где?» + мужской род: +u.' },
        { t: 'hotel', ok: false, why: 'Это форма «куда?» (<i>idem u hotel</i>).' },
        { t: 'hotela', ok: false, why: '<b>hotela</b> — «из отеля» (<i>iz hotela</i>).' },
        { t: 'hotelom', ok: false, why: '<b>hotelom</b> — другая форма (с кем/чем), здесь не нужна.' }
      ],
      rule: 'Где? — ж.р.: -a → -i; м.р. и ср.р.: -u.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Idem u ___.</b> (Я иду на кухню.)',
      options: [
        { t: 'kuhinju', ok: true, why: 'Верно. «Куда?» + женский род: -a → -u.' },
        { t: 'kuhinji', ok: false, why: '<b>kuhinji</b> — «где?» (<i>radim u kuhinji</i>).' },
        { t: 'kuhinja', ok: false, why: 'Начальная форма: после «u» нужно изменить.' },
        { t: 'kuhinje', ok: false, why: '<b>kuhinje</b> — «из кухни» или множ. число.' }
      ],
      rule: 'Куда? — как после глагола: ж.р. -a → -u; остальные без изменений.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Idem u ___.</b> (Я иду в ресторан.)',
      options: [
        { t: 'restoran', ok: true, why: 'Верно. «Куда?» + мужской род: слово не меняется.' },
        { t: 'restoranu', ok: false, why: '<b>restoranu</b> — «где?» (в ресторане): <i>radim u restoranu</i>.' },
        { t: 'restorana', ok: false, why: '<b>restorana</b> — «из / до ресторана».' },
        { t: 'restoranom', ok: false, why: 'Такая форма здесь не нужна.' }
      ],
      rule: 'Куда? — м.р. и ср.р. не меняются.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Dolazim iz ___.</b> (Я иду из отеля.)',
      options: [
        { t: 'hotela', ok: true, why: 'Верно. После «iz» мужской род получает -a.' },
        { t: 'hotel', ok: false, why: 'После «iz» слово должно измениться.' },
        { t: 'hotelu', ok: false, why: '<b>hotelu</b> — «в отеле» (<i>u hotelu</i>), после «iz» не подходит.' },
        { t: 'hotele', ok: false, why: '«-e» — для женского рода (<i>iz kuhinje</i>).' }
      ],
      rule: 'iz, do, od, pored, ispred: м.р./ср.р. +a; ж.р. -a → -e.'
    },
    {
      type: 'choice', q: 'Как спросить «<b>Куда вы идёте?</b>»',
      options: [
        { t: 'Kuda idete?', ok: true, why: 'Верно. «Kuda» — «куда».' },
        { t: 'Gde ste?', ok: false, why: '«Gde ste?» — «Где вы?» (местонахождение).' },
        { t: 'Odakle idete?', ok: false, why: '«Odakle» — «откуда».' },
        { t: 'Kada idete?', ok: false, why: '«Kada» — «когда».' }
      ],
      rule: 'gde — где, kuda — куда, odakle — откуда.'
    },
    {
      type: 'tf', q: 'Фразы <b>Radim u kuhinji</b> и <b>Idem u kuhinju</b> различаются тем, что первая отвечает на «где?», а вторая на «куда?».',
      answer: true,
      why: 'Да. «U kuhinji» — местонахождение, «u kuhinju» — направление.',
      rule: 'Где? — ж.р. -i; Куда? — ж.р. -u.'
    },
    {
      type: 'choice', q: 'Что значит <b>Restoran je pored banke</b>?',
      options: [
        { t: 'Ресторан рядом с банком', ok: true, why: 'Верно. «Pored» — «рядом с».' },
        { t: 'Ресторан в банке', ok: false, why: '«В банке» — <i>u banci</i>.' },
        { t: 'Ресторан перед банком', ok: false, why: '«Перед» — <i>ispred</i>.' },
        { t: 'Ресторан далеко от банка', ok: false, why: '«Далеко от» — <i>daleko od</i>.' }
      ],
      rule: 'pored, ispred, iza, blizu + родительный.'
    },
    {
      type: 'order', q: 'Составьте вопрос: <b>«Как мне дойти до ресторана?»</b>',
      words: ['Kako', 'da', 'dođem', 'do', 'restorana'], extra: ['restoran', 'restoranu'],
      why: '«Do» требует формы «restorana» (+a). «Restoran» — это «куда?», «restoranu» — «где?».',
      rule: 'do + родительный (м.р. +a).'
    }
  ]
};

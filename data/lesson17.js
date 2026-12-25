window.LESSONS[17] = {
  title: 'Здоровье и экстренные ситуации',
  goals: [
    'Позвать на помощь и вызвать скорую: <b>Pomoć! Pozovite hitnu pomoć!</b>',
    'Сказать, что болит: <b>Boli me ruka</b>',
    'Рассказать о травме: <b>Povredio sam ruku</b>',
    'Предупредить работодателя о болезни и попросить справку'
  ],
  dialog: {
    title: 'Травма на работе',
    lines: [
      { who: 'Ivan', sr: 'Pomoć! Povredio sam ruku.', ru: 'Помогите! Я повредил руку.' },
      { who: 'Dragan', sr: 'Gde vas boli?', ru: 'Где у вас болит?' },
      { who: 'Ivan', sr: 'Boli me ruka. Ne mogu da pomerim prst.', ru: 'У меня болит рука. Я не могу пошевелить пальцем.' },
      { who: 'Dragan', sr: 'Sedite. Zvaću hitnu pomoć.', ru: 'Садитесь. Я вызову скорую помощь.' },
      { who: 'Ivan', sr: 'Hvala.', ru: 'Спасибо.' },
      { who: 'Dragan', sr: 'Ostanite mirni. Hitna pomoć stiže za pet minuta.', ru: 'Сохраняйте спокойствие. Скорая приедет через пять минут.' }
    ]
  },
  grammar: [
    {
      title: 'Важно',
      html: '<div class="note">В серьёзной ситуации не пытайтесь говорить по-сербски правильно: звоните <b>194</b> (скорая) или <b>112</b> (единый номер экстренных служб) и называйте адрес. Фразы ниже помогут объяснить, что случилось.</div>' +
        '<table><tr><th>Номер</th><th>Служба</th></tr>' +
        '<tr><td><b>194</b></td><td>hitna pomoć (скорая помощь)</td></tr>' +
        '<tr><td><b>192</b></td><td>policija (полиция)</td></tr>' +
        '<tr><td><b>193</b></td><td>vatrogasci (пожарные)</td></tr>' +
        '<tr><td><b>112</b></td><td>единый номер экстренных служб</td></tr></table>'
    },
    {
      title: 'Что болит: boli me…',
      html: '<p><b>Boli me</b> + что болит (оно стоит в начальной форме): <i>Boli me glava. Boli me ruka. Boli me stomak.</i></p>' +
        '<p>Если частей несколько или слово множественное, <b>boli → bole</b>: <i>Bole me noge. Bole me leđa. Bole me oči.</i></p>' +
        '<table><tr><th>Кого</th><th>Фраза</th></tr>' +
        '<tr><td>меня</td><td>Boli <b>me</b> glava.</td></tr>' +
        '<tr><td>вас</td><td>Gde <b>vas</b> boli?</td></tr>' +
        '<tr><td>его / её</td><td>Boli <b>ga</b> / <b>je</b> glava.</td></tr></table>' +
        '<p>Это те же короткие слова «меня, вас, его, её», что в уроке 12.</p>'
    },
    {
      title: 'Что случилось: я повредил, упал, порезался',
      html: '<table><tr><th>Фраза (мужчина / женщина)</th><th>Значение</th></tr>' +
        '<tr><td><b>Povredio / Povredila sam ruku.</b></td><td>Я повредил(а) руку.</td></tr>' +
        '<tr><td><b>Pao / Pala sam.</b></td><td>Я упал(а).</td></tr>' +
        '<tr><td><b>Posekao / Posekla sam se.</b></td><td>Я порезался (порезалась).</td></tr>' +
        '<tr><td><b>Opekao / Opekla sam se.</b></td><td>Я обжёгся (обожглась).</td></tr>' +
        '<tr><td><b>Slomio / Slomila sam ruku.</b></td><td>Я сломал(а) руку.</td></tr>' +
        '<tr><td><b>Ne mogu da dišem.</b></td><td>Я не могу дышать.</td></tr></table>' +
        '<p>Прошедшее время вы знаете из урока 8: форма «-o / -la» + <b>sam</b>. Предмет после глагола: -a → -u (<i>ruka → ruku</i>).</p>'
    },
    {
      title: 'Работа и болезнь',
      html: '<ul><li><b>Bolestan sam</b> / <b>Bolesna sam.</b> (Я болен / больна.)</li>' +
        '<li><b>Ne mogu da dođem na posao.</b> (Я не могу прийти на работу.)</li>' +
        '<li><b>Na bolovanju sam.</b> (Я на больничном.)</li>' +
        '<li><b>Treba mi lekarska potvrda.</b> (Мне нужна справка от врача.)</li>' +
        '<li><b>Alergičan sam na penicilin.</b> (У меня аллергия на пенициллин.)</li>' +
        '<li><b>Treba mi nešto protiv bola.</b> (Мне нужно что-нибудь от боли.)</li></ul>' +
        '<div class="tip">Не говорите «Neću da dođem»: это «Я не хочу приходить». Говорите «<b>Ne mogu</b> da dođem» (не могу).</div>'
    },
    {
      title: 'Опасность и приказы',
      html: '<table><tr><th>Крик</th><th>Значение</th></tr>' +
        '<tr><td><b>Pomoć!</b></td><td>Помогите!</td></tr>' +
        '<tr><td><b>Požar! / Vatra! / Gori!</b></td><td>Пожар! / Огонь! / Горит!</td></tr>' +
        '<tr><td><b>Policija!</b></td><td>Полиция!</td></tr>' +
        '<tr><td><b>Pozovite hitnu pomoć!</b></td><td>Вызовите скорую!</td></tr>' +
        '<tr><td><b>Zovite lekara!</b></td><td>Позовите врача!</td></tr>' +
        '<tr><td><b>Ostanite mirni.</b></td><td>Сохраняйте спокойствие.</td></tr>' +
        '<tr><td><b>Opasno je!</b></td><td>Опасно!</td></tr></table>'
    }
  ],
  phrases: [
    { sr: 'Pomoć!', ru: 'Помогите!', pron: 'помоч' },
    { sr: 'Pozovite hitnu pomoć!', ru: 'Вызовите скорую помощь!', pron: 'позовите хитну помоч' },
    { sr: 'Treba mi lekar', ru: 'Мне нужен врач', pron: 'треба ми лекар' },
    { sr: 'Boli me glava', ru: 'У меня болит голова', pron: 'боли ме глава' },
    { sr: 'Boli me ruka', ru: 'У меня болит рука', pron: 'боли ме рука' },
    { sr: 'Gde vas boli?', ru: 'Где у вас болит?', pron: 'где вас боли' },
    { sr: 'Povredio sam ruku', ru: 'Я повредил руку', pron: 'повредио сам руку' },
    { sr: 'Pala sam', ru: 'Я упала', pron: 'пала сам' },
    { sr: 'Ne mogu da dišem', ru: 'Я не могу дышать', pron: 'не могу да дишем' },
    { sr: 'Bolestan sam, ne mogu da dođem', ru: 'Я болен, не могу прийти', pron: 'болестан сам не могу да доджем' },
    { sr: 'Na bolovanju sam', ru: 'Я на больничном', pron: 'на боловању сам' },
    { sr: 'Treba mi lekarska potvrda', ru: 'Мне нужна справка от врача', pron: 'треба ми лекарска потврда' },
    { sr: 'Alergičan sam na penicilin', ru: 'У меня аллергия на пенициллин', pron: 'алергичан сам на пенициллин' },
    { sr: 'Požar! Zovite vatrogasce!', ru: 'Пожар! Вызовите пожарных!', pron: 'пожар зовите ватрогасце' },
    { sr: 'Ostanite mirni', ru: 'Сохраняйте спокойствие', pron: 'останите мирни' }
  ],
  vocab: [
    { sr: 'glava', ru: 'голова', ex: 'Boli me glava.', exRu: 'У меня болит голова.' },
    { sr: 'vrat', ru: 'шея', ex: 'Boli me vrat.', exRu: 'У меня болит шея.' },
    { sr: 'rame', ru: 'плечо', ex: 'Boli me rame.', exRu: 'У меня болит плечо.' },
    { sr: 'ruka', ru: 'рука', ex: 'Povredio sam ruku.', exRu: 'Я повредил руку.' },
    { sr: 'prst', ru: 'палец', ex: 'Boli me prst.', exRu: 'У меня болит палец.' },
    { sr: 'leđa', ru: 'спина (мн.ч.)', ex: 'Bole me leđa.', exRu: 'У меня болит спина.' },
    { sr: 'grudi', ru: 'грудь (мн.ч.)', ex: 'Bole me grudi.', exRu: 'У меня болит грудь.' },
    { sr: 'stomak', ru: 'живот, желудок', ex: 'Boli me stomak.', exRu: 'У меня болит живот.' },
    { sr: 'noga', ru: 'нога', ex: 'Bole me noge.', exRu: 'У меня болят ноги.' },
    { sr: 'koleno', ru: 'колено', ex: 'Boli me koleno.', exRu: 'У меня болит колено.' },
    { sr: 'oko', ru: 'глаз', ex: 'Boli me oko.', exRu: 'У меня болит глаз.' },
    { sr: 'uvo', ru: 'ухо', ex: 'Boli me uvo.', exRu: 'У меня болит ухо.' },
    { sr: 'zub', ru: 'зуб', ex: 'Boli me zub.', exRu: 'У меня болит зуб.' },
    { sr: 'boleti (boli)', ru: 'болеть', ex: 'Gde vas boli?', exRu: 'Где у вас болит?' },
    { sr: 'povrediti (povredim)', ru: 'повредить', ex: 'Povredila sam nogu.', exRu: 'Я повредила ногу.' },
    { sr: 'pasti (padnem)', ru: 'упасть', ex: 'Pao sam.', exRu: 'Я упал.' },
    { sr: 'poseći se (posečem se)', ru: 'порезаться', ex: 'Posekao sam se.', exRu: 'Я порезался.' },
    { sr: 'opeći se (opečem se)', ru: 'обжечься', ex: 'Opekao sam se.', exRu: 'Я обжёгся.' },
    { sr: 'slomiti (slomim)', ru: 'сломать', ex: 'Slomio sam ruku.', exRu: 'Я сломал руку.' },
    { sr: 'disati (dišem)', ru: 'дышать', ex: 'Ne mogu da dišem.', exRu: 'Я не могу дышать.' },
    { sr: 'lekar / doktor', ru: 'врач', ex: 'Treba mi lekar.', exRu: 'Мне нужен врач.' },
    { sr: 'medicinska sestra', ru: 'медсестра', ex: 'Ona je medicinska sestra.', exRu: 'Она медсестра.' },
    { sr: 'hitna pomoć', ru: 'скорая помощь', ex: 'Zovite hitnu pomoć!', exRu: 'Вызовите скорую!' },
    { sr: 'bolnica', ru: 'больница', ex: 'Idem u bolnicu.', exRu: 'Я еду в больницу.' },
    { sr: 'apoteka', ru: 'аптека', ex: 'Gde je apoteka?', exRu: 'Где аптека?' },
    { sr: 'lek', ru: 'лекарство', ex: 'Treba mi lek.', exRu: 'Мне нужно лекарство.' },
    { sr: 'temperatura', ru: 'температура', ex: 'Imam temperaturu.', exRu: 'У меня температура.' },
    { sr: 'kašalj', ru: 'кашель', ex: 'Imam kašalj.', exRu: 'У меня кашель.' },
    { sr: 'krv', ru: 'кровь', ex: 'Ima krvi.', exRu: 'Есть кровь.' },
    { sr: 'bolovanje', ru: 'больничный', ex: 'Na bolovanju sam.', exRu: 'Я на больничном.' },
    { sr: 'lekarska potvrda', ru: 'справка от врача', ex: 'Treba mi lekarska potvrda.', exRu: 'Мне нужна справка от врача.' },
    { sr: 'policija', ru: 'полиция', ex: 'Pozovite policiju!', exRu: 'Вызовите полицию!' },
    { sr: 'vatrogasci', ru: 'пожарные', ex: 'Zovite vatrogasce!', exRu: 'Вызовите пожарных!' },
    { sr: 'požar', ru: 'пожар', ex: 'Požar je u kuhinji.', exRu: 'Пожар на кухне.' },
    { sr: 'opasno', ru: 'опасно', ex: 'Opasno je!', exRu: 'Опасно!' },
    { sr: 'miran / mirna', ru: 'спокойный', ex: 'Ostanite mirni.', exRu: 'Сохраняйте спокойствие.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Что значит <b>Boli me glava</b>?',
      options: [
        { t: 'У меня болит голова', ok: true, why: 'Верно. «Boli me» — «у меня болит», «glava» — голова.' },
        { t: 'Моя голова кружится', ok: false, why: 'Кружится — «vrti mi se u glavi».' },
        { t: 'У вас болит голова?', ok: false, why: 'Здесь «me» (меня), а не «vas» (вас).' },
        { t: 'Я ударил голову', ok: false, why: 'Прошедшее время: «udario sam glavu».' }
      ],
      rule: 'Boli me + что болит.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>___ me noge.</b> (У меня болят ноги.)',
      options: [
        { t: 'Bole', ok: true, why: 'Верно. «Noge» — множественное число, значит «bole».' },
        { t: 'Boli', ok: false, why: '<b>boli</b> — для одного (<i>boli me noga</i>).' },
        { t: 'Boliš', ok: false, why: 'Такой формы нет с этой конструкцией.' },
        { t: 'Bolim', ok: false, why: '<b>bolim</b> — «я болею (кем-то)», здесь не подходит.' }
      ],
      rule: 'Boli me (один), bole me (несколько).'
    },
    {
      type: 'choice', q: 'Что значит вопрос <b>Gde vas boli?</b>',
      options: [
        { t: 'Где у вас болит?', ok: true, why: 'Верно. «Vas» — «вас», «boli» — «болит».' },
        { t: 'Когда у вас болит?', ok: false, why: '«Когда» — <i>kada</i>.' },
        { t: 'Что у вас болит?', ok: false, why: '«Что» — <i>šta</i>. Здесь «gde» (где).' },
        { t: 'Вы болеете?', ok: false, why: 'Это «Da li ste bolesni?».' }
      ],
      rule: 'Gde vas boli? = Где у вас болит?'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Povredio sam ___.</b> (Я повредил руку.)',
      options: [
        { t: 'ruku', ok: true, why: 'Верно. После глагола женский род: -a → -u.' },
        { t: 'ruka', ok: false, why: 'Начальная форма не подходит после глагола.' },
        { t: 'ruke', ok: false, why: '<b>ruke</b> — множественное число («руки») или форма «без руки».' },
        { t: 'ruci', ok: false, why: '<b>ruci</b> — «в руке» (<i>u ruci</i>).' }
      ],
      rule: 'После глагола: ж.р. -a → -u.'
    },
    {
      type: 'choice', q: 'Какой номер у <b>скорой помощи</b> (hitna pomoć) в Сербии?',
      options: [
        { t: '194', ok: true, why: 'Верно. 194 — скорая помощь.' },
        { t: '192', ok: false, why: '192 — полиция.' },
        { t: '193', ok: false, why: '193 — пожарные.' }
      ],
      rule: '192 — policija, 193 — vatrogasci, 194 — hitna pomoć, 112 — единый.'
    },
    {
      type: 'choice', q: 'Что значит <b>Pozovite hitnu pomoć!</b>',
      options: [
        { t: 'Вызовите скорую помощь!', ok: true, why: 'Верно. «Pozovite» — приказ на «вы», «hitnu pomoć» — скорая помощь.' },
        { t: 'Я вызову скорую помощь', ok: false, why: '«Я вызову» — <i>pozvaću</i> или <i>zvaću</i>.' },
        { t: 'Скорая помощь уже приехала', ok: false, why: '«Приехала» — <i>stigla je</i>.' },
        { t: 'Мне нужна скорая помощь', ok: false, why: '«Мне нужна» — <i>treba mi</i>.' }
      ],
      rule: 'Приказ на «вы»: -ite.'
    },
    {
      type: 'choice', q: 'Вы заболели. Как сказать начальнику, что вы не сможете прийти (говорит мужчина)?',
      options: [
        { t: 'Bolestan sam i ne mogu da dođem.', ok: true, why: 'Верно. «Ne mogu da dođem» — «не могу прийти».' },
        { t: 'Bolestan sam i neću da dođem.', ok: false, why: '«Neću» — «не хочу». Звучит так, будто вы отказываетесь.' },
        { t: 'Bolesna sam i ne mogu da dođem.', ok: false, why: '«Bolesna» — женская форма, а говорит мужчина.' },
        { t: 'Ne moram da dođem.', ok: false, why: '«Ne moram» — «мне не обязательно», это не про болезнь.' }
      ],
      rule: 'ne mogu da dođem = не могу прийти (болею).'
    },
    {
      type: 'tf', q: 'Фраза <b>Ostanite mirni</b> означает «Сохраняйте спокойствие».',
      answer: true,
      why: 'Да. «Ostanite» — «оставайтесь», «mirni» — «спокойными».',
      rule: 'Ostanite mirni = сохраняйте спокойствие.'
    },
    {
      type: 'choice', q: 'Что значит <b>Treba mi lekarska potvrda</b>?',
      options: [
        { t: 'Мне нужна справка от врача', ok: true, why: 'Верно. «Lekarska potvrda» — справка, подтверждающая болезнь.' },
        { t: 'Мне нужен рецепт', ok: false, why: 'Рецепт — <i>recept</i>.' },
        { t: 'Мне нужен врач', ok: false, why: 'Врач — <i>lekar</i>, а здесь «справка» (potvrda).' },
        { t: 'Мне нужна больница', ok: false, why: 'Больница — <i>bolnica</i>.' }
      ],
      rule: 'lekarska potvrda = справка от врача.'
    },
    {
      type: 'order', q: 'Составьте приказ: <b>«Вызовите скорую помощь»</b>',
      words: ['Pozovite', 'hitnu', 'pomoć'], extra: ['hitna', 'pozovim'],
      why: '«Pozovite» — приказ на «вы», «hitnu» — женский род после глагола (-a → -u), «pomoć» не меняется. «Hitna» — начальная форма, «pozovim» — «я позову».',
      rule: 'Приказ на «вы» + объект (-a → -u).'
    }
  ]
};

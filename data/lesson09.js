window.LESSONS[9] = {
  title: 'Завтра',
  goals: [
    'Сказать, что вы будете делать: <b>radiću, doći ću</b>',
    'Использовать <b>moram</b> (должен), <b>mogu</b> (могу), <b>smem</b> (мне разрешено)',
    'Просить выходной, замену и предупреждать об опоздании',
    'Отличать <b>ne moram</b> («не обязан») от <b>ne smem</b> («нельзя»)'
  ],
  dialog: {
    title: 'Планы на завтра',
    lines: [
      { who: 'Marko', sr: 'Sutra će biti puno gostiju. Možete li da radite subotom?', ru: 'Завтра будет много гостей. Можете ли вы работать по субботам?' },
      { who: 'Ivan', sr: 'Mogu. Ali u nedelju ne mogu da radim.', ru: 'Могу. Но в воскресенье не могу работать.' },
      { who: 'Marko', sr: 'U redu. Radićete od osam do šest.', ru: 'Хорошо. Вы будете работать с восьми до шести.' },
      { who: 'Ivan', sr: 'Da li ću imati slobodan dan?', ru: 'Будет ли у меня выходной?' },
      { who: 'Marko', sr: 'Imaćete slobodan dan u ponedeljak.', ru: 'У вас будет выходной в понедельник.' },
      { who: 'Ivan', sr: 'Dogovoreno! Hvala.', ru: 'Договорились! Спасибо.' }
    ]
  },
  grammar: [
    {
      title: 'Будущее время: ću + глагол',
      html: '<p><b>ću, ćeš, će, ćemo, ćete, će</b> + начальная форма глагола (на -ti / -ći).</p>' +
        '<table><tr><th>Лицо</th><th>Форма</th><th>Пример</th></tr>' +
        '<tr><td>ja</td><td><b>ću</b></td><td>Sutra ću raditi.</td></tr>' +
        '<tr><td>ti</td><td><b>ćeš</b></td><td>Ti ćeš doći.</td></tr>' +
        '<tr><td>on / ona</td><td><b>će</b></td><td>Marko će biti ovde.</td></tr>' +
        '<tr><td>mi</td><td><b>ćemo</b></td><td>Mi ćemo raditi.</td></tr>' +
        '<tr><td>vi</td><td><b>ćete</b></td><td>Vi ćete imati pauzu.</td></tr>' +
        '<tr><td>oni</td><td><b>će</b></td><td>Oni će doći.</td></tr></table>' +
        '<p><b>Отрицание</b> (вы уже знаете): <b>neću, nećeš, neće, nećemo, nećete, neće</b> + глагол: <i>Neću raditi u nedelju.</i></p>' +
        '<p><b>Вопрос:</b> <i>Da li ćete raditi sutra?</i></p>' +
        '<div class="note">Как и «sam», слово <b>ću</b> не стоит первым: <i>Sutra ću raditi</i>, но не «Ću raditi sutra».</div>'
    },
    {
      title: 'Сокращённая форма: radiću',
      html: '<p>В живой речи глаголы на <b>-ti</b> часто «склеивают» с «ću»: убираем <b>-i</b> и добавляем окончание.</p>' +
        '<table><tr><th>Полная</th><th>Склеенная</th></tr>' +
        '<tr><td>ja ću raditi</td><td><b>radiću</b></td></tr>' +
        '<tr><td>ti ćeš raditi</td><td><b>radićeš</b></td></tr>' +
        '<tr><td>on će raditi</td><td><b>radiće</b></td></tr>' +
        '<tr><td>mi ćemo raditi</td><td><b>radićemo</b></td></tr>' +
        '<tr><td>vi ćete raditi</td><td><b>radićete</b></td></tr>' +
        '<tr><td>oni će raditi</td><td><b>radiće</b></td></tr></table>' +
        '<p>Так же: <i>imaću, imaćeš…</i>, <i>biću</i> (я буду), <i>kuvaću</i>. Глаголы на <b>-ći</b> не склеиваются: <i>doći ću, moći ću, ići ću</i>.</p>' +
        '<div class="tip">Если вы услышали «radićete» или «imaćete», это просто «вы будете работать / иметь». Говорить можно любым способом.</div>'
    },
    {
      title: 'Настоящее время вместо будущего',
      html: '<p>Для запланированных событий можно использовать обычное настоящее время со словом «завтра»: <i>Sutra radim od osam do četiri.</i> («Завтра я работаю с восьми до четырёх»).</p>'
    },
    {
      title: 'Должен, могу, можно: moram, mogu, smem',
      html: '<table><tr><th></th><th>morati (должен)</th><th>moći (могу)</th><th>smeti (можно, смею)</th></tr>' +
        '<tr><td>ja</td><td><b>moram</b></td><td><b>mogu</b></td><td><b>smem</b></td></tr>' +
        '<tr><td>ti</td><td>moraš</td><td>možeš</td><td>smeš</td></tr>' +
        '<tr><td>on / ona</td><td>mora</td><td>može</td><td>sme</td></tr>' +
        '<tr><td>mi</td><td>moramo</td><td>možemo</td><td>smemo</td></tr>' +
        '<tr><td>vi</td><td>morate</td><td>možete</td><td>smete</td></tr>' +
        '<tr><td>oni</td><td>moraju</td><td>mogu</td><td>smeju</td></tr></table>' +
        '<p>После них: <b>da</b> + настоящее время: <i>Moram da radim. Mogu da radim subotom. Smem li da uzmem pauzu?</i></p>' +
        '<div class="note"><b>Не путайте!</b><br>' +
        '<b>Ne moram da radim</b> = мне не обязательно работать (могу не работать).<br>' +
        '<b>Ne smem da radim</b> = мне нельзя работать (запрещено).<br>' +
        '<b>Ne mogu da radim</b> = я не могу работать (не получается, не в состоянии).</div>'
    }
  ],
  phrases: [
    { sr: 'Sutra radim od osam do četiri', ru: 'Завтра я работаю с восьми до четырёх', pron: 'сутра радим од осам до четири' },
    { sr: 'Doći ću sutra', ru: 'Я приду завтра', pron: 'дочи чу сутра' },
    { sr: 'Doći ću na vreme', ru: 'Я приду вовремя', pron: 'дочи чу на време' },
    { sr: 'Neću moći da dođem', ru: 'Я не смогу прийти', pron: 'нечу мочи да доджем' },
    { sr: 'Ne mogu da dođem danas', ru: 'Я не могу прийти сегодня', pron: 'не могу да доджем данас' },
    { sr: 'Moram da radim', ru: 'Мне нужно (я должен) работать', pron: 'морам да радим' },
    { sr: 'Mogu da radim subotom', ru: 'Я могу работать по субботам', pron: 'могу да радим суботом' },
    { sr: 'Ne mogu da radim u nedelju', ru: 'Я не могу работать в воскресенье', pron: 'не могу да радим у неделю' },
    { sr: 'Mogu li da uzmem slobodan dan?', ru: 'Могу я взять выходной?', pron: 'могу ли да узмем слободан дан' },
    { sr: 'Možete li da me zamenite?', ru: 'Можете ли вы меня заменить?', pron: 'можете ли да ме замените' },
    { sr: 'Javite mi', ru: 'Сообщите мне', pron: 'явите ми' },
    { sr: 'Dogovoreno!', ru: 'Договорились!', pron: 'договорено' },
    { sr: 'Vidimo se sutra', ru: 'Увидимся завтра', pron: 'видимо се сутра' },
    { sr: 'Uskoro dolazim', ru: 'Скоро приду', pron: 'ускоро долазим' }
  ],
  vocab: [
    { sr: 'sutra', ru: 'завтра', ex: 'Sutra radim.', exRu: 'Завтра я работаю.' },
    { sr: 'prekosutra', ru: 'послезавтра', ex: 'Prekosutra ne radim.', exRu: 'Послезавтра я не работаю.' },
    { sr: 'večeras', ru: 'сегодня вечером', ex: 'Večeras radim.', exRu: 'Сегодня вечером я работаю.' },
    { sr: 'sledeće nedelje', ru: 'на следующей неделе', ex: 'Sledeće nedelje imam odmor.', exRu: 'На следующей неделе у меня отпуск.' },
    { sr: 'za dva dana', ru: 'через два дня', ex: 'Počinjem za dva dana.', exRu: 'Я начинаю через два дня.' },
    { sr: 'uskoro', ru: 'скоро', ex: 'Uskoro dolazim.', exRu: 'Скоро приду.' },
    { sr: 'odmah', ru: 'сразу, немедленно', ex: 'Dolazim odmah.', exRu: 'Приду сейчас же.' },
    { sr: 'kasnije', ru: 'позже', ex: 'Doći ću kasnije.', exRu: 'Я приду позже.' },
    { sr: 'posle', ru: 'после', ex: 'Posle posla idem kući.', exRu: 'После работы я иду домой.' },
    { sr: 'pre', ru: 'до, перед (время)', ex: 'Dolazim pre osam.', exRu: 'Я прихожу до восьми.' },
    { sr: 'morati (moram)', ru: 'быть должным', ex: 'Moram da radim.', exRu: 'Я должен работать.' },
    { sr: 'moći (mogu)', ru: 'мочь', ex: 'Mogu da radim.', exRu: 'Я могу работать.' },
    { sr: 'smeti (smem)', ru: 'сметь, иметь право', ex: 'Smem li da pušim?', exRu: 'Можно мне курить?' },
    { sr: 'uzeti (uzmem)', ru: 'взять', ex: 'Uzimam pauzu.', exRu: 'Я беру перерыв.' },
    { sr: 'pitati (pitam)', ru: 'спросить', ex: 'Moram da pitam šefa.', exRu: 'Мне нужно спросить шефа.' },
    { sr: 'javiti (javim)', ru: 'сообщить, дать знать', ex: 'Javiću vam.', exRu: 'Я сообщу вам.' },
    { sr: 'pozvati (pozovem)', ru: 'позвать, позвонить', ex: 'Pozvaću vas.', exRu: 'Я вам позвоню.' },
    { sr: 'zameniti (zamenim)', ru: 'заменить', ex: 'Možete li da me zamenite?', exRu: 'Можете меня заменить?' },
    { sr: 'dogovoriti se (dogovorim se)', ru: 'договориться', ex: 'Dogovorićemo se.', exRu: 'Мы договоримся.' },
    { sr: 'Dogovoreno!', ru: 'Договорились!', ex: 'Dogovoreno, vidimo se sutra.', exRu: 'Договорились, увидимся завтра.' },
    { sr: 'odmor', ru: 'отдых, отпуск', ex: 'Imam odmor.', exRu: 'У меня отпуск.' },
    { sr: 'godišnji odmor', ru: 'ежегодный отпуск', ex: 'Imam godišnji odmor.', exRu: 'У меня ежегодный отпуск.' },
    { sr: 'otkaz', ru: 'увольнение, заявление об уходе', ex: 'Dao sam otkaz.', exRu: 'Я подал заявление об уходе.' },
    { sr: 'zamena', ru: 'замена', ex: 'Treba mi zamena.', exRu: 'Мне нужна замена.' },
    { sr: 'duže', ru: 'дольше', ex: 'Mogu da radim duže.', exRu: 'Я могу работать дольше.' },
    { sr: 'super', ru: 'отлично (разг.)', ex: 'Super, hvala!', exRu: 'Отлично, спасибо!' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ raditi sutra.</b> (Завтра я буду работать.)',
      options: [
        { t: 'ću', ok: true, why: 'Верно. Для «ja» — <b>ću</b>.' },
        { t: 'ćeš', ok: false, why: '<b>ćeš</b> — «ti».' },
        { t: 'će', ok: false, why: '<b>će</b> — «on / ona / oni».' },
        { t: 'ćemo', ok: false, why: '<b>ćemo</b> — «mi».' }
      ],
      rule: 'ću, ćeš, će, ćemo, ćete, će + глагол.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Mi ___ raditi u subotu.</b> (Мы будем работать в субботу.)',
      options: [
        { t: 'ćemo', ok: true, why: 'Верно. Для «mi» — <b>ćemo</b>.' },
        { t: 'ćete', ok: false, why: '<b>ćete</b> — «vi».' },
        { t: 'će', ok: false, why: '<b>će</b> — «on / ona / oni».' },
        { t: 'ću', ok: false, why: '<b>ću</b> — «ja».' }
      ],
      rule: 'ću, ćeš, će, ćemo, ćete, će + глагол.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ona ___ doći sutra.</b> (Она придёт завтра.)',
      options: [
        { t: 'će', ok: true, why: 'Верно. Для «ona» — <b>će</b>.' },
        { t: 'ćeš', ok: false, why: '<b>ćeš</b> — «ti».' },
        { t: 'ću', ok: false, why: '<b>ću</b> — «ja».' },
        { t: 'ćete', ok: false, why: '<b>ćete</b> — «vi».' }
      ],
      rule: 'ću, ćeš, će, ćemo, ćete, će + глагол.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Sutra ___ raditi.</b> (Завтра я не буду работать.)',
      options: [
        { t: 'neću', ok: true, why: 'Верно. «Ne» + «ću» склеиваются в <b>neću</b>.' },
        { t: 'ne ću', ok: false, why: 'Раздельно не пишется: <b>neću</b>.' },
        { t: 'nisam', ok: false, why: '<b>nisam</b> — отрицание от «biti» (я не есть), для будущего не подходит.' },
        { t: 'nemam', ok: false, why: '<b>nemam</b> — «у меня нет» (отрицание от imati).' }
      ],
      rule: 'neću, nećeš, neće, nećemo, nećete, neće + глагол.'
    },
    {
      type: 'choice', q: 'Что значит <b>Radiću sutra</b>?',
      options: [
        { t: 'Я буду работать завтра', ok: true, why: 'Верно. «Radiću» = «ću raditi», сокращённая форма.' },
        { t: 'Я работал вчера', ok: false, why: 'Прошедшее: «Radio sam juče».' },
        { t: 'Я работаю сейчас', ok: false, why: 'Настоящее: «Radim».' },
        { t: 'Я хочу работать', ok: false, why: '«Хочу работать» — «Hoću da radim».' }
      ],
      rule: 'radiću = ću raditi.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ da radim.</b> (Я должен работать.)',
      options: [
        { t: 'moram', ok: true, why: 'Верно. «Morati» — должен.' },
        { t: 'mogu', ok: false, why: '<b>mogu</b> — «могу».' },
        { t: 'smem', ok: false, why: '<b>smem</b> — «можно, мне разрешено».' },
        { t: 'hoću', ok: false, why: '<b>hoću</b> — «хочу».' }
      ],
      rule: 'moram — должен; mogu — могу; smem — можно.'
    },
    {
      type: 'choice', q: 'Как сказать «<b>Мне нельзя работать по субботам</b>» (запрещено)?',
      options: [
        { t: 'Ne smem da radim subotom.', ok: true, why: 'Верно. «Ne smem» = «мне нельзя».' },
        { t: 'Ne moram da radim subotom.', ok: false, why: '«Ne moram» = «мне не обязательно». Запрета тут нет.' },
        { t: 'Neću da radim subotom.', ok: false, why: '«Neću» = «не хочу». Смысл другой.' },
        { t: 'Nisam radio subotom.', ok: false, why: 'Это прошедшее: «не работал по субботам».' }
      ],
      rule: 'ne smem — нельзя; ne moram — не обязан; ne mogu — не могу.'
    },
    {
      type: 'choice', q: 'Что значит <b>Mogu da radim subotom</b>?',
      options: [
        { t: 'Я могу работать по субботам', ok: true, why: 'Верно. «Mogu da» + глагол = «могу + глагол».' },
        { t: 'Я должен работать по субботам', ok: false, why: '«Должен» — <b>moram</b>.' },
        { t: 'Я не работаю по субботам', ok: false, why: 'Здесь нет отрицания.' },
        { t: 'Я работал по субботам', ok: false, why: 'Это настоящее время, а не прошедшее.' }
      ],
      rule: 'mogu da + глагол.'
    },
    {
      type: 'tf', q: 'Фраза <b>Ne moram da radim</b> означает «Мне нельзя работать».',
      answer: false,
      why: 'Нет. «Ne moram» = «мне не обязательно» (я могу не работать). «Мне нельзя» — <i>Ne smem</i>.',
      rule: 'ne smem — нельзя; ne moram — не обязан.'
    },
    {
      type: 'order', q: 'Составьте предложение: <b>«Завтра мне нужно работать»</b> (я должен работать)',
      words: ['Sutra', 'moram', 'da', 'radim'], extra: ['mogu', 'radiš'],
      why: 'Sutra + moram (должен) + da + radim. «mogu» значило бы «могу», «radiš» — «ты работаешь».',
      rule: 'moram da + настоящее время.'
    }
  ]
};

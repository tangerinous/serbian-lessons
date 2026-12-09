window.LESSONS[3] = {
  title: 'Что я делаю',
  goals: [
    'Говорить о себе: <b>радить, иметь, идти</b> в настоящем времени',
    'Изменять глагол по лицам: я, ты, он, мы, вы, они',
    'Сказать, где вы работаете: <b>Radim u restoranu</b>',
    'Сказать, что вы умеете: <b>Znam da kuvam</b>'
  ],
  dialog: {
    title: 'Что вы делаете здесь?',
    lines: [
      { who: 'Ana', sr: 'Dobar dan! Šta radite ovde?', ru: 'Добрый день! Что вы здесь делаете?' },
      { who: 'Ivan', sr: 'Ja sam novi kuvar. Radim u kuhinji.', ru: 'Я новый повар. Работаю на кухне.' },
      { who: 'Ana', sr: 'Ja radim u sali. Govorite srpski?', ru: 'Я работаю в зале. Вы говорите по-сербски?' },
      { who: 'Ivan', sr: 'Govorim malo. Razumem, ali govorim sporo.', ru: 'Немного. Я понимаю, но говорю медленно.' },
      { who: 'Ana', sr: 'Nema problema. Idemo u kuhinju.', ru: 'Нет проблем. Идём на кухню.' },
      { who: 'Ivan', sr: 'Idemo!', ru: 'Идём!' }
    ]
  },
  grammar: [
    {
      title: 'Настоящее время: три группы глаголов',
      html: '<p>Форма глагола показывает лицо, поэтому <b>местоимение обычно опускают</b>: <i>Radim</i> = «я работаю». Сербский не различает «я работаю» и «я сейчас работаю».</p>' +
        '<table><tr><th></th><th>raditi (работать)</th><th>imati (иметь)</th><th>ići (идти)</th></tr>' +
        '<tr><td>ja</td><td><b>radim</b></td><td><b>imam</b></td><td><b>idem</b></td></tr>' +
        '<tr><td>ti</td><td><b>radiš</b></td><td><b>imaš</b></td><td><b>ideš</b></td></tr>' +
        '<tr><td>on / ona</td><td><b>radi</b></td><td><b>ima</b></td><td><b>ide</b></td></tr>' +
        '<tr><td>mi</td><td><b>radimo</b></td><td><b>imamo</b></td><td><b>idemo</b></td></tr>' +
        '<tr><td>vi</td><td><b>radite</b></td><td><b>imate</b></td><td><b>idete</b></td></tr>' +
        '<tr><td>oni</td><td><b>rade</b></td><td><b>imaju</b></td><td><b>idu</b></td></tr></table>' +
        '<p>По форме «ja» видно группу: <b>-im</b> (radim, govorim, čistim), <b>-am</b> (imam, kuvam, čekam), <b>-em</b> (idem, pijem, pišem). Для каждой группы окончания свои, выучите три образца выше и подставляйте.</p>' +
        '<div class="note"><b>Ловушка:</b> «они работают» — <i>rade</i>, а не «radiju» и не «radu».</div>'
    },
    {
      title: 'Где вы работаете: u и na',
      html: '<p>Для «в» и «на» берём <b>u</b> или <b>na</b>, а слово после них слегка меняется:</p>' +
        '<table><tr><th>Фраза</th><th>Перевод</th></tr>' +
        '<tr><td>Radim <b>u restoranu</b></td><td>Работаю в ресторане</td></tr>' +
        '<tr><td>Radim <b>u kuhinji</b></td><td>Работаю на кухне</td></tr>' +
        '<tr><td>Radim <b>u hotelu</b></td><td>Работаю в отеле</td></tr>' +
        '<tr><td>Radim <b>u prodavnici</b></td><td>Работаю в магазине</td></tr>' +
        '<tr><td>Radim <b>na gradilištu</b></td><td>Работаю на стройке</td></tr></table>' +
        '<div class="tip">Правило изменения слов (restoran → restoranu) разберём в уроке 7. Пока берите эти фразы целиком, подставляя свою профессию.</div>'
    },
    {
      title: 'Я умею: Znam da…',
      html: '<p><b>Znam da</b> + глагол в настоящем времени = «умею, знаю как».</p>' +
        '<p><i>Znam da kuvam.</i> (Я умею готовить.) <i>Znam da vozim.</i> (Я умею водить.) <i>Znam da radim.</i> (Я умею работать.)</p>'
    }
  ],
  phrases: [
    { sr: 'Šta radite?', ru: 'Чем вы занимаетесь? Что делаете?', pron: 'шта радите' },
    { sr: 'Gde radite?', ru: 'Где вы работаете?', pron: 'где радите' },
    { sr: 'Radim u restoranu', ru: 'Я работаю в ресторане', pron: 'радим у ресторану' },
    { sr: 'Radim u kuhinji', ru: 'Я работаю на кухне', pron: 'радим у кухини' },
    { sr: 'Radim na gradilištu', ru: 'Я работаю на стройке', pron: 'радим на градилишту' },
    { sr: 'Radim u hotelu', ru: 'Я работаю в отеле', pron: 'радим у хотелу' },
    { sr: 'Radim u prodavnici', ru: 'Я работаю в магазине', pron: 'радим у продавници' },
    { sr: 'Radim svaki dan', ru: 'Я работаю каждый день', pron: 'радим сваки дан' },
    { sr: 'Idem na posao', ru: 'Я иду на работу', pron: 'идем на посао' },
    { sr: 'Dolazim na vreme', ru: 'Я прихожу вовремя', pron: 'долазим на време' },
    { sr: 'Govorim ruski i malo srpski', ru: 'Я говорю по-русски и немного по-сербски', pron: 'говорим руски и мало српски' },
    { sr: 'Razumem', ru: 'Я понимаю', pron: 'разумем' },
    { sr: 'Ne znam', ru: 'Я не знаю', pron: 'не знам' },
    { sr: 'Znam da kuvam', ru: 'Я умею готовить', pron: 'знам да кувам' }
  ],
  vocab: [
    { sr: 'raditi (radim)', ru: 'работать, делать', ex: 'Radim u hotelu.', exRu: 'Я работаю в отеле.' },
    { sr: 'govoriti (govorim)', ru: 'говорить', ex: 'Govorim malo srpski.', exRu: 'Я немного говорю по-сербски.' },
    { sr: 'razumeti (razumem)', ru: 'понимать', ex: 'Razumem dobro.', exRu: 'Я хорошо понимаю.' },
    { sr: 'znati (znam)', ru: 'знать, уметь', ex: 'Znam da kuvam.', exRu: 'Я умею готовить.' },
    { sr: 'imati (imam)', ru: 'иметь, у меня есть', ex: 'Imam posao.', exRu: 'У меня есть работа.' },
    { sr: 'kuvati (kuvam)', ru: 'готовить, варить', ex: 'Kuvam supu.', exRu: 'Я варю суп.' },
    { sr: 'čistiti (čistim)', ru: 'убирать, чистить', ex: 'Čistim sobu.', exRu: 'Я убираю комнату.' },
    { sr: 'čekati (čekam)', ru: 'ждать', ex: 'Čekam šefa.', exRu: 'Я жду шефа.' },
    { sr: 'tražiti (tražim)', ru: 'искать, просить', ex: 'Tražim posao.', exRu: 'Я ищу работу.' },
    { sr: 'dolaziti (dolazim)', ru: 'приходить', ex: 'Dolazim na vreme.', exRu: 'Я прихожу вовремя.' },
    { sr: 'ići (idem)', ru: 'идти, ехать', ex: 'Idem na posao.', exRu: 'Я иду на работу.' },
    { sr: 'piti (pijem)', ru: 'пить', ex: 'Pijem kafu.', exRu: 'Я пью кофе.' },
    { sr: 'jesti (jedem)', ru: 'есть (кушать)', ex: 'Jedem hleb.', exRu: 'Я ем хлеб.' },
    { sr: 'učiti (učim)', ru: 'учить, учиться', ex: 'Učim srpski.', exRu: 'Я учу сербский.' },
    { sr: 'pisati (pišem)', ru: 'писать', ex: 'Pišem poruku.', exRu: 'Я пишу сообщение.' },
    { sr: 'čitati (čitam)', ru: 'читать', ex: 'Čitam oglas.', exRu: 'Я читаю объявление.' },
    { sr: 'nositi (nosim)', ru: 'носить, нести', ex: 'Nosim kutiju.', exRu: 'Я несу коробку.' },
    { sr: 'služiti (služim)', ru: 'обслуживать, подавать', ex: 'Služim goste.', exRu: 'Я обслуживаю гостей.' },
    { sr: 'voziti (vozim)', ru: 'водить, везти', ex: 'Vozim kamion.', exRu: 'Я вожу грузовик.' },
    { sr: 'plaćati (plaćam)', ru: 'платить', ex: 'Plaćam račun.', exRu: 'Я плачу по счёту.' },
    { sr: 'svaki dan', ru: 'каждый день', ex: 'Radim svaki dan.', exRu: 'Я работаю каждый день.' },
    { sr: 'danas', ru: 'сегодня', ex: 'Danas radim.', exRu: 'Сегодня я работаю.' },
    { sr: 'sada', ru: 'сейчас', ex: 'Sada čistim.', exRu: 'Сейчас я убираю.' },
    { sr: 'uvek', ru: 'всегда', ex: 'Uvek dolazim na vreme.', exRu: 'Я всегда прихожу вовремя.' },
    { sr: 'sporo', ru: 'медленно', ex: 'Govorim sporo.', exRu: 'Я говорю медленно.' },
    { sr: 'brzo', ru: 'быстро', ex: 'Radim brzo.', exRu: 'Я работаю быстро.' },
    { sr: 'ali', ru: 'но', ex: 'Razumem, ali govorim malo.', exRu: 'Понимаю, но говорю мало.' },
    { sr: 'kao', ru: 'как, в качестве', ex: 'Radim kao kuvar.', exRu: 'Я работаю поваром.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ u restoranu.</b> (Я работаю в ресторане.)',
      options: [
        { t: 'radim', ok: true, why: 'Верно. Для «ja» окончание -m: radim.' },
        { t: 'radiš', ok: false, why: '<b>radiš</b> — форма для «ti» (ты).' },
        { t: 'radi', ok: false, why: '<b>radi</b> — форма для «on / ona».' },
        { t: 'radimo', ok: false, why: '<b>radimo</b> — форма для «mi» (мы).' }
      ],
      rule: 'radim, radiš, radi, radimo, radite, rade.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ti ___ svaki dan?</b> (Ты работаешь каждый день?)',
      options: [
        { t: 'radiš', ok: true, why: 'Верно. Для «ti» окончание -š.' },
        { t: 'radim', ok: false, why: '<b>radim</b> — «ja».' },
        { t: 'rade', ok: false, why: '<b>rade</b> — «oni».' },
        { t: 'radite', ok: false, why: '<b>radite</b> — «vi».' }
      ],
      rule: 'radim, radiš, radi, radimo, radite, rade.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Marko ___ u kuhinji.</b> (Марко работает на кухне.)',
      options: [
        { t: 'radi', ok: true, why: 'Верно. Для «on / ona» окончания нет, остаётся основа: radi.' },
        { t: 'radiš', ok: false, why: '<b>radiš</b> — «ti».' },
        { t: 'radim', ok: false, why: '<b>radim</b> — «ja».' },
        { t: 'rade', ok: false, why: '<b>rade</b> — «oni»: Marko один человек.' }
      ],
      rule: 'radim, radiš, radi, radimo, radite, rade.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Vi ___ dobro.</b> (Вы работаете хорошо.)',
      options: [
        { t: 'radite', ok: true, why: 'Верно. Для «vi» окончание -te.' },
        { t: 'radimo', ok: false, why: '<b>radimo</b> — «mi».' },
        { t: 'radi', ok: false, why: '<b>radi</b> — «on / ona».' },
        { t: 'rade', ok: false, why: '<b>rade</b> — «oni».' }
      ],
      rule: 'radim, radiš, radi, radimo, radite, rade.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Oni ___ na gradilištu.</b> (Они работают на стройке.)',
      options: [
        { t: 'rade', ok: true, why: 'Верно. «Oni» — особая форма <b>rade</b>.' },
        { t: 'radiju', ok: false, why: 'Такой формы нет. Это типичная ошибка по аналогии с «imaju».' },
        { t: 'radu', ok: false, why: '«Radu» — тоже не сербская форма. Форма «oni» для raditi — <b>rade</b>.' },
        { t: 'radi', ok: false, why: '<b>radi</b> — «on / ona» (один человек).' }
      ],
      rule: 'oni rade (не «radiju»).'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ona ___ posao.</b> (У неё есть работа.)',
      options: [
        { t: 'ima', ok: true, why: 'Верно. Для «on / ona» у глаголов на -am форма заканчивается на -a: ima.' },
        { t: 'imam', ok: false, why: '<b>imam</b> — «ja».' },
        { t: 'imaš', ok: false, why: '<b>imaš</b> — «ti».' },
        { t: 'imaju', ok: false, why: '<b>imaju</b> — «oni».' }
      ],
      rule: 'imam, imaš, ima, imamo, imate, imaju.'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Ja ___ u kuhinji.</b> (Я готовлю на кухне.)',
      options: [
        { t: 'kuvam', ok: true, why: 'Верно. Kuvati относится к группе -am, как imati.' },
        { t: 'kuvim', ok: false, why: 'Окончание -im у других глаголов (radim). Kuvati — группа -am.' },
        { t: 'kuvem', ok: false, why: 'Окончание -em у глаголов вроде «idem». Kuvati — группа -am.' },
        { t: 'kuva', ok: false, why: '<b>kuva</b> — «on / ona».' }
      ],
      rule: 'Группа определяется по глаголу: imam / kuvam / čekam (-am), radim / govorim / čistim (-im), idem / pijem (-em).'
    },
    {
      type: 'choice', q: 'Как сказать «Я иду на работу»?',
      options: [
        { t: 'Idem na posao.', ok: true, why: 'Верно. «Ići» в форме «ja» — <b>idem</b>.' },
        { t: 'Idim na posao.', ok: false, why: 'Здесь окончание -im, а у глагола «ići» оно -em.' },
        { t: 'Ide na posao.', ok: false, why: '<b>ide</b> — «on / ona», а нужно «ja».' },
        { t: 'Idu na posao.', ok: false, why: '<b>idu</b> — «oni».' }
      ],
      rule: 'idem, ideš, ide, idemo, idete, idu.'
    },
    {
      type: 'tf', q: 'В сербском есть отдельная форма для «я сейчас работаю» и «я вообще работаю».',
      answer: false,
      why: 'Нет: <i>Radim</i> означает и «я работаю», и «я сейчас работаю». Отдельных форм, как в английском, здесь нет, и это упрощает задачу.',
      rule: 'Одно настоящее время для обоих смыслов.'
    },
    {
      type: 'order', q: 'Составьте предложение: <b>«Я работаю в ресторане»</b>',
      words: ['Ja', 'radim', 'u', 'restoranu'], extra: ['radiš', 'radi'],
      why: 'Ja + radim + u restoranu. «radiš» — это «ti», «radi» — «on/ona». Слово «ja» можно было бы опустить: <i>Radim u restoranu</i>.',
      rule: 'radim, radiš, radi, radimo, radite, rade.'
    }
  ]
};

window.LESSONS[23] = {
  title: 'Потому что, если, когда',
  goals: [
    'Объяснять причину: <b>jer, zato što</b>',
    'Говорить об условии и времени: <b>ako, kad, dok, čim</b>',
    'Соединять фразы: <b>pa, zato, iako</b>',
    'Объяснить опоздание одним предложением'
  ],
  dialog: {
    title: 'Звонок об опоздании',
    lines: [
      { who: 'Ivan', sr: 'Dobro jutro! Kasniću, jer autobus ne dolazi.', ru: 'Доброе утро! Я опоздаю, потому что автобус не идёт.' },
      { who: 'Marko', sr: 'Kada ćete stići?', ru: 'Когда вы будете?' },
      { who: 'Ivan', sr: 'Ako uzmem taksi, stići ću za deset minuta.', ru: 'Если возьму такси, буду через десять минут.' },
      { who: 'Marko', sr: 'Dobro. Dok ne dođete, radiće Ana.', ru: 'Хорошо. Пока вы не придёте, поработает Ана.' },
      { who: 'Ivan', sr: 'Hvala. Javiću se čim stignem.', ru: 'Спасибо. Отзвонюсь, как только доберусь.' },
      { who: 'Marko', sr: 'Važi. Polako, nema veze.', ru: 'Ладно. Не спешите, ничего страшного.' }
    ]
  },
  grammar: [
    {
      title: 'Причина и вывод',
      html: '<table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>' +
        '<tr><td><b>jer</b> / <b>zato što</b></td><td>потому что</td><td>Kasnim jer autobus kasni.</td></tr>' +
        '<tr><td><b>zato</b></td><td>поэтому</td><td>Autobus kasni, zato kasnim.</td></tr>' +
        '<tr><td><b>pa</b></td><td>ну и, поэтому</td><td>Umoran sam, pa idem kući.</td></tr>' +
        '<tr><td><b>iako</b></td><td>хотя</td><td>Radim iako sam umoran.</td></tr></table>'
    },
    {
      title: 'Условие и время',
      html: '<table><tr><th>Слово</th><th>Значение</th></tr>' +
        '<tr><td><b>ako</b></td><td>если</td></tr><tr><td><b>kad</b></td><td>когда</td></tr><tr><td><b>čim</b></td><td>как только</td></tr>' +
        '<tr><td><b>dok</b></td><td>пока</td></tr><tr><td><b>pre nego što</b></td><td>прежде чем</td></tr><tr><td><b>posle toga</b></td><td>после этого</td></tr></table>' +
        '<div class="note">После <b>ako, kad, čim</b> про будущее не ставят <b>ću</b>: <i>Kad stignem, javiću se.</i></div>' +
        '<p>Выучите как готовую фразу: <b>Ako budem mogao / mogla, doći ću.</b> (Если смогу, приду.)</p>'
    },
    {
      title: 'Цель и «который»',
      html: '<p><b>da</b> = чтобы: <i>Zovem da pitam.</i></p>' +
        '<p><b>koji / koja / koje</b> = который: <i>Čovek koji radi ovde. Soba koja je čista.</i></p>'
    }
  ],
  phrases: [
    { sr: 'Kasnim jer je gužva', ru: 'Опаздываю, потому что пробки', pron: 'касним ер е гужва' },
    { sr: 'Zato što nisam znao', ru: 'Потому что я не знал', pron: 'зато што нисам знао' },
    { sr: 'Ako mogu, pomoći ću', ru: 'Если смогу, помогу', pron: 'ако могу помочи чу' },
    { sr: 'Ako budem mogao, doći ću', ru: 'Если смогу, приду', pron: 'ако будем могао дочи чу' },
    { sr: 'Javiću se čim stignem', ru: 'Свяжусь, как только доберусь', pron: 'явичу се чим стигнем' },
    { sr: 'Sačekajte dok ne završim', ru: 'Подождите, пока я не закончу', pron: 'сачекайте док не завршим' },
    { sr: 'Pre nego što počnemo', ru: 'Прежде чем мы начнём', pron: 'пре него што почнемо' },
    { sr: 'Posle toga idem kući', ru: 'После этого иду домой', pron: 'после тога идем кучи' },
    { sr: 'Zovem da pitam', ru: 'Звоню, чтобы спросить', pron: 'зовем да питам' },
    { sr: 'Ako želite', ru: 'Если хотите', pron: 'ако желите' },
    { sr: 'Iako je teško', ru: 'Хотя это тяжело', pron: 'иако е тешко' },
    { sr: 'Zato vas zovem', ru: 'Поэтому вам звоню', pron: 'зато вас зовем' }
  ],
  vocab: [
    { sr: 'jer', ru: 'потому что', ex: 'Idem jer je kasno.', exRu: 'Иду, потому что поздно.' },
    { sr: 'zato što', ru: 'потому что', ex: 'Zato što moram.', exRu: 'Потому что должен.' },
    { sr: 'zato', ru: 'поэтому', ex: 'Zato sam ovde.', exRu: 'Поэтому я здесь.' },
    { sr: 'ako', ru: 'если', ex: 'Ako mogu.', exRu: 'Если смогу.' },
    { sr: 'kad', ru: 'когда', ex: 'Kad dođete, javite.', exRu: 'Когда придёте, сообщите.' },
    { sr: 'čim', ru: 'как только', ex: 'Čim završim.', exRu: 'Как только закончу.' },
    { sr: 'dok', ru: 'пока', ex: 'Dok radim, ne pušim.', exRu: 'Пока работаю, не курю.' },
    { sr: 'iako', ru: 'хотя', ex: 'Iako je hladno.', exRu: 'Хотя холодно.' },
    { sr: 'pa', ru: 'ну и; а потом', ex: 'Pa šta?', exRu: 'Ну и что?' },
    { sr: 'koji / koja / koje', ru: 'который', ex: 'Koji autobus?', exRu: 'Какой автобус?' },
    { sr: 'pre nego što', ru: 'прежде чем', ex: 'Pre nego što odete.', exRu: 'Прежде чем уйдёте.' },
    { sr: 'posle toga', ru: 'после этого', ex: 'Posle toga radim.', exRu: 'После этого работаю.' },
    { sr: 'stići (stignem)', ru: 'добраться, прибыть', ex: 'Stići ću u osam.', exRu: 'Буду в восемь.' },
    { sr: 'gužva', ru: 'пробка, толкучка', ex: 'Velika je gužva.', exRu: 'Большая пробка.' },
    { sr: 'kiša', ru: 'дождь', ex: 'Pada kiša.', exRu: 'Идёт дождь.' },
    { sr: 'kvar', ru: 'поломка', ex: 'Imamo kvar.', exRu: 'У нас поломка.' },
    { sr: 'razlog', ru: 'причина', ex: 'Koji je razlog?', exRu: 'Какая причина?' },
    { sr: 'kasno', ru: 'поздно', ex: 'Već je kasno.', exRu: 'Уже поздно.' }
  ],
  quiz: [
    { type: 'choice', q: 'Выберите: <b>Kasnim ___ autobus kasni.</b> (потому что)', options: [
      { t: 'jer', ok: true, why: 'Верно.' },
      { t: 'zato', ok: false, why: '«Zato» — «поэтому»: причина и следствие поменялись бы местами.' },
      { t: 'ako', ok: false, why: '«Если».' },
      { t: 'iako', ok: false, why: '«Хотя».' } ], rule: 'jer = потому что.' },
    { type: 'choice', q: 'Выберите: <b>Autobus kasni, ___ kasnim.</b> (поэтому)', options: [
      { t: 'zato', ok: true, why: 'Верно.' },
      { t: 'jer', ok: false, why: '«Потому что»: вышло бы, что автобус опаздывает из-за вас.' },
      { t: 'iako', ok: false, why: '«Хотя».' },
      { t: 'dok', ok: false, why: '«Пока».' } ], rule: 'zato = поэтому.' },
    { type: 'choice', q: 'Выберите: <b>Kad ___, javiću se.</b> (когда доберусь)', options: [
      { t: 'stignem', ok: true, why: 'Верно. Без «ću» после «kad».' },
      { t: 'ću stići', ok: false, why: 'После «kad» не ставят «ću».' },
      { t: 'stigao', ok: false, why: 'Прошедшее без «sam».' },
      { t: 'stići', ok: false, why: 'Начальная форма.' } ], rule: 'kad + настоящее.' },
    { type: 'choice', q: 'Что значит <b>Javiću se čim stignem</b>?', options: [
      { t: 'Свяжусь, как только доберусь', ok: true, why: 'Верно.' },
      { t: 'Свяжусь, если доберусь', ok: false, why: '«Если» — «ako».' },
      { t: 'Свяжусь, пока еду', ok: false, why: '«Пока» — «dok».' },
      { t: 'Свяжусь, прежде чем выйти', ok: false, why: '«Прежде чем» — «pre nego što».' } ], rule: 'čim = как только.' },
    { type: 'choice', q: 'Что значит <b>Radim iako sam umoran</b>?', options: [
      { t: 'Работаю, хотя устал', ok: true, why: 'Верно.' },
      { t: 'Работаю, потому что устал', ok: false, why: '«Потому что» — «jer».' },
      { t: 'Работаю, если устал', ok: false, why: '«Если» — «ako».' },
      { t: 'Работаю, пока не устану', ok: false, why: '«Пока не» — «dok ne».' } ], rule: 'iako = хотя.' },
    { type: 'choice', q: 'Выберите: <b>Zovem ___ pitam za posao.</b> (чтобы спросить)', options: [
      { t: 'da', ok: true, why: 'Верно.' },
      { t: 'za', ok: false, why: '«Za» ставят перед существительным.' },
      { t: 'ako', ok: false, why: '«Если».' },
      { t: 'li', ok: false, why: 'Частица вопроса.' } ], rule: 'da = чтобы.' },
    { type: 'choice', q: 'Выберите: <b>Soba ___ je čista.</b> (комната, которая чистая)', options: [
      { t: 'koja', ok: true, why: 'Верно. «Soba» — женский род.' },
      { t: 'koji', ok: false, why: 'Мужской род.' },
      { t: 'koje', ok: false, why: 'Средний род.' },
      { t: 'ko', ok: false, why: '«Кто» (вопрос о человеке).' } ], rule: 'koji, koja, koje.' },
    { type: 'choice', q: 'Как сказать «<b>Если смогу, приду</b>»?', options: [
      { t: 'Ako budem mogao, doći ću.', ok: true, why: 'Верно.' },
      { t: 'Ako ću moći, doći ću.', ok: false, why: 'После «ako» не ставят «ću».' },
      { t: 'Kad sam mogao, došao sam.', ok: false, why: 'Это прошедшее.' },
      { t: 'Jer mogu, doći ću.', ok: false, why: '«Jer» — «потому что».' } ], rule: 'Ako budem mogao…' },
    { type: 'tf', q: 'Слова <b>jer</b> и <b>zato što</b> оба значат «потому что».', answer: true, why: 'Да.', rule: 'jer = zato što.' },
    { type: 'order', q: 'Составьте фразу: <b>«Опаздываю, потому что автобус опаздывает»</b>', words: ['Kasnim', 'jer', 'autobus', 'kasni'], extra: ['ako', 'kada'], why: '«Jer» соединяет следствие и причину.', rule: 'jer = потому что.' }
  ]
};

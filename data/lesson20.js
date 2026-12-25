window.LESSONS[20] = {
  title: 'Делаю и сделал',
  goals: [
    'Различать процесс (<b>radim</b>) и результат (<b>uradim</b>)',
    'Знать самые нужные пары глаголов',
    'Сказать, что работа уже сделана',
    'Обещать: «когда закончу, сообщу»'
  ],
  dialog: {
    title: 'Что уже сделано?',
    lines: [
      { who: 'Marko', sr: 'Jesi li očistio sobu broj pet?', ru: 'Ты убрал комнату номер пять?' },
      { who: 'Ivan', sr: 'Još čistim.', ru: 'Ещё убираю.' },
      { who: 'Marko', sr: 'A peškire? Jesi ih promenio?', ru: 'А полотенца? Ты их поменял?' },
      { who: 'Ivan', sr: 'Da, promenio sam ih.', ru: 'Да, поменял.' },
      { who: 'Marko', sr: 'Kad završiš, javi mi.', ru: 'Когда закончишь, сообщи мне.' },
      { who: 'Ivan', sr: 'Važi. Javiću ti čim završim.', ru: 'Ладно. Сообщу, как только закончу.' }
    ]
  },
  grammar: [
    {
      title: 'Два глагола на одно русское значение',
      html: '<p>Как в русском «делать / сделать».</p>' +
        '<table><tr><th>Процесс, повторение</th><th>Один результат</th></tr>' +
        '<tr><td>raditi</td><td>uraditi</td></tr><tr><td>čistiti</td><td>očistiti</td></tr><tr><td>kuvati</td><td>skuvati</td></tr>' +
        '<tr><td>pisati</td><td>napisati</td></tr><tr><td>plaćati</td><td>platiti</td></tr><tr><td>donositi</td><td>doneti</td></tr>' +
        '<tr><td>otvarati</td><td>otvoriti</td></tr><tr><td>završavati</td><td>završiti</td></tr><tr><td>menjati</td><td>promeniti</td></tr></table>'
    },
    {
      title: 'Прошлое и будущее',
      html: '<p><i>Čistio sam sobu.</i> (убирал) — <i>Očistio sam sobu.</i> (убрал, готово)</p>' +
        '<p><i>Sutra ću čistiti.</i> (буду убирать) — <i>Očistiću sobu.</i> (уберу)</p>'
    },
    {
      title: 'Настоящее время у «результата»',
      html: '<div class="note">Про то, что происходит <b>сейчас</b>, говорят только глаголом процесса: <i>Sada čistim.</i> Форму результата в настоящем ставят после <b>da, kad, čim, ako</b>: <i>Moram da očistim sobu. Kad završim, javiću.</i></div>' +
        '<p>Запрет обычно с глаголом процесса: <i>Ne otvarajte! Ne ulazite!</i></p>'
    }
  ],
  phrases: [
    { sr: 'Već sam uradio', ru: 'Я уже сделал', pron: 'веч сам урадио' },
    { sr: 'Još radim', ru: 'Ещё работаю (делаю)', pron: 'йош радим' },
    { sr: 'Nisam još završio', ru: 'Я ещё не закончил', pron: 'нисам йош завршио' },
    { sr: 'Sve je gotovo', ru: 'Всё готово', pron: 'све е готово' },
    { sr: 'Kad završim, javiću vam', ru: 'Когда закончу, сообщу вам', pron: 'кад завршим явичу вам' },
    { sr: 'Moram prvo da očistim', ru: 'Сначала надо убрать', pron: 'морам прво да очистим' },
    { sr: 'Doneo sam robu', ru: 'Я принёс товар', pron: 'донео сам робу' },
    { sr: 'Platio sam račun', ru: 'Я оплатил счёт', pron: 'платио сам рачун' },
    { sr: 'Napisaću vam poruku', ru: 'Я напишу вам сообщение', pron: 'написачу вам поруку' },
    { sr: 'Jeste li otvorili?', ru: 'Вы открыли?', pron: 'есте ли отворили' },
    { sr: 'Ne otvarajte', ru: 'Не открывайте', pron: 'не отварайте' },
    { sr: 'Uradiću to odmah', ru: 'Сделаю это сразу', pron: 'урадичу то одмах' }
  ],
  vocab: [
    { sr: 'uraditi (uradim)', ru: 'сделать', ex: 'Uradiću to.', exRu: 'Я это сделаю.' },
    { sr: 'očistiti (očistim)', ru: 'убрать, почистить', ex: 'Očistio sam sto.', exRu: 'Я вытер стол.' },
    { sr: 'skuvati (skuvam)', ru: 'сварить, приготовить', ex: 'Skuvaću kafu.', exRu: 'Я сварю кофе.' },
    { sr: 'napisati (napišem)', ru: 'написать', ex: 'Napišite adresu.', exRu: 'Напишите адрес.' },
    { sr: 'platiti (platim)', ru: 'заплатить', ex: 'Platiću sutra.', exRu: 'Заплачу завтра.' },
    { sr: 'doneti (donesem)', ru: 'принести', ex: 'Doneću vodu.', exRu: 'Принесу воду.' },
    { sr: 'donositi (donosim)', ru: 'приносить', ex: 'Donosim kafu svaki dan.', exRu: 'Приношу кофе каждый день.' },
    { sr: 'otvoriti (otvorim)', ru: 'открыть', ex: 'Otvorite prozor.', exRu: 'Откройте окно.' },
    { sr: 'zatvoriti (zatvorim)', ru: 'закрыть', ex: 'Zatvorio sam vrata.', exRu: 'Я закрыл дверь.' },
    { sr: 'promeniti (promenim)', ru: 'поменять', ex: 'Promenio sam peškire.', exRu: 'Я поменял полотенца.' },
    { sr: 'popiti (popijem)', ru: 'выпить', ex: 'Popio sam kafu.', exRu: 'Я выпил кофе.' },
    { sr: 'pojesti (pojedem)', ru: 'съесть', ex: 'Pojeo sam ručak.', exRu: 'Я съел обед.' },
    { sr: 'kupiti (kupim)', ru: 'купить', ex: 'Kupiću hleb.', exRu: 'Куплю хлеб.' },
    { sr: 'proveriti (proverim)', ru: 'проверить', ex: 'Proverite račun.', exRu: 'Проверьте счёт.' },
    { sr: 'spremiti (spremim)', ru: 'приготовить, убрать', ex: 'Spremio sam sobu.', exRu: 'Я подготовил комнату.' },
    { sr: 'već', ru: 'уже', ex: 'Već sam platio.', exRu: 'Я уже заплатил.' },
    { sr: 'još', ru: 'ещё', ex: 'Još čistim.', exRu: 'Ещё убираю.' },
    { sr: 'prvo', ru: 'сначала', ex: 'Prvo ovo.', exRu: 'Сначала это.' },
    { sr: 'čim', ru: 'как только', ex: 'Čim dođem.', exRu: 'Как только приду.' },
    { sr: 'gotovo', ru: 'готово', ex: 'Sve je gotovo.', exRu: 'Всё готово.' }
  ],
  quiz: [
    { type: 'choice', q: '«<b>Каждый день я убираю</b> номера». Выберите: <b>Svaki dan ___ sobe.</b>', options: [
      { t: 'čistim', ok: true, why: 'Верно. Повторение — глагол процесса.' },
      { t: 'očistim', ok: false, why: 'Форму результата не ставят про повторяющееся действие сейчас.' },
      { t: 'očistio', ok: false, why: 'Это прошедшее и без «sam».' },
      { t: 'čistiti', ok: false, why: 'Начальная форма.' } ], rule: 'Повторение → čistiti.' },
    { type: 'choice', q: '«<b>Я уже убрал</b> комнату». <b>Već sam ___ sobu.</b>', options: [
      { t: 'očistio', ok: true, why: 'Верно. Есть результат.' },
      { t: 'čistim', ok: false, why: 'После «sam» нужна форма прошедшего.' },
      { t: 'očistim', ok: false, why: 'Это настоящее время.' },
      { t: 'čistiću', ok: false, why: 'Это будущее.' } ], rule: 'Результат → očistiti.' },
    { type: 'choice', q: 'Вы готовите прямо сейчас. Что сказать?', options: [
      { t: 'Sada kuvam.', ok: true, why: 'Верно. Сейчас — только глагол процесса.' },
      { t: 'Sada skuvam.', ok: false, why: '«Skuvati» — результат, с «sada» не используется.' },
      { t: 'Sada ću skuvao.', ok: false, why: 'Такая конструкция неверна.' },
      { t: 'Sada skuvati.', ok: false, why: 'Начальная форма не годится.' } ], rule: 'Сейчас → процесс.' },
    { type: 'choice', q: 'Выберите слово: <b>Kad ___, javiću vam.</b> (Когда закончу, сообщу.)', options: [
      { t: 'završim', ok: true, why: 'Верно. После «kad» — настоящее время глагола результата.' },
      { t: 'završio', ok: false, why: 'Прошедшее без «sam» здесь неверно.' },
      { t: 'ću završiti', ok: false, why: 'После «kad» не ставят «ću».' },
      { t: 'završiti', ok: false, why: 'Начальная форма не годится.' } ], rule: 'kad + završim.' },
    { type: 'choice', q: 'Что значит <b>Pisao sam poruku</b>?', options: [
      { t: 'Я писал сообщение (не сказано, дописал ли)', ok: true, why: 'Верно. «Pisati» — процесс.' },
      { t: 'Я написал и отправил сообщение', ok: false, why: 'Результат — «napisao», отправил — «poslao».' },
      { t: 'Я напишу сообщение', ok: false, why: 'Это «napisaću».' },
      { t: 'Я читал сообщение', ok: false, why: '«Читал» — «čitao».' } ], rule: 'pisati — процесс, napisati — результат.' },
    { type: 'choice', q: 'Выберите пару для <b>plaćati</b> (результат).', options: [
      { t: 'platiti', ok: true, why: 'Верно.' },
      { t: 'uplaćivati', ok: false, why: 'Это тоже глагол процесса.' },
      { t: 'kupiti', ok: false, why: 'Это «купить».' },
      { t: 'napisati', ok: false, why: 'Это «написать».' } ], rule: 'plaćati → platiti.' },
    { type: 'choice', q: 'Как сказать «<b>Я ещё не закончил</b>»?', options: [
      { t: 'Nisam još završio.', ok: true, why: 'Верно.' },
      { t: 'Ne sam još završio.', ok: false, why: '«Ne» и «sam» сливаются в «nisam».' },
      { t: 'Nisam još završim.', ok: false, why: 'После «nisam» нужна форма прошедшего.' },
      { t: 'Već sam završio.', ok: false, why: 'Это «уже закончил».' } ], rule: 'nisam + završio.' },
    { type: 'choice', q: 'Как запретить открывать: «<b>Не открывайте!</b>»', options: [
      { t: 'Ne otvarajte!', ok: true, why: 'Верно. Запрет обычно с глаголом процесса.' },
      { t: 'Ne otvorite!', ok: false, why: 'Так запрет обычно не строят.' },
      { t: 'Ne otvaram!', ok: false, why: 'Это «я не открываю».' },
      { t: 'Ne otvorili!', ok: false, why: 'Это не приказ.' } ], rule: 'Ne + глагол процесса.' },
    { type: 'tf', q: 'Фраза <b>Sada očistim sobu</b> — обычный способ сказать «я сейчас убираю».', answer: false, why: 'Нет. Про «сейчас» говорят «Sada čistim sobu».', rule: 'Сейчас → процесс.' },
    { type: 'order', q: 'Составьте фразу: <b>«Я уже убрал комнату»</b>', words: ['Već', 'sam', 'očistio', 'sobu'], extra: ['čistim', 'soba'], why: '«Već sam» + форма результата + «sobu».', rule: 'Već sam + результат.' }
  ]
};

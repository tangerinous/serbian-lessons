window.LESSONS[14] = {
  title: 'Магазин и торговля',
  goals: [
    'Обслужить покупателя: <b>Izvolite, Još nešto?, Platićete gotovinom ili karticom?</b>',
    'Показывать на товар: <b>ovaj, ova, ovo</b>',
    'Называть цену и спрашивать: <b>Koliko košta / koštaju?</b>',
    'Назвать количество: <b>pola kilograma, dva komada</b>'
  ],
  dialog: {
    title: 'На кассе',
    lines: [
      { who: 'Ivan', sr: 'Dobar dan! Izvolite.', ru: 'Добрый день! Пожалуйста.' },
      { who: 'Kupac', sr: 'Dobar dan. Koliko košta ovaj sir?', ru: 'Добрый день. Сколько стоит этот сыр?' },
      { who: 'Ivan', sr: 'Sir košta četiristo dinara po kilogramu.', ru: 'Сыр стоит четыреста динаров за килограмм.' },
      { who: 'Kupac', sr: 'Dajte mi pola kilograma, molim.', ru: 'Дайте мне полкило, пожалуйста.' },
      { who: 'Ivan', sr: 'Izvolite. Još nešto?', ru: 'Пожалуйста. Ещё что-нибудь?' },
      { who: 'Kupac', sr: 'Ne, to je sve. Koliko košta?', ru: 'Нет, это всё. Сколько с меня?' },
      { who: 'Ivan', sr: 'Dvesta dinara. Platićete gotovinom ili karticom?', ru: 'Двести динаров. Заплатите наличными или картой?' },
      { who: 'Kupac', sr: 'Karticom.', ru: 'Картой.' },
      { who: 'Ivan', sr: 'Izvolite račun. Hvala, prijatan dan!', ru: 'Вот ваш чек. Спасибо, хорошего дня!' }
    ]
  },
  grammar: [
    {
      title: 'Этот, тот, вон тот: ovaj, taj, onaj',
      html: '<table><tr><th></th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th></tr>' +
        '<tr><td>этот</td><td><b>ovaj</b> sir</td><td><b>ova</b> kafa</td><td><b>ovo</b> pivo</td></tr>' +
        '<tr><td>тот (рядом с вами)</td><td><b>taj</b> sok</td><td><b>ta</b> torba</td><td><b>to</b> mleko</td></tr>' +
        '<tr><td>вон тот</td><td><b>onaj</b> hleb</td><td><b>ona</b> kesa</td><td><b>ono</b> vino</td></tr></table>' +
        '<p><b>После глагола</b> (как в уроке 5) женский род меняется: <b>ova → ovu</b>, <b>ta → tu</b>, <b>ona → onu</b>: <i>Dajte mi ovu kafu.</i></p>' +
        '<p>Мужской предмет и средний род без изменений: <i>Dajte mi ovaj sir. Dajte mi ovo pivo.</i></p>'
    },
    {
      title: 'Сколько стоит: košta / koštaju',
      html: '<table><tr><th>Один предмет</th><th>Несколько</th></tr>' +
        '<tr><td>Koliko <b>košta</b> sir?</td><td>Koliko <b>koštaju</b> jabuke?</td></tr>' +
        '<tr><td>Sir košta 400 dinara.</td><td>Jabuke koštaju 200 dinara.</td></tr></table>' +
        '<p>Цена за единицу: <b>po kilogramu</b> (за кило), <b>po komadu</b> (за штуку), <b>po litru</b> (за литр).</p>'
    },
    {
      title: 'Оплата: -om',
      html: '<p>Способ оплаты: <b>слово + -om</b> (как <i>sa mlekom</i> в уроке 10):</p>' +
        '<table><tr><th>Вопрос</th><th>Ответ</th></tr>' +
        '<tr><td><b>Gotovinom ili karticom?</b></td><td>Gotovinom. / Karticom.</td></tr>' +
        '<tr><td><b>Platićete</b> gotovinom?</td><td>Platiću karticom.</td></tr></table>' +
        '<p>Полезно: <b>Imate li kusur?</b> (У вас есть сдача?), <b>Nemam sitno.</b> (У меня нет мелочи), <b>Izvolite račun.</b> (Вот чек.)</p>'
    },
    {
      title: 'Количество и упаковка',
      html: '<table><tr><th>Что</th><th>Примеры</th></tr>' +
        '<tr><td>вес</td><td>pola kilograma (0,5 кг), kilogram, dva kilograma</td></tr>' +
        '<tr><td>штуки</td><td>jedan komad, dva komada, pet komada</td></tr>' +
        '<tr><td>упаковка</td><td>flaša (бутылка), kesa (пакет), pakovanje (упаковка)</td></tr></table>' +
        '<p>Свежий, дорогой, дешёвый: <b>svež / sveža / sveže</b>, <b>skup / skupa / skupo</b>, <b>jeftin / jeftina / jeftino</b>. <i>Hleb je svež. Meso je skupo. Voda je jeftina.</i></p>'
    }
  ],
  phrases: [
    { sr: 'Izvolite, mogu li da vam pomognem?', ru: 'Пожалуйста, могу вам помочь?', pron: 'изволите могу ли да вам помогнем' },
    { sr: 'Koliko košta ovo?', ru: 'Сколько это стоит?', pron: 'колико кошта ово' },
    { sr: 'Koliko koštaju jabuke?', ru: 'Сколько стоят яблоки?', pron: 'колико коштаю йабуке' },
    { sr: 'Dajte mi pola kilograma, molim', ru: 'Дайте мне полкило, пожалуйста', pron: 'дайте ми пола килограма молим' },
    { sr: 'Dajte mi ovu kafu', ru: 'Дайте мне этот кофе', pron: 'дайте ми ову кафу' },
    { sr: 'Još nešto?', ru: 'Ещё что-нибудь?', pron: 'йош нешто' },
    { sr: 'To je sve', ru: 'Это всё', pron: 'то е све' },
    { sr: 'Platićete gotovinom ili karticom?', ru: 'Заплатите наличными или картой?', pron: 'платичьете готовином или картицом' },
    { sr: 'Karticom, molim', ru: 'Картой, пожалуйста', pron: 'картицом молим' },
    { sr: 'Izvolite račun', ru: 'Вот ваш чек', pron: 'изволите рачун' },
    { sr: 'Treba li vam kesa?', ru: 'Вам нужен пакет?', pron: 'треба ли вам кеса' },
    { sr: 'Imate li kusur?', ru: 'У вас есть сдача?', pron: 'имате ли кусур' },
    { sr: 'Nemam sitno', ru: 'У меня нет мелочи', pron: 'немам ситно' },
    { sr: 'Nažalost, nemamo', ru: 'К сожалению, у нас нет', pron: 'нажалост немамо' },
    { sr: 'Radno vreme je od osam do dvadeset', ru: 'Часы работы с 8 до 20', pron: 'радно време е од осам до двадесет' }
  ],
  vocab: [
    { sr: 'prodavac / prodavačica', ru: 'продавец', ex: 'Ja sam prodavac.', exRu: 'Я продавец.' },
    { sr: 'kupac', ru: 'покупатель', ex: 'Kupac je na kasi.', exRu: 'Покупатель на кассе.' },
    { sr: 'kasir / kasirka', ru: 'кассир', ex: 'Ona je kasirka.', exRu: 'Она кассир.' },
    { sr: 'cena', ru: 'цена', ex: 'Cena je dobra.', exRu: 'Цена хорошая.' },
    { sr: 'popust', ru: 'скидка', ex: 'Imamo popust.', exRu: 'У нас скидка.' },
    { sr: 'akcija', ru: 'акция, распродажа', ex: 'Danas je akcija.', exRu: 'Сегодня акция.' },
    { sr: 'kusur', ru: 'сдача', ex: 'Zadržite kusur.', exRu: 'Оставьте сдачу.' },
    { sr: 'gotovina', ru: 'наличные', ex: 'Gotovinom, molim.', exRu: 'Наличными, пожалуйста.' },
    { sr: 'platna kartica', ru: 'банковская карта', ex: 'Platićete karticom?', exRu: 'Заплатите картой?' },
    { sr: 'kesa', ru: 'пакет', ex: 'Treba mi kesa.', exRu: 'Мне нужен пакет.' },
    { sr: 'flaša', ru: 'бутылка', ex: 'Jedna flaša vode.', exRu: 'Одна бутылка воды.' },
    { sr: 'pakovanje', ru: 'упаковка', ex: 'Jedno pakovanje.', exRu: 'Одна упаковка.' },
    { sr: 'litar', ru: 'литр', ex: 'Dva litra mleka.', exRu: 'Два литра молока.' },
    { sr: 'pola', ru: 'половина', ex: 'Pola kilograma.', exRu: 'Полкило.' },
    { sr: 'povrće', ru: 'овощи', ex: 'Povrće je sveže.', exRu: 'Овощи свежие.' },
    { sr: 'voće', ru: 'фрукты', ex: 'Voće je skupo.', exRu: 'Фрукты дорогие.' },
    { sr: 'jabuka', ru: 'яблоко', ex: 'Jabuke su sveže.', exRu: 'Яблоки свежие.' },
    { sr: 'paradajz', ru: 'помидор', ex: 'Paradajz je jeftin.', exRu: 'Помидоры дешёвые.' },
    { sr: 'luk', ru: 'лук', ex: 'Treba mi luk.', exRu: 'Мне нужен лук.' },
    { sr: 'meso', ru: 'мясо', ex: 'Meso je skupo.', exRu: 'Мясо дорогое.' },
    { sr: 'rok trajanja', ru: 'срок годности', ex: 'Proverite rok trajanja.', exRu: 'Проверьте срок годности.' },
    { sr: 'radno vreme', ru: 'часы работы', ex: 'Radno vreme je od osam do dvadeset.', exRu: 'Часы работы с 8 до 20.' },
    { sr: 'otvoreno / zatvoreno', ru: 'открыто / закрыто', ex: 'Prodavnica je zatvorena.', exRu: 'Магазин закрыт.' },
    { sr: 'svež / sveža / sveže', ru: 'свежий', ex: 'Hleb je svež.', exRu: 'Хлеб свежий.' },
    { sr: 'skup / skupa / skupo', ru: 'дорогой', ex: 'Meso je skupo.', exRu: 'Мясо дорогое.' },
    { sr: 'jeftin / jeftina / jeftino', ru: 'дешёвый', ex: 'Voda je jeftina.', exRu: 'Вода дешёвая.' },
    { sr: 'ovaj / ova / ovo', ru: 'этот / эта / это', ex: 'Ovaj sir je dobar.', exRu: 'Этот сыр хороший.' },
    { sr: 'taj / ta / to', ru: 'тот / та / то', ex: 'Taj sok je skup.', exRu: 'Тот сок дорогой.' },
    { sr: 'onaj / ona / ono', ru: 'вон тот / та / то', ex: 'Onaj hleb je svež.', exRu: 'Вон тот хлеб свежий.' },
    { sr: 'nažalost', ru: 'к сожалению', ex: 'Nažalost, nemamo.', exRu: 'К сожалению, нет.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>Koliko košta ___ sir?</b> (Сколько стоит этот сыр?)',
      options: [
        { t: 'ovaj', ok: true, why: 'Верно. «Sir» — мужской род, значит «ovaj».' },
        { t: 'ova', ok: false, why: '<b>ova</b> — женский род (<i>ova kafa</i>).' },
        { t: 'ovo', ok: false, why: '<b>ovo</b> — средний род (<i>ovo pivo</i>).' },
        { t: 'ovu', ok: false, why: '<b>ovu</b> — женский род после глагола (<i>dajte mi ovu kafu</i>).' }
      ],
      rule: 'ovaj (м.р.), ova (ж.р.), ovo (ср.р.).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Dajte mi ___ kafu.</b> (Дайте мне этот кофе.)',
      options: [
        { t: 'ovu', ok: true, why: 'Верно. После глагола женский род: ova → ovu, как kafa → kafu.' },
        { t: 'ova', ok: false, why: '<b>ova</b> — начальная форма (подлежащее: <i>ova kafa je topla</i>).' },
        { t: 'ovaj', ok: false, why: '<b>ovaj</b> — мужской род.' },
        { t: 'ovo', ok: false, why: '<b>ovo</b> — средний род.' }
      ],
      rule: 'После глагола: ж.р. -a → -u (ova → ovu, kafa → kafu).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Treba mi ___ pivo.</b> (Мне нужно это пиво.)',
      options: [
        { t: 'ovo', ok: true, why: 'Верно. «Pivo» — средний род, и в этой форме слово не меняется.' },
        { t: 'ovaj', ok: false, why: '<b>ovaj</b> — мужской род.' },
        { t: 'ova', ok: false, why: '<b>ova</b> — женский род.' },
        { t: 'ovu', ok: false, why: '<b>ovu</b> — женский род после глагола.' }
      ],
      rule: 'ovaj (м.р.), ova (ж.р.), ovo (ср.р.).'
    },
    {
      type: 'choice', q: 'Выберите форму: <b>Koliko ___ jabuke?</b> (Сколько стоят яблоки?)',
      options: [
        { t: 'koštaju', ok: true, why: 'Верно. «Jabuke» — множественное число, значит «koštaju».' },
        { t: 'košta', ok: false, why: '<b>košta</b> — для одного предмета (<i>koliko košta sir?</i>).' },
        { t: 'koštam', ok: false, why: '<b>koštam</b> — «я стою».' },
        { t: 'koštate', ok: false, why: '<b>koštate</b> — «вы стоите».' }
      ],
      rule: 'košta (один), koštaju (несколько).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Platiću ___.</b> (Я заплачу картой.)',
      options: [
        { t: 'karticom', ok: true, why: 'Верно. Способ оплаты: слово + -om.' },
        { t: 'karticu', ok: false, why: '<b>karticu</b> — предмет после глагола (<i>imam karticu</i>), но не «чем платить».' },
        { t: 'kartica', ok: false, why: 'Начальная форма. Для «чем» нужно -om.' },
        { t: 'kartici', ok: false, why: '<b>kartici</b> — «на карте» (место).' }
      ],
      rule: 'Чем? — слово + -om (karticom, gotovinom, autobusom).'
    },
    {
      type: 'choice', q: 'Что значит <b>Dajte mi pola kilograma</b>?',
      options: [
        { t: 'Дайте мне полкило', ok: true, why: 'Верно. «Pola» — половина.' },
        { t: 'Дайте мне полтора килограмма', ok: false, why: 'Полтора — <i>kilogram i po</i>.' },
        { t: 'Дайте мне два килограмма', ok: false, why: 'Два килограмма — <i>dva kilograma</i>.' },
        { t: 'Дайте мне четверть килограмма', ok: false, why: 'Четверть — <i>četvrt</i>.' }
      ],
      rule: 'pola kilograma = 0,5 кг.'
    },
    {
      type: 'choice', q: 'Что значит <b>Nemam sitno</b>?',
      options: [
        { t: 'У меня нет мелочи', ok: true, why: 'Верно. «Sitno» — мелкие деньги, мелочь.' },
        { t: 'У меня нет времени', ok: false, why: '«Нет времени» — <i>nemam vremena</i>.' },
        { t: 'У меня нет наличных совсем', ok: false, why: 'Речь о мелких деньгах, а не обо всех наличных.' },
        { t: 'У меня нет карты', ok: false, why: '«Карта» — <i>kartica</i>.' }
      ],
      rule: 'sitno = мелочь, kusur = сдача.'
    },
    {
      type: 'choice', q: 'Что значит вопрос продавца <b>Treba li vam kesa?</b>',
      options: [
        { t: 'Вам нужен пакет?', ok: true, why: 'Верно. «Kesa» — пакет, «treba li vam» — «нужен ли вам».' },
        { t: 'Вам нужна касса?', ok: false, why: 'Касса — <i>kasa</i>. Слова похожи, но разные.' },
        { t: 'Вам нужна помощь?', ok: false, why: 'Помощь — <i>pomoć</i>.' },
        { t: 'У вас есть пакет?', ok: false, why: '«Есть» — «imate li». Здесь «treba» — «нужно».' }
      ],
      rule: 'Treba li vam…? = Вам нужно…?'
    },
    {
      type: 'tf', q: 'Слово <b>skup</b> означает «дешёвый».',
      answer: false,
      why: 'Нет. «Skup» — «дорогой». «Дешёвый» — <i>jeftin</i>. Эту пару нужно запомнить сразу.',
      rule: 'skup = дорогой; jeftin = дешёвый.'
    },
    {
      type: 'order', q: 'Составьте просьбу: <b>«Дайте мне полкило, пожалуйста»</b>',
      words: ['Dajte', 'mi', 'pola', 'kilograma', 'molim'], extra: ['kilogram', 'ja'],
      why: '«Dajte» (приказ на «вы») + «mi» (мне) + «pola» + «kilograma» (после «pola» нужна форма -a) + «molim». «Ja» здесь не нужно, а «kilogram» — начальная форма.',
      rule: 'pola + родительный (kilograma).'
    }
  ]
};

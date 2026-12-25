window.LESSONS[12] = {
  title: 'Отели и уборка',
  goals: [
    'Встретить гостя и предложить помощь: <b>Mogu li da vam pomognem?</b>',
    'Использовать короткие местоимения: <b>me, te, ga, nas, vas</b> и <b>mi, ti, mu, nam, vam</b>',
    'Назвать вещи в номере и инвентарь для уборки',
    'Сказать, что в номере что-то не работает или грязное'
  ],
  dialog: {
    title: 'Жалоба гостя',
    lines: [
      { who: 'Gost', sr: 'Izvinite, klima u sobi ne radi.', ru: 'Извините, кондиционер в номере не работает.' },
      { who: 'Sobarica', sr: 'Žao mi je. Koji je broj sobe?', ru: 'Мне жаль. Какой номер комнаты?' },
      { who: 'Gost', sr: 'Soba broj dvanaest.', ru: 'Комната номер двенадцать.' },
      { who: 'Sobarica', sr: 'Javiću recepciji odmah.', ru: 'Я сразу сообщу на ресепшен.' },
      { who: 'Gost', sr: 'Treba mi i još jedan peškir.', ru: 'Мне нужно ещё одно полотенце.' },
      { who: 'Sobarica', sr: 'Naravno. Doneću vam peškir.', ru: 'Конечно. Принесу вам полотенце.' },
      { who: 'Gost', sr: 'Hvala.', ru: 'Спасибо.' },
      { who: 'Sobarica', sr: 'Nema na čemu. Prijatan boravak!', ru: 'Не за что. Приятного пребывания!' }
    ]
  },
  grammar: [
    {
      title: 'Короткие местоимения «меня / мне»',
      html: '<table><tr><th>Лицо</th><th>Кого? (<i>vidim ga</i>)</th><th>Кому? (<i>dajem mu</i>)</th></tr>' +
        '<tr><td>я</td><td><b>me</b> (меня)</td><td><b>mi</b> (мне)</td></tr>' +
        '<tr><td>ты</td><td><b>te</b> (тебя)</td><td><b>ti</b> (тебе)</td></tr>' +
        '<tr><td>он / оно</td><td><b>ga</b> (его)</td><td><b>mu</b> (ему)</td></tr>' +
        '<tr><td>она</td><td><b>je</b> (её)</td><td><b>joj</b> (ей)</td></tr>' +
        '<tr><td>мы</td><td><b>nas</b> (нас)</td><td><b>nam</b> (нам)</td></tr>' +
        '<tr><td>вы</td><td><b>vas</b> (вас)</td><td><b>vam</b> (вам)</td></tr>' +
        '<tr><td>они</td><td><b>ih</b> (их)</td><td><b>im</b> (им)</td></tr></table>' +
        '<p><b>Примеры:</b> <i>Vidim vas. Pozovite me. Javite mi. Doneću vam peškir. Treba li vam nešto?</i></p>' +
        '<div class="tip">Как и <b>sam / ću</b>, эти слова стоят <b>вторыми</b> в предложении: <i>Možete li da mi pomognete?</i> В начале предложения их не ставят.</div>'
    },
    {
      title: 'Предложить помощь',
      html: '<ul><li><b>Mogu li da vam pomognem?</b> — Могу вам помочь?</li>' +
        '<li><b>Treba li vam nešto?</b> — Вам что-нибудь нужно?</li>' +
        '<li><b>Želite li…?</b> — Хотите ли вы…?</li>' +
        '<li><b>Izvolite</b> — Пожалуйста (когда передаёте что-то).</li>' +
        '<li><b>Žao mi je</b> — Мне жаль, извините (о проблеме).</li></ul>'
    },
    {
      title: 'Чистый, грязный, не работает',
      html: '<table><tr><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th></th></tr>' +
        '<tr><td>čist</td><td>čista</td><td>čisto</td><td>чистый</td></tr>' +
        '<tr><td>prljav</td><td>prljava</td><td>prljavo</td><td>грязный</td></tr></table>' +
        '<p><i>Peškir je prljav. Soba je čista. Kupatilo je čisto.</i></p>' +
        '<p><b>ne radi</b> — не работает: <i>Klima ne radi. Televizor ne radi. Lift ne radi.</i></p>'
    },
    {
      title: 'Номер комнаты и действия',
      html: '<p><i>Soba broj dvanaest</i> (комната № 12), <i>Ključ od sobe</i>, <i>Prijava</i> (заселение), <i>Odjava</i> (выезд).</p>' +
        '<p>Что вы делаете в номере: <b>čistim</b> (убираю), <b>menjam</b> posteljinu (меняю), <b>usisavam</b> (пылесошу), <b>brišem</b> (вытираю), <b>perem</b> (стираю, мою).</p>'
    }
  ],
  phrases: [
    { sr: 'Dobro došli!', ru: 'Добро пожаловать!', pron: 'добро дошли' },
    { sr: 'Imate li rezervaciju?', ru: 'У вас есть бронь?', pron: 'имате ли резервацийу' },
    { sr: 'Na koje ime?', ru: 'На какое имя?', pron: 'на коие име' },
    { sr: 'Izvolite ključ', ru: 'Пожалуйста, ваш ключ', pron: 'изволите ключ' },
    { sr: 'Soba broj dvanaest je na spratu', ru: 'Комната № 12 на втором этаже (на этаже)', pron: 'соба брой дванаест е на спрату' },
    { sr: 'Mogu li da vam pomognem?', ru: 'Могу вам помочь?', pron: 'могу ли да вам помогнем' },
    { sr: 'Treba li vam nešto?', ru: 'Вам что-нибудь нужно?', pron: 'треба ли вам нешто' },
    { sr: 'Doneću vam peškir', ru: 'Я принесу вам полотенце', pron: 'донечу вам пешкир' },
    { sr: 'Klima ne radi', ru: 'Кондиционер не работает', pron: 'клима не ради' },
    { sr: 'Žao mi je', ru: 'Мне жаль, простите', pron: 'жао ми е' },
    { sr: 'Javiću recepciji', ru: 'Я сообщу на ресепшен', pron: 'явичу рецепцийи' },
    { sr: 'Čistim sobu broj dvanaest', ru: 'Я убираю комнату № 12', pron: 'чистим собу брой дванаест' },
    { sr: 'Menjam posteljinu', ru: 'Я меняю постельное бельё', pron: 'меням постельину' },
    { sr: 'Doručak je od sedam do deset', ru: 'Завтрак с семи до десяти', pron: 'доручак е од седам до десет' },
    { sr: 'Prijatan boravak!', ru: 'Приятного пребывания!', pron: 'прийатан боравак' }
  ],
  vocab: [
    { sr: 'recepcija', ru: 'ресепшен', ex: 'Recepcija je tamo.', exRu: 'Ресепшен там.' },
    { sr: 'gost', ru: 'гость', ex: 'Gost je u sobi.', exRu: 'Гость в номере.' },
    { sr: 'rezervacija', ru: 'бронь', ex: 'Imam rezervaciju.', exRu: 'У меня есть бронь.' },
    { sr: 'jednokrevetna soba', ru: 'одноместный номер', ex: 'Imamo jednokrevetnu sobu.', exRu: 'У нас есть одноместный номер.' },
    { sr: 'dvokrevetna soba', ru: 'двухместный номер', ex: 'Treba nam dvokrevetna soba.', exRu: 'Нам нужен двухместный номер.' },
    { sr: 'prijava', ru: 'заселение', ex: 'Prijava je u dva.', exRu: 'Заселение в два.' },
    { sr: 'odjava', ru: 'выезд', ex: 'Odjava je u deset.', exRu: 'Выезд в десять.' },
    { sr: 'krevet', ru: 'кровать', ex: 'Krevet je velik.', exRu: 'Кровать большая.' },
    { sr: 'posteljina', ru: 'постельное бельё', ex: 'Menjam posteljinu.', exRu: 'Я меняю бельё.' },
    { sr: 'jastuk', ru: 'подушка', ex: 'Treba mi jastuk.', exRu: 'Мне нужна подушка.' },
    { sr: 'ćebe', ru: 'одеяло, плед', ex: 'Treba mi ćebe.', exRu: 'Мне нужно одеяло.' },
    { sr: 'peškir', ru: 'полотенце', ex: 'Doneću vam peškir.', exRu: 'Принесу вам полотенце.' },
    { sr: 'sapun', ru: 'мыло', ex: 'Sapun je u kupatilu.', exRu: 'Мыло в ванной.' },
    { sr: 'šampon', ru: 'шампунь', ex: 'Treba mi šampon.', exRu: 'Мне нужен шампунь.' },
    { sr: 'toalet papir', ru: 'туалетная бумага', ex: 'Treba mi toalet papir.', exRu: 'Мне нужна туалетная бумага.' },
    { sr: 'kupatilo', ru: 'ванная', ex: 'Kupatilo je čisto.', exRu: 'Ванная чистая.' },
    { sr: 'tuš', ru: 'душ', ex: 'Tuš ne radi.', exRu: 'Душ не работает.' },
    { sr: 'ogledalo', ru: 'зеркало', ex: 'Ogledalo je prljavo.', exRu: 'Зеркало грязное.' },
    { sr: 'prozor', ru: 'окно', ex: 'Prozor je otvoren.', exRu: 'Окно открыто.' },
    { sr: 'vrata', ru: 'дверь (мн.ч.)', ex: 'Vrata su zatvorena.', exRu: 'Дверь закрыта.' },
    { sr: 'klima', ru: 'кондиционер', ex: 'Klima ne radi.', exRu: 'Кондиционер не работает.' },
    { sr: 'lift', ru: 'лифт', ex: 'Lift ne radi.', exRu: 'Лифт не работает.' },
    { sr: 'usisivač', ru: 'пылесос', ex: 'Gde je usisivač?', exRu: 'Где пылесос?' },
    { sr: 'metla', ru: 'метла, веник', ex: 'Metla je tamo.', exRu: 'Метла там.' },
    { sr: 'krpa', ru: 'тряпка', ex: 'Treba mi krpa.', exRu: 'Мне нужна тряпка.' },
    { sr: 'kofa', ru: 'ведро', ex: 'Kofa je puna.', exRu: 'Ведро полное.' },
    { sr: 'sredstvo za čišćenje', ru: 'чистящее средство', ex: 'Treba mi sredstvo za čišćenje.', exRu: 'Мне нужно чистящее средство.' },
    { sr: 'smeće', ru: 'мусор', ex: 'Smeće je u kanti.', exRu: 'Мусор в ведре.' },
    { sr: 'sobarica', ru: 'горничная', ex: 'Ona je sobarica.', exRu: 'Она горничная.' },
    { sr: 'čist / čista / čisto', ru: 'чистый', ex: 'Soba je čista.', exRu: 'Комната чистая.' },
    { sr: 'prljav / prljava / prljavo', ru: 'грязный', ex: 'Peškir je prljav.', exRu: 'Полотенце грязное.' },
    { sr: 'brisati (brišem)', ru: 'вытирать', ex: 'Brišem sto.', exRu: 'Я вытираю стол.' },
    { sr: 'prati (perem)', ru: 'мыть, стирать', ex: 'Perem čaše.', exRu: 'Я мою стаканы.' },
    { sr: 'usisavati (usisavam)', ru: 'пылесосить', ex: 'Usisavam sobu.', exRu: 'Я пылесошу комнату.' },
    { sr: 'menjati (menjam)', ru: 'менять', ex: 'Menjam peškire.', exRu: 'Я меняю полотенца.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Выберите слово: <b>Vidim ___.</b> (Я вижу вас.)',
      options: [
        { t: 'vas', ok: true, why: 'Верно. «Vas» — «вас» (кого?).' },
        { t: 'vam', ok: false, why: '<b>vam</b> — «вам» (кому?).' },
        { t: 'vi', ok: false, why: '<b>vi</b> — «вы» (подлежащее), после глагола не подходит.' },
        { t: 'mi', ok: false, why: '<b>mi</b> — «мне».' }
      ],
      rule: 'Кого? me, te, ga/je, nas, vas, ih. Кому? mi, ti, mu/joj, nam, vam, im.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Javite ___, molim.</b> (Сообщите мне, пожалуйста.)',
      options: [
        { t: 'mi', ok: true, why: 'Верно. «Javite mi» — кому? мне.' },
        { t: 'me', ok: false, why: '<b>me</b> — «меня» (кого?).' },
        { t: 'ja', ok: false, why: '<b>ja</b> — «я», здесь не подходит.' },
        { t: 'moj', ok: false, why: '<b>moj</b> — «мой».' }
      ],
      rule: 'Кому? mi, ti, mu/joj, nam, vam, im.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Doneću ___ peškir.</b> (Я принесу вам полотенце.)',
      options: [
        { t: 'vam', ok: true, why: 'Верно. «Вам» (кому?) — <b>vam</b>.' },
        { t: 'vas', ok: false, why: '<b>vas</b> — «вас» (кого?).' },
        { t: 'vi', ok: false, why: '<b>vi</b> — «вы», здесь не подходит.' },
        { t: 'ti', ok: false, why: '<b>ti</b> — «тебе» (на «ты»).' }
      ],
      rule: 'Кому? mi, ti, mu/joj, nam, vam, im.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Pozovite ___, molim.</b> (Позвоните мне / позовите меня.)',
      options: [
        { t: 'me', ok: true, why: 'Верно. «Pozvati» требует «кого?» — <b>me</b>.' },
        { t: 'mi', ok: false, why: '<b>mi</b> — «мне» (кому?).' },
        { t: 'ja', ok: false, why: '<b>ja</b> — «я».' },
        { t: 'moj', ok: false, why: '<b>moj</b> — «мой».' }
      ],
      rule: 'Кого? me, te, ga/je, nas, vas, ih.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Treba li ___ nešto?</b> (Вам что-нибудь нужно?)',
      options: [
        { t: 'vam', ok: true, why: 'Верно. Treba + кому? → «vam» (как «treba mi», «treba nam»).' },
        { t: 'vas', ok: false, why: '<b>vas</b> — «кого?». С «treba» используется «кому?».' },
        { t: 'vi', ok: false, why: '<b>vi</b> — подлежащее.' },
        { t: 'ih', ok: false, why: '<b>ih</b> — «их».' }
      ],
      rule: 'treba + mi, ti, mu/joj, nam, vam, im.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Soba je ___.</b> (Комната чистая.)',
      options: [
        { t: 'čista', ok: true, why: 'Верно. «Soba» — женский род, поэтому «čista».' },
        { t: 'čist', ok: false, why: '<b>čist</b> — мужской род (peškir je čist).' },
        { t: 'čisto', ok: false, why: '<b>čisto</b> — средний род (kupatilo je čisto).' },
        { t: 'čisti', ok: false, why: 'Такая форма не подходит после «je» с женским словом.' }
      ],
      rule: 'м.р. čist, ж.р. čista, ср.р. čisto.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Peškir je ___.</b> (Полотенце грязное.)',
      options: [
        { t: 'prljav', ok: true, why: 'Верно. «Peškir» — мужской род, значит «prljav».' },
        { t: 'prljava', ok: false, why: '<b>prljava</b> — женский род (soba je prljava).' },
        { t: 'prljavo', ok: false, why: '<b>prljavo</b> — средний род (ogledalo je prljavo).' },
        { t: 'prljave', ok: false, why: 'Это множественное число женского рода.' }
      ],
      rule: 'м.р. prljav, ж.р. prljava, ср.р. prljavo.'
    },
    {
      type: 'choice', q: 'Что значит <b>Klima ne radi</b>?',
      options: [
        { t: 'Кондиционер не работает', ok: true, why: 'Верно. «Ne radi» — «не работает» (о технике).' },
        { t: 'Кондиционер не нужен', ok: false, why: '«Не нужен» — <i>ne treba</i>.' },
        { t: 'Кондиционер сломал клиент', ok: false, why: 'Про человека тут ничего нет.' },
        { t: 'Кондиционер холодный', ok: false, why: 'Холодный — <i>hladan</i>.' }
      ],
      rule: 'ne radi = не работает.'
    },
    {
      type: 'choice', q: 'Что значит вопрос на ресепшене: <b>Na koje ime?</b>',
      options: [
        { t: 'На какое имя?', ok: true, why: 'Верно. Спрашивают, на чьё имя оформлена бронь.' },
        { t: 'В какой комнате?', ok: false, why: 'Комната — <i>soba</i>.' },
        { t: 'На какой этаж?', ok: false, why: 'Этаж — <i>sprat</i>.' },
        { t: 'На какое время?', ok: false, why: 'Время — <i>vreme</i>.' }
      ],
      rule: 'Na koje ime? = На какое имя?'
    },
    {
      type: 'order', q: 'Составьте вопрос: <b>«Могу вам помочь?»</b>',
      words: ['Mogu', 'li', 'da', 'vam', 'pomognem'], extra: ['vas', 'mi'],
      why: '«Vam» — «кому? вам» (помочь — кому). «Vas» — «кого?», «mi» — «мне».',
      rule: 'Mogu li da vam pomognem?'
    }
  ]
};

window.LESSONS[16] = {
  title: 'Документы и договор',
  goals: [
    'Назвать свои документы и сроки: <b>Boravak važi do maja</b>',
    'Понимать главные слова трудового договора',
    'Задавать вопросы по условиям: плата, испытательный срок, срок уведомления',
    'Не подписывать, если не поняли: <b>Možete li da mi objasnite?</b>'
  ],
  dialog: {
    title: 'Оформление на работу',
    lines: [
      { who: 'Jovana', sr: 'Imate li pasoš i radnu dozvolu?', ru: 'У вас есть паспорт и разрешение на работу?' },
      { who: 'Ivan', sr: 'Imam pasoš i boravak. Radnu dozvolu čekam.', ru: 'У меня есть паспорт и вид на жительство. Разрешения на работу жду.' },
      { who: 'Jovana', sr: 'Do kada važi vaš boravak?', ru: 'До какого времени действует ваш вид на жительство?' },
      { who: 'Ivan', sr: 'Važi do decembra.', ru: 'Действует до декабря.' },
      { who: 'Jovana', sr: 'Dobro. Potreban nam je i vaš broj računa.', ru: 'Хорошо. Нам нужен также номер вашего счёта.' },
      { who: 'Ivan', sr: 'Evo ga.', ru: 'Вот он.' },
      { who: 'Jovana', sr: 'Potpišite ugovor, molim. Probni rad traje dva meseca.', ru: 'Подпишите договор, пожалуйста. Испытательный срок длится два месяца.' },
      { who: 'Ivan', sr: 'Mogu li da dobijem kopiju?', ru: 'Могу я получить копию?' },
      { who: 'Jovana', sr: 'Naravno.', ru: 'Конечно.' }
    ]
  },
  grammar: [
    {
      title: 'Важно',
      html: '<div class="note">Правила оформления иностранцев (разрешения, сроки, документы) меняются. Этот урок учит <b>языку</b>, а не юридическим процедурам. Актуальные требования уточняйте у работодателя, в полиции или на официальных сайтах государственных органов.</div>'
    },
    {
      title: 'Документы и «до какого срока»',
      html: '<table><tr><th>Документ</th><th>Значение</th></tr>' +
        '<tr><td><b>pasoš</b></td><td>загранпаспорт</td></tr>' +
        '<tr><td><b>lična karta</b></td><td>удостоверение личности</td></tr>' +
        '<tr><td><b>viza</b></td><td>виза</td></tr>' +
        '<tr><td><b>privremeni boravak</b></td><td>временное пребывание</td></tr>' +
        '<tr><td><b>stalni boravak</b></td><td>постоянное пребывание</td></tr>' +
        '<tr><td><b>radna dozvola</b></td><td>разрешение на работу</td></tr>' +
        '<tr><td><b>prijava boravišta</b></td><td>регистрация места проживания</td></tr>' +
        '<tr><td><b>EBS broj</b></td><td>идентификационный номер иностранца</td></tr></table>' +
        '<p><b>Do kada važi?</b> — До какого времени действует? <b>Važi do maja.</b> <b>Ističe u maju.</b> (истекает в мае)</p>' +
        '<p>Месяц после <b>do</b> — в форме «как после nemam»: <i>mart → do marta, maj → do maja, jun → do juna, avgust → do avgusta, decembar → do decembra</i>. А «в мае» — <b>u maju</b>.</p>' +
        '<p>Месяцы: januar, februar, mart, april, maj, jun, jul, avgust, septembar, oktobar, novembar, decembar.</p>'
    },
    {
      title: 'Что такое «ugovor»: ключевые слова',
      html: '<table><tr><th>Слово</th><th>Значение</th></tr>' +
        '<tr><td><b>ugovor o radu</b></td><td>трудовой договор</td></tr>' +
        '<tr><td><b>na određeno vreme</b></td><td>срочный (на определённый срок)</td></tr>' +
        '<tr><td><b>na neodređeno vreme</b></td><td>бессрочный</td></tr>' +
        '<tr><td><b>probni rad</b></td><td>испытательный срок</td></tr>' +
        '<tr><td><b>otkazni rok</b></td><td>срок предупреждения об увольнении</td></tr>' +
        '<tr><td><b>plata</b>: <b>neto / bruto</b></td><td>на руки / до налогов</td></tr>' +
        '<tr><td><b>doprinosi, porez</b></td><td>взносы, налог</td></tr>' +
        '<tr><td><b>zdravstveno osiguranje</b></td><td>медицинская страховка</td></tr></table>'
    },
    {
      title: 'Вопросы перед подписью',
      html: '<ul><li><b>Šta piše u ugovoru?</b> — Что написано в договоре?</li>' +
        '<li><b>Da li je ugovor na određeno ili neodređeno vreme?</b></li>' +
        '<li><b>Koliki je otkazni rok?</b> — Какой срок уведомления?</li>' +
        '<li><b>Da li je plata neto ili bruto?</b></li>' +
        '<li><b>Da li ću imati zdravstveno osiguranje?</b></li>' +
        '<li><b>Da li se plaćaju prekovremeni sati?</b></li></ul>' +
        '<div class="tip"><b>Правило:</b> если не поняли, не подписывайте сразу. Скажите: <b>Ne razumem. Možete li da mi objasnite?</b> или <b>Treba mi vreme da pročitam ugovor.</b> Попросите копию: <b>Mogu li da dobijem kopiju ugovora?</b></div>'
    },
    {
      title: 'Номера и написание',
      html: '<p>Номер чего-то: <b>broj</b> + слово в форме «как после nemam»: <i>broj telefona, broj računa, broj pasoša</i>.</p>' +
        '<p>Попросить назвать по буквам: <b>Kako se piše vaše prezime?</b> — <b>Slovo po slovo, molim.</b> Попросить перевод: <b>Možete li da mi prevedete?</b></p>'
    }
  ],
  phrases: [
    { sr: 'Imam pasoš i boravak', ru: 'У меня есть паспорт и вид на жительство', pron: 'имам пасош и боравак' },
    { sr: 'Čekam radnu dozvolu', ru: 'Я жду разрешение на работу', pron: 'чекам радну дозволу' },
    { sr: 'Do kada važi moj boravak?', ru: 'До какого времени действует мой вид на жительство?', pron: 'до када важи мой боравак' },
    { sr: 'Važi do maja', ru: 'Действует до мая', pron: 'важи до майа' },
    { sr: 'Gde da predam zahtev?', ru: 'Куда мне подать заявление?', pron: 'где да предам захтев' },
    { sr: 'Treba mi potvrda', ru: 'Мне нужна справка', pron: 'треба ми потврда' },
    { sr: 'Imam kopiju i original', ru: 'У меня есть копия и оригинал', pron: 'имам копию и оригинал' },
    { sr: 'Potpišite ugovor, molim', ru: 'Подпишите договор, пожалуйста', pron: 'потпишите уговор молим' },
    { sr: 'Šta piše u ugovoru?', ru: 'Что написано в договоре?', pron: 'шта пише у уговору' },
    { sr: 'Koliki je otkazni rok?', ru: 'Какой срок уведомления об увольнении?', pron: 'колики е отказни рок' },
    { sr: 'Da li ću imati zdravstveno osiguranje?', ru: 'Будет ли у меня медицинская страховка?', pron: 'да ли чу имати здравствено осигурање' },
    { sr: 'Ne razumem. Možete li da mi objasnite?', ru: 'Я не понимаю. Можете мне объяснить?', pron: 'не разумем можете ли да ми объясните' },
    { sr: 'Možete li da mi prevedete?', ru: 'Можете мне перевести?', pron: 'можете ли да ми преведете' },
    { sr: 'Mogu li da dobijem kopiju ugovora?', ru: 'Могу получить копию договора?', pron: 'могу ли да добийем копију уговора' },
    { sr: 'Kako se piše vaše prezime?', ru: 'Как пишется ваша фамилия?', pron: 'како се пише ваше презиме' }
  ],
  vocab: [
    { sr: 'lična karta', ru: 'удостоверение личности', ex: 'Imam ličnu kartu.', exRu: 'У меня есть удостоверение.' },
    { sr: 'viza', ru: 'виза', ex: 'Imam vizu.', exRu: 'У меня есть виза.' },
    { sr: 'privremeni boravak', ru: 'временное пребывание', ex: 'Imam privremeni boravak.', exRu: 'У меня временное пребывание.' },
    { sr: 'stalni boravak', ru: 'постоянное пребывание', ex: 'Tražim stalni boravak.', exRu: 'Я подаю на постоянное пребывание.' },
    { sr: 'prijava boravišta', ru: 'регистрация места проживания', ex: 'Treba mi prijava boravišta.', exRu: 'Мне нужна регистрация проживания.' },
    { sr: 'EBS broj', ru: 'идентификационный номер иностранца', ex: 'Imam EBS broj.', exRu: 'У меня есть EBS-номер.' },
    { sr: 'ugovor o radu', ru: 'трудовой договор', ex: 'Imam ugovor o radu.', exRu: 'У меня есть трудовой договор.' },
    { sr: 'na određeno vreme', ru: 'на определённый срок', ex: 'Ugovor je na određeno vreme.', exRu: 'Договор срочный.' },
    { sr: 'na neodređeno vreme', ru: 'бессрочно', ex: 'Ugovor je na neodređeno vreme.', exRu: 'Договор бессрочный.' },
    { sr: 'otkazni rok', ru: 'срок уведомления об увольнении', ex: 'Otkazni rok je mesec dana.', exRu: 'Срок уведомления — месяц.' },
    { sr: 'zdravstveno osiguranje', ru: 'медицинская страховка', ex: 'Imam zdravstveno osiguranje.', exRu: 'У меня есть медстраховка.' },
    { sr: 'doprinosi', ru: 'взносы', ex: 'Doprinosi su plaćeni.', exRu: 'Взносы оплачены.' },
    { sr: 'porez', ru: 'налог', ex: 'Porez je u plati.', exRu: 'Налог включён в зарплату.' },
    { sr: 'broj računa', ru: 'номер счёта', ex: 'Evo moj broj računa.', exRu: 'Вот номер моего счёта.' },
    { sr: 'tekući račun', ru: 'текущий счёт', ex: 'Imam tekući račun.', exRu: 'У меня есть текущий счёт.' },
    { sr: 'opština', ru: 'муниципалитет, районная администрация', ex: 'Idem u opštinu.', exRu: 'Я иду в администрацию.' },
    { sr: 'policija', ru: 'полиция', ex: 'Idem u policiju.', exRu: 'Я иду в полицию.' },
    { sr: 'šalter', ru: 'окошко, стойка обслуживания', ex: 'Šalter je tamo.', exRu: 'Окошко там.' },
    { sr: 'formular', ru: 'бланк, форма', ex: 'Popunite formular.', exRu: 'Заполните бланк.' },
    { sr: 'zahtev', ru: 'заявление, запрос', ex: 'Predajem zahtev.', exRu: 'Я подаю заявление.' },
    { sr: 'potvrda', ru: 'справка, подтверждение', ex: 'Treba mi potvrda.', exRu: 'Мне нужна справка.' },
    { sr: 'kopija', ru: 'копия', ex: 'Imam kopiju.', exRu: 'У меня есть копия.' },
    { sr: 'original', ru: 'оригинал', ex: 'Imam original.', exRu: 'У меня есть оригинал.' },
    { sr: 'prevod', ru: 'перевод', ex: 'Treba mi prevod.', exRu: 'Мне нужен перевод.' },
    { sr: 'sudski tumač', ru: 'присяжный переводчик', ex: 'Treba mi sudski tumač.', exRu: 'Мне нужен присяжный переводчик.' },
    { sr: 'važiti (važi)', ru: 'действовать', ex: 'Boravak važi do maja.', exRu: 'Вид на жительство действует до мая.' },
    { sr: 'isteći (ističe)', ru: 'истекать', ex: 'Dozvola ističe u maju.', exRu: 'Разрешение истекает в мае.' },
    { sr: 'rok', ru: 'срок', ex: 'Koji je rok?', exRu: 'Какой срок?' },
    { sr: 'taksa', ru: 'пошлина, сбор', ex: 'Koliko je taksa?', exRu: 'Сколько стоит пошлина?' },
    { sr: 'uplatnica', ru: 'платёжка (квитанция)', ex: 'Treba mi uplatnica.', exRu: 'Мне нужна квитанция.' },
    { sr: 'objasniti (objasnim)', ru: 'объяснить', ex: 'Objasnite mi, molim vas.', exRu: 'Объясните мне, пожалуйста.' },
    { sr: 'prevesti (prevedem)', ru: 'перевести', ex: 'Prevedite mi, molim vas.', exRu: 'Переведите мне, пожалуйста.' },
    { sr: 'pročitati (pročitam)', ru: 'прочитать', ex: 'Treba mi vreme da pročitam.', exRu: 'Мне нужно время, чтобы прочитать.' },
    { sr: 'predati (predam)', ru: 'подать, сдать', ex: 'Gde da predam zahtev?', exRu: 'Куда мне подать заявление?' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Что значит вопрос <b>Do kada važi vaš boravak?</b>',
      options: [
        { t: 'До какого времени действует ваш вид на жительство?', ok: true, why: 'Верно. «Do kada» — «до какого времени», «važi» — «действует».' },
        { t: 'Где вы проживаете?', ok: false, why: '«Где» — <i>gde</i>.' },
        { t: 'Когда вы приехали?', ok: false, why: 'Прошедшее время — <i>kada ste došli</i>.' },
        { t: 'Сколько стоит ваш вид на жительство?', ok: false, why: 'Цена — <i>koliko košta</i>.' }
      ],
      rule: 'Do kada važi…? = До какого времени действует…?'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Dozvola važi do ___.</b> (Разрешение действует до марта.)',
      options: [
        { t: 'marta', ok: true, why: 'Верно. После «do» месяц получает -a: mart → marta.' },
        { t: 'mart', ok: false, why: 'Начальная форма не подходит после «do».' },
        { t: 'martu', ok: false, why: '<b>martu</b> — «в марте» (<i>u martu</i>), а не «до марта».' },
        { t: 'marte', ok: false, why: 'Окончание -e бывает у женского рода, а «mart» — мужской.' }
      ],
      rule: 'do + родительный (mart → marta). В марте: u martu.'
    },
    {
      type: 'choice', q: 'Что значит <b>Ugovor je na određeno vreme</b>?',
      options: [
        { t: 'Договор срочный (на определённый срок)', ok: true, why: 'Верно. «Određeno» — определённое, ограниченное.' },
        { t: 'Договор бессрочный', ok: false, why: 'Бессрочный — <i>na neodređeno vreme</i>. Не путайте!' },
        { t: 'Договор на испытательный срок', ok: false, why: 'Испытательный срок — <i>probni rad</i>.' },
        { t: 'Договор почасовой', ok: false, why: '«Почасовой» — <i>po satu</i>.' }
      ],
      rule: 'na određeno = срочный; na neodređeno = бессрочный.'
    },
    {
      type: 'choice', q: 'Что значит <b>otkazni rok</b>?',
      options: [
        { t: 'Срок предупреждения об увольнении', ok: true, why: 'Верно. «Otkaz» — увольнение / отказ, «rok» — срок.' },
        { t: 'Срок испытания', ok: false, why: 'Это <i>probni rad</i>.' },
        { t: 'Срок действия договора', ok: false, why: 'Срок действия договора — <i>trajanje ugovora</i>.' },
        { t: 'Срок выплаты зарплаты', ok: false, why: 'Выплата — <i>isplata</i>.' }
      ],
      rule: 'otkazni rok = срок уведомления.'
    },
    {
      type: 'choice', q: 'Что значит <b>Plata je neto</b>?',
      options: [
        { t: 'Зарплата «на руки» (после налогов)', ok: true, why: 'Верно. «Neto» — «чистая», то есть то, что вы получаете.' },
        { t: 'Зарплата до налогов', ok: false, why: 'Это <i>bruto</i>.' },
        { t: 'Зарплата почасовая', ok: false, why: '«Почасовая» — <i>po satu</i>.' },
        { t: 'Зарплата договорная', ok: false, why: '«Договорная» — <i>po dogovoru</i>.' }
      ],
      rule: 'neto = на руки; bruto = до налогов.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Treba mi broj ___.</b> (Мне нужен номер счёта.)',
      options: [
        { t: 'računa', ok: true, why: 'Верно. «Broj» + слово в форме «как после nemam»: račun → računa.' },
        { t: 'račun', ok: false, why: 'Начальная форма не подходит после «broj».' },
        { t: 'računu', ok: false, why: '<b>računu</b> — «на счёте» (<i>na računu</i>).' },
        { t: 'računom', ok: false, why: '<b>računom</b> — «со счётом» (<i>sa računom</i>).' }
      ],
      rule: 'broj + родительный (broj računa, broj telefona).'
    },
    {
      type: 'choice', q: 'Вы не поняли условия договора. Что лучше сказать?',
      options: [
        { t: 'Ne razumem. Možete li da mi objasnite?', ok: true, why: 'Верно. Вежливо, понятно, и вы не подписываете то, чего не поняли.' },
        { t: 'Potpisaću odmah.', ok: false, why: 'Это «Я подпишу сразу», рискованно, если вы не поняли условия.' },
        { t: 'Ne treba mi ugovor.', ok: false, why: 'Это «Мне не нужен договор». Работа без договора — риск.' },
        { t: 'Nema problema.', ok: false, why: 'Это «Нет проблем», вы так подтвердите, что всё поняли.' }
      ],
      rule: 'Ne razumem. Možete li da mi objasnite?'
    },
    {
      type: 'tf', q: 'Слово <b>probni rad</b> означает «испытательный срок».',
      answer: true,
      why: 'Да. «Probni» — пробный, «rad» — работа. Обычно он указан в договоре.',
      rule: 'probni rad = испытательный срок.'
    },
    {
      type: 'choice', q: 'Что значит <b>Mogu li da dobijem kopiju ugovora?</b>',
      options: [
        { t: 'Могу ли я получить копию договора?', ok: true, why: 'Верно. «Kopiju ugovora» — копия договора.' },
        { t: 'Могу ли я подписать договор?', ok: false, why: 'Подписать — <i>potpisati</i>.' },
        { t: 'Могу ли я прочитать договор?', ok: false, why: 'Прочитать — <i>pročitati</i>.' },
        { t: 'Могу ли я отменить договор?', ok: false, why: 'Отказаться от договора — другое выражение.' }
      ],
      rule: 'Mogu li da dobijem…? = Могу ли я получить…?'
    },
    {
      type: 'order', q: 'Составьте просьбу: <b>«Можете мне перевести?»</b>',
      words: ['Možete', 'li', 'da', 'mi', 'prevedete'], extra: ['me', 'vam'],
      why: '«Mi» — кому? мне (перевести мне). «Me» — кого? меня, «vam» — вам.',
      rule: 'Možete li da mi + глагол.'
    }
  ]
};

window.LESSONS[6] = {
  title: 'Числа, время, деньги',
  goals: [
    'Считать от 0 до 1000 и называть суммы в динарах',
    'Спрашивать и называть время: <b>Koliko je sati?</b>',
    'Назвать дни недели и свой рабочий график',
    'Спросить про зарплату и условия оплаты'
  ],
  dialog: {
    title: 'График и зарплата',
    lines: [
      { who: 'Ivan', sr: 'Kada radim?', ru: 'Когда я работаю?' },
      { who: 'Marko', sr: 'Radite od ponedeljka do petka, od osam do četiri.', ru: 'Вы работаете с понедельника по пятницу, с восьми до четырёх.' },
      { who: 'Ivan', sr: 'A subotom?', ru: 'А по субботам?' },
      { who: 'Marko', sr: 'Vikendom ne radite.', ru: 'По выходным вы не работаете.' },
      { who: 'Ivan', sr: 'Koliko je plata?', ru: 'Какая зарплата?' },
      { who: 'Marko', sr: 'Plata je šezdeset hiljada dinara mesečno.', ru: 'Зарплата шестьдесят тысяч динаров в месяц.' },
      { who: 'Ivan', sr: 'A kada je isplata?', ru: 'А когда выплата?' },
      { who: 'Marko', sr: 'Platu dobijate jednom mesečno.', ru: 'Зарплату вы получаете раз в месяц.' }
    ]
  },
  grammar: [
    {
      title: 'Числа 0–20',
      html: '<table><tr><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>' +
        '<tr><td>nula</td><td>jedan</td><td>dva</td><td>tri</td><td>četiri</td><td>pet</td><td>šest</td><td>sedam</td><td>osam</td><td>devet</td><td>deset</td></tr></table>' +
        '<table><tr><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th></tr>' +
        '<tr><td>jedanaest</td><td>dvanaest</td><td>trinaest</td><td>četrnaest</td><td>petnaest</td></tr>' +
        '<tr><th>16</th><th>17</th><th>18</th><th>19</th><th>20</th></tr>' +
        '<tr><td>šesnaest</td><td>sedamnaest</td><td>osamnaest</td><td>devetnaest</td><td>dvadeset</td></tr></table>' +
        '<div class="tip">11–19 строятся одинаково: цифра + <b>-naest</b>. Не путайте <b>petnaest</b> (15) и <b>pedeset</b> (50).</div>'
    },
    {
      title: 'Десятки, сотни, тысячи',
      html: '<table><tr><th>20</th><th>30</th><th>40</th><th>50</th><th>60</th><th>70</th><th>80</th><th>90</th></tr>' +
        '<tr><td>dvadeset</td><td>trideset</td><td>četrdeset</td><td>pedeset</td><td>šezdeset</td><td>sedamdeset</td><td>osamdeset</td><td>devedeset</td></tr></table>' +
        '<table><tr><th>100</th><th>200</th><th>300</th><th>400</th><th>500</th><th>1000</th></tr>' +
        '<tr><td>sto</td><td>dvesta</td><td>trista</td><td>četiristo</td><td>petsto</td><td>hiljada</td></tr></table>' +
        '<p>Составные числа: просто друг за другом. <i>25 = dvadeset pet. 47 = četrdeset sedam. 150 = sto pedeset. 1500 = hiljadu petsto.</i></p>' +
        '<p>Суммы: <i>pet hiljada dinara</i> (5 000), <i>šezdeset hiljada dinara</i> (60 000), <i>sto evra</i> (100 евро).</p>' +
        '<div class="note">«1» и «2» меняются по роду: <b>jedan / jedna / jedno</b>, <b>dva / dve / dva</b> (для женского рода «dve»): <i>jedna kafa, dve kafe, dva piva</i>.</div>'
    },
    {
      title: 'Предметы со счётом',
      html: '<p>После числа слово меняется. Для заказов запомните образцы:</p>' +
        '<table><tr><th></th><th>1</th><th>2, 3, 4</th><th>5 и больше</th></tr>' +
        '<tr><td>kafa</td><td>jedna kafa</td><td>dve / tri / četiri <b>kafe</b></td><td>pet <b>kafa</b></td></tr>' +
        '<tr><td>pivo</td><td>jedno pivo</td><td>dva / tri / četiri <b>piva</b></td><td>pet <b>piva</b></td></tr>' +
        '<tr><td>sat</td><td>jedan sat</td><td>dva / tri / četiri <b>sata</b></td><td>pet <b>sati</b></td></tr>' +
        '<tr><td>dan</td><td>jedan dan</td><td>dva <b>dana</b></td><td>pet <b>dana</b></td></tr>' +
        '<tr><td>dinar</td><td>jedan dinar</td><td>dva <b>dinara</b></td><td>pet <b>dinara</b></td></tr></table>' +
        '<p>Деньги проще всего: «dinar» и «evro» после любых чисел остаются <b>dinara</b> и <b>evra</b>.</p>'
    },
    {
      title: 'Время и часы',
      html: '<p><b>Koliko je sati?</b> — Который час? <b>Osam je sati</b> / <b>Sada je osam sati.</b></p>' +
        '<table><tr><th>Время</th><th>Как сказать</th></tr>' +
        '<tr><td>в восемь (часов)</td><td><b>u osam (sati)</b></td></tr>' +
        '<tr><td>8:15</td><td>osam i petnaest</td></tr>' +
        '<tr><td>8:30</td><td>osam i trideset</td></tr>' +
        '<tr><td>с восьми до четырёх</td><td><b>od osam do četiri</b></td></tr>' +
        '<tr><td>утром / днём / вечером / ночью</td><td>ujutru / popodne / uveče / noću</td></tr></table>' +
        '<div class="note"><b>Ловушка:</b> <b>pola osam</b> — это 7:30 («половина восьмого»), а не 8:30. Если сомневаетесь, переспросите: «U osam i trideset?»</div>'
    },
    {
      title: 'Дни недели и график',
      html: '<table><tr><th>ponedeljak</th><th>utorak</th><th>sreda</th><th>četvrtak</th><th>petak</th><th>subota</th><th>nedelja</th></tr>' +
        '<tr><td>пн</td><td>вт</td><td>ср</td><td>чт</td><td>пт</td><td>сб</td><td>вс</td></tr></table>' +
        '<ul><li><b>u</b> + день = «в» этот день: <i>u petak, u subotu, u nedelju, u sredu</i> (женский род: -a → -u).</li>' +
        '<li><b>od … do …</b> = «с … по …»: <i>od ponedeljka do petka</i> (нужно запомнить как готовое выражение).</li>' +
        '<li>«По субботам, по воскресеньям, по выходным»: <i>subotom, nedeljom, vikendom</i>.</li>' +
        '<li>Смены: <i>prva smena</i> (первая), <i>druga smena</i> (вторая), <i>noćna smena</i> (ночная).</li></ul>' +
        '<p>Деньги: <i>po satu</i> (в час), <i>dnevno</i> (в день), <i>mesečno</i> (в месяц), <i>neto</i> (на руки), <i>bruto</i> (до налогов).</p>' +
        '<div class="note">«<b>nedelja</b>» — это и воскресенье, и неделя. Смысл понятен по контексту.</div>'
    }
  ],
  phrases: [
    { sr: 'Koliko je sati?', ru: 'Который час?', pron: 'колико е сати' },
    { sr: 'Sada je osam sati', ru: 'Сейчас восемь часов', pron: 'сада е осам сати' },
    { sr: 'U koliko sati počinje smena?', ru: 'В котором часу начинается смена?', pron: 'у колико сати починье смена' },
    { sr: 'Radim od osam do četiri', ru: 'Я работаю с восьми до четырёх', pron: 'радим од осам до четири' },
    { sr: 'Radim od ponedeljka do petka', ru: 'Я работаю с понедельника по пятницу', pron: 'радим од понеделька до петка' },
    { sr: 'Radim prvu smenu', ru: 'Я работаю в первую смену', pron: 'радим прву смену' },
    { sr: 'Radim noćnu smenu', ru: 'Я работаю в ночную смену', pron: 'радим ночну смену' },
    { sr: 'Vikendom ne radim', ru: 'По выходным я не работаю', pron: 'викендом не радим' },
    { sr: 'U nedelju ne radim', ru: 'В воскресенье я не работаю', pron: 'у неделю не радим' },
    { sr: 'Koliko je plata?', ru: 'Какая зарплата?', pron: 'колико е плата' },
    { sr: 'Plata je šezdeset hiljada dinara', ru: 'Зарплата шестьдесят тысяч динаров', pron: 'плата е шездесет хильада динара' },
    { sr: 'Koliko plaćate po satu?', ru: 'Сколько вы платите в час?', pron: 'колико плачате по сату' },
    { sr: 'Kada je isplata?', ru: 'Когда выплата зарплаты?', pron: 'када е исплата' },
    { sr: 'Da li se plaća prekovremeni rad?', ru: 'Оплачивается ли сверхурочная работа?', pron: 'да ли се плача прековремени рад' }
  ],
  vocab: [
    { sr: 'ponedeljak', ru: 'понедельник', ex: 'U ponedeljak radim.', exRu: 'В понедельник я работаю.' },
    { sr: 'utorak', ru: 'вторник', ex: 'U utorak ne radim.', exRu: 'Во вторник я не работаю.' },
    { sr: 'sreda', ru: 'среда', ex: 'U sredu radim.', exRu: 'В среду я работаю.' },
    { sr: 'četvrtak', ru: 'четверг', ex: 'U četvrtak radim.', exRu: 'В четверг я работаю.' },
    { sr: 'petak', ru: 'пятница', ex: 'U petak radim do četiri.', exRu: 'В пятницу я работаю до четырёх.' },
    { sr: 'subota', ru: 'суббота', ex: 'U subotu ne radim.', exRu: 'В субботу я не работаю.' },
    { sr: 'nedelja', ru: 'воскресенье; неделя', ex: 'U nedelju ne radim.', exRu: 'В воскресенье я не работаю.' },
    { sr: 'vikend', ru: 'выходные (сб, вс)', ex: 'Vikendom ne radim.', exRu: 'По выходным я не работаю.' },
    { sr: 'radni dan', ru: 'рабочий день', ex: 'Radnim danima radim.', exRu: 'В рабочие дни я работаю.' },
    { sr: 'slobodan dan', ru: 'выходной день', ex: 'Imam slobodan dan.', exRu: 'У меня выходной.' },
    { sr: 'sat', ru: 'час; часы', ex: 'Radim osam sati.', exRu: 'Я работаю восемь часов.' },
    { sr: 'minut', ru: 'минута', ex: 'Pet minuta.', exRu: 'Пять минут.' },
    { sr: 'dan', ru: 'день', ex: 'Radim svaki dan.', exRu: 'Я работаю каждый день.' },
    { sr: 'mesec', ru: 'месяц', ex: 'Plata je mesečno.', exRu: 'Зарплата ежемесячно.' },
    { sr: 'godina', ru: 'год', ex: 'Radim godinu dana.', exRu: 'Я работаю год.' },
    { sr: 'ujutru', ru: 'утром', ex: 'Radim ujutru.', exRu: 'Я работаю утром.' },
    { sr: 'popodne', ru: 'днём (после обеда)', ex: 'Radim popodne.', exRu: 'Я работаю после обеда.' },
    { sr: 'uveče', ru: 'вечером', ex: 'Radim uveče.', exRu: 'Я работаю вечером.' },
    { sr: 'noću', ru: 'ночью', ex: 'Radim noću.', exRu: 'Я работаю ночью.' },
    { sr: 'podne', ru: 'полдень', ex: 'Pauza je u podne.', exRu: 'Перерыв в полдень.' },
    { sr: 'prva smena', ru: 'первая смена', ex: 'Radim prvu smenu.', exRu: 'Я работаю в первую смену.' },
    { sr: 'noćna smena', ru: 'ночная смена', ex: 'Radim noćnu smenu.', exRu: 'Я работаю в ночную смену.' },
    { sr: 'isplata', ru: 'выплата зарплаты', ex: 'Isplata je mesečno.', exRu: 'Выплата ежемесячно.' },
    { sr: 'avans', ru: 'аванс', ex: 'Želim avans.', exRu: 'Я хочу аванс.' },
    { sr: 'prekovremeno', ru: 'сверхурочно', ex: 'Radim prekovremeno.', exRu: 'Я работаю сверхурочно.' },
    { sr: 'po satu', ru: 'в час (почасовая оплата)', ex: 'Plata je po satu.', exRu: 'Оплата почасовая.' },
    { sr: 'mesečno', ru: 'в месяц, ежемесячно', ex: 'Plata je mesečno.', exRu: 'Зарплата ежемесячная.' },
    { sr: 'neto / bruto', ru: 'на руки / до налогов', ex: 'Ovo je neto plata.', exRu: 'Это зарплата на руки.' },
    { sr: 'hiljada', ru: 'тысяча', ex: 'Pet hiljada dinara.', exRu: 'Пять тысяч динаров.' },
    { sr: 'sto', ru: 'сто (число)', ex: 'Sto evra.', exRu: 'Сто евро.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Как по-сербски <b>15</b>?',
      options: [
        { t: 'petnaest', ok: true, why: 'Верно. 11–19 = цифра + «-naest»: pet + naest.' },
        { t: 'pedeset', ok: false, why: '<b>pedeset</b> — это 50.' },
        { t: 'petsto', ok: false, why: '<b>petsto</b> — это 500.' },
        { t: 'pet', ok: false, why: '<b>pet</b> — это 5.' }
      ],
      rule: '11–19: цифра + -naest. Десятки: -deset. Сотни: -sto.'
    },
    {
      type: 'choice', q: 'Как по-сербски <b>40</b>?',
      options: [
        { t: 'četrdeset', ok: true, why: 'Верно. 40 = četrdeset.' },
        { t: 'četrnaest', ok: false, why: '<b>četrnaest</b> — это 14.' },
        { t: 'četiristo', ok: false, why: '<b>četiristo</b> — это 400.' },
        { t: 'četiri', ok: false, why: '<b>četiri</b> — это 4.' }
      ],
      rule: '11–19: цифра + -naest. Десятки: -deset. Сотни: -sto.'
    },
    {
      type: 'choice', q: 'Какое число обозначает <b>osamdeset</b>?',
      options: [
        { t: '80', ok: true, why: 'Верно. osam + deset = 80.' },
        { t: '18', ok: false, why: '18 = osamnaest.' },
        { t: '800', ok: false, why: '800 = osamsto.' },
        { t: '8', ok: false, why: '8 = osam.' }
      ],
      rule: '11–19: цифра + -naest. Десятки: -deset. Сотни: -sto.'
    },
    {
      type: 'choice', q: 'Как заказать <b>две чашки кофе</b>?',
      options: [
        { t: 'Dve kafe, molim.', ok: true, why: 'Верно. Kafa — женский род, поэтому «dve», и после 2–4 слово принимает форму «kafe».' },
        { t: 'Dva kafe, molim.', ok: false, why: '«dva» — для мужского и среднего рода, а kafa — женского: нужно «dve».' },
        { t: 'Dve kafa, molim.', ok: false, why: '«Kafa» после 2–4 меняется на «kafe».' },
        { t: 'Dve kafu, molim.', ok: false, why: '«Kafu» — форма после глагола (<i>imam kafu</i>), после числа не подходит.' }
      ],
      rule: '1 jedna kafa; 2–4 dve kafe; 5+ pet kafa.'
    },
    {
      type: 'choice', q: 'Как заказать <b>три пива</b>?',
      options: [
        { t: 'Tri piva, molim.', ok: true, why: 'Верно. После 2, 3, 4 слово «pivo» принимает форму «piva».' },
        { t: 'Tri pivo, molim.', ok: false, why: 'После «tri» нужна форма «piva».' },
        { t: 'Tri pive, molim.', ok: false, why: '«Pive» — несуществующая форма; «pivo» — средний род (множ.: piva).' },
        { t: 'Tri pivi, molim.', ok: false, why: 'Окончание -i — у мужского рода, а «pivo» — средний.' }
      ],
      rule: '1 jedno pivo; 2–4 dva piva; 5+ pet piva.'
    },
    {
      type: 'choice', q: 'Как сказать «<b>в восемь часов</b>» (начало смены)?',
      options: [
        { t: 'u osam sati', ok: true, why: 'Верно. «U» + время = «в» это время.' },
        { t: 'na osam sati', ok: false, why: '«Na» с временем так не употребляется.' },
        { t: 'od osam sati', ok: false, why: '«Od» = «с» (с восьми часов), а не «в восемь».' },
        { t: 'do osam sati', ok: false, why: '«Do» = «до» (до восьми часов).' }
      ],
      rule: 'u + время; od … do … = с … до ….'
    },
    {
      type: 'choice', q: 'Который час означает <b>pola osam</b>?',
      options: [
        { t: '7:30', ok: true, why: 'Верно. «Pola osam» — «половина восьмого», как русское «полвосьмого».' },
        { t: '8:30', ok: false, why: 'Это типичная ошибка. 8:30 говорят «osam i trideset».' },
        { t: '8:00', ok: false, why: '8:00 — «osam sati».' },
        { t: '7:00', ok: false, why: '7:00 — «sedam sati».' }
      ],
      rule: 'pola + следующий час = полчаса до него.'
    },
    {
      type: 'choice', q: 'Что значит <b>Radim od ponedeljka do petka</b>?',
      options: [
        { t: 'Я работаю с понедельника по пятницу', ok: true, why: 'Верно. «Od … do …» = «с … по …».' },
        { t: 'Я работаю с пятницы по понедельник', ok: false, why: 'Порядок обратный. «Od» — начало, «do» — конец.' },
        { t: 'Я работаю каждый понедельник и пятницу', ok: false, why: 'Тут нет перечисления дней, а есть диапазон «от … до …».' },
        { t: 'Я работаю только в понедельник', ok: false, why: 'Понедельник — лишь начало диапазона.' }
      ],
      rule: 'od … do … = с … по …'
    },
    {
      type: 'choice', q: 'Что значит <b>Plata je 400 dinara po satu</b>?',
      options: [
        { t: 'Зарплата 400 динаров в час', ok: true, why: 'Верно. «Po satu» — «в час».' },
        { t: 'Зарплата 400 динаров в месяц', ok: false, why: '«В месяц» — это <i>mesečno</i>.' },
        { t: 'Зарплата 400 динаров в день', ok: false, why: '«В день» — это <i>dnevno</i>.' },
        { t: 'Всего 400 динаров', ok: false, why: '«Po satu» указывает период: оплата идёт за каждый час.' }
      ],
      rule: 'po satu — в час; dnevno — в день; mesečno — в месяц.'
    },
    {
      type: 'order', q: 'Составьте предложение: <b>«Я работаю с восьми до четырёх»</b>',
      words: ['Radim', 'od', 'osam', 'do', 'četiri'], extra: ['u', 'na'],
      why: '«Od osam» — «с восьми», «do četiri» — «до четырёх». «U» и «na» здесь не нужны.',
      rule: 'od … do … = с … до ….'
    }
  ]
};

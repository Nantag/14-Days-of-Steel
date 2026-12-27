// Everything the site says. L(en, it, ru): one text in the three languages.
export const L = (en, it, ru) => ({ en, it, ru });

export const SITE = {
  name: '14 Days of Steel',
  // When it begins, e.g. '2027-02-06T18:00:00+01:00'. Empty = TBA everywhere. With a date in here, the countdown, the date
  // of every one of the days and the final night appear by themselves.
  launch: '',
  // The server's address. Empty = TBA.
  ip: '',
  discord: 'https://discord.gg/x6eQvHfnTT',
  version: 'Java Edition 26.2',
};

export const UI = {
  nav: {
    days: L('The days', 'I giorni', 'Дни'),
    dojos: L('Dojos', 'I dojo', 'Додзё'),
    blades: L('Six blades', 'Le sei lame', 'Шесть клинков'),
    steel: L('Your katana', 'La tua katana', 'Твоя катана'),
    miyako: L('Miyako', 'Miyako', 'Мияко'),
    help: L('Help', 'Aiuto', 'Помощь'),
  },
  tagline: L('A two-week katana event in Minecraft. Three dojos, six legendary blades, one final war.',
    'Un evento di due settimane su Minecraft, tutto con la katana. Tre dojo, sei lame leggendarie, una guerra finale.',
    'Двухнедельный ивент в Minecraft, где всё решает катана. Три додзё, шесть легендарных клинков, одна финальная война.'),
  permadeath: L('On the last night, death is permanent.', "L'ultima notte si muore per sempre.", 'В последнюю ночь смерть — навсегда.'),
  starts: L('Starts', 'Inizio', 'Начало'),
  ends: L('Final war', 'Guerra finale', 'Финальная война'),
  address: L('Server', 'Server', 'Сервер'),
  begun: L('It has begun', 'È iniziato', 'Началось'),
  over: L('It is over', 'È finito', 'Всё кончено'),
  units: [L('days', 'giorni', 'дней'), L('hours', 'ore', 'часов'), L('min', 'min', 'мин'), L('sec', 'sec', 'сек')],
  discord: L('Join the Discord', 'Entra nel Discord', 'Зайти в Discord'),
  discordWhy: L('The date gets announced there first.', 'La data la diciamo prima lì.', 'Дату объявим сначала там.'),
  day: L('Day', 'Giorno', 'День'),
  tba: L('TBA', 'TBA', 'TBA'),
  week: [L('Week 1', 'Settimana 1', 'Неделя 1'), L('Week 2', 'Settimana 2', 'Неделя 2'), L('The last night', "L'ultima notte", 'Последняя ночь')],
  copied: L('Copied', 'Copiato', 'Скопировано'),
  menu: L('Menu', 'Menu', 'Меню'),
  skip: L('Skip to content', 'Vai al contenuto', 'К содержимому'),
  footer: L('Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
    'Non è un prodotto ufficiale Minecraft. Non è approvato da Mojang o Microsoft né collegato a loro.',
    'Это не официальный продукт Minecraft. Он не одобрен Mojang или Microsoft и не связан с ними.'),
  art: L('Every sword, armour and building here comes straight from the game.', 'Ogni spada, armatura ed edificio che vedi viene direttamente dal gioco.', 'Все мечи, доспехи и здания здесь — прямо из игры.'),
};

export const HOME = {
  days: L('Fourteen days, then one night', 'Quattordici giorni, poi una notte', 'Четырнадцать дней и одна ночь'),
  daysText: L('We know what happens on every day. We just don\'t know when day 1 is. Tap a blade.',
    'Sappiamo cosa succede ogni giorno. Non sappiamo ancora quando è il giorno 1. Tocca una lama.',
    'Мы знаем, что будет в каждый из дней. Не знаем только, когда день 1. Нажми на клинок.'),
  story: L('Nobody starts with a name', 'Nessuno parte con un nome', 'Вначале ни у кого нет имени'),
  dojos: L('On day 3 you choose, once', 'Il giorno 3 scegli, una volta sola', 'На третий день ты выбираешь. Один раз'),
  dojosText: L('Three dojos open their doors on day 3. Yours gives you its colour, its crest on your back, and people who fight next to you to the end. You can\'t switch.',
    'Il giorno 3 aprono tre dojo. Il tuo ti dà il suo colore, lo stemma sulla schiena e gente che combatte con te fino alla fine. Non si cambia.',
    'На третий день открываются три додзё. Твоё даст тебе свой цвет, герб на спину и людей, которые будут рядом до конца. Сменить его нельзя.'),
  blades: L('Six blades, one of each', 'Sei lame, una sola per tipo', 'Шесть клинков, каждый — единственный'),
  bladesText: L('Each belongs to a boss. Beat them, get the material out alive, forge the blade. Then keep it, because everybody knows you have it.',
    'Ognuna appartiene a un boss. Battilo, porta fuori il materiale da vivo e forgia la lama. Poi tienila stretta, perché tutti sanno che ce l\'hai.',
    'У каждого свой босс. Победи его, вынеси материал живым и выкуй клинок. А потом удержи его: все знают, что он у тебя.'),
  city: L('It all starts in Miyako', 'Tutto comincia a Miyako', 'Всё начинается в Мияко'),
  cityText: L('The one place where nobody can hurt you. Except in the ring, and there you asked for it.',
    'L\'unico posto dove nessuno può farti male. Tranne nel ring, ma lì te la sei cercata.',
    'Единственное место, где тебя никто не тронет. Кроме ринга, но туда ты зашёл сам.'),
  end: L('When?', 'Quando?', 'Когда?'),
  endText: L('We don\'t know yet either. Join the Discord and you\'ll hear it first.',
    'Non lo sappiamo ancora nemmeno noi. Entra nel Discord e lo saprai per primo.',
    'Мы и сами пока не знаем. Заходи в Discord и узнаешь первым.'),
  more: {
    days: L('See all the days', 'Vedi tutti i giorni', 'Все дни'),
    dojos: L('How dojos work', 'Come funzionano i dojo', 'Как устроены додзё'),
    blades: L('Meet the six bosses', 'Conosci i sei boss', 'Познакомься с шестью боссами'),
    city: L('Walk through Miyako', 'Fai un giro a Miyako', 'Прогуляться по Мияко'),
  },
};

export const ACTS = [
  { kanji: '浪人', name: L('The masterless', 'Senza padrone', 'Без господина'), when: L('Days 1 and 2', 'Giorni 1 e 2', 'Дни 1 и 2'),
    text: L('You arrive with nothing and belong to nobody. Fate gives you a family. The rest you do yourself: find iron in the rivers, make your own steel, forge your first katana.',
      'Arrivi senza niente e non sei di nessuno. La famiglia te la dà la sorte. Il resto lo fai tu: cerca il ferro nei fiumi, fai il tuo acciaio, forgia la prima katana.',
      'Ты приходишь ни с чем и никому не служишь. Род тебе даёт судьба. Остальное — сам: ищи железо в реках, вари свою сталь, куй первую катану.') },
  { kanji: '宣誓', name: L('The oath', 'Il giuramento', 'Клятва'), when: L('From day 3', 'Dal giorno 3', 'С третьего дня'),
    text: L('The dojos open. You swear to one of them and there is no way back. Now you fight for the shrines every evening, the six blades wake up one by one, and whoever you met on day 1 may stand on the other side.',
      'I dojo aprono. Ne scegli uno, giuri, e indietro non si torna. Ogni sera si combatte per i santuari, le sei lame si svegliano una alla volta, e chi hai conosciuto il giorno 1 può stare dall\'altra parte.',
      'Додзё открываются. Ты клянёшься одному из них, и пути назад нет. Каждый вечер идёт бой за святилища, шесть клинков просыпаются один за другим, а те, с кем ты познакомился в первый день, могут оказаться по другую сторону.') },
  { kanji: '終夜', name: L('The last night', "L'ultima notte", 'Последняя ночь'), when: UI.week[2],
    text: L('Six seals break over the city. From then on whoever dies is out, and watches. The last dojo with somebody still standing wins it all.',
      'Sei sigilli si spezzano sopra la città. Da lì chi muore è fuori e guarda. Vince l\'ultimo dojo con qualcuno ancora in piedi.',
      'Над городом ломаются шесть печатей. С этой минуты кто умер, тот выбыл и смотрит. Побеждает последнее додзё, где ещё кто-то стоит на ногах.') },
];

export const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '終'];

// one for each day; kind: what it is drawn as (blade = a boss night, war = the last one)
export const DAYS = [
  { name: L('The gates of Miyako open', 'Si aprono le porte di Miyako', 'Ворота Мияко открыты'),
    text: L('Everyone meets in the city and rolls a family and a training: they decide what your sword can do. Then down to the rivers for iron sand, first furnaces, first katanas.', 'Ci si trova tutti in città e si tirano a sorte la famiglia e l\'addestramento: decidono cosa sa fare la tua spada. Poi giù ai fiumi per la sabbia di ferro, le prime fornaci, le prime katane.', 'Все собираются в городе. Жребий решает, какой у тебя род и какая школа, а с ними и что умеет твой меч. Потом к рекам за железным песком: первые печи, первые катаны.') },
  { name: L('The first tournament', 'Il primo torneo', 'Первый турнир'),
    text: L('In the ring in the city, where nobody dies. No dojos yet: everyone for themselves. Tomorrow you have to choose.', 'Nel ring della città, dove non muore nessuno. I dojo non ci sono ancora: ognuno per sé. Domani si sceglie.', 'На городском ринге, где никто не умирает. Додзё ещё нет: каждый сам за себя. Завтра придётся выбирать.') },
  { kind: 'oath', name: L('The dojos open', 'Aprono i dojo', 'Додзё открываются'),
    text: L('Kurenai, Aonami or Yamabuki. You choose once, for good. The same evening come the first shrines, and the first of the six blades wakes up.', 'Kurenai, Aonami o Yamabuki. Scegli una volta, per sempre. La sera stessa arrivano i primi santuari, e si sveglia la prima delle sei lame.', 'Курэнай, Аонами или Ямабуки. Выбор один и навсегда. В тот же вечер — бой за первые святилища, и просыпается первый из шести клинков.') },
  { name: L('Not everyone out there is a player', 'Là fuori non ci sono solo giocatori', 'Там не только игроки'),
    text: L('Hostile samurai start to roam. They ambush, they hunt, and some just wait for you to come closer.', 'Compaiono samurai ostili. Tendono agguati, danno la caccia, e qualcuno aspetta solo che ti avvicini.', 'Появляются враждебные самураи. Одни сидят в засаде, другие охотятся, а кто-то просто ждёт, пока ты подойдёшь.') },
  { kind: 'blade', name: L('The second blade', 'La seconda lama', 'Второй клинок'),
    text: L('Another gate, another boss. And the boss isn\'t the only enemy in there.', 'Un altro portale, un altro boss. E là dentro il boss non è l\'unico nemico.', 'Новые врата, новый босс. И босс там — не единственный враг.') },
  { name: L('A quiet evening', 'Una sera tranquilla', 'Тихий вечер'),
    text: L('No gate tonight. Explore, look for old towers and graveyards, train, settle something with a duel.', 'Stasera nessun portale. Esplora, cerca vecchie torri e cimiteri, allenati, chiudi un conto in duello.', 'Сегодня врат нет. Исследуй, ищи старые башни и кладбища, тренируйся, реши спор дуэлью.') },
  { kind: 'blade', name: L('The third blade', 'La terza lama', 'Третий клинок'),
    text: L('Three down, three to go. By now you know who to watch out for.', 'Tre andate, ne restano tre. Ormai sai da chi guardarti.', 'Три позади, три впереди. Теперь ты уже знаешь, кого опасаться.') },
  { name: L('A tournament with colours', 'Un torneo con i colori', 'Турнир под знамёнами'),
    text: L('Same ring as on day 2, but now you fight for your dojo.', 'Lo stesso ring del giorno 2, ma ora combatti per il tuo dojo.', 'Тот же ринг, что и на второй день, но теперь ты бьёшься за своё додзё.') },
  { name: L('Old debts', 'Vecchi conti', 'Старые долги'),
    text: L('Shrines in the evening, and time to visit whoever still owes you something.', 'Santuari la sera, e il tempo di andare a trovare chi ti deve ancora qualcosa.', 'Вечером святилища, а потом самое время навестить тех, кто тебе ещё должен.') },
  { kind: 'blade', name: L('The fourth blade', 'La quarta lama', 'Четвёртый клинок'),
    text: L('Three dojos, one gate, one blade.', 'Tre dojo, un portale, una lama.', 'Три додзё, одни врата, один клинок.') },
  { name: L('The hunt', 'La caccia', 'Охота'),
    text: L('A band of samurai goes after the dojo that\'s in front. Being first has a price.', 'Una banda di samurai dà la caccia al dojo in testa. Essere primi ha un prezzo.', 'Отряд самураев идёт за тем додзё, которое впереди. У первого места есть цена.') },
  { kind: 'blade', name: L('The fifth blade', 'La quinta lama', 'Пятый клинок'),
    text: L('Two left. Whoever has a blade already is carrying a target too.', 'Ne restano due. Chi ha già una lama ha anche un bersaglio addosso.', 'Осталось два. У кого уже есть клинок, у того и мишень на спине.') },
  { name: L('The last quiet hours', 'Le ultime ore tranquille', 'Последние спокойные часы'),
    text: L('Shrines in the evening. Repair your armour, count your people, talk about who goes first.', 'Santuari la sera. Ripara l\'armatura, conta i tuoi, decidete chi va avanti.', 'Вечером святилища. Почини доспех, пересчитай своих, решите, кто идёт первым.') },
  { kind: 'blade', name: L('The sixth blade', 'La sesta lama', 'Шестой клинок'),
    text: L('The last boss, one night before the war.', 'L\'ultimo boss, la notte prima della guerra.', 'Последний босс, за ночь до войны.') },
  { kind: 'war', name: L('The final war', 'La guerra finale', 'Финальная война'),
    text: L('The six seals break. Death is permanent, the world closes in, one dojo is left. And for the winners: ???', 'I sei sigilli si spezzano. Si muore per sempre, il mondo si stringe, resta un dojo solo. E per chi vince: ???', 'Шесть печатей сломаны. Смерть навсегда, мир сжимается, остаётся одно додзё. А победителям: ???') },
];

export const DOJOS = [
  { id: 'kurenai', kanji: '紅', name: 'Kurenai', color: '#c5202c', light: '#ff8d8d', sign: L('The maple', "L'acero", 'Клён'),
    text: L('Red as the leaves right before they fall.', 'Rosso come le foglie un attimo prima di cadere.', 'Красные, как листья перед тем, как упасть.') },
  { id: 'aonami', kanji: '青波', name: 'Aonami', color: '#1c5fae', light: '#8fd0ff', sign: L('The waves', 'Le onde', 'Волны'),
    text: L('One wave does nothing. They don\'t come alone.', 'Un\'onda sola non fa niente. Ma non arrivano mai da sole.', 'Одна волна — ничто. Но они не приходят поодиночке.') },
  { id: 'yamabuki', kanji: '山吹', name: 'Yamabuki', color: '#c4820c', light: '#ffd06b', sign: L('The mountain rose', 'La rosa di montagna', 'Горная роза'),
    text: L('Gold that grows where nobody planted it.', 'Oro che cresce dove nessuno l\'ha piantato.', 'Золото, которое растёт там, где его никто не сажал.') },
];

export const DOJO_PAGE = {
  title: L('Three dojos. You get one.', 'Tre dojo. Ne avrai uno.', 'Три додзё. У тебя будет одно.'),
  intro: L('Until day 3 everyone is a ronin. Then you choose, and that\'s who you fight for on the last night.',
    'Fino al giorno 3 siamo tutti ronin. Poi scegli, e quello è il dojo per cui combatti l\'ultima notte.',
    'До третьего дня все — ронины. Потом ты выбираешь, и за это додзё сражаешься в последнюю ночь.'),
  rules: [
    [L('It\'s final', 'È per sempre', 'Это навсегда'), L('You swear once. There is no changing dojo later.', 'Giuri una volta sola. Dopo non si cambia più.', 'Клятва даётся один раз. Потом додзё не сменить.')],
    [L('Your colours', 'I tuoi colori', 'Твои цвета'), L('Your name takes the dojo\'s colour, and its crest is on your back, over your own skin.', 'Il tuo nome prende il colore del dojo e hai lo stemma sulla schiena, sopra la tua skin.', 'Имя окрашивается в цвет додзё, а на спине, поверх твоего скина, — его герб.')],
    [L('No friendly fire', 'Niente fuoco amico', 'По своим не бьют'), L('Members can\'t hurt each other, except in a duel.', 'I membri non possono farsi male tra loro, tranne in duello.', 'Свои не могут ранить друг друга, кроме как на дуэли.')],
    [L('Your own chat', 'La vostra chat', 'Свой чат'), L('<code>/dc</code> is only heard by your dojo.', '<code>/dc</code> lo legge solo il tuo dojo.', '<code>/dc</code> видит только твоё додзё.')],
    [L('Kept even', 'Numeri pari', 'Поровну'), L('A dojo with two members more than the smallest one is closed until the others catch up.', 'Un dojo con due membri in più del più piccolo resta chiuso finché gli altri non recuperano.', 'Если в додзё на двоих больше, чем в самом маленьком, оно закрыто, пока другие не догонят.')],
  ],
  shrines: L('Shrines, every evening', 'I santuari, ogni sera', 'Святилища, каждый вечер'),
  shrinesText: L('From day 3 the shrines can be taken for a while each evening. Stand in the circle until it\'s yours. If two dojos are inside, nothing moves until one of them is gone.',
    'Dal giorno 3, ogni sera i santuari si possono conquistare per un po\'. Stai nel cerchio finché è tuo. Se dentro ci sono due dojo, tutto si ferma finché uno dei due non sparisce.',
    'С третьего дня каждый вечер святилища можно какое-то время захватывать. Стой в круге, пока оно не станет твоим. Если внутри два додзё, ничего не движется, пока одно не исчезнет.'),
  hours: L('At what time', 'A che ora', 'Во сколько'),
  points: L('What gives points', 'Cosa dà punti', 'За что дают очки'),
  pointsNote: L('Points only say who\'s in front. The last night is won by whoever is still standing.', 'I punti dicono solo chi è in testa. L\'ultima notte la vince chi resta in piedi.', 'Очки показывают только, кто впереди. Последнюю ночь выигрывает тот, кто устоял.'),
};

export const POINTS = [
  [L('Forge one of the six blades', 'Forgiare una delle sei lame', 'Выковать один из шести клинков'), 10],
  [L('Carry a boss\'s material out alive', 'Portare fuori vivo il materiale di un boss', 'Вынести материал босса живым'), 5],
  [L('Win a tournament', 'Vincere un torneo', 'Выиграть турнир'), 5],
  [L('Still hold a shrine when time is up', 'Avere ancora un santuario a fine orario', 'Удержать святилище до конца времени'), 3],
  [L('Take a shrine', 'Prendere un santuario', 'Захватить святилище'), 2],
  [L('Beat someone from another dojo', 'Battere uno di un altro dojo', 'Победить бойца другого додзё'), 1],
];

export const BLADES = [
  { id: 'mikaboshi', kanji: '甕星', name: 'Mikaboshi', color: '#bfd4ff', ore: 'meito', keeper: 'getsuei', who: 'Getsuei', whoKanji: '月影',
    title: L('the Moon\'s Shadow', 'l\'Ombra della Luna', 'Тень Луны'), kind: L('Katana', 'Katana', 'Катана'),
    line: L('The star that wouldn\'t bow to heaven.', 'La stella che non si inchinò al cielo.', 'Звезда, что не склонилась перед небом.'),
    text: L('No fire, no tricks. It does everything your own katana does, only harder. If you\'re good, that\'s enough.', 'Niente fuoco, niente trucchi. Fa tutto quello che fa la tua katana, solo più forte. Se sei bravo, basta.', 'Ни огня, ни фокусов. Умеет всё, что твоя катана, только бьёт сильнее. Если ты хорош, этого хватит.') },
  { id: 'kagutsuchi', kanji: '迦具土', name: 'Kagutsuchi', color: '#ff7a2e', ore: 'fire', keeper: 'homura', who: 'Homura', whoKanji: '焔',
    title: L('the Burning Oni', 'l\'Oni in Fiamme', 'Пылающий Они'), kind: L('Fire katana', 'Katana di fuoco', 'Огненная катана'),
    line: L('Being born it burned its own mother.', 'Nascendo bruciò sua madre.', 'Рождаясь, он сжёг собственную мать.'),
    text: L('Every hit leaves an ember on them, and your next big move sets them all off. Out of the sheath it lets a phoenix go.', 'Ogni colpo lascia una brace addosso, e la mossa dopo le fa esplodere tutte. Dal fodero libera una fenice.', 'Каждый удар оставляет на враге уголёк, а следующий приём взрывает их все. Из ножен вылетает феникс.') },
  { id: 'takemikazuchi', kanji: '建御雷', name: 'Takemikazuchi', color: '#9fb8ff', ore: 'storm', keeper: 'narukami', who: 'Narukami', whoKanji: '鳴神',
    title: L('the Storm\'s Voice', 'la Voce della Tempesta', 'Голос Бури'), kind: L('Lightning katana', 'Katana di fulmine', 'Катана молний'),
    line: L('It sat on the point of a sword and asked for the land.', 'Sedette sulla punta di una spada e chiese la terra.', 'Он сел на остриё меча и потребовал землю.'),
    text: L('It\'s about speed. Every hit makes you faster, and a dash that lands lets you go through them again. And again.', 'È tutta velocità. Ogni colpo ti rende più veloce, e uno scatto a segno ti lascia ripassare attraverso. E poi ancora.', 'Здесь всё в скорости. Каждый удар ускоряет тебя, а удачный рывок даёт пройти сквозь врага ещё раз. И ещё.') },
  { id: 'konohana', kanji: '木花', name: 'Konohana', color: '#ffa6cc', ore: 'petal', keeper: 'hanayo', who: 'Hanayo', whoKanji: '花夜',
    title: L('the Thousand Petals', 'i Mille Petali', 'Тысяча Лепестков'), kind: L('Petal katana', 'Katana di petali', 'Катана лепестков'),
    line: L('All that blooms does so for her, and not for long.', 'Tutto ciò che fiorisce lo fa per lei, e non a lungo.', 'Всё, что цветёт, цветёт для неё, и недолго.'),
    text: L('The blade falls apart into petals, and the petals do what you tell them: cut, grab, shield, or roll over everyone as a wave.', 'La lama si sfalda in petali, e i petali fanno quello che dici tu: tagliano, afferrano, proteggono o travolgono tutti come un\'onda.', 'Клинок рассыпается на лепестки, и они слушаются тебя: режут, хватают, закрывают или накрывают всех волной.') },
  { id: 'iwanaga', kanji: '磐長', name: 'Iwanaga', color: '#e0c088', ore: 'great', keeper: 'iwao', who: 'Iwao', whoKanji: '巌',
    title: L('the Mountain', 'la Montagna', 'Гора'), kind: L('Greatsword', 'Spadone', 'Двуручный меч'),
    line: L('Her sister is beautiful. She lasts.', 'Sua sorella è bella. Lei dura.', 'Её сестра прекрасна. Она — вечна.'),
    text: L('As long as you are tall, and slow. Everyone sees the swing coming. Whoever is still standing there regrets it.', 'Lungo quanto te, e lento. Il colpo lo vedono arrivare tutti. Chi resta lì se ne pente.', 'Длиной с тебя и медленный. Замах видят все. Кто не ушёл, тот пожалеет.') },
  { id: 'watatsumi', kanji: '海神', name: 'Watatsumi', color: '#6fe0d0', ore: 'nagi', keeper: 'isana', who: 'Isana', whoKanji: '勇魚',
    title: L('the Drowned Tide', 'la Marea Annegata', 'Утонувший Прилив'), kind: L('Naginata', 'Naginata', 'Нагината'),
    line: L('What it gives it takes back with the tide.', 'Quello che dà se lo riprende con la marea.', 'Что даёт, то забирает с приливом.'),
    text: L('A blade on a long shaft. Deadly at the point, harmless up close, so keep them away: sweep, spin, vault over their heads.', 'Una lama su un\'asta lunga. Micidiale in punta, innocua da vicino, quindi tienili lontani: spazza, falla roteare, salta sopra le loro teste.', 'Клинок на длинном древке. Смертелен у острия, безвреден вблизи, так что держи дистанцию: подсекай, вращай, прыгай через головы.') },
];

export const BLADE_PAGE = {
  title: L('Six blades. Six bosses.', 'Sei lame. Sei boss.', 'Шесть клинков. Шесть боссов.'),
  intro: L('There is exactly one of each. Which one wakes up on which night, nobody knows before the gate opens.',
    'Ce n\'è esattamente una per tipo. Quale si sveglia in quale notte, non lo sa nessuno finché non si apre il portale.',
    'Каждый существует в одном экземпляре. Какой проснётся в какую ночь, никто не знает, пока не откроются врата.'),
  how: L('How you get one', 'Come se ne prende una', 'Как его добыть'),
  steps: [
    [L('Find the gate', 'Trova il portale', 'Найди врата'), L('The whole server is told where it opens, ten minutes before.', 'Dieci minuti prima, tutto il server sa dove si apre.', 'За десять минут весь сервер узнаёт, где они откроются.')],
    [L('Survive the boss', 'Sopravvivi al boss', 'Переживи босса'), L('And everyone else who walked in. You keep your things if you die in there.', 'E tutti gli altri che sono entrati. Se muori là dentro, le tue cose ti restano.', 'И всех, кто вошёл следом. Если умрёшь внутри, вещи останутся при тебе.')],
    [L('Get out with the material', 'Esci con il materiale', 'Вынеси материал'), L('Only one person can carry it. Everybody sees who.', 'Lo porta una persona sola. E si vede chi è.', 'Нести его может только один. И все видят кто.')],
    [L('Forge it, then keep it', 'Forgiala e tienila', 'Выкуй и удержи'), L('A legendary blade always drops when you die. If nobody carries it for long, it goes back to its boss.', 'Una lama leggendaria cade sempre quando muori. Se nessuno la porta per troppo tempo, torna al suo boss.', 'Легендарный клинок всегда выпадает при смерти. Если его долго никто не носит, он возвращается к боссу.')],
  ],
  keeper: L('Kept by', 'Custodita da', 'Хранитель'),
  night: L('Wakes up', 'Si sveglia', 'Проснётся'),
};

export const STEEL_PAGE = {
  title: L('Nobody hands you a katana', 'La katana non te la regala nessuno', 'Катану тебе никто не подарит'),
  intro: L('You make it, from the sand in the river to the last blow on the anvil. It takes one evening.',
    'Te la fai tu, dalla sabbia nel fiume all\'ultimo colpo sull\'incudine. Basta una sera.',
    'Ты делаешь её сам: от песка в реке до последнего удара по наковальне. Хватит одного вечера.'),
  steps: [
    { img: 'sand', name: L('Pan for iron sand', 'Setaccia la sabbia di ferro', 'Намой железный песок'), text: L('Take a bowl to a river. You need 24 for one katana.', 'Prendi una ciotola e vai al fiume. Per una katana ne servono 24.', 'Возьми миску и иди к реке. На одну катану нужно 24.') },
    { img: 'rough', name: L('Build a clay furnace', 'Costruisci la fornace di argilla', 'Сложи глиняную печь'), text: L('A campfire with a ring of 16 clay blocks around it, two high, under open sky. Add the sand and 16 charcoal.', 'Un falò con attorno un anello di 16 blocchi di argilla, alto due, a cielo aperto. Aggiungi la sabbia e 16 di carbonella.', 'Костёр, вокруг кольцо из 16 блоков глины в два ряда, над ним открытое небо. Добавь песок и 16 древесного угля.') },
    { img: 'steel', name: L('Guard it for ten minutes', 'Fai la guardia per dieci minuti', 'Стереги её десять минут'), text: L('The smoke can be seen from far away. The steel belongs to whoever picks it up, and that doesn\'t have to be you.', 'Il fumo si vede da lontano. L\'acciaio è di chi lo raccoglie, e non è detto che sia tu.', 'Дым видно издалека. Сталь достанется тому, кто её поднимет, и это не обязательно ты.') },
    { img: null, name: L('Forge it', 'Forgiala', 'Выкуй её'), text: L('Heat, hammer, quench. Good timing makes a better blade. The rest is only iron, gold, leather and string.', 'Scalda, batti, tempra. Con il tempo giusto la lama viene meglio. Per il resto bastano ferro, oro, pelle e filo.', 'Нагрей, бей, закали. Чем точнее удары, тем лучше клинок. Остальное — железо, золото, кожа и нить.') },
  ],
  moves: L('What you can do with it', 'Cosa ci puoi fare', 'Что с ней можно делать'),
  movesText: L('No mod needed. Your normal keys do all of it, and <code>/katana train</code> teaches you in 17 steps.',
    'Non serve nessuna mod. Bastano i tasti di sempre, e <code>/katana train</code> ti insegna tutto in 17 passi.',
    'Моды не нужны. Хватает обычных клавиш, а <code>/katana train</code> научит всему за 17 шагов.'),
  sheathed: L('In the sheath', 'Nel fodero', 'В ножнах'),
  drawn: L('Drawn', 'Sguainata', 'Обнажена'),
  houses: L('Your family is luck', 'La famiglia è questione di fortuna', 'Род — дело удачи'),
  housesText: L('You roll it on day 1, together with your training. Rarer families have a secret of their own. You can win more rolls.',
    'La tiri a sorte il giorno 1, insieme all\'addestramento. Le famiglie più rare hanno un segreto tutto loro. Altri tiri si vincono.',
    'Жребий тянут в первый день, вместе со школой. У редких родов есть своя тайна. Новые попытки можно выиграть.'),
  lose: L('What you lose when you die', 'Cosa perdi quando muori', 'Что теряешь, когда умираешь'),
  loseText: L('Everything you carry, like in normal Minecraft. The katana too. Your family, training, skills and dojo stay yours.',
    'Tutto quello che hai addosso, come nel Minecraft normale. Anche la katana. Famiglia, addestramento, abilità e dojo restano tuoi.',
    'Всё, что при тебе, как в обычном Minecraft. Катану тоже. Род, школа, навыки и додзё остаются.'),
};

const K = { l: L('Left click', 'Clic sinistro', 'ЛКМ'), r: L('Right click', 'Clic destro', 'ПКМ'), sl: L('Sneak + left', 'Shift + sinistro', 'Shift + ЛКМ'), sr: L('Sneak + right', 'Shift + destro', 'Shift + ПКМ'), q: L('Q', 'Q', 'Q'), sq: L('Sneak + Q', 'Shift + Q', 'Shift + Q'), f: L('F', 'F', 'F') };
export const MOVES = [
  [K.f, L('Draw it', 'La sguaini', 'Обнажить'), L('Put it away', 'La rinfoderi', 'Убрать')],
  [K.l, L('Dash through everything ahead', 'Scatto attraverso chi hai davanti', 'Рывок сквозь всё впереди'), L('Four cuts in a row', 'Quattro tagli di fila', 'Четыре удара подряд')],
  [K.r, L('Flurry: six cuts, a step each', 'Raffica: sei tagli, un passo ciascuno', 'Шквал: шесть ударов, шаг на каждый'), L('Parry, if your timing is right', 'Parata, se hai tempismo', 'Парирование, если вовремя')],
  [K.sr, L('Hold, let go: Moonfall', 'Tieni premuto e lascia: Moonfall', 'Зажми и отпусти: Moonfall'), L('Crescent: a cut that flies', 'Crescent: un taglio che vola', 'Crescent: летящий удар')],
  [K.sl, L('What only this katana can do', 'Quello che sa fare solo questa katana', 'То, что умеет только эта катана'), null],
  [K.q, L('Dodge the way you\'re walking', 'Schivata nella direzione in cui vai', 'Уклонение туда, куда идёшь'), L('Dodge the way you\'re walking', 'Schivata nella direzione in cui vai', 'Уклонение туда, куда идёшь')],
  [K.sq, null, L('Last Draw, once it\'s charged', 'Last Draw, quando è carica', 'Last Draw, когда заряжен')],
];

export const HOUSES = [
  { tier: L('Common', 'Comuni', 'Обычные'), color: '#cfc3b4', names: [['田中', 'Tanaka'], ['石田', 'Ishida'], ['川野', 'Kawano'], ['林', 'Hayashi'], ['山田', 'Yamada'], ['小野', 'Ono']] },
  { tier: L('Rare', 'Rare', 'Редкие'), color: '#8fd0ff', names: [['燕', 'Tsubame'], ['霞', 'Kasumi'], ['黒鉄', 'Kurogane']] },
  { tier: L('Epic', 'Epiche', 'Эпические'), color: '#d79bff', names: [['火花', 'Hibana'], ['月白', 'Tsukishiro'], ['時雨', 'Shigure'], ['影森', 'Kagemori']] },
  { tier: L('Legendary', 'Leggendarie', 'Легендарные'), color: '#ffd06b', names: [['神代', 'Kamishiro'], ['三日月', 'Mikazuki'], ['黄泉', 'Yomi']] },
  { tier: L('Mythic', 'Mitiche', 'Мифические'), color: '#ff7a8a', names: [['？', '???'], ['？', '???']] },
];

export const CITY_PAGE = {
  title: L('Miyako', 'Miyako', 'Мияко'),
  intro: L('Where you arrive, where you come back to, and where it ends. Inside the walls nobody can hurt you, build or break.',
    'Qui arrivi, qui torni, e qui finisce tutto. Dentro le mura nessuno può farti male, costruire o rompere.',
    'Сюда приходишь, сюда возвращаешься, здесь всё и закончится. В стенах никто не может ранить, строить или ломать.'),
  people: L('Who you\'ll meet', 'Chi incontri', 'Кого ты встретишь'),
  wild: L('Out in the wild', 'Là fuori', 'За стенами'),
  wildText: L('These stand somewhere in the world, never in the same place twice. Some have loot. Some have guards.',
    'Sono sparsi per il mondo, mai due volte nello stesso punto. Alcuni hanno un bottino. Altri hanno le guardie.',
    'Они разбросаны по миру и никогда не стоят на одном месте дважды. В одних добыча. В других охрана.'),
};
export const PEOPLE = [
  [L('The elder', "L'anziano", 'Старейшина'), L('Tells you what to do next.', 'Ti dice cosa fare adesso.', 'Подскажет, что делать дальше.')],
  [L('The smith', 'Il fabbro', 'Кузнец'), L('Trades. Doesn\'t do discounts.', 'Fa scambi. Non fa sconti.', 'Торгует. Скидок не делает.')],
  [L('Okami', 'Okami', 'Оками'), L('Pours tea and knows where the old buildings are.', 'Versa il tè e sa dove sono i vecchi edifici.', 'Наливает чай и знает, где стоят старые здания.')],
  [L('The sensei', 'Il sensei', 'Сэнсэй'), L('Trains you until it stops hurting.', 'Ti allena finché non fa più male.', 'Тренирует, пока не перестанет болеть.')],
  [L('The master', 'Il maestro', 'Мастер'), L('Opens the dojos. Not before day 3, don\'t ask.', 'Apre i dojo. Non prima del giorno 3, non chiedere.', 'Открывает додзё. Не раньше третьего дня, не проси.')],
  [L('The referee', "L'arbitro", 'Судья'), L('Starts duels in the ring. Nobody dies there.', 'Fa partire i duelli nel ring. Lì non muore nessuno.', 'Начинает дуэли на ринге. Там никто не умирает.')],
  [L('The herald', "L'araldo", 'Глашатай'), L('Has the news, also on the board.', 'Ha le notizie, anche in bacheca.', 'Знает новости. Они есть и на доске.')],
];
export const WILD = [
  ['shrine', L('Shrine', 'Santuario', 'Святилище')], ['pagoda', L('Pagoda', 'Pagoda', 'Пагода')], ['dojo', L('Old dojo', 'Vecchio dojo', 'Старое додзё')],
  ['teahouse', L('Teahouse', 'Casa da tè', 'Чайный домик')], ['tower', L('Watchtower', 'Torre di guardia', 'Сторожевая башня')], ['forge', L('Ruined forge', 'Fucina in rovina', 'Заброшенная кузница')],
  ['graveyard', L('Graveyard', 'Cimitero', 'Кладбище')],
];

export const HELP_PAGE = {
  title: L('Good to know', 'Buono a sapersi', 'Полезно знать'),
  faq: L('Questions', 'Domande', 'Вопросы'),
  commands: L('Commands', 'Comandi', 'Команды'),
  rules: L('Rules', 'Regole', 'Правила'),
  rulesText: L('The full list comes with the date. These won\'t change:', 'La lista completa arriva insieme alla data. Queste non cambiano:', 'Полный список появится вместе с датой. Это точно не изменится:'),
};
export const FAQ = [
  [L('When does it start?', 'Quando inizia?', 'Когда начало?'), L('TBA. It\'ll be a Saturday, that\'s all we\'ve got.', 'TBA. Sarà un sabato, per ora sappiamo solo questo.', 'TBA. Это будет суббота, больше мы пока не знаем.')],
  [L('And when does it end?', 'E quando finisce?', 'А когда конец?'), L('Two weeks after it starts. So: also TBA.', 'Due settimane dopo l\'inizio. Quindi: TBA anche questo.', 'Через две недели после начала. То есть тоже TBA.')],
  [L('Do I need a mod?', 'Mi serve una mod?', 'Нужен ли мод?'), L('No. Join with normal Minecraft Java and accept the server\'s resource pack. Without the pack you won\'t see the swords.', 'No. Entra con Minecraft Java normale e accetta il resource pack del server. Senza il pack non vedi le spade.', 'Нет. Заходи с обычным Minecraft Java и прими набор ресурсов сервера. Без него мечей не видно.')],
  [L('Can I join late?', 'Posso entrare più tardi?', 'Можно зайти позже?'), L('Yes. A first katana takes one evening, and the dojos still take you in after day 3.', 'Sì. Per la prima katana basta una sera, e i dojo ti accettano anche dopo il giorno 3.', 'Да. На первую катану хватит одного вечера, а додзё принимают и после третьего дня.')],
  [L('I can\'t be there on the last night', 'L\'ultima notte non posso esserci', 'Я не смогу быть в последнюю ночь'), L('Then you don\'t fight in it. Only people who are online count. But try to be there, your dojo needs you.', 'Allora non la combatti. Conta solo chi è online. Ma prova a esserci, il tuo dojo ha bisogno di te.', 'Тогда ты в ней не участвуешь. Считаются только те, кто онлайн. Но постарайся быть: ты нужен своему додзё.')],
  [L('What does "permanent" mean?', 'Cosa vuol dire "per sempre"?', 'Что значит «навсегда»?'), L('On the last night, whoever dies is out of the war and watches the rest as a spectator. On all the other days you respawn as usual.', 'L\'ultima notte chi muore è fuori dalla guerra e guarda il resto da spettatore. In tutti gli altri giorni rinasci normalmente.', 'В последнюю ночь погибший выбывает из войны и досматривает её зрителем. Во все остальные дни ты возрождаешься как обычно.')],
  [L('What do the winners get?', 'Cosa vince chi vince?', 'Что получат победители?'), L('???', '???', '???')],
];
export const COMMANDS = [
  ['/katana', L('The menu: moves, skills, your family', 'Il menu: mosse, abilità, la tua famiglia', 'Меню: приёмы, навыки, твой род')],
  ['/katana train', L('Learn all the moves', 'Impari tutte le mosse', 'Выучить все приёмы')],
  ['/katana iron', L('How to make your own steel', 'Come farsi l\'acciaio', 'Как сделать свою сталь')],
  ['/katana roll', L('Roll your family and training', 'Tiri a sorte famiglia e addestramento', 'Жребий: род и школа')],
  ['/katana duel <player>', L('Challenge somebody', 'Sfidi qualcuno', 'Вызвать кого-то на дуэль')],
  ['/katana blades', L('Who has the six blades', 'Chi ha le sei lame', 'У кого шесть клинков')],
  ['/katana tournament join', L('Join the tournament', 'Ti iscrivi al torneo', 'Записаться на турнир')],
  ['/dojo', L('Your dojo, or choose one', 'Il tuo dojo, o ne scegli uno', 'Твоё додзё или выбор додзё')],
  ['/dojo season', L('The points', 'I punti', 'Очки')],
  ['/dojo shrines', L('Who holds which shrine', 'Chi ha quale santuario', 'У кого какое святилище')],
  ['/dc <message>', L('Talk only to your dojo', 'Parli solo al tuo dojo', 'Писать только своему додзё')],
];
export const RULES = [
  L('No cheating: no hacked clients, X-ray or anything that plays for you.', 'Niente cheat: niente client modificati, X-ray o cose che giocano al posto tuo.', 'Без читов: никаких взломанных клиентов, X-ray и всего, что играет за тебя.'),
  L('PvP is on everywhere outside the city. That\'s the whole point.', 'Fuori dalla città il PvP è sempre attivo. È proprio il bello.', 'За стенами города PvP включён везде. В этом весь смысл.'),
  L('No duping or bug abuse. Report it and we fix it.', 'Niente dupe o bug abuse. Segnalali e li sistemiamo.', 'Без дюпов и багоюза. Сообщи, и мы исправим.'),
  L('One account each.', 'Un account a testa.', 'Один аккаунт на человека.'),
];

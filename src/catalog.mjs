import { shapes } from './shapes.mjs';
// Рейл: порядок = ячейка на листе снимков. Цены в сомах — образец.
export const rail = [
  ['zhaket-noir', 18900, 'Чёрный жакет', 'Black blazer', 'Прямой, на двух пуговицах. Плечо мягкое, карманы с клапанами.', 'Straight cut, two buttons. Soft shoulder, flap pockets.'],
  ['trench-ivory', 27500, 'Светлый тренч', 'Ivory trench', 'Длинный, двубортный, с поясом. На спине отлётная кокетка и глубокая шлица.', 'Long, double-breasted and belted. A storm flap and a deep vent at the back.'],
  ['slip-bordo', 16400, 'Бордовое платье', 'Oxblood slip dress', 'Тонкие бретели крест-накрест на открытой спине. Длина до щиколотки.', 'Fine straps that cross over an open back. Ankle length.'],
  ['zhaket-taupe', 19800, 'Жакет цвета какао', 'Cocoa blazer', 'Свободный, с длинным лацканом. Три пуговицы на рукаве.', 'Relaxed, with a long lapel. Three buttons at the cuff.'],
  ['slip-shampan', 16400, 'Платье «Шампань»', 'Champagne slip dress', 'Скроено по косой: сверху держит, внизу льётся.', 'Cut on the bias: it holds at the top and pours below.'],
  ['slip-zhemchug', 15900, 'Жемчужное платье', 'Pearl slip dress', 'Почти белое, с мягким блеском. Вырез углом, ровная спина.', 'Nearly white with a soft shine. V-neck, plain back.'],
  ['trench-taupe', 26900, 'Тренч цвета какао', 'Cocoa trench', 'Пояс с пряжкой, хлястики на рукавах, погоны. Ниже колена.', 'Buckled belt, cuff straps, shoulder tabs. Falls below the knee.'],
  ['plate-v-pol', 23500, 'Вечернее платье', 'Evening gown', 'В пол, с широкой юбкой. Бретели перекрещены на спине.', 'Floor length with a full skirt. Straps cross at the back.'],
].map(([id, price, ru, en, dru, den], k) => ({ id, k, price, name: { ru, en }, text: { ru: dru, en: den } }));

// Подиум: только то, что надето на человеке. box — [центр x, верх y, ширина] вырезки 4:5 в долях снимка, pin — точка на фигуре
const top = (x, y, w) => [x, y, w];
export const looks = [
  { img: 1, word: { ru: 'Вторник', en: 'Tuesday' }, wall: '#d9dfe3', ink: '#c3ccd2', items: [
    ['dzhemper-grafit', 6900, 'Графитовый джемпер', 'Charcoal jumper', 'c', top(.49, .15, .52), [50, 24]], ['dzhinsy-sinie', 7400, 'Синие широкие джинсы', 'Wide blue jeans', 'c', top(.53, .46, .5), [44, 62]], ['krossovki-serye', 9800, 'Серые кроссовки', 'Grey trainers', 's', top(.585, 0.66, .47), [66, 96]]] },
  { img: 5, word: { ru: 'Выставка', en: 'Gallery' }, wall: '#e3dac8', ink: '#d2c6ad', items: [
    ['futbolka-belaya', 2900, 'Белая футболка', 'White T-shirt', 'c', top(.49, .165, .6), [50, 29]], ['dzhinsy-stirka', 8200, 'Джинсы с потёртостью', 'Washed jeans', 'c', top(.49, .47, .52), [38, 64]], ['kedy-chernye', 6300, 'Чёрные кеды', 'Black sneakers', 's', top(.45, 0.66, .47), [60, 97]]] },
  { img: 4, word: { ru: 'Дорога', en: 'Road' }, wall: '#dcdfcd', ink: '#c8cdb2', items: [
    ['sviter-oliva', 7800, 'Оливковый свитер', 'Olive sweater', 'c', top(.49, .155, .58), [50, 29]], ['bryuki-korichnevye', 7100, 'Коричневые брюки', 'Brown trousers', 'c', top(.51, .47, .48), [58, 66]], ['botinki-ryzhie', 11200, 'Рыжие ботинки', 'Tan boots', 's', top(.53, 0.66, .47), [66, 96]]] },
  { img: 6, word: { ru: 'Жара', en: 'Heat' }, wall: '#eadfce', ink: '#dccdb4', items: [
    ['futbolka-chernaya', 2900, 'Чёрная футболка', 'Black T-shirt', 'c', top(.49, .165, .6), [52, 28]], ['dzhinsy-golubye', 7400, 'Голубые джинсы', 'Light blue jeans', 'c', top(.51, .48, .5), [46, 64]], ['krossovki-belye', 8900, 'Белые кроссовки', 'White trainers', 's', top(.49, 0.638, .5), [62, 97]]] },
  { img: 3, word: { ru: 'Октябрь', en: 'October' }, wall: '#e8d5c8', ink: '#d9bfae', items: [
    ['sviter-kirpich', 7600, 'Кирпичный свитер', 'Brick sweater', 'c', top(.49, .155, .56), [50, 29]], ['dzhinsy-serye', 7400, 'Серые джинсы', 'Grey jeans', 'c', top(.52, .47, .48), [60, 64]], ['botinki-chernye', 10900, 'Чёрные ботинки', 'Black shoes', 's', top(.52, 0.667, .46), [64, 96]]] },
  { img: 2, word: { ru: 'Выходной', en: 'Day off' }, wall: '#d8e1e4', ink: '#bfcdd2', items: [
    ['svitshot-seryi', 5400, 'Серый свитшот', 'Grey sweatshirt', 'c', top(.51, .17, .56), [51, 30]], ['dzhinsy-svetlye', 7900, 'Выбеленные джинсы', 'Bleached jeans', 'c', top(.53, .48, .48), [44, 64]], ['krossovki-retro', 9200, 'Кроссовки ретро', 'Retro trainers', 's', top(.53, 0.638, .5), [66, 96]]] },
].map((l) => ({ ...l, items: l.items.map(([id, price, ru, en, kind, box, pin]) => ({ id, price, name: { ru, en }, kind, box, pin })) }));

// Аксессуары. Снимки лежат в photos/, откуда они — photos/sources.json. h — рост на рейле (единицы те же, что у одежды на листе), hx — где вещь держится за крюк, cord — длина крюка
export const kinds = { tie: ['Галстуки', 'Ties'], bow: ['Бабочки', 'Bow ties'], belt: ['Ремни', 'Belts'], bag: ['Сумки', 'Bags'], chain: ['Украшения', 'Jewellery'] };
export const acc = [
  ['galstuk-bordo', 'tie', 3400, 'Бордовый галстук', 'Burgundy tie', 'С узором «огурцы». Берёт на себя весь образ, остальное держите тихим.', 'A paisley pattern. It leads the outfit, so keep the rest quiet.', 660, 1969],
  ['galstuk-sinii', 'tie', 2900, 'Синий галстук', 'Navy tie', 'Гладкий, с мелкой фактурой. Подходит почти ко всему, начните с него.', 'Plain with a fine texture. Goes with nearly everything, so start here.', 630, 1971],
  ['galstuk-oliva', 'tie', 3200, 'Оливковый галстук', 'Olive tie', 'Мелкие кружки издалека читаются как ровный цвет.', 'Tiny circles that read as one colour from across the room.', 644, 1969],
  ['galstuk-goroh', 'tie', 3200, 'Коричневый в горошек', 'Brown dotted tie', 'Светлый горох на тёплом коричневом. Хорош со светлым тренчем.', 'Pale dots on warm brown. Good with the ivory trench.', 615, 1963],
  ['galstuk-serebro', 'tie', 3400, 'Серебристый галстук', 'Silver tie', 'Ромбы в тон, видны на свету. Для свадьбы и сцены.', 'Tone-on-tone diamonds that catch the light. For weddings and stages.', 646, 1971],
  ['galstuk-poloska', 'tie', 3200, 'Галстук в полоску', 'Striped tie', 'Косая синяя полоса на тёмном.', 'A slanting blue stripe on dark ground.', 645, 1969],
  ['babochka-chernaya', 'bow', 1900, 'Чёрная бабочка', 'Black bow tie', 'Классическая, уже завязана. Застёжка сзади.', 'The classic, already tied. Fastens at the back.', 2086, 712],
  ['babochka-vino', 'bow', 1900, 'Винная бабочка', 'Wine bow tie', 'Мягче чёрной, но всё ещё вечерняя.', 'Softer than black and still for the evening.', 1974, 695],
  ['babochka-goroshek', 'bow', 2100, 'Синяя в горошек', 'Dotted navy bow tie', 'Голубой горох на синем.', 'Pale blue dots on navy.', 2334, 777],
  ['babochka-uzor', 'bow', 2400, 'Бабочка с узором', 'Paisley bow tie', 'Рыжий и голубой узор. Одной яркой вещи достаточно.', 'Rust and sky-blue paisley. One loud piece is enough.', 2068, 785],
  ['babochka-biryuza', 'bow', 2400, 'Бирюзовая бабочка', 'Teal bow tie', 'Узор в два оттенка бирюзы. К коричневому жакету.', 'Two shades of teal. Made for the cocoa blazer.', 2494, 853],
  ['remen-chernyi', 'belt', 3600, 'Чёрный ремень', 'Black belt', 'Гладкий, с матовой пряжкой. К чёрным туфлям.', 'Smooth, with a brushed buckle. For black shoes.', 724, 2120],
  ['remen-korichnevyi', 'belt', 3600, 'Коричневый ремень', 'Brown belt', 'Строчка по краю, пряжка под серебро.', 'Edge stitching and a silver-tone buckle.', 823, 2344],
  ['remen-sinii', 'belt', 3200, 'Плетёный синий', 'Navy woven belt', 'Плетёный, дырок нет: застёгивается в любом месте.', 'Woven, no holes: it fastens wherever you need.', 1031, 2217],
  ['remen-kosa', 'belt', 4200, 'Ремень «Коса»', 'Two-tone braided belt', 'Синяя и коричневая косы, пряжка под латунь.', 'Navy and brown braid with a brass-tone buckle.', 1540, 798],
  ['portfel', 'bag', 14900, 'Чёрный портфель', 'Black attaché case', 'Жёсткий, на двух замках. Бумаги не помнутся.', 'Rigid, with two locks. Paper stays flat.', 1974, 1875],
  ['shopper-ryzhii', 'bag', 12900, 'Рыжий шопер', 'Cognac tote', 'Высокий и мягкий, с двумя длинными ручками.', 'Tall and soft, with two long handles.', 1364, 2300],
  ['shopper-chernyi', 'bag', 12900, 'Чёрный шопер', 'Black tote', 'Та же форма, что у рыжего, в чёрном.', 'The cognac shape, in black.', 1364, 2301],
  ['torba-zamsha', 'bag', 11800, 'Замшевая торба', 'Suede bucket bag', 'Затягивается шнуром с кистями. Есть длинный ремень.', 'Closes with a tasselled cord. Comes with a long strap.', 1896, 2250],
  ['sakvoyazh-vino', 'bag', 15900, 'Винный саквояж', 'Wine satchel', 'Две ручки и ремень на плечо, мелкие заклёпки по бокам.', 'Two handles, a shoulder strap and small studs down the sides.', 2360, 2252],
  ['busy-zoloto', 'chain', 5400, 'Золотистые бусы', 'Golden beads', 'Крупные гладкие бусины. Лежат высоко, у самой шеи.', 'Large smooth beads that sit high on the neck.', 2176, 2261],
  ['zhemchug', 'chain', 7900, 'Розовый жемчуг', 'Pink pearls', 'Два ряда вытянутых жемчужин, каждая чуть своя.', 'Two rows of oval pearls, no two quite alike.', 2348, 2310],
  ['kulon-zelenyi', 'chain', 4600, 'Зелёный шар', 'Green sphere', 'Шар в зелёных кристаллах, скользит по цепочке.', 'A sphere of green crystals that slides along its chain.', 2312, 2309],
  ['kulon-vetka', 'chain', 3900, 'Кулон «Ветка»', 'Branch pendant', 'Тонкая ветка с листьями на тонкой цепочке.', 'A slim leafy branch on a fine chain.', 1361, 2335],
  ['kulon-medalon', 'chain', 5900, 'Ажурный медальон', 'Filigree medallion', 'Круглый, сквозной, с мелкими камнями.', 'Round and openwork, set with small stones.', 1524, 2308],
  ['sumka-uzel', 'bag', 9800, 'Сумка-узел', 'Knot bag', 'Одна петля на запястье, больше ничего.', 'One loop for the wrist and nothing else.', 1767, 2271],
].map(([id, kind, price, ru, en, dru, den, w, h]) => ({ id, kind, price, name: { ru, en }, text: { ru: dru, en: den }, w, h,
  hang: { tie: [390, .5, -9], bow: [70, .5, 66], belt: [310, .5, 24], bag: [330, .5, 24], chain: [170, .5, 40] }[kind] }));
const fix = { 'remen-kosa': [150, .47, 40], 'remen-chernyi': [310, .62, 24], 'remen-korichnevyi': [310, .62, 24], 'remen-sinii': [290, .6, 24], portfel: [240, .5, 24], 'shopper-ryzhii': [370, .51, 24], 'shopper-chernyi': [370, .51, 24], 'torba-zamsha': [310, .61, 24], 'sakvoyazh-vino': [270, .56, 24], 'sumka-uzel': [310, .56, 24] };
acc.forEach((a) => { a.hang = fix[a.id] || a.hang; a.shape = shapes[a.id]; });

// порядок на рейле: одежда вперемешку с мелочью
export const order = 'zhaket-noir galstuk-bordo portfel busy-zoloto trench-ivory remen-korichnevyi babochka-chernaya slip-bordo sakvoyazh-vino zhaket-taupe galstuk-oliva shopper-ryzhii slip-shampan kulon-medalon babochka-biryuza slip-zhemchug remen-sinii galstuk-sinii trench-taupe torba-zamsha kulon-zelenyi galstuk-goroh babochka-goroshek plate-v-pol remen-chernyi zhemchug shopper-chernyi galstuk-serebro babochka-vino sumka-uzel galstuk-poloska kulon-vetka remen-kosa babochka-uzor'.split(' ');
export const filters = [['all', 'Всё', 'All'], ['jacket', 'Жакеты', 'Blazers'], ['coat', 'Тренчи', 'Trenches'], ['dress', 'Платья', 'Dresses'], ...Object.entries(kinds).map(([k, v]) => [k, ...v])];
export const kindOf = (id) => (id.startsWith('zhaket') ? 'jacket' : id.startsWith('trench') ? 'coat' : 'dress');

// две примерочные: что в какой висит
export const rooms = {
  m: { top: ['zhaket-noir', 'zhaket-taupe', 'trench-taupe', 'trench-ivory'], neck: ['tie', 'bow'], belt: ['remen-chernyi', 'remen-korichnevyi', 'remen-sinii', 'remen-kosa'], bag: ['portfel', 'shopper-chernyi', 'shopper-ryzhii', 'sumka-uzel'] },
  w: { top: ['slip-bordo', 'slip-shampan', 'slip-zhemchug', 'plate-v-pol', 'trench-ivory', 'trench-taupe', 'zhaket-noir', 'zhaket-taupe'], neck: ['chain'], belt: ['remen-korichnevyi', 'remen-chernyi', 'remen-kosa'], bag: ['sakvoyazh-vino', 'torba-zamsha', 'sumka-uzel', 'shopper-ryzhii', 'shopper-chernyi'] },
};
// что мы сами повесили бы к каждой вещи [на шею, ремень, сумка]
export const pairs = {
  m: {
    'zhaket-noir': [['galstuk-bordo', 'remen-chernyi', 'portfel'], ['babochka-vino', 'remen-chernyi', 'sumka-uzel'], ['galstuk-serebro', 'remen-chernyi', 'shopper-chernyi']],
    'zhaket-taupe': [['galstuk-oliva', 'remen-korichnevyi', 'shopper-ryzhii'], ['babochka-biryuza', 'remen-kosa', 'shopper-ryzhii'], ['galstuk-poloska', 'remen-sinii', 'shopper-chernyi']],
    'trench-taupe': [['galstuk-poloska', 'remen-sinii', 'shopper-chernyi'], ['babochka-uzor', 'remen-korichnevyi', 'shopper-ryzhii']],
    'trench-ivory': [['galstuk-goroh', 'remen-korichnevyi', 'shopper-ryzhii'], ['galstuk-sinii', 'remen-sinii', 'portfel']],
  },
  w: {
    'slip-bordo': [['busy-zoloto', 'remen-korichnevyi', 'sakvoyazh-vino'], ['kulon-medalon', 'remen-chernyi', 'sumka-uzel']],
    'slip-shampan': [['zhemchug', 'remen-korichnevyi', 'torba-zamsha'], ['kulon-zelenyi', 'remen-chernyi', 'sumka-uzel']],
    'slip-zhemchug': [['kulon-zelenyi', 'remen-kosa', 'shopper-ryzhii'], ['zhemchug', 'remen-korichnevyi', 'sakvoyazh-vino']],
    'plate-v-pol': [['kulon-vetka', 'remen-chernyi', 'sumka-uzel'], ['zhemchug', 'remen-korichnevyi', 'sakvoyazh-vino']],
    'trench-ivory': [['busy-zoloto', 'remen-korichnevyi', 'torba-zamsha']], 'trench-taupe': [['zhemchug', 'remen-kosa', 'shopper-ryzhii']],
    'zhaket-noir': [['zhemchug', 'remen-chernyi', 'sakvoyazh-vino']], 'zhaket-taupe': [['kulon-medalon', 'remen-korichnevyi', 'torba-zamsha']],
  },
};

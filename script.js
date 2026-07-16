// Detailed and expanded palette mapping with translations and themes
const faceColors = [
    { hex: '#FFDBAC', en: 'pale Caucasian', ru: 'бледный европеоидный', es: 'caucásico pálido', themes: ['mystic', 'cyber', 'dark'] },
    { hex: '#E0AC69', en: 'dark Asian', ru: 'темный азиатский', es: 'asiático oscuro', themes: ['mystic', 'cyber', 'dark'] },
    { hex: '#C59B72', en: 'tanned Latino', ru: 'загорелый латиноамериканский', es: 'latino bronceado', themes: ['mystic', 'cyber', 'dark'] },
    { hex: '#FFE0BD', en: 'fair Nordic', ru: 'светлый скандинавский', es: 'nórdico claro', themes: ['mystic', 'cyber', 'dark'] },
    { hex: '#8D5524', en: 'deep African', ru: 'темный африканский', es: 'africano oscuro', themes: ['mystic', 'cyber', 'dark'] },
    { hex: '#F3D2B9', en: 'pale Mediterranean', ru: 'бледный средиземноморский', es: 'mediterráneo pálido', themes: ['mystic', 'cyber', 'dark'] },
    { hex: '#B87D4B', en: 'tanned Native American', ru: 'загорелый индейский', es: 'indígena bronceado', themes: ['mystic', 'cyber', 'dark'] }
];

const furColors = [
    { hex: '#50C878', en: 'emerald green', ru: 'изумрудно-зеленый', es: 'verde esmeralda', themes: ['mystic'] },
    { hex: '#39FF14', en: 'neon green', ru: 'неоново-зеленый', es: 'verde neón', themes: ['cyber'] },
    { hex: '#0A6B4A', en: 'dark green', ru: 'темно-зеленый', es: 'verde oscuro', themes: ['dark'] },
    { hex: '#6B238E', en: 'dark violet', ru: 'темно-фиолетовый', es: 'violeta oscuro', themes: ['dark'] },
    { hex: '#9B2A6E', en: 'purple', ru: 'пурпурный', es: 'púrpura', themes: ['mystic'] },
    { hex: '#A8B5B8', en: 'metallic grey', ru: 'металлический серый', es: 'gris metálico', themes: ['cyber'] },
    { hex: '#FF6600', en: 'neon orange', ru: 'неоново-оранжевый', es: 'naranja neón', themes: ['cyber'] },
    { hex: '#FF2A6D', en: 'neon red', ru: 'неоново-красный', es: 'rojo neón', themes: ['dark'] },
    { hex: '#A1E8E8', en: 'pale blue', ru: 'бледно-голубой', es: 'azul pálido', themes: ['mystic'] },
    { hex: '#B90E0A', en: 'deep crimson', ru: 'темно-малиновый', es: 'carmesí profundo', themes: ['dark'] },
    { hex: '#FFEA00', en: 'bright yellow', ru: 'ярко-желтый', es: 'amarillo brillante', themes: ['cyber'] }
];

const eyeColors = [
    { hex: '#50C878', en: 'emerald green', ru: 'изумрудно-зеленый', es: 'verde esmeralda', themes: ['mystic'] },
    { hex: '#00FF41', en: 'neon green (CRT-style)', ru: 'неоново-зеленый (ЭЛТ)', es: 'verde neón (CRT)', themes: ['cyber'] },
    { hex: '#39FF14', en: 'acid green', ru: 'кислотно-зеленый', es: 'verde ácido', themes: ['cyber'] },
    { hex: '#A1E8E8', en: 'pale blue', ru: 'бледно-голубой', es: 'azul pálido', themes: ['mystic'] },
    { hex: '#FF6600', en: 'neon orange', ru: 'неоново-оранжевый', es: 'naranja neón', themes: ['cyber'] },
    { hex: '#FF2A6D', en: 'neon red', ru: 'неоново-красный', es: 'rojo neón', themes: ['dark'] },
    { hex: '#6B238E', en: 'dark violet', ru: 'темно-фиолетовый', es: 'violeta oscuro', themes: ['dark'] },
    { hex: '#FFD700', en: 'golden yellow', ru: 'золотисто-желтый', es: 'amarillo dorado', themes: ['mystic'] },
    { hex: '#0D0D0D', en: 'pitch black', ru: 'угольно-черный', es: 'negro absoluto', themes: ['dark'] }
];

const antennas = [
    { en: 'Ace', ru: 'Туз', es: 'As', themes: ['mystic'] },
    { en: 'Ankh', ru: 'Анх', es: 'Anj', themes: ['mystic'] },
    { en: 'Apple', ru: 'Яблоко', es: 'Manzana', themes: ['mystic'] },
    { en: 'Bell', ru: 'Колокольчик', es: 'Campana', themes: ['mystic'] },
    { en: 'Biohazard', ru: 'Биологическая опасность', es: 'Peligro biológico', themes: ['dark'] },
    { en: 'Bluetooth', ru: 'Блютуз', es: 'Bluetooth', themes: ['cyber'] },
    { en: 'Bolt', ru: 'Болт', es: 'Perno', themes: ['cyber'] },
    { en: 'Box Pyramid', ru: 'Коробка-пирамида', es: 'Pirámide de caja', themes: ['cyber'] },
    { en: 'Broken Triangle', ru: 'Сломанный треугольник', es: 'Triángulo roto', themes: ['dark'] },
    { en: 'Butterfly', ru: 'Бабочка', es: 'Mariposa', themes: ['mystic'] },
    { en: 'Cannabis Leaf', ru: 'Лист каннабиса', es: 'Hoja de cannabis', themes: ['mystic'] },
    { en: 'Chess King', ru: 'Шахматный король', es: 'Rey de ajedrez', themes: ['mystic'] },
    { en: 'Chess Pawn', ru: 'Шахматная пешка', es: 'Peón de ajedrez', themes: ['mystic'] },
    { en: 'Circle', ru: 'Круг', es: 'Círculo', themes: ['cyber'] },
    { en: 'Clef', ru: 'Ключ', es: 'Clave', themes: ['mystic'] },
    { en: 'Club (♣)', ru: 'Трефы (♣)', es: 'Trébol (♣)', themes: ['mystic'] },
    { en: 'Contour Integral (∮)', ru: 'Контурный интеграл (∮)', es: 'Integral de contorno (∮)', themes: ['cyber'] },
    { en: 'Crescent Moon', ru: 'Полумесяц', es: 'Luna creciente', themes: ['mystic'] },
    { en: 'Crown', ru: 'Корона', es: 'Corona', themes: ['mystic'] },
    { en: 'Cross', ru: 'Крест', es: 'Cruz', themes: ['mystic', 'dark'] },
    { en: 'Crosshair', ru: 'Перекрестие', es: 'Mira', themes: ['cyber', 'dark'] },
    { en: 'Crystal', ru: 'Кристалл', es: 'Cristal', themes: ['mystic'] },
    { en: 'DNAHelix', ru: 'Спираль ДНК', es: 'Hélice de ADN', themes: ['cyber'] },
    { en: 'Double Arrow', ru: 'Двойная стрелка', es: 'Flecha doble', themes: ['cyber'] },
    { en: 'Double Upside-Down W', ru: 'Двойная перевернутая W', es: 'Doble W invertida', themes: ['dark'] },
    { en: 'Eye', ru: 'Глаз', es: 'Ojo', themes: ['mystic'] },
    { en: 'Female Symbol (♀)', ru: 'Женский символ (♀)', es: 'Símbolo femenino (♀)', themes: ['mystic'] },
    { en: 'Flame', ru: 'Пламя', es: 'Llama', themes: ['dark'] },
    { en: 'Gear', ru: 'Шестеренка', es: 'Engranaje', themes: ['cyber'] },
    { en: 'Gothic Crescent Cross', ru: 'Готический крест с полумесяцем', es: 'Cruz gótica con media luna', themes: ['dark'] },
    { en: 'H Shape', ru: 'Символ H', es: 'Forma H', themes: ['cyber'] },
    { en: 'Heart', ru: 'Сердце', es: 'Corazón', themes: ['mystic'] },
    { en: 'Hexagon', ru: 'Шестиугольник', es: 'Hexágono', themes: ['cyber'] },
    { en: 'Infinity Symbol (∞)', ru: 'Символ бесконечности (∞)', es: 'Símbolo de infinito (∞)', themes: ['mystic'] },
    { en: 'Inverted Triangle', ru: 'Перевернутый треугольник', es: 'Triángulo invertido', themes: ['cyber'] },
    { en: 'Jack', ru: 'Гнездо', es: 'Jack', themes: ['cyber'] },
    { en: 'Key', ru: 'Ключ', es: 'Llave', themes: ['mystic'] },
    { en: 'Lightning', ru: 'Молния', es: 'Rayo', themes: ['dark'] },
    { en: 'Male Symbol (♂)', ru: 'Мужской символ (♂)', es: 'Símbolo masculino (♂)', themes: ['mystic'] },
    { en: 'Mushroom', ru: 'Гриб', es: 'Champiñón', themes: ['mystic'] },
    { en: 'Musical Note', ru: 'Музыкальная нота', es: 'Nota musical', themes: ['mystic'] },
    { en: 'Ouroboros', ru: 'Уроборос', es: 'Uróboros', themes: ['mystic', 'dark'] },
    { en: 'Oval', ru: 'Овал', es: 'Óvalo', themes: ['cyber'] },
    { en: 'Pac-Man', ru: 'Пакман', es: 'Pac-Man', themes: ['cyber'] },
    { en: 'Peace ☮', ru: 'Пацифик ☮', es: 'Paz ☮', themes: ['mystic'] },
    { en: 'Pickaxe', ru: 'Кирка', es: 'Pico', themes: ['dark'] },
    { en: 'Pixel Heart', ru: 'Пиксельное сердце', es: 'Corazón pixelado', themes: ['cyber'] },
    { en: 'Prohibited Sign (🚫)', ru: 'Знак запрета (🚫)', es: 'Señal de prohibido (🚫)', themes: ['dark'] },
    { en: 'Question Mark', ru: 'Вопросительный знак', es: 'Signo de interrogación', themes: ['mystic'] },
    { en: 'Radical (√)', ru: 'Корень (√)', es: 'Radical (√)', themes: ['cyber'] },
    { en: 'Rectangle', ru: 'Прямоугольник', es: 'Rectángulo', themes: ['cyber'] },
    { en: 'Rhombus', ru: 'Ромб', es: 'Rombo', themes: ['cyber'] },
    { en: 'Semicircle', ru: 'Полукруг', es: 'Semicírculo', themes: ['cyber'] },
    { en: 'Set Element (∈)', ru: 'Элемент множества (∈)', es: 'Elemento de conjunto (∈)', themes: ['cyber'] },
    { en: 'Sigma (∑)', ru: 'Сигма (∑)', es: 'Sigma (∑)', themes: ['cyber'] },
    { en: 'Small Cross (×)', ru: 'Маленький крестик (×)', es: 'Cruz pequeña (×)', themes: ['dark'] },
    { en: 'Smiley', ru: 'Смайлик', es: 'Carita sonriente', themes: ['mystic'] },
    { en: 'Snowflake', ru: 'Снежинка', es: 'Copo de nieve', themes: ['mystic'] },
    { en: 'Solomon\'s Knot', ru: 'Узел Соломона', es: 'Nudo de Salomón', themes: ['mystic'] },
    { en: 'Spade (♠)', ru: 'Пики (♠)', es: 'Espada (♠)', themes: ['mystic'] },
    { en: 'Spiral', ru: 'Спираль', es: 'Espiral', themes: ['mystic'] },
    { en: 'Square', ru: 'Квадрат', es: 'Cuadrado', themes: ['cyber'] },
    { en: 'Star', ru: 'Звезда', es: 'Estrella', themes: ['mystic'] },
    { en: 'Sun', ru: 'Солнце', es: 'Sol', themes: ['mystic'] },
    { en: 'Treble Clef', ru: 'Скрипичный ключ', es: 'Clave de sol', themes: ['mystic'] },
    { en: 'Trident', ru: 'Трезубец', es: 'Tridente', themes: ['dark'] },
    { en: 'Trinity Knot', ru: 'Трилистник', es: 'Nudo de la trinidad', themes: ['mystic'] },
    { en: 'Up Arrow', ru: 'Стрелка вверх', es: 'Flecha arriba', themes: ['cyber'] },
    { en: 'Yin-Yang', ru: 'Инь-Ян', es: 'Yin-Yang', themes: ['mystic'] },
    { en: 'Zigzag', ru: 'Зигзаг', es: 'Zigzag', themes: ['cyber'] }
];

const bodyFeatures = [
    { en: 'Barcode on the Neck', ru: 'Штрихкод на шее', es: 'Código de barras en el cuello', type: 'skin', themes: ['cyber'] },
    { en: 'Bioluminescent Mushrooms on the Skin', ru: 'Биолюминесцентные грибы на коже', es: 'Hongos bioluminiscentes en la piel', type: 'skin', themes: ['mystic'] },
    { en: 'Constantly Bleeding Eyes', ru: 'Постоянно кровоточащие глаза', es: 'Ojos sangrantes constantes', type: 'eye', themes: ['dark'] },
    { en: 'Cracked Belly Screen with Glitches', ru: 'Треснувший экран на животе с помехами', es: 'Pantalla de vientre rota con fallos', type: 'torso', themes: ['cyber'] },
    { en: 'Cries Black Liquid', ru: 'Плачет черной жидкостью', es: 'Llora líquido negro', type: 'other', themes: ['dark'] },
    { en: 'Crystals Growing from the Skin', ru: 'Кристаллы, растущие из кожи', es: 'Cristales que crecen en la piel', type: 'skin', themes: ['mystic'] },
    { en: 'Cybernetic Eye', ru: 'Кибернетический глаз', es: 'Ojo cibernético', type: 'eye', themes: ['cyber'] },
    { en: 'Empty Eye Sockets', ru: 'Пустые глазницы', es: 'Cuencas oculares vacías', type: 'eye', themes: ['dark'] },
    { en: 'Exhaust Pipes on the Shoulders', ru: 'Выхлопные трубы на плечах', es: 'Tubos de escape en los hombros', type: 'back', themes: ['dark'] },
    { en: 'Exposed Brain Under a Glass Dome', ru: 'Открытый мозг под стеклянным куполом', es: 'Cerebro expuesto bajo cúpula de vidrio', type: 'torso', themes: ['cyber'] },
    { en: 'Exposed Ribs', ru: 'Обнаженные ребра', es: 'Costillas expuestas', type: 'torso', themes: ['dark'] },
    { en: 'Exposed Wires', ru: 'Торчащие провода', es: 'Cables expuestos', type: 'torso', themes: ['cyber'] },
    { en: 'Extra Mouth on the Neck', ru: 'Лишний рот на шее', es: 'Boca extra en el cuello', type: 'mouth', themes: ['dark'] },
    { en: 'Floating Halo of Scrap Metal', ru: 'Парящий нимб из металлолома', es: 'Halo flotante de chatarra', type: 'back', themes: ['mystic', 'cyber'] },
    { en: 'Giant Hands', ru: 'Гигантские руки', es: 'Manos gigantes', type: 'limbs', themes: ['dark'] },
    { en: 'Giant Legs', ru: 'Гигантские ноги', es: 'Piernas gigantes', type: 'limbs', themes: ['dark'] },
    { en: 'Glowing Veins', ru: 'Светящиеся вены', es: 'Venas brillantes', type: 'skin', themes: ['mystic', 'cyber'] },
    { en: 'Hunched Back with Spikes', ru: 'Сгорбленная спина с шипами', es: 'Espalda encorvada con púas', type: 'back', themes: ['dark'] },
    { en: 'Jet Boosters on the Back', ru: 'Реактивные ускорители на спине', es: 'Propulsores jet en la espalda', type: 'back', themes: ['cyber'] },
    { en: 'Living Parasite on the Shoulder', ru: 'Живой паразит на плече', es: 'Parásito vivo en el hombro', type: 'back', themes: ['dark'] },
    { en: 'Long Claws', ru: 'Длинные когти', es: 'Garras largas', type: 'limbs', themes: ['dark'] },
    { en: 'Mechanical Jaw', ru: 'Механическая челюсть', es: 'Mandíbula mecánica', type: 'mouth', themes: ['cyber'] },
    { en: 'Missing Eye with Scar', ru: 'Отсутствующий глаз со шрамом', es: 'Ojo faltante con cicatriz', type: 'eye', themes: ['dark'] },
    { en: 'Missing Hand', ru: 'Отсутствующая кисть руки', es: 'Mano faltante', type: 'limbs', themes: ['dark'] },
    { en: 'Mouth on the Stomach', ru: 'Рот на животе', es: 'Boca en el estómago', type: 'mouth', themes: ['dark'] },
    { en: 'Porcelain Face with Cracks', ru: 'Фарфоровое лицо с трещинами', es: 'Cara de porcelana agrietada', type: 'skin', themes: ['mystic'] },
    { en: 'Reversed Joints', ru: 'Вывернутые суставы', es: 'Articulaciones invertidas', type: 'limbs', themes: ['dark'] },
    { en: 'Ripped Chest', ru: 'Разорванная грудная клетка', es: 'Pecho desgarrado', type: 'torso', themes: ['dark'] },
    { en: 'Rotating Gears Inside the Chest', ru: 'Вращающиеся шестеренки внутри груди', es: 'Engranajes giratorios en el pecho', type: 'torso', themes: ['cyber'] },
    { en: 'Rusty Nails Protruding from the Skin', ru: 'Ржавые гвозди, торчащие из кожи', es: 'Clavos oxidados que sobresalen de la piel', type: 'skin', themes: ['dark'] },
    { en: 'Scales', ru: 'Чешуя', es: 'Escamas', type: 'skin', themes: ['mystic'] },
    { en: 'Second Mouth on the Chest', ru: 'Второй рот на груди', es: 'Segunda boca en el pecho', type: 'mouth', themes: ['dark'] },
    { en: 'Severe Burn Scars', ru: 'Сильные ожоги', es: 'Cicatrices graves de quemaduras', type: 'skin', themes: ['dark'] },
    { en: 'Sharp Metal Claws', ru: 'Острые металлические когти', es: 'Garras metálicas afiladas', type: 'limbs', themes: ['dark'] },
    { en: 'Split Arms', ru: 'Раздвоенные руки', es: 'Brazos divididos', type: 'limbs', themes: ['dark'] },
    { en: 'Static Covering the Skin', ru: 'Статический шум на коже', es: 'Estática cubriendo la piel', type: 'skin', themes: ['cyber'] },
    { en: 'Stitched Eye', ru: 'Зашитый глаз', es: 'Ojo cosido', type: 'eye', themes: ['dark'] },
    { en: 'Stitched Mouth', ru: 'Зашитый рот', es: 'Boca cosida', type: 'mouth', themes: ['dark'] },
    { en: 'Sewn-on Alien Half of the Body', ru: 'Пришитая инопланетная половина тела', es: 'Mitad del cuerpo alienígena cosida', type: 'other', themes: ['cyber', 'mystic'] },
    { en: 'Tentacled Arms', ru: 'Руки-щупальца', es: 'Brazos con tentáculos', type: 'limbs', themes: ['dark', 'mystic'] },
    { en: 'Third Eye on the Forehead', ru: 'Третий глаз на лбу', es: 'Tercer ojo en la frente', type: 'eye', themes: ['mystic'] },
    { en: 'Transparent Stomach with Swallowed Objects', ru: 'Прозрачный желудок с проглоченными предметами', es: 'Estómago transparente con objetos tragados', type: 'torso', themes: ['mystic'] },
    { en: 'Visible Clockwork Mechanism Inside the Torso', ru: 'Часовой механизм, видимый внутри торса', es: 'Mecanismo de relojería visible en el torso', type: 'torso', themes: ['cyber'] },
    { en: 'Vitiligo Patches', ru: 'Пятна витилиго', es: 'Manchas de vitíligo', type: 'skin', themes: ['mystic'] }
];

const accessories = [
    { en: '3D Glasses', ru: '3D-очки', es: 'Gafas 3D', type: 'head', themes: ['cyber'] },
    { en: 'Armor Shoulder Pads', ru: 'Наплечники брони', es: 'Hombreras de armadura', type: 'outer', themes: ['dark'] },
    { en: 'Bandana', ru: 'Бандана', es: 'Pañuelo', type: 'small', themes: ['dark'] },
    { en: 'Bow Tie', ru: 'Галстук-бабочка', es: 'Pajarita', type: 'small', themes: ['mystic'] },
    { en: 'Butcher\'s Apron', ru: 'Фартук мясника', es: 'Delantal de carnicero', type: 'outer', themes: ['dark'] },
    { en: 'Cap', ru: 'Кепка', es: 'Gorra', type: 'head', themes: ['dark'] },
    { en: 'Chunky Combat Boots', ru: 'Массивные армейские ботинки', es: 'Botas de combate robustas', type: 'small', themes: ['dark'] },
    { en: 'Cone Hat', ru: 'Конусный колпак', es: 'Sombrero de cono', type: 'head', themes: ['dark'] },
    { en: 'Cowboy Hat', ru: 'Ковбойская шляпа', es: 'Sombrero de vaquero', type: 'head', themes: ['dark'] },
    { en: 'Earmuffs', ru: 'Наушники от холода', es: 'Orejeras', type: 'small', themes: ['mystic'] },
    { en: 'Elbow Pads', ru: 'Налокотники', es: 'Coderas', type: 'small', themes: ['dark'] },
    { en: 'Epaulettes', ru: 'Эполеты', es: 'Hombreras de gala', type: 'outer', themes: ['mystic'] },
    { en: 'Face Mask', ru: 'Маска на лицо', es: 'Máscara facial', type: 'head', themes: ['dark'] },
    { en: 'Fanny Pack', ru: 'Поясная сумка', es: 'Riñonera', type: 'small', themes: ['cyber'] },
    { en: 'Feather Boa', ru: 'Боа из перьев', es: 'Boa de plumas', type: 'small', themes: ['mystic'] },
    { en: 'Fingerless Mittens', ru: 'Митенки / Перчатки без пальцев', es: 'Mitones sin dedos', type: 'small', themes: ['dark'] },
    { en: 'Firefighter Helmet', ru: 'Пожарная каска', es: 'Casco de bombero', type: 'head', themes: ['dark'] },
    { en: 'Flat Cap', ru: 'Плоская кепка', es: 'Boina plana', type: 'head', themes: ['dark'] },
    { en: 'Football Helmet', ru: 'Футбольный шлем', es: 'Casco de fútbol americano', type: 'head', themes: ['dark'] },
    { en: 'Fur Collar', ru: 'Меховой воротник', es: 'Cuello de piel', type: 'outer', themes: ['mystic'] },
    { en: 'Gas Mask', ru: 'Противогаз', es: 'Máscara de gas', type: 'head', themes: ['dark'] },
    { en: 'Headband', ru: 'Повязка на голову', es: 'Cinta para la cabeza', type: 'head', themes: ['mystic'] },
    { en: 'Hat with Glasses and Scarf', ru: 'Шапка с очками и шарфом', es: 'Gorro con gafas y bufanda', type: 'head', themes: ['mystic'] },
    { en: 'Helicopter Goggles', ru: 'Вертолетные очки', es: 'Gafas de helicóptero', type: 'head', themes: ['cyber'] },
    { en: 'Hooded Cloak', ru: 'Плащ с капюшоном', es: 'Capa con capucha', type: 'outer', themes: ['mystic'] },
    { en: 'Knee Pads', ru: 'Наколенники', es: 'Rodilleras', type: 'small', themes: ['dark'] },
    { en: 'Leather Vest', ru: 'Кожаный жилет', es: 'Chaleco de cuero', type: 'outer', themes: ['dark'] },
    { en: 'Leg Warmers', ru: 'Гетры', es: 'Calentadores de piernas', type: 'small', themes: ['mystic'] },
    { en: 'Mechanic\'s Overalls', ru: 'Рабочий комбинезон механика', es: 'Overol de mecánico', type: 'outer', themes: ['cyber'] },
    { en: 'Medical Gown', ru: 'Медицинский халат', es: 'Bata médica', type: 'outer', themes: ['dark'] },
    { en: 'Military Hat', ru: 'Военная фуражка', es: 'Gorra militar', type: 'head', themes: ['dark'] },
    { en: 'Motorcycle Helmet', ru: 'Мотоциклетный шлем', es: 'Casco de motocicleta', type: 'head', themes: ['cyber'] },
    { en: 'Old Goggles', ru: 'Старые защитные очки', es: 'Gafas protectoras viejas', type: 'head', themes: ['dark'] },
    { en: 'Paper Bag with Eye Holes', ru: 'Бумажный пакет с прорезями для глаз', es: 'Bolsa de papel con agujeros para ojos', type: 'head', themes: ['dark'] },
    { en: 'Plague Doctor Mask', ru: 'Маска чумного доктора', es: 'Máscara de médico de la peste', type: 'head', themes: ['dark'] },
    { en: 'Poncho', ru: 'Пончо', es: 'Poncho', type: 'outer', themes: ['mystic'] },
    { en: 'Respirator', ru: 'Респиратор', es: 'Respirador', type: 'head', themes: ['cyber'] },
    { en: 'Robot Tail', ru: 'Роботизированный хвост', es: 'Cola de robot', type: 'small', themes: ['cyber'] },
    { en: 'Roller Skates', ru: 'Роликовые коньки', es: 'Patines de ruedas', type: 'small', themes: ['cyber'] },
    { en: 'Scarf', ru: 'Шарф', es: 'Bufanda', type: 'small', themes: ['mystic'] },
    { en: 'Sheriff\'s Hat', ru: 'Шерифская шляпа', es: 'Sombrero de sheriff', type: 'head', themes: ['dark'] },
    { en: 'Skateboard Scarf', ru: 'Скейтбордический шарф', es: 'Bufanda de skate', type: 'small', themes: ['cyber'] },
    { en: 'Snow Hood', ru: 'Снежный капюшон', es: 'Capucha para nieve', type: 'head', themes: ['mystic'] },
    { en: 'Soldier Helmet', ru: 'Солдатская каска', es: 'Casco de soldado', type: 'head', themes: ['dark'] },
    { en: 'Studded Collar', ru: 'Ошейник с шипами', es: 'Collar con tachuelas', type: 'small', themes: ['dark'] },
    { en: 'Tie', ru: 'Галстук', es: 'Corbata', type: 'small', themes: ['mystic'] },
    { en: 'Top Hat', ru: 'Цилиндр', es: 'Sombrero de copa', type: 'head', themes: ['mystic'] },
    { en: 'Ushanka', ru: 'Шапка-ушанка', es: 'Ushanka', type: 'head', themes: ['dark'] },
    { en: 'VR Headset', ru: 'Шлем виртуальной реальности', es: 'Visor de RV', type: 'head', themes: ['cyber'] },
    { en: 'Visor Welder\'s Mask', ru: 'Маска сварщика', es: 'Máscara de soldador con visor', type: 'head', themes: ['cyber'] },
    { en: 'Wire Crown', ru: 'Проволочная корона', es: 'Corona de alambre', type: 'small', themes: ['mystic'] },
    { en: 'Witch Hat', ru: 'Шляпа ведьмы', es: 'Sombrero de bruja', type: 'head', themes: ['mystic'] },
    { en: 'Yellow Military Helmet', ru: 'Желтая каска', es: 'Casco militar amarillo', type: 'head', themes: ['dark'] },
    { en: 'Lab Coat', ru: 'Лабораторный халат', es: 'Bata de laboratorio', type: 'outer', themes: ['cyber', 'mystic'] },
    { en: 'Mechanic Jumpsuit', ru: 'Комбинезон механика', es: 'Mono de mecánico', type: 'outer', themes: ['cyber'] },
    { en: 'Construction Vest', ru: 'Строительный жилет', es: 'Chaleco de construcción', type: 'outer', themes: ['dark'] },
    { en: 'Pilot Uniform', ru: 'Форма пилота', es: 'Uniforme de piloto', type: 'outer', themes: ['cyber', 'mystic'] },
    { en: 'Tactical Vest', ru: 'Тактический жилет', es: 'Chaleco táctico', type: 'outer', themes: ['dark'] },
    { en: 'Trench Coat', ru: 'Тренчкот / Плащ', es: 'Gabardina', type: 'outer', themes: ['dark', 'mystic'] },
    { en: 'Riot Armor', ru: 'Противоударная броня', es: 'Armadura antidisturbios', type: 'outer', themes: ['dark'] },
    { en: 'Pajamas', ru: 'Пижама', es: 'Pijama', type: 'outer', themes: ['mystic'] }
];

// UI Translation Dictionary
const translations = {
    en: {
        banner: `██████████████████████████████████████████████████████████████\n█                                                            █\n█                    TUBBY CREATION CORE                     █\n█                                                            █\n██████████████████████████████████████████████████████████████`,
        inputLabel: 'INPUT:',
        inputPlaceholder: '[Enter Name]',
        executeBtn: 'EXECUTE GENESIS',
        archiveTitle: '[ARCHIVE GENERATION]',
        modalTitle: '[ARCHIVED PROFILE]',
        greeting: '>> SYSTEM: H E L L O   L I T T L E  O N E !',
        profileLoaded: '========= CHARACTER PROFILE LOADED=========',
        nameLabel: 'NAME:',
        physDescHeader: '=====PHYSICAL DESCRIPTION:======',
        faceLabel: '- Face Color:',
        furLabel: '- Fur Color:',
        eyeLabel: '- Eye Color:',
        antennaLabel: '- Antenna:',
        featuresLabel: '- Special Body Features:',
        accessoriesLabel: '- Accessories:',
        randomNameBtn: 'RANDOM NAME',
        infoMenuTitle: '[HELP]',
        tutorialHeader: '1. MINI-TUTORIAL',
        infoTutorialText: '1. INPUT — Enter any name for the Teletubby.\n2. RANDOM NAME — Click this if you want the system to come up with a name for you.\n3. EXECUTE GENESIS — The main button. Click to generate the character.\n4. ARCHIVE GENERATOR — All previously created Teletubbies are stored here.\n   - Click a name to view the full description.\n   - Click the \'X\' next to a name to delete the entry.\n5. Language Switcher (RU/EN/ES) — Change the interface language.',
        authorHeader: '2. AUTHOR: JustUs3r',
        infoAuthorText: 'Telegram: @justUs3rwww\nTiktok: @justUs3rwww\nYouTube channel: @Just._.Us3r',
        aboutHeader: '3. ABOUT THE GENERATOR',
        infoAboutText: 'A generator for creating fan-made Teletubbies characters. These characters are not related to the real franchise and are not an official project.'
    },
    ru: {
        banner: `██████████████████████████████████████████████████████████████\n█                                                            █\n█                    TUBBY CREATION CORE                     █\n█                                                            █\n██████████████████████████████████████████████████████████████`,
        inputLabel: 'ВВОД:',
        inputPlaceholder: '[Введите Имя]',
        executeBtn: 'ЗАПУСТИТЬ ГЕНЕРАЦИЮ',
        archiveTitle: '[АРХИВ ГЕНЕРАЦИЙ]',
        modalTitle: '[АРХИВИРОВАННЫЙ ПРОФИЛЬ]',
        greeting: '>> SYSTEM: П Р И В Е Т,   М А Л Ы Ш !',
        profileLoaded: '========= ПРОФИЛЬ ПЕРСОНАЖА ЗАГРУЖЕН =========',
        nameLabel: 'ИМЯ:',
        physDescHeader: '=====ФИЗИЧЕСКОЕ ОПИСАНИЕ:======',
        faceLabel: '- Цвет лица:',
        furLabel: '- Цвет шерсти:',
        eyeLabel: '- Цвет глаз:',
        antennaLabel: '- Антенна:',
        featuresLabel: '- Особые черты тела:',
        accessoriesLabel: '- Аксессуары:',
        randomNameBtn: 'СЛУЧ. ИМЯ',
        infoMenuTitle: '[ПОМОЩЬ]',
        tutorialHeader: '1. МИНИ-ИНСТРУКЦИЯ',
        infoTutorialText: '1. ВВОД — Введите любое имя для Телепузика.\n2. СЛУЧ. ИМЯ — Нажмите, если хотите, чтобы система сама придумала имя.\n3. ЗАПУСТИТЬ ГЕНЕРАЦИЮ — Главная кнопка. Нажмите для генерации.\n4. АРХИВ ГЕНЕРАЦИЙ — Все ранее созданные персонажи хранятся здесь.\n   - Нажмите на имя для просмотра полного профиля.\n   - Нажмите на \'X\' рядом с именем для удаления записи.\n5. Переключатель языка (RU/EN/ES) — Изменяет язык интерфейса.',
        authorHeader: '2. АВТОР: JustUs3r',
        infoAuthorText: 'Telegram: @justUs3rwww\nTiktok: @justUs3rwww\nYouTube-канал: @Just._.Us3r',
        aboutHeader: '3. О ГЕНЕРАТОРЕ',
        infoAboutText: 'Генератор для создания фанатских персонажей Телепузиков. Эти персонажи не связаны с реальной франшизой и не являются официальным проектом.'
    },
    es: {
        banner: `██████████████████████████████████████████████████████████████\n█                                                            █\n█                    TUBBY CREATION CORE                     █\n█                                                            █\n██████████████████████████████████████████████████████████████`,
        inputLabel: 'ENTRADA:',
        inputPlaceholder: '[Ingresar Nombre]',
        executeBtn: 'EJECUTAR GÉNESIS',
        archiveTitle: '[ARCHIVO DE GENERACIÓN]',
        modalTitle: '[PERFIL ARCHIVADO]',
        greeting: '>> SYSTEM: ¡ H O L A   P E Q U E Ñ O !',
        profileLoaded: '========= PERFIL DE PERSONAJE CARGADO =========',
        nameLabel: 'NOMBRE:',
        physDescHeader: '=====DESCRIPCIÓN FÍSICA:======',
        faceLabel: '- Color de Cara:',
        furLabel: '- Color de Pelaje:',
        eyeLabel: '- Color de Ojos:',
        antennaLabel: '- Antena:',
        featuresLabel: '- Características del Cuerpo:',
        accessoriesLabel: '- Accesorios:',
        randomNameBtn: 'NOM. ALEATORIO',
        infoMenuTitle: '[AYUDA]',
        tutorialHeader: '1. MINI-TUTORIAL',
        infoTutorialText: '1. ENTRADA — Escribe cualquier nombre para el Teletubby.\n2. NOM. ALEATORIO — Haz clic si quieres que el sistema elija un nombre por ti.\n3. EJECUTAR GÉNESIS — El botón principal. Haz clic para generar el personaje.\n4. ARCHIVO DE GENERACIÓN — Todos los Teletubbies creados se guardan aquí.\n   - Haz clic en un nombre para ver la descripción completa.\n   - Haz clic en la \'X\' al lado de un nombre para eliminarlo.\n5. Selector de idioma (RU/EN/ES) — Cambia el idioma de la interfaz.',
        authorHeader: '2. AUTOR: JustUs3r',
        infoAuthorText: 'Telegram: @justUs3rwww\nTiktok: @justUs3rwww\nCanal de YouTube: @Just._.Us3r',
        aboutHeader: '3. ACERCA DEL GENERADOR',
        infoAboutText: 'Un generador para crear personajes fan-made de Teletubbies. Estos personajes no están relacionados con la franquicia real y no son un proyecto oficial.'
    }
};

let currentLang = localStorage.getItem('tubby_lang') || 'en';
let characterArchive = JSON.parse(localStorage.getItem('tubby_archive')) || [];

function saveArchive() {
    localStorage.setItem('tubby_archive', JSON.stringify(characterArchive));
}

function updateUI() {
    const t = translations[currentLang];
    
    document.getElementById('asciiBanner').textContent = t.banner;
    document.getElementById('nameInput').placeholder = t.inputPlaceholder;
    document.getElementById('systemGreeting').textContent = t.greeting;
    
    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (t[key]) {
            elem.textContent = t[key];
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });



    document.getElementById('infoAboutText').innerText = t.infoAboutText;
    document.getElementById('infoAuthorText').innerText = t.infoAuthorText;
    document.getElementById('infoTutorialText').innerText = t.infoTutorialText;

    renderArchiveList();
    
    const outputSection = document.getElementById('output-section');
    if (!outputSection.classList.contains('hidden') && lastGeneratedChar) {
        outputSection.innerHTML = getCharacterProfileString(lastGeneratedChar);
    }
}

function getCharacterProfileString(char) {
    const t = translations[currentLang];
    
    const faceObj = faceColors[char.faceIdx];
    const furObj = furColors[char.furIdx];
    const eyeObj = eyeColors[char.eyeIdx];
    const antObj = antennas[char.antennaIdx];
    const f1 = bodyFeatures[char.featureIdxs[0]];
    const f2 = bodyFeatures[char.featureIdxs[1]];
    
    const faceText = `${faceObj[currentLang]} (${faceObj.hex})`;
    const furText = `${furObj[currentLang]} (${furObj.hex})`;
    const eyeText = `${eyeObj[currentLang]} (${eyeObj.hex})`;
    const antennaText = antObj[currentLang];
    const featuresText = `${f1[currentLang]}, and ${f2[currentLang]}`;
    
    let accText = '';
    // Backward compatibility for old single accessory profiles
    if (char.accessoryIdxs && char.accessoryIdxs.length >= 2) {
        const a1 = accessories[char.accessoryIdxs[0]] || accessories[0];
        const a2 = accessories[char.accessoryIdxs[1]] || accessories[1];
        if (currentLang === 'ru') {
            accText = `${a1.ru} и ${a2.ru}`;
        } else if (currentLang === 'es') {
            accText = `${a1.es} y ${a2.es}`;
        } else {
            accText = `${a1.en} and ${a2.en}`;
        }
    } else {
        accText = char.accessory || '';
    }

    return `
${t.profileLoaded}

${t.nameLabel} ${char.name.toUpperCase()}
──────────
${t.physDescHeader}
${t.faceLabel} ${faceText}
${t.furLabel} ${furText}
${t.eyeLabel} ${eyeText}
──────────
${t.antennaLabel} ${antennaText}
${t.featuresLabel} ${featuresText}
${t.accessoriesLabel} ${accText}
`;
}

function renderArchiveList() {
    const listElement = document.getElementById('archiveList');
    listElement.innerHTML = '';
    
    characterArchive.forEach((char, index) => {
        const item = document.createElement('div');
        item.className = 'archive-item';
        
        const nameSpan = document.createElement('span');
        nameSpan.className = 'archive-item-name';
        nameSpan.innerHTML = `&gt; ${char.name}`;
        nameSpan.addEventListener('click', () => {
            showModal(char);
        });
        
        const deleteSpan = document.createElement('span');
        deleteSpan.className = 'archive-item-delete';
        deleteSpan.innerHTML = '&times;';
        deleteSpan.addEventListener('click', (e) => {
            e.stopPropagation();
            characterArchive.splice(index, 1);
            saveArchive();
            renderArchiveList();
        });
        
        item.appendChild(nameSpan);
        item.appendChild(deleteSpan);
        listElement.appendChild(item);
    });
}

function showModal(char) {
    const modalContent = document.getElementById('modalContent');
    modalContent.textContent = getCharacterProfileString(char);
    document.getElementById('modalContainer').classList.add('active');
}

document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('modalContainer').classList.remove('active');
});

document.getElementById('modalContainer').addEventListener('click', (e) => {
    if (e.target.id === 'modalContainer') {
        document.getElementById('modalContainer').classList.remove('active');
    }
});

// Info Menu Modal Controllers
document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('infoMenuContainer').classList.add('active');
});

document.getElementById('closeMenuBtn').addEventListener('click', () => {
    document.getElementById('infoMenuContainer').classList.remove('active');
});

document.getElementById('infoMenuContainer').addEventListener('click', (e) => {
    if (e.target.id === 'infoMenuContainer') {
        document.getElementById('infoMenuContainer').classList.remove('active');
    }
});

// Configure language click buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentLang = btn.getAttribute('data-lang');
        localStorage.setItem('tubby_lang', currentLang);
        updateUI();
    });
});

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Compute theme from name
function getNameArchetype(name) {
    const lower = name.toLowerCase();
    
    // Explicit lists
    const darkSeeds = ['draco', 'dark', 'shadow', 'crypt', 'death', 'fang', 'doom', 'void', 'slash', 'kill', 'toxic', 'blade', 'bolt', 'ignis', 'tempest', 'titan', 'cyber', 'spectre', 'xenon', 'xeron', 'zero', 'zene', 'zetta', 'cephus', 'chrono', 'codex', 'dani', 'devon', 'gray', 'harley', 'hunter', 'micah', 'rigel', 'sirius', 'spectre', 'talon', 'urg', 'vesper', 'veyne', 'virex', 'vortex', 'warp', 'wyvern', 'xavi', 'xenith', 'yaeger', 'yarrow', 'yancy', 'zane', 'zappy', 'zigi', 'zippy'];
    const mysticSeeds = ['bambi', 'binky', 'blinky', 'bouncy', 'breezy', 'dreamy', 'cheery', 'chippy', 'cuddle', 'cuddly', 'dizzy', 'fippy', 'fizzy', 'flippy', 'floofy', 'fizzle', 'flint', 'giggly', 'glim', 'glitter', 'glittery', 'gogo', 'hoppy', 'jet', 'jiji', 'jumpy', 'kiki', 'lolly', 'lipsy', 'maru', 'merry', 'mimi', 'momo', 'nibs', 'nini', 'noki', 'noppi', 'nubby', 'pixie', 'plum', 'poppy', 'puffy', 'quibble', 'riri', 'roly', 'simi', 'silly', 'snoozy', 'squishy', 'tappy', 'tickly', 'tiki', 'tootsy', 'tumbly', 'toko', 'ukku', 'umbo', 'uncle', 'uno', 'vovi', 'wappy', 'wally', 'whisy', 'wuffy', 'yoyo', 'yuzu', 'yabba'];
    
    for (const seed of darkSeeds) {
        if (lower.includes(seed)) return 'dark';
    }
    for (const seed of mysticSeeds) {
        if (lower.includes(seed)) return 'mystic';
    }
    
    // Fallback to deterministic name hashing
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    hash = Math.abs(hash);
    const category = hash % 3;
    if (category === 0) return 'dark';
    if (category === 1) return 'mystic';
    return 'cyber';
}

// Track previous choices indexes
let lastFaceIdx = -1;
let lastFurIdx = -1;
let lastEyeIdx = -1;
let lastAntennaIdx = -1;
let lastFeatureIdxs = [];
let lastAccessoryIdxs = [];
let lastGeneratedChar = null;

document.getElementById('generateBtn').addEventListener('click', () => {
    
    const nameInput = document.getElementById('nameInput').value.trim();
    const name = nameInput || 'SUBJECT-' + Math.floor(1000 + Math.random() * 9000);
    
    const archetype = getNameArchetype(name);

    // Filter elements matching theme
    const filterByTheme = (list) => {
        const filtered = list.filter(item => item.themes && item.themes.includes(archetype));
        return filtered.length > 0 ? filtered : list;
    };

    const allowedFace = filterByTheme(faceColors);
    const allowedFur = filterByTheme(furColors);
    const allowedEye = filterByTheme(eyeColors);
    const allowedAntenna = filterByTheme(antennas);
    const allowedFeatures = filterByTheme(bodyFeatures);
    const allowedAccessories = filterByTheme(accessories);

    let faceIdx, furIdx, eyeIdx, antennaIdx, feat1Idx, feat2Idx, acc1Idx, acc2Idx;
    
    let attempts = 0;
    do {
        // Find indices in global lists by selecting from allowed sublists
        const selFace = getRandom(allowedFace);
        const selFur = getRandom(allowedFur);
        const selEye = getRandom(allowedEye);
        const selAntenna = getRandom(allowedAntenna);
        
        faceIdx = faceColors.indexOf(selFace);
        furIdx = furColors.indexOf(selFur);
        eyeIdx = eyeColors.indexOf(selEye);
        antennaIdx = antennas.indexOf(selAntenna);
        
        // Select 2 features without duplicating types (e.g. not 2 skin, 2 eyes etc.)
        const selFeat1 = getRandom(allowedFeatures);
        feat1Idx = bodyFeatures.indexOf(selFeat1);
        
        let compatibleFeatures = allowedFeatures.filter(f => f.type !== selFeat1.type);
        if (compatibleFeatures.length === 0) compatibleFeatures = allowedFeatures;
        
        const selFeat2 = getRandom(compatibleFeatures);
        feat2Idx = bodyFeatures.indexOf(selFeat2);
        if (feat1Idx === feat2Idx) {
            feat2Idx = (feat1Idx + 1) % bodyFeatures.length;
        }
        
        // Select 2 accessories: Max 1 head, Max 1 outer, 1-2 small
        const selAcc1 = getRandom(allowedAccessories);
        acc1Idx = accessories.indexOf(selAcc1);
        
        // Filter second accessory to avoid duplicating head-to-head or outer-to-outer
        let compatibleAcc = allowedAccessories.filter(a => {
            if (selAcc1.type === 'head' && a.type === 'head') return false;
            if (selAcc1.type === 'outer' && a.type === 'outer') return false;
            return true;
        });
        if (compatibleAcc.length === 0) compatibleAcc = allowedAccessories;
        
        const selAcc2 = getRandom(compatibleAcc);
        acc2Idx = accessories.indexOf(selAcc2);
        if (acc1Idx === acc2Idx) {
            acc2Idx = (acc1Idx + 1) % accessories.length;
        }

        attempts++;
    } while (
        (faceIdx === lastFaceIdx || furObjIsSame(furIdx) || eyeObjIsSame(eyeIdx) || 
         antennaIdx === lastAntennaIdx || featureIsSame(feat1Idx, feat2Idx) || 
         accessoryIsSame(acc1Idx, acc2Idx)) && 
        attempts < 50
    );

    function furObjIsSame(idx) { return idx === lastFurIdx; }
    function eyeObjIsSame(idx) { return idx === lastEyeIdx; }
    function featureIsSame(f1, f2) {
        return lastFeatureIdxs.includes(f1) || lastFeatureIdxs.includes(f2);
    }
    function accessoryIsSame(a1, a2) {
        return lastAccessoryIdxs.includes(a1) || lastAccessoryIdxs.includes(a2);
    }

    lastFaceIdx = faceIdx;
    lastFurIdx = furIdx;
    lastEyeIdx = eyeIdx;
    lastAntennaIdx = antennaIdx;
    lastFeatureIdxs = [feat1Idx, feat2Idx];
    lastAccessoryIdxs = [acc1Idx, acc2Idx];

    const newCharacter = {
        name: name,
        faceIdx: faceIdx,
        furIdx: furIdx,
        eyeIdx: eyeIdx,
        antennaIdx: antennaIdx,
        featureIdxs: [feat1Idx, feat2Idx],
        accessoryIdxs: [acc1Idx, acc2Idx]
    };
    
    lastGeneratedChar = newCharacter;
    characterArchive.push(newCharacter);
    saveArchive();
    renderArchiveList();

    const output = getCharacterProfileString(newCharacter);
    const outputSection = document.getElementById('output-section');
    outputSection.classList.remove('hidden');
    outputSection.innerHTML = '';
    
    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    
    let i = 0;
    const interval = setInterval(() => {
        outputSection.innerHTML += output.charAt(i);
        i++;
        if (i >= output.length) {
            clearInterval(interval);
            btn.disabled = false;
        }
    }, 12);
});

const randomNames = [
    "Adi", "Alex", "Alexis", "Andy", "Ash", "Ashton", "Avery", "Arlo", "Atlas", "Bowie", "Bailey", "Bellamy", "Blair", "Blake", "Cameron", "Carson", "Casey", "Charlie", "Chris", "Corey", "Dallas", "Devin", "Dakota", "Dani", "Devon", "Drew", "Eden", "Eli", "Ellis", "Emery", "Ever", "Fallon", "Finley", "Finn", "Frankie", "Gray", "Harley", "Hayden", "Hollis", "Hunter", "Harlow", "Indy", "Ivy", "Jaden", "Jamie", "Jessie", "Jordan", "Jules", "Kai", "kit Kelsey", "Kendall", "Lane", "Lee", "Lennox", "Leslie", "Lennon", "Logan", "Marlo", "Max", "Marley", "Micah", "Milan", "Monroe", "Morgan", "Mori", "Nico", "Nikki", "Noah", "Noel", "North", "Oakley", "Ocean", "Parker", "Peyton", "Phoenix", "Quinn", "Ray", "Remy", "Reese", "Ren", "Riley", "River", "Robin", "Rory", "Rowan", "Sam", "Sasha", "Shay", "Sky", "Spencer", "Sutton", "Syn", "Tay", "Teagan", "Tony", "Tristan", "Unique", "Umber", "Utah", "Val", "West", "Winter", "Wren", "Xavi", "York", "Yuri", "Yale", "Yardley", "Yarrow", "Yancy", "Zion", "Zane", "Bambi", "Bongo", "Binky-Pinky", "Blinky", "Bouncy", "Breezy-Dreamy", "Cheery-Churry", "Chippy-Cheery", "Chuckly-Buckly", "Cuddle-Puddle", "Cuddly-Buddy", "Dizzy-Wizzy", "Dreamy-Beamy", "Fippy-Foppi", "Fizzy-Bizzy", "Flippy", "Floofy-Woofy", "Fizzle", "Flint", "Giggly-Wiggly", "Glim", "Glitter-Gloo", "Glittery-Bittery", "Gogo", "Hoppy-Poppy", "Jet", "Jiji", "Jumpy-Lumpy", "Kiki", "Lolly-Wolly", "Lipsy-Zipsy", "Maru", "Merry-Sherry", "Mimi", "Momo", "Nibs", "Nini", "Noki-Poki", "Noppi-Loppi", "Nubby-Tubby", "Pixie-Dixie", "Plum", "Poppy-Moppy", "Puffy-Wuffy", "Quibble", "Riri-Lolo", "Roly-Poly", "Simi-Timi", "Silly-Billy", "Snoozy-Woozy", "Squishy-Wishy", "Tappy", "Tickly-Wickly", "Tiki-Taki", "Tootsy-Wootsy", "Tumbly-Rumbly", "Toko-Moko", "Ukku", "Umbo", "Uncle-Buckle", "Uno", "Vovi-Lovi", "Wappy", "Wally", "Whisy-Timsy", "Wuffy", "Yoyo", "Yuzu", "Yabba", "Zappy-Zoo", "Zigi-Zagi", "Zippy", "Zippy-Zappy",
    "Aero", "Alta", "Altair", "Apex", "Aster", "Axiom", "Beta", "Blade", "Bolt", "Breeze", "Cassie", "Cepheus", "Chrono", "Cipher", "Codex", "Cosmos", "Crypt", "Cyber", "Draco", "Dynamo", "Echo", "Eclipse", "Eon", "Fang", "Flux", "Gamma", "Glimmer", "Gravity", "Haven", "Helix", "Horizon", "Hyperion", "Ignis", "Infinity", "Ion", "Juno", "Kairos", "Kael", "Koda", "Kronos", "Lumina", "Lumen", "Lux", "Matrix", "Mirage", "Nebula", "Neo", "Nex", "Nexora", "Neutron", "Nova", "Nyx", "Omni", "Orion", "Orivex", "Pix", "Prism", "Pulsar", "Pulse", "Phaser", "Proxy", "Quantum", "Quasar", "Radiant", "Rex", "Rift", "Rigel", "Sage", "Sirius", "Sol", "Solaris", "Solix", "Spectre", "Stellar", "Surge", "Talon", "Tempest", "Terra", "Titan", "Ultrion", "Ursa", "Ultra", "Utopia", "Vega", "Vesper", "Veyn", "Virex", "Vortex", "Warp", "Wyvern", "Xenith", "Xenon", "Xeron", "Yonder", "Ypsilon", "Yaeger", "Yuri-V", "Yotta", "Zenth", "Zenith", "Zero", "Zetta"
];

document.getElementById('randomNameBtn').addEventListener('click', () => {
    const randomName = getRandom(randomNames);
    document.getElementById('nameInput').value = randomName;
});

// Setup on start
updateUI();

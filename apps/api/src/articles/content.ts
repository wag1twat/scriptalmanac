import type { Article } from '@scriptalmanac/contracts'

export const articles: Article[] = [
  {
    slug: 'array-map',
    title: 'Array.prototype.map()',
    group: 'Массивы',
    clause: '23.1.3.21',
    summary: 'Создаёт массив из результатов вызова функции для каждого элемента.',
    syntax: 'array.map(callback)\narray.map(callback, thisArg)',
    details:
      'Функция получает значение, индекс и исходный массив. Обход сохраняет порядок и пропускает отсутствующие индексы. В результирующем массиве эти позиции остаются пустыми.',
    specNote:
      'До первого вызова функции map запоминает длину массива. Если функция добавит элемент в конец через push, он останется за границей обхода. Значение по индексу внутри этой границы читается, когда до него доходит очередь.',
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.map',
    examples: [
      {
        title: 'Удвоение чисел',
        code: 'const numbers = [1, 2, 3]\nconst doubled = numbers.map(value => value * 2)\n\nconsole.log(doubled)',
        output: '[2,4,6]',
      },
      {
        title: 'Пустая позиция',
        code: 'const values = [10, , 30]\nconst mapped = values.map(value => value + 1)\n\nconsole.log(1 in mapped)',
        output: 'false',
      },
    ],
  },
  {
    slug: 'array-filter',
    title: 'Array.prototype.filter()',
    group: 'Массивы',
    clause: '23.1.3.8',
    summary: 'Собирает элементы, для которых проверка вернула истинное значение.',
    syntax: 'array.filter(callback)\narray.filter(callback, thisArg)',
    details:
      'Метод проходит по существующим индексам в порядке возрастания. Подходящие значения записываются подряд. Если проверку не прошло ни одно значение, результатом будет пустой массив.',
    specNote:
      'filter считывает элемент перед вызовом функции проверки. Если функция заменит элемент в исходном массиве и вернёт true, в результат попадёт значение, которое было передано на проверку.',
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.filter',
    examples: [
      {
        title: 'Чётные значения',
        code: 'const numbers = [1, 2, 3, 4]\nconst even = numbers.filter(n => n % 2 === 0)\n\nconsole.log(even)',
        output: '[2,4]',
      },
    ],
  },
  {
    slug: 'array-reduce',
    title: 'Array.prototype.reduce()',
    group: 'Массивы',
    clause: '23.1.3.24',
    summary: 'Последовательно объединяет элементы в одно значение.',
    syntax: 'array.reduce(callback)\narray.reduce(callback, initialValue)',
    details:
      'Каждый вызов передаёт возвращённое значение в следующий шаг как аккумулятор. Если начальное значение опущено, первым аккумулятором становится первый существующий элемент. Для пустого массива в этом случае возникает TypeError.',
    specNote:
      'Вызов reduce(fn, undefined) передаёт начальное значение явно. Поэтому для пустого массива результатом будет undefined, а для массива из одного элемента функция получит этот элемент уже на первом шаге.',
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.reduce',
    examples: [
      {
        title: 'Сумма заказа',
        code: 'const prices = [120, 80, 50]\nconst total = prices.reduce((sum, price) => sum + price, 0)\n\nconsole.log(total)',
        output: '250',
      },
    ],
  },
  {
    slug: 'array-find',
    title: 'Array.prototype.find()',
    group: 'Массивы',
    clause: '23.1.3.9',
    summary: 'Возвращает первый элемент, удовлетворяющий условию.',
    syntax: 'array.find(predicate)\narray.find(predicate, thisArg)',
    details:
      'Проверка завершается при первом совпадении. При отсутствии совпадений метод возвращает undefined. Он посещает и пустые позиции обычного разреженного массива, передавая для них undefined.',
    specNote:
      'При проверке очередного индекса find ищет свойство также в цепочке прототипов. Если в массиве на этом месте пропуск, а в прототипе по тому же индексу есть значение, функция получит унаследованное значение.',
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.find',
    examples: [
      {
        title: 'Первое совпадение',
        code: 'const sizes = [8, 16, 32, 64]\nconst size = sizes.find(value => value > 16)\n\nconsole.log(size)',
        output: '32',
      },
    ],
  },
  {
    slug: 'string-includes',
    title: 'String.prototype.includes()',
    group: 'Строки',
    clause: '22.1.3.8',
    summary: 'Проверяет, встречается ли подстрока с заданной позиции.',
    syntax: 'string.includes(searchString)\nstring.includes(searchString, position)',
    details:
      'Поиск чувствителен к регистру. Второй аргумент задаёт начальную позицию в кодовых единицах UTF-16. Для пустой искомой строки метод возвращает true.',
    specNote:
      'Перед поиском includes проверяет, считается ли аргумент регулярным выражением. Например, includes(/js/) выбросит TypeError. Число или другое допустимое значение преобразуется в строку, поэтому выражение "2025".includes(25) ищет последовательность «25».',
    source: 'https://tc39.es/ecma262/2025/multipage/text-processing.html#sec-string.prototype.includes',
    examples: [
      {
        title: 'Поиск подстроки',
        code: "const title = 'Script Almanac'\n\nconsole.log(title.includes('Script'))\nconsole.log(title.includes('script'))",
        output: 'true\nfalse',
      },
    ],
  },
  {
    slug: 'string-trim',
    title: 'String.prototype.trim()',
    group: 'Строки',
    clause: '22.1.3.32',
    summary: 'Убирает пробельные символы в начале и в конце строки.',
    syntax: 'string.trim()',
    details:
      'Учитываются пробельные символы и переводы строк, определённые ECMAScript. Пробелы между словами сохраняются.',
    specNote:
      'Символ U+00A0 (неразрывный пробел) входит в набор пробельных символов ECMAScript и удаляется с краёв строки. Символ U+200B (пробел нулевой ширины) в этот набор не входит и сохраняется.',
    source: 'https://tc39.es/ecma262/2025/multipage/text-processing.html#sec-string.prototype.trim',
    examples: [
      {
        title: 'Очистка ввода',
        code: "const input = '  Script Almanac  '\nconst title = input.trim()\n\nconsole.log(title)",
        output: '"Script Almanac"',
      },
    ],
  },
  {
    slug: 'map-get',
    title: 'Map.prototype.get()',
    group: 'Коллекции',
    clause: '24.1.3.6',
    summary: 'Возвращает значение, связанное с ключом коллекции Map.',
    syntax: 'map.get(key)',
    details:
      'Если ключ отсутствует, результат равен undefined. Такое значение можно и явно сохранить в коллекции. Вызов has позволяет различить эти два случая.',
    specNote:
      'При поиске ключа Map считает +0 и −0 одним ключом. Значение NaN тоже пригодно для поиска: если запись создана с ключом NaN, вызов get(NaN) вернёт сохранённое значение.',
    source: 'https://tc39.es/ecma262/2025/multipage/keyed-collections.html#sec-map.prototype.get',
    examples: [
      {
        title: 'Чтение по ключу',
        code: "const sections = new Map([['js', 'JavaScript']])\n\nconsole.log(sections.get('js'))\nconsole.log(sections.get('css'))",
        output: '"JavaScript"\nundefined',
      },
    ],
  },
  {
    slug: 'set-add',
    title: 'Set.prototype.add()',
    group: 'Коллекции',
    clause: '24.2.4.1',
    summary: 'Добавляет значение в Set и возвращает саму коллекцию.',
    syntax: 'set.add(value)',
    details:
      'Повторное добавление того же значения сохраняет размер множества. Объекты сравниваются по ссылке, поэтому два отдельно созданных объекта могут входить в одно множество.',
    specNote:
      'Set сохраняет порядок добавления. Если значение уже есть, add сразу возвращает множество. Например, после добавления A, B и снова A перебор по-прежнему даст A, затем B.',
    source: 'https://tc39.es/ecma262/2025/multipage/keyed-collections.html#sec-set.prototype.add',
    examples: [
      {
        title: 'Уникальные значения',
        code: "const topics = new Set(['JS'])\ntopics.add('Vue').add('JS')\n\nconsole.log([...topics])",
        output: '["JS","Vue"]',
      },
    ],
  },
]

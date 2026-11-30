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
    specNotes: [
      {
        title: 'Длина и изменения во время обхода',
        text: 'До первого вызова функции map запоминает длину массива. Если функция добавит элемент по индексу, равному исходной длине, он останется за границей обхода. Значение по индексу внутри этой границы читается, когда до него доходит очередь.',
      },
      {
        title: 'Пропуск, undefined и прототип',
        text: 'Для каждого индекса map проверяет, существует ли свойство, включая унаследованное. Явно записанный undefined попадёт в функцию. Пустая позиция обычного массива останется пустой, если одноимённого свойства нет в прототипе.',
        reference: {
          label: 'HasProperty',
          url: 'https://tc39.es/ecma262/2025/multipage/abstract-operations.html#sec-hasproperty',
        },
      },
      {
        title: 'Аргументы функции',
        text: 'Второй аргумент функции — индекс. Это важно при передаче готовой функции: в map(parseInt) индекс становится основанием системы счисления. Для десятичных чисел передайте функцию, которая явно вызывает parseInt с основанием 10.',
      },
      {
        title: 'Тип результата',
        text: 'Для экземпляра подкласса Array тип результата по умолчанию совпадает с типом исходного массива. Подкласс может вернуть Array из геттера Symbol.species, чтобы результатом стал обычный массив.',
        reference: {
          label: 'ArraySpeciesCreate',
          url: 'https://tc39.es/ecma262/2025/multipage/ordinary-and-exotic-objects-behaviours.html#sec-arrayspeciescreate',
        },
      },
      {
        title: 'Объект с length',
        text: 'Через Array.prototype.map.call можно обработать объект с числовыми ключами и свойством length. Ключи за пределами длины игнорируются, а результат для обычного объекта — массив. Если callback нельзя вызвать, метод выбросит TypeError даже при нулевой длине.',
      },
      {
        title: 'Контекст функции',
        text: 'Второй аргумент map задаёт this при вызове обычной функции. Это удобно, когда преобразование берёт коэффициент из переданного объекта. Стрелочная функция получает this из внешней области и игнорирует этот аргумент.',
      },
    ],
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
      {
        title: 'Изменения во время обхода',
        code: 'const numbers = [1, 2]\nconst result = numbers.map((value, index) => {\n  if (index === 0) {\n    numbers[1] = 20\n    numbers.push(30)\n  }\n  return value\n})\n\nconsole.log(result)\nconsole.log(numbers)',
        output: '[1,20]\n[1,20,30]',
      },
      {
        title: 'Подкласс и тип результата',
        code: 'class Scores extends Array {\n  static get [Symbol.species]() { return Array }\n}\n\nconst doubled = Scores.of(3, 4).map(n => n * 2)\nconsole.log(doubled)\nconsole.log(doubled instanceof Scores)',
        output: '[6,8]\nfalse',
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
    specNotes: [
      {
        title: 'Когда считывается значение',
        text: 'filter считывает элемент перед вызовом функции проверки. Если функция заменит элемент в исходном массиве и вернёт true, в результат попадёт значение, которое было передано на проверку.',
      },
      {
        title: 'Истинность результата',
        text: 'Возвращённое значение проверяется по правилам ToBoolean. Например, строка «0» проходит проверку, а число 0 — нет. Promise тоже считается истинным, поэтому filter с async-функцией сохранит все посещённые элементы, даже если она возвращает false.',
        reference: {
          label: 'ToBoolean',
          url: 'https://tc39.es/ecma262/2025/multipage/abstract-operations.html#sec-toboolean',
        },
      },
      {
        title: 'Индексы и пропуски',
        text: 'Функция получает индекс в исходном массиве, даже если предыдущие элементы были отброшены. Отобранные значения записываются с индекса 0 подряд. В разреженном массиве унаследованное значение по индексу тоже участвует в проверке.',
      },
      {
        title: 'Изменение длины',
        text: 'Верхнюю границу обхода filter определяет заранее. Элемент, добавленный за исходным диапазоном индексов, останется за этой границей. Если до очередного шага заполнить пропуск внутри исходного диапазона, функция увидит новое значение.',
      },
      {
        title: 'Объекты в результате',
        text: 'В новый массив записываются сами отобранные значения. Для объекта это та же ссылка: изменение его свойства через результат будет видно и через исходный массив. Для подкласса Array конструктор результата определяется через Symbol.species.',
        reference: {
          label: 'ArraySpeciesCreate',
          url: 'https://tc39.es/ecma262/2025/multipage/ordinary-and-exotic-objects-behaviours.html#sec-arrayspeciescreate',
        },
      },
      {
        title: 'Аргументы предиката',
        text: 'При каждом вызове предикат получает текущее значение, исходный индекс и весь исходный объект. Второй аргумент самого filter задаёт this обычной функции. Для стрелочной функции передача thisArg ничего не меняет.',
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.filter',
    examples: [
      {
        title: 'Чётные значения',
        code: 'const numbers = [1, 2, 3, 4]\nconst even = numbers.filter(n => n % 2 === 0)\n\nconsole.log(even)',
        output: '[2,4]',
      },
      {
        title: 'Изменение внутри проверки',
        code: 'const values = [2, 4]\nconst selected = values.filter((value, index) => {\n  values[index] = 0\n  return value > 0\n})\n\nconsole.log(selected)\nconsole.log(values)',
        output: '[2,4]\n[0,0]',
      },
      {
        title: 'Асинхронный предикат',
        code: 'const values = [1, 2, 3]\nconst selected = values.filter(async n => n % 2 === 0)\n\n// Каждый вызов возвращает Promise.\nconsole.log(selected)',
        output: '[1,2,3]',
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
    specNotes: [
      {
        title: 'Явный undefined',
        text: 'Вызов reduce(fn, undefined) передаёт начальное значение явно. Поэтому для пустого массива результатом будет undefined, а для массива из одного элемента функция получит этот элемент уже на первом шаге.',
      },
      {
        title: 'Единственный элемент',
        text: 'Без начального значения reduce ищет первый существующий индекс. Если других элементов нет, он сразу возвращает найденное значение. Поэтому у массива с одним значением и несколькими пропусками функция может вообще не вызваться.',
      },
      {
        title: 'Положительная длина без значений',
        text: 'У Array(3) есть длина, но обычно нет ни одного свойства по индексам от 0 до 2. Без начального значения такой вызов завершится TypeError. С начальным значением вернётся именно оно. При поиске элемента учитываются и свойства прототипа.',
      },
      {
        title: 'Передача аккумулятора',
        text: 'Функция получает аккумулятор, текущий элемент, индекс и исходный объект. На следующем шаге аккумулятором станет ровно то, что вернула функция. Если внутри блока забыть return, следующий вызов получит undefined.',
      },
      {
        title: 'Изменения исходного массива',
        text: 'Длина фиксируется до первого вызова функции. Значение по будущему индексу читается при посещении: присваивание по этому индексу изменит результат, а добавление элемента за исходной длиной на него не повлияет.',
      },
      {
        title: 'Завершение обхода',
        text: 'У reduce нет параметра thisArg. Возвращённое функцией false становится следующим аккумулятором, и обход продолжается. Если функция выбросит исключение, reduce сразу передаст его вызывающему коду.',
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.reduce',
    examples: [
      {
        title: 'Сумма заказа',
        code: 'const prices = [120, 80, 50]\nconst total = prices.reduce((sum, price) => sum + price, 0)\n\nconsole.log(total)',
        output: '250',
      },
      {
        title: 'Аккумулятор и пропуск',
        code: 'let calls = 0\nconst total = [, 7, ,].reduce((sum, n) => {\n  calls += 1\n  return sum + n\n})\n\nconsole.log(total)\nconsole.log(calls)',
        output: '7\n0',
      },
      {
        title: 'Пустой массив и undefined',
        code: 'const sum = (left, right) => left + right\nconsole.log([].reduce(sum, undefined))\ntry {\n  Array(3).reduce(sum)\n} catch (error) {\n  console.log(error.name)\n}',
        output: 'undefined\n"TypeError"',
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
    specNotes: [
      {
        title: 'Значение из прототипа',
        text: 'При проверке очередного индекса find ищет свойство также в цепочке прототипов. Если в массиве на этом месте пропуск, а в прототипе по тому же индексу есть значение, функция получит унаследованное значение.',
        reference: {
          label: 'FindViaPredicate',
          url: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-findviapredicate',
        },
      },
      {
        title: 'Момент остановки',
        text: 'Предикат получает значение, индекс и исходный объект. Первое истинное после преобразования в Boolean значение останавливает обход. Если он вернул объект или Promise, первый же вызов может завершить поиск независимо от содержимого объекта.',
      },
      {
        title: 'Что именно возвращается',
        text: 'Метод запоминает значение до вызова предиката. Если предикат перезапишет текущую ячейку и вернёт true, find вернёт значение, которое было передано предикату.',
      },
      {
        title: 'Удаление следующего элемента',
        text: 'В пределах исходной длины find проверяет и удалённые индексы. Если будущий элемент удалить и в прототипе нет замены, функция получит undefined. Добавление элементов за исходной длиной область поиска не расширит.',
      },
      {
        title: 'Два значения одного результата',
        text: 'Результат undefined возможен и при совпадении: например, предикат нашёл элемент, равный undefined. Если важно само наличие совпадения, findIndex с тем же предикатом вернёт его индекс либо −1.',
        reference: {
          label: 'findIndex',
          url: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.findindex',
        },
      },
      {
        title: 'Функция проверки',
        text: 'Второй аргумент find задаёт this при вызове обычной функции. Предикат должен быть вызываемым даже у пустого массива. Например, [].find(null) завершится TypeError ещё до обхода.',
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/indexed-collections.html#sec-array.prototype.find',
    examples: [
      {
        title: 'Первое совпадение',
        code: 'const sizes = [8, 16, 32, 64]\nconst size = sizes.find(value => value > 16)\n\nconsole.log(size)',
        output: '32',
      },
      {
        title: 'Удалённый индекс',
        code: 'const items = [10, 20]\nconst visited = []\nitems.find((value, index) => {\n  visited.push(String(value))\n  if (index === 0) delete items[1]\n  return false\n})\n\nconsole.log(visited)',
        output: '["10","undefined"]',
      },
      {
        title: 'Значение до замены',
        code: 'const items = [10]\nconst found = items.find((value, index) => {\n  items[index] = 99\n  return value === 10\n})\n\nconsole.log(found)\nconsole.log(items[0])',
        output: '10\n99',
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
    specNotes: [
      {
        title: 'Что искать',
        text: 'Метод проверяет, считается ли аргумент регулярным выражением, затем преобразует его в строку. Например, includes(/js/) выбросит TypeError, а вызов includes(25) будет искать два символа «25». Если аргумент опущен, искомая строка — «undefined».',
      },
      {
        title: 'Начальная позиция',
        text: 'Дробная позиция округляется в сторону нуля, а NaN превращается в 0. Затем позиция ограничивается диапазоном от 0 до длины строки. Отрицательная позиция начинает поиск с начала. Infinity позволяет найти только пустую строку.',
        reference: {
          label: 'ToIntegerOrInfinity',
          url: 'https://tc39.es/ecma262/2025/multipage/abstract-operations.html#sec-tointegerorinfinity',
        },
      },
      {
        title: 'Кодовые единицы UTF-16',
        text: 'Сравнение идёт по кодовым единицам. Эмодзи может занимать две позиции, и поиск может совпасть даже с одной половиной суррогатной пары.',
        reference: {
          label: 'StringIndexOf',
          url: 'https://tc39.es/ecma262/2025/multipage/ecmascript-data-types-and-values.html#sec-stringindexof',
        },
      },
      {
        title: 'Нормализация Unicode',
        text: 'Буква é может быть записана одной кодовой точкой или как e и комбинируемый акцент. Для includes это разные последовательности. Для поиска с учётом канонической эквивалентности приведите обе строки к одной форме через normalize().',
      },
      {
        title: 'Роль Symbol.match',
        text: 'Операция IsRegExp сначала читает Symbol.match у объекта. Истинное значение этого свойства заставит includes отклонить даже обычный объект. Значение false у регулярного выражения, напротив, разрешит искать его строковое представление.',
        reference: {
          label: 'IsRegExp',
          url: 'https://tc39.es/ecma262/2025/multipage/abstract-operations.html#sec-isregexp',
        },
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/text-processing.html#sec-string.prototype.includes',
    examples: [
      {
        title: 'Поиск подстроки',
        code: "const title = 'Script Almanac'\n\nconsole.log(title.includes('Script'))\nconsole.log(title.includes('script'))",
        output: 'true\nfalse',
      },
      {
        title: 'Границы поиска',
        code: "console.log('abc'.includes('b', 1.9))\nconsole.log('abc'.includes('a', -5))\nconsole.log('abc'.includes('', Infinity))\nconsole.log('abc'.includes('c', Infinity))",
        output: 'true\ntrue\ntrue\nfalse',
      },
      {
        title: 'Две записи одной буквы',
        code: "const composed = '\\u00e9'\nconst decomposed = 'e\\u0301'\n\nconsole.log(composed.includes(decomposed))\nconsole.log(composed.includes(decomposed.normalize('NFC')))",
        output: 'false\ntrue',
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
    specNotes: [
      {
        title: 'Невидимые символы',
        text: 'Символ U+00A0 (неразрывный пробел) входит в набор пробельных символов ECMAScript и удаляется с краёв строки. Символ U+200B (пробел нулевой ширины) в этот набор не входит и сохраняется.',
      },
      {
        title: 'Границы обработки',
        text: 'С каждого края удаляется непрерывная последовательность подходящих символов. Встретив первый другой символ, trim останавливается с этой стороны. Так, пробел нулевой ширины в начале защищает следующие за ним пробелы от удаления.',
      },
      {
        title: 'Переводы строк и BOM',
        text: 'Кроме обычного пробела, удаляются табуляция, CR, LF, разделитель строк U+2028, разделитель абзацев U+2029 и U+FEFF. Строка, целиком состоящая из таких символов, даст пустую строку.',
        reference: {
          label: 'White Space и Line Terminators',
          url: 'https://tc39.es/ecma262/2025/multipage/ecmascript-language-lexical-grammar.html#sec-white-space',
        },
      },
      {
        title: 'Преобразование в строку',
        text: 'String.prototype.trim.call(42) возвращает строку «42». Для объекта возможен вызов его собственного toString. При передаче null или undefined возникает TypeError ещё до преобразования в строку.',
        reference: {
          label: 'TrimString',
          url: 'https://tc39.es/ecma262/2025/multipage/text-processing.html#sec-trimstring',
        },
      },
      {
        title: 'Выбор края',
        text: 'trim всегда обрабатывает оба края. Для очистки только начала или конца предусмотрены trimStart и trimEnd. Все три метода возвращают строковое значение, промежутки и переводы строк между словами сохраняются.',
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/text-processing.html#sec-string.prototype.trim',
    examples: [
      {
        title: 'Очистка ввода',
        code: "const input = '  Script Almanac  '\nconst title = input.trim()\n\nconsole.log(title)",
        output: '"Script Almanac"',
      },
      {
        title: 'Невидимые границы',
        code: "console.log('\\u00a0JS\\ufeff'.trim() === 'JS')\nconsole.log('\\u200b JS '.trim() === '\\u200b JS')\nconsole.log('\\u2028\\t\\n'.trim().length)",
        output: 'true\ntrue\n0',
      },
      {
        title: 'Один край или оба',
        code: "const word = '  x  '\nconsole.log(word.trimStart())\nconsole.log(word.trimEnd())\nconsole.log(word.trim())",
        output: '"x  "\n"  x"\n"x"',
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
    specNotes: [
      {
        title: 'NaN и знак нуля',
        text: 'При поиске ключа Map считает +0 и −0 одним ключом. Значение NaN тоже пригодно для поиска: если запись создана с ключом NaN, вызов get(NaN) вернёт сохранённое значение.',
        reference: {
          label: 'CanonicalizeKeyedCollectionKey',
          url: 'https://tc39.es/ecma262/2025/multipage/keyed-collections.html#sec-canonicalizekeyedcollectionkey',
        },
      },
      {
        title: 'Тип ключа',
        text: 'Map сохраняет тип ключа. Число 1, строка «1» и значение 1n могут обозначать три разные записи. При вызове get объект-ключ не преобразуется в строку, даже если у него определён toString.',
      },
      {
        title: 'Ключ-объект',
        text: 'Совпадение определяется идентичностью объекта. Два отдельных объекта с одинаковыми полями — разные ключи. Если изменить поля уже сохранённого ключа, поиск по прежней ссылке по-прежнему найдёт запись.',
      },
      {
        title: 'Значение-объект',
        text: 'get возвращает то значение, которое было передано в set. Если это объект, результат можно изменить через полученную ссылку. Присваивание другой ссылки локальной переменной оставит запись Map прежней.',
      },
      {
        title: 'Получатель вызова',
        text: 'Для get нужен объект с внутренним хранилищем Map. Объект, созданный через Object.create(Map.prototype), наследует метод, но вызов завершится TypeError. По той же причине вызов извлечённого из Map метода требует привязки this.',
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/keyed-collections.html#sec-map.prototype.get',
    examples: [
      {
        title: 'Чтение по ключу',
        code: "const sections = new Map([['js', 'JavaScript']])\n\nconsole.log(sections.get('js'))\nconsole.log(sections.get('css'))",
        output: '"JavaScript"\nundefined',
      },
      {
        title: 'Идентичность ключа',
        code: "const key = { id: 1 }\nconst labels = new Map([[key, 'готово']])\nkey.id = 2\n\nconsole.log(labels.get(key))\nconsole.log(labels.get({ id: 2 }))",
        output: '"готово"\nundefined',
      },
      {
        title: 'NaN, ноль и тип ключа',
        code: "const keys = new Map([[NaN, 'NaN'], [-0, 'ноль'], [1, 'число']])\n\nconsole.log(keys.get(0 / 0))\nconsole.log(keys.get(+0))\nconsole.log(keys.get('1'))",
        output: '"NaN"\n"ноль"\nundefined',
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
    specNotes: [
      {
        title: 'Порядок при повторе',
        text: 'Set сохраняет порядок добавления. Если значение уже есть, add сразу возвращает множество. Например, после добавления A, B и снова A перебор по-прежнему даст A, затем B.',
      },
      {
        title: 'Удаление и повторная вставка',
        text: 'Если сначала удалить элемент, а затем добавить его снова, это уже новая запись в конце порядка обхода. Так, из множества A, B, C после удаления и добавления B получится A, C, B.',
      },
      {
        title: 'Числовые значения',
        text: 'Несколько добавлений NaN дают один элемент. Значение −0 перед вставкой заменяется на +0. Поэтому при переборе множества, созданного из одного −0, Object.is распознает полученный ноль как положительный.',
        reference: {
          label: 'CanonicalizeKeyedCollectionKey',
          url: 'https://tc39.es/ecma262/2025/multipage/keyed-collections.html#sec-canonicalizekeyedcollectionkey',
        },
      },
      {
        title: 'Ссылки и типы',
        text: 'Повторное добавление той же ссылки сохраняет размер множества даже после изменения свойств объекта. Два отдельных объекта с одинаковым содержимым занимают две позиции. Число 1 и строка «1» тоже различаются.',
      },
      {
        title: 'Один аргумент и цепочки',
        text: 'add возвращает тот же экземпляр Set при любом успешном добавлении, в том числе при повторе. Вызов add() добавляет undefined. Вызов add(1, 2) добавляет только 1. Для двух добавлений можно вызвать add(1).add(2).',
      },
      {
        title: 'Получатель вызова',
        text: 'Для выполнения add требуется внутреннее хранилище Set. Обычный объект с полями size и add не становится множеством. При вызове Set.prototype.add.call на таком объекте возникает TypeError.',
      },
    ],
    source: 'https://tc39.es/ecma262/2025/multipage/keyed-collections.html#sec-set.prototype.add',
    examples: [
      {
        title: 'Уникальные значения',
        code: "const topics = new Set(['JS'])\ntopics.add('Vue').add('JS')\n\nconsole.log([...topics])",
        output: '["JS","Vue"]',
      },
      {
        title: 'Порядок после удаления',
        code: "const letters = new Set(['A', 'B', 'C'])\nletters.add('B')\nconsole.log([...letters])\n\nletters.delete('B')\nletters.add('B')\nconsole.log([...letters])",
        output: '["A","B","C"]\n["A","C","B"]',
      },
      {
        title: 'NaN и знак нуля',
        code: 'const values = new Set()\nvalues.add(-0).add(+0).add(NaN).add(NaN)\nconst [zero] = values\n\nconsole.log(values.size)\nconsole.log(Object.is(zero, -0))\nconsole.log(Object.is(zero, +0))',
        output: '2\nfalse\ntrue',
      },
    ],
  },
]

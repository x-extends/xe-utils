const XEUtils = require('../src')

describe('String functions', () => {
  test('toValueString()', () => {
    expect(XEUtils.toValueString()).toEqual('')
    expect(XEUtils.toValueString(null)).toEqual('')
    expect(XEUtils.toValueString(undefined)).toEqual('')
    expect(XEUtils.toValueString('')).toEqual('')
    expect(XEUtils.toValueString(0)).toEqual('0')
    expect(XEUtils.toValueString(-1)).toEqual('-1')
    expect(XEUtils.toValueString(123)).toEqual('123')
    expect(XEUtils.toValueString([])).toEqual('')
    expect(XEUtils.toValueString(/\w/)).toEqual('/\\w/')
    expect(XEUtils.toValueString({})).toEqual('[object Object]')
    expect(XEUtils.toValueString(function () {})).toEqual('function () {}')
    expect(XEUtils.toValueString(['3e-9'])).toEqual('3e-9')
    expect(XEUtils.toValueString(1e-8)).toEqual('0.00000001')
    expect(XEUtils.toValueString(-11e-10)).toEqual('-0.0000000011')
    expect(XEUtils.toValueString(-11e+10)).toEqual('-110000000000')
    expect(XEUtils.toValueString(-11e+20)).toEqual('-1100000000000000000000')
    expect(Number(XEUtils.toValueString(-11e+20))).toEqual(-11e+20)
    expect(XEUtils.toValueString(+11e-10)).toEqual('0.0000000011')
    expect(XEUtils.toValueString(+11e+10)).toEqual('110000000000')
    expect(Number(XEUtils.toValueString(+11e+10))).toEqual(+11e+10)
    expect(XEUtils.toValueString(+11e+20)).toEqual('1100000000000000000000')
    expect(XEUtils.toValueString(123456e-3)).toEqual('123.456')
    expect(XEUtils.toValueString(123456e+3)).toEqual('123456000')
    expect(XEUtils.toValueString(4567.890e-4)).toEqual('0.456789')
    expect(Number(XEUtils.toValueString(4567.890e-4))).toEqual(4567.890e-4)
    expect(XEUtils.toValueString(4567.890e+4)).toEqual('45678900')
    expect(Number(XEUtils.toValueString(4567.890e+4))).toEqual(4567.890e+4)
    expect(XEUtils.toValueString(-4567.890e-14)).toEqual('-0.0000000000456789')
    expect(XEUtils.toValueString(+4567.890e+14)).toEqual('456789000000000000')
    expect(XEUtils.toValueString(+4567.890e+18)).toEqual('4567890000000000000000')
    expect(XEUtils.toValueString(3e-9)).toEqual('0.000000003')
    expect(Number(XEUtils.toValueString(3e-9))).toEqual(3e-9)
    expect(XEUtils.toValueString(3e+9)).toEqual('3000000000')
    expect(XEUtils.toValueString(3e+22)).toEqual('30000000000000000000000')
    expect(Number(XEUtils.toValueString(3e+22))).toEqual(3e+22)
    expect(XEUtils.toValueString(123e-25)).toEqual('0.0000000000000000000000123')
    expect(XEUtils.toValueString(123e+25)).toEqual('1230000000000000000000000000')
    expect(XEUtils.toValueString(0.000003)).toEqual('0.000003')
    expect(XEUtils.toValueString([123])).toEqual('123')
    expect(XEUtils.toValueString([123.0000006])).toEqual('123.0000006')

    // ---- 补充：布尔值 ----
    expect(XEUtils.toValueString(true)).toEqual('true')
    expect(XEUtils.toValueString(false)).toEqual('false')

    // ---- 补充：NaN / Infinity / -Infinity ----
    // toNumberString 对非科学计数法直接返回 '' + num
    expect(XEUtils.toValueString(NaN)).toEqual('NaN')
    expect(XEUtils.toValueString(Infinity)).toEqual('Infinity')
    expect(XEUtils.toValueString(-Infinity)).toEqual('-Infinity')
    expect(XEUtils.toValueString(0 / 0)).toEqual('NaN') // 0/0 也是 NaN
    expect(XEUtils.toValueString(1 / 0)).toEqual('Infinity') // 1/0 也是 Infinity

    // ---- 补充：-0 ----
    // String(-0) === '0'（ES 规范），toNumberString 走 '' + -0 得 '0'
    expect(XEUtils.toValueString(-0)).toEqual('0')
    expect(XEUtils.toValueString(-0.0)).toEqual('0')

    // ---- 补充：Number 边界 ----
    expect(XEUtils.toValueString(Number.MAX_SAFE_INTEGER)).toEqual('9007199254740991')
    expect(XEUtils.toValueString(Number.MIN_SAFE_INTEGER)).toEqual('-9007199254740991')
    // MAX_VALUE / MIN_VALUE 展开后是超长字符串，用 Number 往返验证精度
    expect(Number(XEUtils.toValueString(Number.MAX_VALUE))).toEqual(Number.MAX_VALUE)
    expect(Number(XEUtils.toValueString(Number.MIN_VALUE))).toEqual(Number.MIN_VALUE)
    // 安全整数 + 1 仍在精确范围
    expect(XEUtils.toValueString(Number.MAX_SAFE_INTEGER + 1)).toEqual('9007199254740992')

    // ---- 补充：小数末尾 0 规范化 ----
    // JS 中 1.10 === 1.1，String(1.10) === '1.1'
    expect(XEUtils.toValueString(1.10)).toEqual('1.1')
    expect(XEUtils.toValueString(1.0)).toEqual('1')
    expect(XEUtils.toValueString(0.5)).toEqual('0.5')
    expect(XEUtils.toValueString(-0.5)).toEqual('-0.5')

    // ---- 补充：科学计数法临界值 ----
    // 1e-6 及以下 JS 仍用小数，1e-7 起 String 转科学计数法
    expect(XEUtils.toValueString(1e-6)).toEqual('0.000001')
    expect(XEUtils.toValueString(1e-7)).toEqual('0.0000001')
    expect(XEUtils.toValueString(0.0000001)).toEqual('0.0000001')
    expect(XEUtils.toValueString(1e21)).toEqual('1000000000000000000000')
    expect(XEUtils.toValueString(1e22)).toEqual('10000000000000000000000')
    expect(Number(XEUtils.toValueString(1e21))).toEqual(1e21)

    // ---- 补充：BigInt ----
    // typeof 1n === 'bigint'，isNumber(1n) 为 false，走 '' + 1n
    expect(XEUtils.toValueString(1n)).toEqual('1')
    expect(XEUtils.toValueString(123n)).toEqual('123')
    expect(XEUtils.toValueString(0n)).toEqual('0')
    expect(XEUtils.toValueString(-1n)).toEqual('-1')

    // ---- 补充：包装对象 ----
    // isNumber(new Number(123)) 为 false（typeof 是 'object'），走 '' + obj
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.toValueString(new Number(123))).toEqual('123')
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.toValueString(new Number(1.10))).toEqual('1.1')
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.toValueString(new Boolean(true))).toEqual('true')
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.toValueString(new Boolean(false))).toEqual('false')
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.toValueString(new String('abc'))).toEqual('abc')

    // ---- 补充：字符串本身 ----
    expect(XEUtils.toValueString('abc')).toEqual('abc')
    expect(XEUtils.toValueString('0')).toEqual('0')
    expect(XEUtils.toValueString('NaN')).toEqual('NaN') // 字符串 'NaN'，不是数字 NaN

    // ---- 补充：嵌套数组 / 含 null / undefined 的数组 ----
    expect(XEUtils.toValueString([[1, 2], [3, 4]])).toEqual('1,2,3,4')
    expect(XEUtils.toValueString([null])).toEqual('')
    expect(XEUtils.toValueString([undefined])).toEqual('')
    expect(XEUtils.toValueString([1, null, 2, undefined, 3])).toEqual('1,,2,,3')

    // ---- 补充：Date / Map / Set ----
    // String(new Date()) 依赖时区，用类型/长度模糊验证
    var d = new Date(2025, 0, 1)
    expect(typeof XEUtils.toValueString(d)).toEqual('string')
    expect(XEUtils.toValueString(d).length > 0).toEqual(true)
    // String(new Date(2025, 0, 1)) 包含年份
    expect(XEUtils.toValueString(d).indexOf('2025') > -1).toEqual(true)
    // Map/Set 的 String 转换是 '[object Map]' / '[object Set]'
    expect(XEUtils.toValueString(new Map())).toEqual('[object Map]')
    expect(XEUtils.toValueString(new Set())).toEqual('[object Set]')
    expect(XEUtils.toValueString(new WeakMap())).toEqual('[object WeakMap]')
    expect(XEUtils.toValueString(new WeakSet())).toEqual('[object WeakSet]')

    // ---- 补充：类实例 ----
    function Foo () { this.a = 1 }
    expect(XEUtils.toValueString(new Foo())).toEqual('[object Object]')
    class Bar { constructor () { this.b = 2 } }
    expect(XEUtils.toValueString(new Bar())).toEqual('[object Object]')

    if (typeof Symbol !== 'undefined') {
      expect(() => XEUtils.toValueString(Symbol('x'))).toThrow(TypeError)
    }
  })

  test('trim()', () => {
    expect(
      XEUtils.trim()
    ).toEqual('')
    expect(
      XEUtils.trim(null)
    ).toEqual('')
    expect(
      XEUtils.trim(undefined)
    ).toEqual('')
    expect(
      XEUtils.trim('')
    ).toEqual('')
    expect(
      XEUtils.trim('  ')
    ).toEqual('')
    expect(
      XEUtils.trim(0)
    ).toEqual('0')
    expect(
      XEUtils.trim(123456)
    ).toEqual('123456')
    expect(
      XEUtils.trim(-1)
    ).toEqual('-1')
    expect(
      XEUtils.trim([])
    ).toEqual('')
    expect(
      XEUtils.trim('0')
    ).toEqual('0')
    expect(
      XEUtils.trim(' abc ')
    ).toEqual('abc')
    expect(XEUtils.trim('-_-abc-_-', '_-')).toEqual('-_-abc-_-')
    expect(XEUtils.trim('\uFEFF abc \xA0')).toEqual('abc')
    expect(XEUtils.trim('\t\nabc\r\n')).toEqual('abc')
    expect(XEUtils.trim('\uFEFF\xA0')).toEqual('')
  })

  test('trimLeft()', () => {
    expect(
      XEUtils.trimLeft()
    ).toEqual('')
    expect(
      XEUtils.trimLeft(null)
    ).toEqual('')
    expect(
      XEUtils.trimLeft(undefined)
    ).toEqual('')
    expect(
      XEUtils.trimLeft('')
    ).toEqual('')
    expect(
      XEUtils.trimLeft('   ')
    ).toEqual('')
    expect(
      XEUtils.trimLeft(0)
    ).toEqual('0')
    expect(
      XEUtils.trimLeft(123456)
    ).toEqual('123456')
    expect(
      XEUtils.trimLeft(-1)
    ).toEqual('-1')
    expect(
      XEUtils.trimLeft([])
    ).toEqual('')
    expect(
      XEUtils.trimLeft('0')
    ).toEqual('0')
    expect(
      XEUtils.trimLeft(' abc ')
    ).toEqual('abc ')
    expect(XEUtils.trimLeft(' abc ', '_-')).toEqual('abc ')
    expect(XEUtils.trimLeft('\uFEFFabc')).toEqual('abc')
    expect(XEUtils.trimLeft('-_-abc', '_-')).toEqual('-_-abc')
  })

  test('trimRight()', () => {
    expect(
      XEUtils.trimRight()
    ).toEqual('')
    expect(
      XEUtils.trimRight(null)
    ).toEqual('')
    expect(
      XEUtils.trimRight(undefined)
    ).toEqual('')
    expect(
      XEUtils.trimRight('')
    ).toEqual('')
    expect(
      XEUtils.trimRight('   ')
    ).toEqual('')
    expect(
      XEUtils.trimRight(0)
    ).toEqual('0')
    expect(
      XEUtils.trimRight(123456)
    ).toEqual('123456')
    expect(
      XEUtils.trimRight(-1)
    ).toEqual('-1')
    expect(
      XEUtils.trimRight([])
    ).toEqual('')
    expect(
      XEUtils.trimRight('0')
    ).toEqual('0')
    expect(
      XEUtils.trimRight(' abc ')
    ).toEqual(' abc')
    expect(XEUtils.trimRight(' abc ', '_-')).toEqual(' abc')
    expect(XEUtils.trimRight('abc\xA0\uFEFF')).toEqual('abc')
    expect(XEUtils.trimRight('abc-_-', '_-')).toEqual('abc-_-')
  })

  test('escape()', () => {
    // 一、边界与空值
    expect(XEUtils.escape()).toEqual('')
    expect(XEUtils.escape(null)).toEqual('')
    expect(XEUtils.escape(undefined)).toEqual('')
    expect(XEUtils.escape('')).toEqual('')

    // 二、数字与负零（对齐 lodash）
    expect(XEUtils.escape(0)).toEqual('0')
    expect(XEUtils.escape(-0)).toEqual('-0')
    expect(XEUtils.escape(123456)).toEqual('123456')
    expect(XEUtils.escape(-1)).toEqual('-1')
    expect(XEUtils.escape(1.5)).toEqual('1.5')
    expect(XEUtils.escape(NaN)).toEqual('NaN')
    expect(XEUtils.escape(Infinity)).toEqual('Infinity')
    expect(XEUtils.escape(-Infinity)).toEqual('-Infinity')
    expect(XEUtils.escape(1e21)).toEqual('1e+21')
    expect(XEUtils.escape(1e-7)).toEqual('1e-7')

    // 三、布尔、数组与对象
    expect(XEUtils.escape(true)).toEqual('true')
    expect(XEUtils.escape(false)).toEqual('false')
    expect(XEUtils.escape([])).toEqual('')
    expect(XEUtils.escape([1, 2, 3])).toEqual('1,2,3')
    expect(XEUtils.escape([1, null, [2, -0]])).toEqual('1,,2,-0')
    expect(XEUtils.escape({})).toEqual('[object Object]')
    expect(XEUtils.escape(Symbol('x'))).toEqual('Symbol(x)')

    // 四、HTML 实体转义
    expect(XEUtils.escape('<a>link</a>')).toEqual('&lt;a&gt;link&lt;/a&gt;')
    expect(XEUtils.escape('<script>alert()</script>')).toEqual('&lt;script&gt;alert()&lt;/script&gt;')
    expect(XEUtils.escape('&')).toEqual('&amp;')
    expect(XEUtils.escape('<')).toEqual('&lt;')
    expect(XEUtils.escape('>')).toEqual('&gt;')
    expect(XEUtils.escape('"')).toEqual('&quot;')
    expect(XEUtils.escape("'")).toEqual('&#39;')
    expect(XEUtils.escape('&<>"\'')).toEqual('&amp;&lt;&gt;&quot;&#39;')

    // 五、特殊字符与空白（lodash 不转义反引号）
    expect(XEUtils.escape('`')).toEqual('`')
    expect(XEUtils.escape('`code`')).toEqual('`code`')
    expect(XEUtils.escape('\n\r\t')).toEqual('\n\r\t')
    expect(XEUtils.escape('  hello  ')).toEqual('  hello  ')
    expect(XEUtils.escape('你好，世界')).toEqual('你好，世界')

    // 六、复杂混合场景
    expect(XEUtils.escape('<div class="test" data-id=\'1\'></div>')).toEqual('&lt;div class=&quot;test&quot; data-id=&#39;1&#39;&gt;&lt;/div&gt;')
    expect(XEUtils.escape('<img src=x onerror=alert(1)>')).toEqual('&lt;img src=x onerror=alert(1)&gt;')
    expect(XEUtils.escape('汤姆&杰瑞 < 猫和老鼠 >')).toEqual('汤姆&amp;杰瑞 &lt; 猫和老鼠 &gt;')
    expect(XEUtils.escape('&amp;')).toEqual('&amp;amp;')
    expect(XEUtils.escape('&lt;')).toEqual('&amp;lt;')
    expect(XEUtils.escape('&hellip;')).toEqual('&amp;hellip;')
    expect(XEUtils.escape('&#39;')).toEqual('&amp;#39;')
    expect(XEUtils.escape('<\'">`&')).toEqual('&lt;&#39;&quot;&gt;`&amp;')
    expect(XEUtils.escape(-1e21)).toEqual('-1e+21')
  })

  test('unescape()', () => {
    expect(
      XEUtils.unescape()
    ).toEqual('')
    expect(
      XEUtils.unescape(null)
    ).toEqual('')
    expect(
      XEUtils.unescape(undefined)
    ).toEqual('')
    expect(
      XEUtils.unescape('')
    ).toEqual('')
    expect(
      XEUtils.unescape(0)
    ).toEqual('0')
    expect(
      XEUtils.unescape(123456)
    ).toEqual('123456')
    expect(
      XEUtils.unescape(-1)
    ).toEqual('-1')
    expect(
      XEUtils.unescape([])
    ).toEqual('')
    expect(
      XEUtils.unescape('&lt;a&gt;link&lt;/a&gt;')
    ).toEqual('<a>link</a>')
    expect(
      XEUtils.unescape('&lt;script&gt;alert()&lt;/script&gt;')
    ).toEqual('<script>alert()</script>')
    expect(
      XEUtils.unescape('&amp;&lt;&gt;&quot;&#39;')
    ).toEqual('&<>"\'')
    expect(
      XEUtils.unescape('&#x27;')
    ).toEqual('&#x27;')
    expect(XEUtils.unescape(-0)).toEqual('-0')
    expect(XEUtils.unescape('&amp;amp;')).toEqual('&amp;')
    expect(XEUtils.unescape('&quot;&amp;&lt;&gt;&#39;')).toEqual('"&<>\'')
  })

  test('camelCase()', () => {
    // ---- 原有：falsy / 基本类型 / 连字符边界 / 大小写 ----
    expect(XEUtils.camelCase()).toEqual('')
    expect(XEUtils.camelCase(null)).toEqual('')
    expect(XEUtils.camelCase(undefined)).toEqual('')
    expect(XEUtils.camelCase('')).toEqual('')
    expect(XEUtils.camelCase(0)).toEqual('0')
    expect(XEUtils.camelCase(123456)).toEqual('123456')
    expect(XEUtils.camelCase(-1)).toEqual('1')
    expect(XEUtils.camelCase([])).toEqual('')
    expect(XEUtils.camelCase('---project')).toEqual('project')
    expect(XEUtils.camelCase('---project----')).toEqual('project')
    expect(XEUtils.camelCase('proJect----')).toEqual('proJect')
    expect(XEUtils.camelCase('-project-')).toEqual('project')
    expect(XEUtils.camelCase('---project-name')).toEqual('projectName')
    expect(XEUtils.camelCase('--project-name--')).toEqual('projectName')
    expect(XEUtils.camelCase('--project----name--')).toEqual('projectName')
    expect(XEUtils.camelCase('project-name')).toEqual('projectName')
    expect(XEUtils.camelCase('projectName')).toEqual('projectName')
    expect(XEUtils.camelCase('AABBC')).toEqual('aabbc')
    expect(XEUtils.camelCase('AaBBC')).toEqual('aaBbc')
    expect(XEUtils.camelCase('AaBBCdfGG')).toEqual('aaBbCdfGg')

    // ---- 补充：基本类型（false / true / NaN） ----
    expect(XEUtils.camelCase(false)).toEqual('false')
    expect(XEUtils.camelCase(true)).toEqual('true')
    expect(XEUtils.camelCase(NaN)).toEqual('naN')

    // ---- 补充：对象 / 正则 / 函数 / String 包装 ----
    expect(XEUtils.camelCase({})).toEqual('[object Object]') // 无连字符无大写（'O' 在 index=8 非 0 → 'O'，等等要实测）
    expect(XEUtils.camelCase(/a/)).toEqual('/a/')
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.camelCase(new String('ABC'))).toEqual('abc')
    // eslint-disable-next-line no-new-wrappers
    expect(XEUtils.camelCase(new String('AaBb'))).toEqual('aaBb')

    // ---- 补充：连字符压缩 / 中间多连字符 ----
    expect(XEUtils.camelCase('-')).toEqual('')
    expect(XEUtils.camelCase('--')).toEqual('')
    expect(XEUtils.camelCase('---')).toEqual('')
    expect(XEUtils.camelCase('a-b')).toEqual('aB')
    expect(XEUtils.camelCase('a-b-c')).toEqual('aBC')
    expect(XEUtils.camelCase('a--b')).toEqual('aB')
    expect(XEUtils.camelCase('a---b')).toEqual('aB')
    expect(XEUtils.camelCase('a-b-')).toEqual('aB')
    expect(XEUtils.camelCase('-a-b')).toEqual('aB')
    expect(XEUtils.camelCase('a--b--c--')).toEqual('aBC')

    // ---- 补充：已 camelCase 的幂等性 ----
    expect(XEUtils.camelCase('camelCase')).toEqual('camelCase')
    expect(XEUtils.camelCase('projectNameTest')).toEqual('projectNameTest')
    expect(XEUtils.camelCase('aB')).toEqual('aB')
    expect(XEUtils.camelCase('abcDef')).toEqual('abcDef')

    // ---- 补充：大小写边界（逐段验证 /[A-Z]+/ 规则） ----
    expect(XEUtils.camelCase('ABC')).toEqual('abc') // 首段 len=3 在末尾，全小写
    expect(XEUtils.camelCase('ABCD')).toEqual('abcd')
    expect(XEUtils.camelCase('ABCDE')).toEqual('abcde')
    expect(XEUtils.camelCase('ABCd')).toEqual('abCd') // 首段 len=3, index+len=3 < 4 → 前小写+末大写
    expect(XEUtils.camelCase('ABCdef')).toEqual('abCdef') // 同上
    expect(XEUtils.camelCase('ABCDef')).toEqual('abcDef')
    expect(XEUtils.camelCase('ABCDEf')).toEqual('abcdEf')
    expect(XEUtils.camelCase('ABCdefG')).toEqual('abCdefG')
    expect(XEUtils.camelCase('aB')).toEqual('aB') // 单字母大写段，非 0，首字母大写
    expect(XEUtils.camelCase('aBC')).toEqual('aBc') // upperLen=2 非 0，首字母大写+其余小写
    expect(XEUtils.camelCase('aBCD')).toEqual('aBcd') // upperLen=3, index+len=4=strLen → 首字母大写+其余小写
    expect(XEUtils.camelCase('aBCDe')).toEqual('aBcDe') // upperLen=3, index+len=4 < 5 → 首大写+中间小写+末大写
    expect(XEUtils.camelCase('aBcDe')).toEqual('aBcDe') // 每段 len=1，各段首字母大写（已是大写）
    expect(XEUtils.camelCase('aBcDeF')).toEqual('aBcDeF')

    // ---- 补充：数字与字母混合 ----
    expect(XEUtils.camelCase('a1B')).toEqual('a1B')
    expect(XEUtils.camelCase('1aB')).toEqual('1aB')
    expect(XEUtils.camelCase('1a-b')).toEqual('1aB')
    expect(XEUtils.camelCase('item1-name')).toEqual('item1Name')
    expect(XEUtils.camelCase('item1Name')).toEqual('item1Name')
    expect(XEUtils.camelCase('123-abc')).toEqual('123Abc')

    // ---- 补充：真实驼峰场景 ----
    expect(XEUtils.camelCase('HTML')).toEqual('html')
    expect(XEUtils.camelCase('HTMLElement')).toEqual('htmlElement')
    expect(XEUtils.camelCase('XMLHttpRequest')).toEqual('xmlHttpRequest')
    expect(XEUtils.camelCase('VXETable')).toEqual('vxeTable')
    expect(XEUtils.camelCase('CamelCase')).toEqual('camelCase')

    // ---- 补充：非字母字符（下划线 / 空格 / @ / . / :）原样保留 ----
    expect(XEUtils.camelCase('test@case')).toEqual('test@case')
    expect(XEUtils.camelCase('user.name')).toEqual('user.name')
    expect(XEUtils.camelCase('user:name')).toEqual('user:name')
    expect(XEUtils.camelCase('user_name')).toEqual('user_name')
    expect(XEUtils.camelCase('user name')).toEqual('user name')
    expect(XEUtils.camelCase('test-case_name')).toEqual('testCase_name')

    // ---- 补充：幂等性（camelCase 结果再 camelCase 不变） ----
    expect(XEUtils.camelCase(XEUtils.camelCase('project-name'))).toEqual('projectName')
    expect(XEUtils.camelCase(XEUtils.camelCase('HTML-Element'))).toEqual('htmlElement')
    expect(XEUtils.camelCase(XEUtils.camelCase('ABC'))).toEqual('abc')

    // ---- 补充：缓存复用（连续调用结果一致） ----
    expect(XEUtils.camelCase('project-name')).toEqual('projectName')
    expect(XEUtils.camelCase('project-name')).toEqual('projectName')
    expect(XEUtils.camelCase('project-name')).toEqual('projectName')
    expect(XEUtils.camelCase('AaBBCdfGG')).toEqual('aaBbCdfGg')
    expect(XEUtils.camelCase('AaBBCdfGG')).toEqual('aaBbCdfGg')

    // ---- 补充：Symbol 输入抛 TypeError（toValueString 不能隐式转 Symbol） ----
    if (typeof Symbol !== 'undefined') {
      expect(() => XEUtils.camelCase(Symbol('x'))).toThrow(TypeError)
    }

    expect(XEUtils.camelCase('foo bar')).toEqual('foo bar')
    expect(XEUtils.camelCase('foo_bar')).toEqual('foo_bar')
    expect(XEUtils.camelCase('FOO_BAR')).toEqual('foO_Bar')
    expect(XEUtils.camelCase('foo.bar')).toEqual('foo.bar')
    expect(XEUtils.camelCase('a1b2')).toEqual('a1b2')
    expect(XEUtils.camelCase('FOO-BAR')).toEqual('fooBar')
    expect(XEUtils.camelCase('foo--bar')).toEqual('fooBar')
  })

  test('kebabCase()', () => {
    expect(XEUtils.kebabCase()).toEqual('')
    expect(XEUtils.kebabCase(null)).toEqual('')
    expect(XEUtils.kebabCase(undefined)).toEqual('')
    expect(XEUtils.kebabCase('')).toEqual('')
    expect(XEUtils.kebabCase(0)).toEqual('0')
    expect(XEUtils.kebabCase(123456)).toEqual('123456')
    expect(XEUtils.kebabCase(-1)).toEqual('1')
    expect(XEUtils.kebabCase('----1')).toEqual('1')
    expect(XEUtils.kebabCase([])).toEqual('')
    expect(XEUtils.kebabCase('aaaa')).toEqual('aaaa')
    expect(XEUtils.kebabCase('aaBa')).toEqual('aa-ba')
    expect(XEUtils.kebabCase('aAba')).toEqual('a-aba')
    expect(XEUtils.kebabCase('aaAba')).toEqual('aa-aba')
    expect(XEUtils.kebabCase('aaaAba')).toEqual('aaa-aba')
    expect(XEUtils.kebabCase('aABba')).toEqual('a-a-bba')
    expect(XEUtils.kebabCase('ABaa')).toEqual('a-baa')
    expect(XEUtils.kebabCase('ABCaa')).toEqual('ab-caa')
    expect(XEUtils.kebabCase('ABCaaF')).toEqual('ab-caa-f')
    expect(XEUtils.kebabCase('ABCaaFG')).toEqual('ab-caa-fg')
    expect(XEUtils.kebabCase('ABCaaFGK')).toEqual('ab-caa-fgk')
    expect(XEUtils.kebabCase('aABaa')).toEqual('a-a-baa')
    expect(XEUtils.kebabCase('VXETable')).toEqual('vxe-table')
    expect(XEUtils.kebabCase('Aaa')).toEqual('aaa')
    expect(XEUtils.kebabCase('AAaa')).toEqual('a-aaa')
    expect(XEUtils.kebabCase('AAAaa')).toEqual('aa-aaa')
    expect(XEUtils.kebabCase('AAAAaa')).toEqual('aaa-aaa')
    expect(XEUtils.kebabCase('AAAAAaa')).toEqual('aaaa-aaa')
    expect(XEUtils.kebabCase('AB')).toEqual('ab')
    expect(XEUtils.kebabCase('ABC')).toEqual('abc')
    expect(XEUtils.kebabCase('ABCD')).toEqual('abcd')
    expect(XEUtils.kebabCase('ABCDE')).toEqual('abcde')
    expect(XEUtils.kebabCase('AaB')).toEqual('aa-b')
    expect(XEUtils.kebabCase('AaBBBB')).toEqual('aa-bbbb')
    expect(XEUtils.kebabCase('aaaBBBccc')).toEqual('aaa-bb-bccc')
    expect(XEUtils.kebabCase('BBBffGG')).toEqual('bb-bff-gg')
    expect(XEUtils.kebabCase('projectName')).toEqual('project-name')
    expect(XEUtils.kebabCase('ProjectName')).toEqual('project-name')
    expect(XEUtils.kebabCase('-ProjectName-')).toEqual('project-name')
    expect(XEUtils.kebabCase('Enter')).toEqual('enter')
    expect(XEUtils.kebabCase('AABBC')).toEqual('aabbc')
    expect(XEUtils.kebabCase('a-bC')).toEqual('a-b-c')
    expect(XEUtils.kebabCase('Ac-cc')).toEqual('ac-cc')
    expect(XEUtils.kebabCase('AAc-cc')).toEqual('a-ac-cc')
    expect(XEUtils.kebabCase('AAA-cc')).toEqual('aaa-cc')
    expect(XEUtils.kebabCase('AAAc-cc')).toEqual('aa-ac-cc')
    expect(XEUtils.kebabCase('AAA-BBB')).toEqual('aaa-bbb')
    expect(XEUtils.kebabCase('AAA-BBbBB')).toEqual('aaa-b-bb-bb')
    expect(XEUtils.kebabCase('--aaa--bb--')).toEqual('aaa-bb')
    expect(XEUtils.kebabCase('a-b-C')).toEqual('a-b-c')
    expect(XEUtils.kebabCase('a-b-----C')).toEqual('a-b-c')
    expect(XEUtils.kebabCase('a-b-----CDF')).toEqual('a-b-cdf')
    expect(XEUtils.kebabCase('aaDddddDDDff')).toEqual('aa-ddddd-dd-dff')
    expect(XEUtils.kebabCase('aaBBffHHHggt--H-HHH-hjJ-J')).toEqual('aa-b-bff-hh-hggt-h-hhh-hj-j-j')
    expect(XEUtils.kebabCase('a-b--bbBBB-bB--xxDDff')).toEqual('a-b-bb-bbb-b-b-xx-d-dff')
    expect(XEUtils.kebabCase('aAA-bBBBB---bF--Fs')).toEqual('a-aa-b-bbbb-b-f-fs')
    expect(XEUtils.kebabCase('item1Name')).toEqual('item1-name')
    expect(XEUtils.kebabCase('version2Update')).toEqual('version2-update')
    expect(XEUtils.kebabCase('123ABC')).toEqual('123-abc')
    expect(XEUtils.kebabCase('3DModel')).toEqual('3d-model')
    expect(XEUtils.kebabCase(false)).toEqual('false')
    expect(XEUtils.kebabCase(true)).toEqual('true')
    expect(XEUtils.kebabCase(NaN)).toEqual('na-n')
    expect(XEUtils.kebabCase({})).toEqual('[object -object]')
    expect(XEUtils.kebabCase('already-kebab-case')).toEqual('already-kebab-case')
    expect(XEUtils.kebabCase('a')).toEqual('a')
    expect(XEUtils.kebabCase('test@case')).toEqual('test@case')
    expect(XEUtils.kebabCase('user.name')).toEqual('user.name')
    expect(XEUtils.kebabCase('user:name')).toEqual('user:name')
    expect(XEUtils.kebabCase('user_name')).toEqual('user_name')
    expect(XEUtils.kebabCase('user__name')).toEqual('user__name')
    expect(XEUtils.kebabCase('user name')).toEqual('user name')
    expect(XEUtils.kebabCase('user  name')).toEqual('user  name')
    expect(XEUtils.kebabCase('a_bC')).toEqual('a_b-c')
    expect(XEUtils.kebabCase('test-case_name')).toEqual('test-case_name')

    // ---- 连续大写字母与缩写词 ----
    expect(XEUtils.kebabCase('useHTML')).toEqual('use-html')
    expect(XEUtils.kebabCase('useXML')).toEqual('use-xml')
    expect(XEUtils.kebabCase('useURL')).toEqual('use-url')
    expect(XEUtils.kebabCase('useAPI')).toEqual('use-api')
    expect(XEUtils.kebabCase('useHTTP')).toEqual('use-http')

    expect(XEUtils.kebabCase('useXMLParser')).toEqual('use-xml-parser')
    expect(XEUtils.kebabCase('useHTMLParser')).toEqual('use-html-parser')
    expect(XEUtils.kebabCase('parseURLValue')).toEqual('parse-url-value')
    expect(XEUtils.kebabCase('getHTTPResponse')).toEqual('get-http-response')
    expect(XEUtils.kebabCase('parseJSONData')).toEqual('parse-json-data')

    // 单个大写字母与缩写词混合
    expect(XEUtils.kebabCase('useAHTML')).toEqual('use-ahtml')
    expect(XEUtils.kebabCase('useABHTML')).toEqual('use-abhtml')
    expect(XEUtils.kebabCase('aHTML')).toEqual('a-html')
    expect(XEUtils.kebabCase('aaHTML')).toEqual('aa-html')

    // ---- 连字符与大小写组合 ----
    expect(XEUtils.kebabCase('helloWorld-ABC')).toEqual('hello-world-abc')
    expect(XEUtils.kebabCase('hello-World')).toEqual('hello-world')
    expect(XEUtils.kebabCase('hello--World')).toEqual('hello-world')
    expect(XEUtils.kebabCase('HELLO-world')).toEqual('hello-world')
    expect(XEUtils.kebabCase('ABC-DEF')).toEqual('abc-def')
    expect(XEUtils.kebabCase('abc-DEF-ghi')).toEqual('abc-def-ghi')
    expect(XEUtils.kebabCase('fooBAR-baz')).toEqual('foo-bar-baz')
    expect(XEUtils.kebabCase('foo--BAR---baz')).toEqual('foo-bar-baz')

    // ---- 大小写交替 ----
    expect(XEUtils.kebabCase('aBc')).toEqual('a-bc')
    expect(XEUtils.kebabCase('abCd')).toEqual('ab-cd')
    expect(XEUtils.kebabCase('abcDef')).toEqual('abc-def')
    expect(XEUtils.kebabCase('aBCd')).toEqual('a-b-cd')
    expect(XEUtils.kebabCase('abCDe')).toEqual('ab-c-de')
    expect(XEUtils.kebabCase('aBcDeFg')).toEqual('a-bc-de-fg')
    expect(XEUtils.kebabCase('getUserID')).toEqual('get-user-id')
    expect(XEUtils.kebabCase('myURLParser')).toEqual('my-url-parser')
    // ---- 补充：数字与字母的边界 ----
    // 已有 '123ABC' → '123-abc' 锁定「数字 → 大写」插连字符
    // 小写和数字相邻不插连字符
    expect(XEUtils.kebabCase('a1')).toEqual('a1')
    expect(XEUtils.kebabCase('1a')).toEqual('1a')
    expect(XEUtils.kebabCase('abc123def')).toEqual('abc123def')
    expect(XEUtils.kebabCase('a1b')).toEqual('a1b')
    // 小写-数字-大写：数字后跟大写，插连字符
    expect(XEUtils.kebabCase('a1B')).toEqual('a1-b')
    // 数字-大写：插连字符
    expect(XEUtils.kebabCase('1A')).toEqual('1-a')
    // 大写开头+数字+小写：首字符不插，数字后跟小写不插
    expect(XEUtils.kebabCase('A1b')).toEqual('a1b')
    // 纯数字 / 纯大写
    expect(XEUtils.kebabCase('0')).toEqual('0')
    expect(XEUtils.kebabCase('123')).toEqual('123')

    // ---- 补充：纯连字符 / 首尾连字符 ----
    expect(XEUtils.kebabCase('-')).toEqual('')
    expect(XEUtils.kebabCase('---')).toEqual('')
    expect(XEUtils.kebabCase('----')).toEqual('')
    expect(XEUtils.kebabCase('-a-')).toEqual('a')
    expect(XEUtils.kebabCase('a-')).toEqual('a')
    expect(XEUtils.kebabCase('-a')).toEqual('a')

    // ---- 补充：空白符（空格保留，基于 'user name' → 'user name'） ----
    expect(XEUtils.kebabCase('a b')).toEqual('a b')
    expect(XEUtils.kebabCase(' a ')).toEqual(' a ')
    // \t / \n 不是 A-Z、a-z，原样保留
    expect(XEUtils.kebabCase('a\tb')).toEqual('a\tb')
    expect(XEUtils.kebabCase('a\nb')).toEqual('a\nb')

    // ---- 补充：Symbol 输入应抛 TypeError（toValueString 不能隐式转 Symbol） ----
    if (typeof Symbol !== 'undefined') {
      expect(() => XEUtils.kebabCase(Symbol('x'))).toThrow(TypeError)
    }

    // ---- 补充：特殊属性名安全（不应触发原型污染或特殊处理） ----
    expect(XEUtils.kebabCase('__proto__')).toEqual('__proto__')
    expect(XEUtils.kebabCase('constructor')).toEqual('constructor')
    expect(XEUtils.kebabCase('prototype')).toEqual('prototype')

    // ---- 补充：连续调用结果一致（验证 kebabCacheMaps 缓存不串值） ----
    expect(XEUtils.kebabCase('VXETable')).toEqual('vxe-table')
    expect(XEUtils.kebabCase('VXETable')).toEqual('vxe-table')
    expect(XEUtils.kebabCase('aBcDe')).toEqual('a-bc-de')
    expect(XEUtils.kebabCase('aBcDe')).toEqual('a-bc-de')

    expect(XEUtils.kebabCase('café')).toEqual('café')
    expect(XEUtils.kebabCase('中文')).toEqual('中文')
    expect(XEUtils.kebabCase('中文ABC')).toEqual('中文-abc')

    expect(XEUtils.kebabCase('foo bar')).toEqual('foo bar')
    expect(XEUtils.kebabCase('foo1Bar')).toEqual('foo1-bar')
    expect(XEUtils.kebabCase('FOO_BAR')).toEqual('foo_-bar')
    expect(XEUtils.kebabCase('foo_bar')).toEqual('foo_bar')
    expect(XEUtils.kebabCase('FooBar')).toEqual('foo-bar')
  })

  test('repeat()', () => {
  // ---- 参数不足 / falsy ----
    expect(XEUtils.repeat()).toEqual('')
    expect(XEUtils.repeat(null)).toEqual('')
    expect(XEUtils.repeat(undefined)).toEqual('')
    expect(XEUtils.repeat('')).toEqual('')
    expect(XEUtils.repeat(0)).toEqual('')
    expect(XEUtils.repeat([])).toEqual('')
    expect(XEUtils.repeat('aaaaa')).toEqual('')
    expect(XEUtils.repeat('aaaaa', 0)).toEqual('')
    expect(XEUtils.repeat('aaaaa', null)).toEqual('')
    expect(XEUtils.repeat('aaaaa', undefined)).toEqual('')

    // ---- 基本命中 ----
    expect(XEUtils.repeat('a', 5)).toEqual('aaaaa')
    expect(XEUtils.repeat('ab', 3)).toEqual('ababab')
    expect(XEUtils.repeat('a', 1)).toEqual('a')
    expect(XEUtils.repeat('abc', 1)).toEqual('abc')
    expect(XEUtils.repeat(' ', 3)).toEqual('   ')

    // ---- count 为小数：按 ToIntegerOrInfinity 截断 ----
    expect(XEUtils.repeat('a', 2.9)).toEqual('aa')
    expect(XEUtils.repeat('a', 2.1)).toEqual('aa')
    expect(XEUtils.repeat('a', 0.9)).toEqual('')
    expect(XEUtils.repeat('a', -0.5)).toEqual('')
    expect(XEUtils.repeat('ab', 1.5)).toEqual('ab')

    // ---- count 为字符串数字：隐式转换 ----
    expect(XEUtils.repeat('a', '3')).toEqual('aaa')
    expect(XEUtils.repeat('a', '0')).toEqual('')
    expect(XEUtils.repeat('ab', '2')).toEqual('abab')

    // ---- count 为 NaN：视为 0 ----
    expect(XEUtils.repeat('a', NaN)).toEqual('')

    // ---- count 为负数 / Infinity：抛 RangeError（与原生 String.prototype.repeat 一致） ----
    expect(() => XEUtils.repeat('a', -1)).toThrow(RangeError)
    expect(() => XEUtils.repeat('a', -100)).toThrow(RangeError)
    expect(() => XEUtils.repeat('a', Infinity)).toThrow(RangeError)
    expect(() => XEUtils.repeat('a', -Infinity)).toThrow(RangeError)

    // ---- 非字符串 str：toValueString 先转字符串 ----
    expect(XEUtils.repeat(0, 3)).toEqual('000')
    expect(XEUtils.repeat(123, 2)).toEqual('123123')
    expect(XEUtils.repeat(true, 2)).toEqual('truetrue')
    expect(XEUtils.repeat(false, 3)).toEqual('falsefalsefalse')
    expect(XEUtils.repeat([1, 2], 2)).toEqual('1,21,2')
    expect(XEUtils.repeat([], 5)).toEqual('') // toValueString([]) === ''
    expect(XEUtils.repeat({}, 2)).toEqual('[object Object][object Object]')
    expect(XEUtils.repeat(/a/, 2)).toEqual('/a//a/') // toValueString(/a/) === '/a/'
    expect(XEUtils.repeat(-1, 3)).toEqual('-1-1-1')
    expect(XEUtils.repeat(NaN, 3)).toEqual('NaNNaNNaN')

    // ---- 特殊数字值：toNumberString 处理 ----
    expect(XEUtils.repeat(Infinity, 2)).toEqual('InfinityInfinity')
    expect(XEUtils.repeat(-Infinity, 2)).toEqual('-Infinity-Infinity')

    // ---- 大 count（不爆栈的合理范围） ----
    expect(XEUtils.repeat('ab', 1000).length).toEqual(2000)
    expect(XEUtils.repeat('x', 10000)).toEqual('x'.repeat(10000))

    // ---- 多次重复后拼接 ----
    expect(XEUtils.repeat('abc', 3) + '!').toEqual('abcabcabc!')

    expect(XEUtils.repeat('ab', 3.5)).toEqual('ababab')
    expect(XEUtils.repeat('ab', NaN)).toEqual('')
    expect(XEUtils.repeat(null, 2)).toEqual('')
    expect(() => XEUtils.repeat('ab', -1)).toThrow(RangeError)
    expect(() => XEUtils.repeat('ab', Infinity)).toThrow(RangeError)
  })

  test('padStart()', () => {
    expect(
      XEUtils.padStart()
    ).toEqual('')
    expect(
      XEUtils.padStart(null)
    ).toEqual('')
    expect(
      XEUtils.padStart(undefined)
    ).toEqual('')
    expect(
      XEUtils.padStart('')
    ).toEqual('')
    expect(
      XEUtils.padStart(0)
    ).toEqual('0')
    expect(
      XEUtils.padStart([])
    ).toEqual('')
    expect(
      XEUtils.padStart(null, 2)
    ).toEqual('  ')
    expect(
      XEUtils.padStart(null, 6)
    ).toEqual('      ')
    expect(
      XEUtils.padStart(0, 2)
    ).toEqual(' 0')
    expect(
      XEUtils.padStart('', 2)
    ).toEqual('  ')
    expect(
      XEUtils.padStart('a', 4)
    ).toEqual('   a')
    expect(
      XEUtils.padStart('a', 6, undefined)
    ).toEqual('     a')
    expect(
      XEUtils.padStart('a', 6, null)
    ).toEqual('nullna')
    expect(
      XEUtils.padStart('a', 6, false)
    ).toEqual('falsea')
    expect(
      XEUtils.padStart('a', 5, 'b')
    ).toEqual('bbbba')
    expect(
      XEUtils.padStart('2', 5, 0)
    ).toEqual('00002')
    expect(
      XEUtils.padStart('2', 5, '0')
    ).toEqual('00002')

    // targetLength 为小数
    expect(XEUtils.padStart('a', 4.9)).toEqual('   a') // 4.9 >> 0 = 4
    expect(XEUtils.padStart('a', 4.1)).toEqual('   a')

    // targetLength 为负数
    expect(XEUtils.padStart('a', -1)).toEqual('a')
    expect(XEUtils.padStart('abc', -100)).toEqual('abc')

    // targetLength 为字符串数字
    expect(XEUtils.padStart('a', '5')).toEqual('    a') // '5' >> 0 = 5

    // targetLength 为 NaN
    expect(XEUtils.padStart('a', NaN)).toEqual('a') // NaN >> 0 = 0

    // targetLength 为 0
    expect(XEUtils.padStart('a', 0)).toEqual('a')

    // 已经是目标长度或更长
    expect(XEUtils.padStart('abc', 3)).toEqual('abc')
    expect(XEUtils.padStart('abcdef', 3)).toEqual('abcdef')

    // padString 为空字符串
    expect(XEUtils.padStart('a', 5, '')).toEqual('a') // 空 padString 返回原串

    // padString 为数字
    expect(XEUtils.padStart('abc', 10, 1)).toEqual('1111111abc')

    // padString 为对象
    expect(XEUtils.padStart('a', 5, {})).toEqual('[obja')

    // padString 为数组
    expect(XEUtils.padStart('a', 5, [1, 2])).toEqual('1,21a')

    // 多字符 padString
    expect(XEUtils.padStart('abc', 8, 'xy')).toEqual('xyxyxabc')

    // padString 为 true/false
    expect(XEUtils.padStart('a', 8, true)).toEqual('truetrua')

    // 非字符串 str
    expect(XEUtils.padStart(123, 6)).toEqual('   123')
    expect(XEUtils.padStart(true, 6)).toEqual('  true')
    expect(XEUtils.padStart([1, 2], 6)).toEqual('   1,2')
    expect(XEUtils.padStart({}, 5)).toEqual('[object Object]')

    // 大 targetLength
    expect(XEUtils.padStart('x', 1000).length).toEqual(1000)

    expect(XEUtils.padStart('abc', 5, '_-')).toEqual('_-abc')
    expect(XEUtils.padStart('abc', 2)).toEqual('abc')
    expect(XEUtils.padStart('abc', 6, 'ab')).toEqual('abaabc')
    expect(XEUtils.padStart(123, 5, '0')).toEqual('00123')
    expect(XEUtils.padStart(null, 3)).toEqual('   ')
    expect(XEUtils.padStart('abc', 5, '')).toEqual('abc')
  })

  test('padEnd()', () => {
  // ---- 原有断言：全部保留 ----
    expect(XEUtils.padEnd()).toEqual('')
    expect(XEUtils.padEnd(null)).toEqual('')
    expect(XEUtils.padEnd(undefined)).toEqual('')
    expect(XEUtils.padEnd('')).toEqual('')
    expect(XEUtils.padEnd(0)).toEqual('0')
    expect(XEUtils.padEnd([])).toEqual('')
    expect(XEUtils.padEnd(null, 2)).toEqual('  ')
    expect(XEUtils.padEnd(null, 6)).toEqual('      ')
    expect(XEUtils.padEnd(0, 2)).toEqual('0 ')
    expect(XEUtils.padEnd('', 2)).toEqual('  ')
    expect(XEUtils.padEnd('a', 4)).toEqual('a   ')
    expect(XEUtils.padEnd('a', 6, undefined)).toEqual('a     ')
    expect(XEUtils.padEnd('a', 6, null)).toEqual('anulln')
    expect(XEUtils.padEnd('a', 6, false)).toEqual('afalse')
    expect(XEUtils.padEnd('a', 5, 'b')).toEqual('abbbb')
    expect(XEUtils.padEnd('2', 5, 0)).toEqual('20000')
    expect(XEUtils.padEnd('2', 5, '0')).toEqual('20000')

    // ---- targetLength：小数按 >> 0 截断 ----
    expect(XEUtils.padEnd('a', 4.9)).toEqual('a   ') // 4.9 >> 0 = 4
    expect(XEUtils.padEnd('a', 4.1)).toEqual('a   ') // 4.1 >> 0 = 4
    expect(XEUtils.padEnd('a', 1.9)).toEqual('a') // 1.9 >> 0 = 1

    // ---- targetLength：负数 / 0 / NaN：不填充，返回原串 ----
    expect(XEUtils.padEnd('a', -1)).toEqual('a')
    expect(XEUtils.padEnd('abc', -100)).toEqual('abc')
    expect(XEUtils.padEnd('a', 0)).toEqual('a')
    expect(XEUtils.padEnd('a', NaN)).toEqual('a') // NaN >> 0 = 0

    // ---- targetLength：字符串数字 / 布尔：隐式转数字 ----
    expect(XEUtils.padEnd('a', '5')).toEqual('a    ') // '5' >> 0 = 5
    expect(XEUtils.padEnd('a', true)).toEqual('a') // true >> 0 = 1，已够长
    expect(XEUtils.padEnd('', true)).toEqual(' ') // '' -> 1 个空格

    // ---- 已足够长 / 正好相等：原样返回 ----
    expect(XEUtils.padEnd('abc', 3)).toEqual('abc')
    expect(XEUtils.padEnd('abcdef', 3)).toEqual('abcdef')
    expect(XEUtils.padEnd('abc', 0)).toEqual('abc')

    // ---- padString：空字符串：无法填充，返回原串 ----
    expect(XEUtils.padEnd('a', 5, '')).toEqual('a')
    expect(XEUtils.padEnd('', 5, '')).toEqual('')

    // ---- padString：多字符：重复截断 ----
    expect(XEUtils.padEnd('a', 5, 'bc')).toEqual('abcbc')
    expect(XEUtils.padEnd('a', 8, 'xy')).toEqual('axyxyxyx')
    expect(XEUtils.padEnd('abc', 8, 'xy')).toEqual('abcxyxyx')
    // 多字符截断：只取到 targetLength 为止
    expect(XEUtils.padEnd('a', 4, 'xyz')).toEqual('axyz')
    expect(XEUtils.padEnd('a', 5, 'xyz')).toEqual('axyzx')

    // ---- padString：数字 / 布尔：先 '' + 转字符串 ----
    expect(XEUtils.padEnd('abc', 10, 1)).toEqual('abc1111111')
    expect(XEUtils.padEnd('a', 8, true)).toEqual('atruetru') // '' + true = 'true'
    expect(XEUtils.padEnd('a', 8, false)).toEqual('afalsefa') // '' + false = 'false'

    // ---- padString：对象 / 数组：隐式 toString ----
    expect(XEUtils.padEnd('a', 5, {})).toEqual('a[obj')
    expect(XEUtils.padEnd('a', 5, [1, 2])).toEqual('a1,21')
    expect(XEUtils.padEnd('a', 6, [1, 2])).toEqual('a1,21,')

    // ---- 非字符串 str：toValueString 先转字符串 ----
    expect(XEUtils.padEnd(123, 6)).toEqual('123   ')
    expect(XEUtils.padEnd(-1, 4)).toEqual('-1  ')
    expect(XEUtils.padEnd(NaN, 5)).toEqual('NaN  ')
    expect(XEUtils.padEnd(Infinity, 10)).toEqual('Infinity  ')
    expect(XEUtils.padEnd(true, 6)).toEqual('true  ')
    expect(XEUtils.padEnd(false, 7)).toEqual('false  ')
    expect(XEUtils.padEnd([1, 2], 6)).toEqual('1,2   ')
    expect(XEUtils.padEnd({}, 5)).toEqual('[object Object]')
    expect(XEUtils.padEnd([], 3)).toEqual('   ')
    expect(XEUtils.padEnd(/a/, 6)).toEqual('/a/   ')

    // ---- targetLength 较大：不爆栈 ----
    expect(XEUtils.padEnd('x', 1000).length).toEqual(1000)
    expect(XEUtils.padEnd('x', 1000)).toEqual('x' + ' '.repeat(999))

    if (typeof Symbol !== 'undefined') {
      expect(() => XEUtils.padEnd('a', 5, Symbol('x'))).toThrow(TypeError)
    }

    expect(XEUtils.padEnd('abc', 5, '_-')).toEqual('abc_-')
    expect(XEUtils.padEnd('abc', 2)).toEqual('abc')
    expect(XEUtils.padEnd('abc', 6, 'ab')).toEqual('abcaba')
    expect(XEUtils.padEnd(123, 5, '0')).toEqual('12300')
    expect(XEUtils.padEnd(null, 3)).toEqual('   ')
    expect(XEUtils.padEnd('abc', 5, '')).toEqual('abc')
  })

  test('startsWith()', () => {
  // ---- 参数不足 / falsy：val 缺省为 String(undefined)='undefined'，不会匹配 ----
    expect(XEUtils.startsWith()).toEqual(false)
    expect(XEUtils.startsWith(0)).toEqual(false)
    expect(XEUtils.startsWith(-1)).toEqual(false)
    expect(XEUtils.startsWith(null)).toEqual(false)
    expect(XEUtils.startsWith(undefined)).toEqual(false)
    expect(XEUtils.startsWith('')).toEqual(false)
    expect(XEUtils.startsWith('abc')).toEqual(false)

    // ---- val 为 null / undefined / 数字 / 不在开头 ----
    expect(XEUtils.startsWith('abc', null)).toEqual(false) // search='null'
    expect(XEUtils.startsWith('abc', undefined)).toEqual(false) // search='undefined'
    expect(XEUtils.startsWith('abc', -1)).toEqual(false) // search='-1'
    expect(XEUtils.startsWith('abc', 'b')).toEqual(false)
    expect(XEUtils.startsWith('abc', 'z')).toEqual(false)
    expect(XEUtils.startsWith('abc', 'abcd')).toEqual(false)

    // ---- 基本命中 ----
    expect(XEUtils.startsWith('abc', 'a')).toEqual(true)
    expect(XEUtils.startsWith('a', 'a')).toEqual(true)
    expect(XEUtils.startsWith('abc', 'abc')).toEqual(true)

    // ---- 多字符 val：substring + === 天然支持 ----
    expect(XEUtils.startsWith('abc', 'ab')).toEqual(true)
    expect(XEUtils.startsWith('abc', 'abc')).toEqual(true)
    expect(XEUtils.startsWith('abc', 'bc')).toEqual(false)
    expect(XEUtils.startsWith('hello world', 'hello')).toEqual(true)
    expect(XEUtils.startsWith('hello world', 'world')).toEqual(false)

    // ---- 空字符串 val：任何字符串都以空串开头 ----
    expect(XEUtils.startsWith('abc', '')).toEqual(true)
    expect(XEUtils.startsWith('', '')).toEqual(true)
    expect(XEUtils.startsWith('', 'a')).toEqual(false)

    // ---- startIndex 分支 ----
    expect(XEUtils.startsWith('abc', 'a', 0)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'b', 1)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'b', 2)).toEqual(false)
    expect(XEUtils.startsWith('abc', 'c', 2)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'a', 1)).toEqual(false)
    expect(XEUtils.startsWith('abc', 'bc', 1)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'abc', 1)).toEqual(false)

    // ---- startIndex 正数越界：clamp 到 length，截取空串 ----
    expect(XEUtils.startsWith('abc', 'a', 100)).toEqual(false)
    expect(XEUtils.startsWith('abc', '', 100)).toEqual(true) // ''.startsWith('') === true

    // ---- startIndex 为 null / undefined：视为 0 ----
    expect(XEUtils.startsWith('abc', 'a', null)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'a', undefined)).toEqual(true)

    expect(XEUtils.startsWith('abc', 'a', -1)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'ab', -1)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'c', -1)).toEqual(false)
    expect(XEUtils.startsWith('abc', '', -1)).toEqual(true)

    // ---- 数字 / 非字符串输入：toValueString / String 隐式转字符串 ----
    expect(XEUtils.startsWith(0, 0)).toEqual(true) // '0'.startsWith('0')
    expect(XEUtils.startsWith(123, 1)).toEqual(true) // '123'.startsWith('1')
    expect(XEUtils.startsWith(123, '12')).toEqual(true)
    expect(XEUtils.startsWith(123, 23)).toEqual(false)
    expect(XEUtils.startsWith(123, '23')).toEqual(false)
    expect(XEUtils.startsWith(-1, '-')).toEqual(true) // '-1'.startsWith('-')

    // ---- 大小写敏感 ----
    expect(XEUtils.startsWith('abc', 'A')).toEqual(false)
    expect(XEUtils.startsWith('ABC', 'A')).toEqual(true)
    expect(XEUtils.startsWith('ABC', 'a')).toEqual(false)

    // ---- Symbol val：新实现 String(val) 不抛错，返回 false ----
    if (typeof Symbol !== 'undefined') {
      expect(XEUtils.startsWith('abc', Symbol('x'))).toEqual(false)
    }

    expect(XEUtils.startsWith(null, 'a')).toEqual(false)
    expect(XEUtils.startsWith(null, '')).toEqual(true)
    expect(XEUtils.startsWith(123, '1')).toEqual(true)
    expect(XEUtils.startsWith('abc', 'b', 1.9)).toEqual(true)
    expect(XEUtils.startsWith('abc', 'c', 3)).toEqual(false)
    expect(XEUtils.startsWith('abc', '', 3)).toEqual(true)
  })

  test('endsWith()', () => {
  // ---- 参数不足 / falsy ----
    expect(XEUtils.endsWith()).toEqual(false)
    expect(XEUtils.endsWith(0)).toEqual(false)
    expect(XEUtils.endsWith(-1)).toEqual(false)
    expect(XEUtils.endsWith(null)).toEqual(false)
    expect(XEUtils.endsWith(undefined)).toEqual(false)
    expect(XEUtils.endsWith('')).toEqual(false)
    expect(XEUtils.endsWith('abc')).toEqual(false)

    // ---- val 为 null / undefined / 不在末尾 ----
    expect(XEUtils.endsWith('abc', null)).toEqual(false)
    expect(XEUtils.endsWith('abc', undefined)).toEqual(false)
    expect(XEUtils.endsWith('abc', -1)).toEqual(false)
    expect(XEUtils.endsWith('abc', 'a')).toEqual(false)
    expect(XEUtils.endsWith('abc', 'z')).toEqual(false)
    expect(XEUtils.endsWith('abc', 'abcd')).toEqual(false)

    // ---- startIndex 分支 ----
    expect(XEUtils.endsWith('abc', 'c', 2)).toEqual(false)
    expect(XEUtils.endsWith('abc', 'b', 2)).toEqual(true)
    expect(XEUtils.endsWith('abc', 'a', 1)).toEqual(true)
    expect(XEUtils.endsWith('abc', 'b', 1)).toEqual(false)
    expect(XEUtils.endsWith('abc', 'c', 3)).toEqual(true)
    expect(XEUtils.endsWith('abc', 'c', 0)).toEqual(false)

    // ---- 基本命中 ----
    expect(XEUtils.endsWith('abc', 'c')).toEqual(true)
    expect(XEUtils.endsWith('a', 'a')).toEqual(true)
    expect(XEUtils.endsWith('abc', 'abc')).toEqual(true)

    // ---- 多字符 val（原实现必错的场景） ----
    expect(XEUtils.endsWith('abc', 'bc')).toEqual(true)
    expect(XEUtils.endsWith('abc', 'abc')).toEqual(true)
    expect(XEUtils.endsWith('abc', 'ab')).toEqual(false)
    expect(XEUtils.endsWith('hello world', 'world')).toEqual(true)
    expect(XEUtils.endsWith('hello world', 'World')).toEqual(false)

    // ---- 重复字符：val 只在末尾出现 / 前面也出现 ----
    expect(XEUtils.endsWith('abcc', 'c')).toEqual(true)
    expect(XEUtils.endsWith('abcabc', 'abc')).toEqual(true)
    expect(XEUtils.endsWith('aaa', 'a')).toEqual(true)
    expect(XEUtils.endsWith('aaa', 'aa')).toEqual(true)
    expect(XEUtils.endsWith('aaa', 'aaa')).toEqual(true)
    expect(XEUtils.endsWith('aaa', 'aaaa')).toEqual(false)

    // ---- 空字符串 val：任何字符串都以空串结尾 ----
    expect(XEUtils.endsWith('abc', '')).toEqual(true)
    expect(XEUtils.endsWith('', '')).toEqual(true)
    expect(XEUtils.endsWith('', 'a')).toEqual(false)
    expect(XEUtils.endsWith('abc', '', 0)).toEqual(true)
    expect(XEUtils.endsWith('abc', '', 2)).toEqual(true)

    expect(XEUtils.endsWith('abc', 'c', 100)).toEqual(true)
    expect(XEUtils.endsWith('abc', 'bc', 100)).toEqual(true)
    expect(XEUtils.endsWith('abc', 'abc', 100)).toEqual(true)
    expect(XEUtils.endsWith('abc', 'c', -1)).toEqual(false)
    expect(XEUtils.endsWith('abc', 'bc', -1)).toEqual(false)

    // ---- 数字 / 非字符串输入：toValueString 隐式转字符串 ----
    expect(XEUtils.endsWith(0, 0)).toEqual(true) // '0'.endsWith('0')
    expect(XEUtils.endsWith(123, 3)).toEqual(true) // '123'.endsWith('3')
    expect(XEUtils.endsWith(123, '3')).toEqual(true)
    expect(XEUtils.endsWith(123, 23)).toEqual(true) // 多字符数字
    expect(XEUtils.endsWith(123, '23')).toEqual(true)
    expect(XEUtils.endsWith(123, 2)).toEqual(false) // '123' 末尾是 '3'
    expect(XEUtils.endsWith(123, 13)).toEqual(false)

    // ---- 大小写敏感 ----
    expect(XEUtils.endsWith('abc', 'C')).toEqual(false)
    expect(XEUtils.endsWith('ABC', 'C')).toEqual(true)
    expect(XEUtils.endsWith('ABC', 'c')).toEqual(false)

    expect(XEUtils.endsWith(null, 'a')).toEqual(false)
    expect(XEUtils.endsWith(123, '1')).toEqual(false)
    expect(XEUtils.endsWith(123, '3')).toEqual(true)
    expect(XEUtils.endsWith('abc', 'b', 2.9)).toEqual(true)
    expect(XEUtils.endsWith('abc', '', null)).toEqual(true)
  })

  test('template()', () => {
    // ---- falsy / 非字符串模板 ----
    expect(XEUtils.template()).toEqual('')
    expect(XEUtils.template(null)).toEqual('')
    expect(XEUtils.template(undefined)).toEqual('')
    expect(XEUtils.template(0)).toEqual('0')
    expect(XEUtils.template(-1)).toEqual('-1')
    expect(XEUtils.template(123)).toEqual('123')
    expect(XEUtils.template(/\d/)).toEqual('/\\d/')
    expect(XEUtils.template({})).toEqual('[object Object]')
    expect(XEUtils.template(function () {})).toEqual('function () {}')
    expect(XEUtils.template([])).toEqual('')
    expect(XEUtils.template('0')).toEqual('0')
    expect(XEUtils.template('[0]')).toEqual('[0]')

    // ---- 无 args 或缺 key：单大括号不匹配（模板是 {{}}），输出原样或 undefined ----
    expect(XEUtils.template('{{0}}')).toEqual('undefined')
    expect(XEUtils.template('name')).toEqual('name')
    expect(XEUtils.template('{name')).toEqual('{name')
    expect(XEUtils.template('name}name}')).toEqual('name}name}')
    // 单大括号不被 {{}} 匹配，原样保留
    expect(XEUtils.template('{name}{name}')).toEqual('{name}{name}')

    // ---- 缺 args ----
    expect(XEUtils.template('{{name}}')).toEqual('undefined')
    expect(XEUtils.template('{{name}}', null)).toEqual('undefined')
    expect(XEUtils.template('{{name}}', undefined)).toEqual('undefined')
    expect(XEUtils.template('{{name}}', '')).toEqual('undefined')
    expect(XEUtils.template('{{name}}', -1)).toEqual('undefined')
    expect(XEUtils.template('{{name}}', 0)).toEqual('undefined')
    expect(XEUtils.template('{{name}}', [])).toEqual('undefined')
    expect(XEUtils.template('{{name}}', {})).toEqual('undefined')

    // ---- 数组索引 ----
    expect(XEUtils.template('{{0}}', [null])).toEqual('null')
    expect(XEUtils.template('{{{0}}}', [null])).toEqual('{null}')
    expect(XEUtils.template('{{0}}-{{1}}', [])).toEqual('undefined-undefined')
    expect(XEUtils.template('{{0}}-{{1}}', [11, '22'])).toEqual('11-22')

    // ---- key 去空白 ----
    expect(XEUtils.template('{{  }}', { name: 'test1' })).toEqual('undefined')
    expect(XEUtils.template('{{ }}')).toEqual('undefined')
    expect(XEUtils.template('{{name }}', { name: 'test1' })).toEqual('test1')
    expect(XEUtils.template('{{ name}}', { name: 'test1' })).toEqual('test1')
    expect(XEUtils.template('{{ name }}', { name: 'test1' })).toEqual('test1')

    // ---- 大括号转义 ----
    expect(XEUtils.template('{{}}', { name: 'test1' })).toEqual('{{}}')
    expect(XEUtils.template('{{{{name}}}}', { name: 'test1' })).toEqual('{{test1}}')
    expect(XEUtils.template('{{ name }}{{{ name }}}{{ name }}', { name: 'test1' })).toEqual('test1{test1}test1')
    expect(XEUtils.template('{{ 0 }}{{{ 2 }}}{{ 3 }}', [null, 11, 22, 33, 44])).toEqual('null{22}33')

    // ---- 多个不同占位符 ----
    expect(XEUtils.template('{{name}}-{{age}}', { name: 'test1', age: 26 })).toEqual('test1-26')
    expect(XEUtils.template('{{name}}-{{age}}', [])).toEqual('undefined-undefined')
    expect(XEUtils.template('{{name}} to {{{age}}}12{3} {{{{sex}}}}', { name: 'test1', age: 26, sex: '男' })).toEqual('test1 to {26}12{3} {{男}}')

    // ⭐ ---- 共享正则复用：连续调用结果一致，不因 lastIndex 残留错乱 ----
    expect(XEUtils.template('{{a}}-{{b}}', { a: 1, b: 2 })).toEqual('1-2')
    expect(XEUtils.template('{{a}}-{{b}}', { a: 3, b: 4 })).toEqual('3-4')
    expect(XEUtils.template('{{a}}-{{b}}', { a: 5, b: 6 })).toEqual('5-6')
    expect(XEUtils.template('{{a}}', { a: 'x' })).toEqual('x')
    expect(XEUtils.template('{{a}}', { a: 'x' })).toEqual('x')

    // ---- 数字 key：对象数字键 ----
    expect(XEUtils.template('{{0}}', { 0: 'x' })).toEqual('x')
    expect(XEUtils.template('{{1}}', { 0: 'x', 1: 'y' })).toEqual('y')

    // ---- 数组 length 是自有属性 ----
    expect(XEUtils.template('{{length}}', [1, 2, 3])).toEqual('3')
    expect(XEUtils.template('{{length}}', [])).toEqual('0')

    // ---- 值本身特殊值 ----
    expect(XEUtils.template('{{a}}', { a: null })).toEqual('null')
    expect(XEUtils.template('{{a}}', { a: undefined })).toEqual('undefined')
    expect(XEUtils.template('{{a}}', { a: NaN })).toEqual('NaN')
    expect(XEUtils.template('{{a}}', { a: false })).toEqual('false')
    expect(XEUtils.template('{{a}}', { a: true })).toEqual('true')
    expect(XEUtils.template('{{a}}', { a: Infinity })).toEqual('Infinity')
    expect(XEUtils.template('{{a}}', { a: { b: 1 } })).toEqual('[object Object]')
    expect(XEUtils.template('{{a}}', { a: [1, 2] })).toEqual('1,2')

    // ---- 字面 key 优先于路径解析 ----
    expect(XEUtils.template('{{a.b}}', { 'a.b': 1, a: { b: 2 } })).toEqual('1')

    // ---- 嵌套路径：'.' 与 '[]' 由 get 解析 ----
    expect(XEUtils.template('{{a.b}}', { a: { b: 10 } })).toEqual('10')
    expect(XEUtils.template('{{a.b.c}}', { a: { b: { c: 30 } } })).toEqual('30')
    expect(XEUtils.template('{{list[0]}}', { list: [10, 20] })).toEqual('10')
    expect(XEUtils.template('{{list[1]}}', { list: [10, 20] })).toEqual('20')
    expect(XEUtils.template('{{list[1].name}}', { list: [{ name: 'a' }, { name: 'b' }] })).toEqual('b')
    expect(XEUtils.template('{{a.b.c}}', { a: { b: {} } })).toEqual('undefined')
    expect(XEUtils.template('{{list[5]}}', { list: [1, 2] })).toEqual('undefined')

    // ---- 特殊替换符：走函数回调，$& / $1 不应被特殊处理 ----
    expect(XEUtils.template('$&{{a}}', { a: 1 })).toEqual('$&1')
    expect(XEUtils.template('$1{{a}}', { a: 1 })).toEqual('$11')
    expect(XEUtils.template('{{a}}$&', { a: 1 })).toEqual('1$&')

    // ---- 控制字符空白：\t / \n 属于 \s ----
    expect(XEUtils.template('{{\ta\t}}', { a: 1 })).toEqual('1')
    expect(XEUtils.template('{{\na\n}}', { a: 1 })).toEqual('1')

    // ---- 同一模板多次占位符 ----
    expect(XEUtils.template('{{a}}{{a}}{{a}}', { a: 1 })).toEqual('111')
    expect(XEUtils.template('{{a}}-{{a}}-{{a}}', { a: 1 })).toEqual('1-1-1')

    // ⭐ ---- 自定义 options.tmplRE：覆盖默认 {{}} 规则 ----
    // 传单大括号正则，行为与 toFormatString 一致
    var singleBraceRE = /\{([.\w[\]\s]+)\}/g
    expect(XEUtils.template('{a}-{b}', { a: 1, b: 2 }, { tmplRE: singleBraceRE })).toEqual('1-2')
    // 此时双大括号不再被识别为占位符，原样保留
    expect(XEUtils.template('{{a}}', { a: 1 }, { tmplRE: singleBraceRE })).toEqual('{1}')
    // 自定义正则连续调用，同样不应有 lastIndex 残留
    expect(XEUtils.template('{a}', { a: 1 }, { tmplRE: singleBraceRE })).toEqual('1')
    expect(XEUtils.template('{a}', { a: 2 }, { tmplRE: singleBraceRE })).toEqual('2')
    // options 为空对象时回退到默认 {{}}
    expect(XEUtils.template('{{a}}', { a: 1 }, {})).toEqual('1')
    // options.tmplRE 为 null/undefined 时回退到默认 {{}}
    expect(XEUtils.template('{{a}}', { a: 1 }, { tmplRE: null })).toEqual('1')
    expect(XEUtils.template('{{a}}', { a: 1 }, { tmplRE: undefined })).toEqual('1')

    expect(XEUtils.template('{{a}}', { a: '' })).toEqual('')
    expect(XEUtils.template('{{a}}', { a: 0 })).toEqual('0')
    expect(XEUtils.template('{{a}}', { a: -0 })).toEqual('0')
  })

  test('toFormatString()', () => {
    // ---- falsy / 非字符串模板：toValueString 后按空串或原值处理 ----
    expect(XEUtils.toFormatString()).toEqual('')
    expect(XEUtils.toFormatString(null)).toEqual('')
    expect(XEUtils.toFormatString(undefined)).toEqual('')
    expect(XEUtils.toFormatString(0)).toEqual('0')
    expect(XEUtils.toFormatString(-1)).toEqual('-1')
    expect(XEUtils.toFormatString(123)).toEqual('123')
    expect(XEUtils.toFormatString(/\d/)).toEqual('/\\d/')
    expect(XEUtils.toFormatString({})).toEqual('[object Object]')
    expect(XEUtils.toFormatString([])).toEqual('')
    expect(XEUtils.toFormatString('0')).toEqual('0')
    expect(XEUtils.toFormatString('[0]')).toEqual('[0]')
    expect(XEUtils.toFormatString('{{0}}')).toEqual('{undefined}')
    expect(XEUtils.toFormatString('name')).toEqual('name')
    expect(XEUtils.toFormatString('{name')).toEqual('{name')
    expect(XEUtils.toFormatString('name}name}')).toEqual('name}name}')

    // ---- 无 args 或缺 key：输出字面量 'undefined' ----
    expect(XEUtils.toFormatString('{name}{name}')).toEqual('undefinedundefined')
    expect(XEUtils.toFormatString('{name}')).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', null)).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', undefined)).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', '')).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', -1)).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', 0)).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', [])).toEqual('undefined')
    expect(XEUtils.toFormatString('{name}', {})).toEqual('undefined')

    // ---- 数组索引 ----
    expect(XEUtils.toFormatString('{0}', [null])).toEqual('null')
    expect(XEUtils.toFormatString('{{0}}', [null])).toEqual('{null}')
    expect(XEUtils.toFormatString('{0}-{1}', [11, '22'])).toEqual('11-22')
    expect(XEUtils.toFormatString('{0}-{1}', [])).toEqual('undefined-undefined')

    // ---- key 去空白 ----
    expect(XEUtils.toFormatString('{  }', { name: 'test1' })).toEqual('undefined')
    expect(XEUtils.toFormatString('{{ }}')).toEqual('{undefined}')
    expect(XEUtils.toFormatString('{name }', { name: 'test1' })).toEqual('test1')
    expect(XEUtils.toFormatString('{ name}', { name: 'test1' })).toEqual('test1')
    expect(XEUtils.toFormatString('{ name }', { name: 'test1' })).toEqual('test1')

    // ---- 大括号转义：单大括号被模板匹配、双大括号保留外层 ----
    expect(XEUtils.toFormatString('{}', { name: 'test1' })).toEqual('{}')
    expect(XEUtils.toFormatString('{{{name}}}', { name: 'test1' })).toEqual('{{test1}}')
    expect(XEUtils.toFormatString('{ name }{{ name }}{ name }', { name: 'test1' })).toEqual('test1{test1}test1')
    expect(XEUtils.toFormatString('{ 0 }{{ 2 }}{ 3 }', [null, 11, 22, 33, 44])).toEqual('null{22}33')

    // ---- 多个不同占位符 ----
    expect(XEUtils.toFormatString('{name}-{age}', { name: 'test1', age: 26 })).toEqual('test1-26')
    expect(XEUtils.toFormatString('{name}-{age}', [])).toEqual('undefined-undefined')
    expect(XEUtils.toFormatString('{name} to {{age}}12{3} {{{sex}}}', { name: 'test1', age: 26, sex: '男', 3: 'xx' })).toEqual('test1 to {26}12xx {{男}}')

    // ---- 共享正则复用：连续调用结果一致，不因 lastIndex 残留错乱 ----
    expect(XEUtils.toFormatString('{a}-{b}', { a: 1, b: 2 })).toEqual('1-2')
    expect(XEUtils.toFormatString('{a}-{b}', { a: 3, b: 4 })).toEqual('3-4')
    expect(XEUtils.toFormatString('{a}-{b}', { a: 5, b: 6 })).toEqual('5-6')
    expect(XEUtils.toFormatString('{a}', { a: 'x' })).toEqual('x')
    expect(XEUtils.toFormatString('{a}', { a: 'x' })).toEqual('x')

    // ---- 数字 key：对象数字键与数组索引 ----
    expect(XEUtils.toFormatString('{0}', { 0: 'x' })).toEqual('x')
    expect(XEUtils.toFormatString('{1}', { 0: 'x', 1: 'y' })).toEqual('y')

    // ---- 数组 length 是自有属性，可被取到 ----
    expect(XEUtils.toFormatString('{length}', [1, 2, 3])).toEqual('3')
    expect(XEUtils.toFormatString('{length}', [])).toEqual('0')

    // ---- 值本身为 null / undefined / NaN / boolean / 对象 / 数组 ----
    expect(XEUtils.toFormatString('{a}', { a: null })).toEqual('null')
    expect(XEUtils.toFormatString('{a}', { a: undefined })).toEqual('undefined')
    expect(XEUtils.toFormatString('{a}', { a: NaN })).toEqual('NaN')
    expect(XEUtils.toFormatString('{a}', { a: false })).toEqual('false')
    expect(XEUtils.toFormatString('{a}', { a: true })).toEqual('true')
    expect(XEUtils.toFormatString('{a}', { a: Infinity })).toEqual('Infinity')
    expect(XEUtils.toFormatString('{a}', { a: { b: 1 } })).toEqual('[object Object]')
    expect(XEUtils.toFormatString('{a}', { a: [1, 2] })).toEqual('1,2')

    // ---- 直接 key 优先于路径解析 ----
    // get 先 obj[property]，命中即返回；'a.b' 作为字面 key 优先
    expect(XEUtils.toFormatString('{a.b}', { 'a.b': 1, a: { b: 2 } })).toEqual('1')

    // ---- 嵌套路径：'.' 与 '[]' 由 get 解析 ----
    expect(XEUtils.toFormatString('{a.b}', { a: { b: 10 } })).toEqual('10')
    expect(XEUtils.toFormatString('{a.b.c}', { a: { b: { c: 30 } } })).toEqual('30')
    expect(XEUtils.toFormatString('{list[0]}', { list: [10, 20] })).toEqual('10')
    expect(XEUtils.toFormatString('{list[1]}', { list: [10, 20] })).toEqual('20')
    expect(XEUtils.toFormatString('{list[1].name}', { list: [{ name: 'a' }, { name: 'b' }] })).toEqual('b')
    expect(XEUtils.toFormatString('{a.b.c}', { a: { b: {} } })).toEqual('undefined')
    expect(XEUtils.toFormatString('{list[5]}', { list: [1, 2] })).toEqual('undefined')

    // ---- 模板中的特殊替换符：走函数回调，$& / $1 不应被特殊处理 ----
    expect(XEUtils.toFormatString('$&{a}', { a: 1 })).toEqual('$&1')
    expect(XEUtils.toFormatString('$1{a}', { a: 1 })).toEqual('$11')
    expect(XEUtils.toFormatString('{a}$&', { a: 1 })).toEqual('1$&')

    // ---- 控制字符空白：\t / \n 属于 \s，trim 后正常匹配 ----
    expect(XEUtils.toFormatString('{\ta\t}', { a: 1 })).toEqual('1')
    expect(XEUtils.toFormatString('{\na\n}', { a: 1 })).toEqual('1')

    // ---- 同一模板多次占位符 ----
    expect(XEUtils.toFormatString('{a}{a}{a}', { a: 1 })).toEqual('111')
    expect(XEUtils.toFormatString('{a}-{a}-{a}', { a: 1 })).toEqual('1-1-1')

    expect(XEUtils.toFormatString('{a}', { a: '' })).toEqual('')
    expect(XEUtils.toFormatString('{a}', { a: -0 })).toEqual('0')
    expect(XEUtils.toFormatString('{a.b}', {})).toEqual('undefined')
  })
})

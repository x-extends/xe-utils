const XEUtils = require('../src')

describe('location functions', () => {
  test('serialize()', () => {
    expect(
      XEUtils.serialize()
    ).toEqual('')
    expect(
      XEUtils.serialize(null)
    ).toEqual('')
    expect(
      XEUtils.serialize(undefined)
    ).toEqual('')
    expect(
      XEUtils.serialize({})
    ).toEqual('')
    expect(
      XEUtils.serialize([])
    ).toEqual('')
    expect(
      XEUtils.serialize(-1)
    ).toEqual('')
    expect(
      XEUtils.serialize({ id: 123, name: 'test1' })
    ).toEqual('id=123&name=test1')
    expect(
      XEUtils.serialize({ id: 123, name: -1 })
    ).toEqual('id=123&name=-1')
    expect(
      XEUtils.serialize({ id: 123, name: 0 })
    ).toEqual('id=123&name=0')
    expect(
      XEUtils.serialize({ id: 123, name: false })
    ).toEqual('id=123&name=false')
    expect(
      XEUtils.serialize({ id: 123, name: null })
    ).toEqual('id=123&name=')
    expect(
      XEUtils.serialize({ id: 123, name: undefined })
    ).toEqual('id=123')
    expect(
      XEUtils.serialize({ list: [11, 22] })
    ).toEqual('list%5B%5D=11&list%5B%5D=22')
    expect(
      XEUtils.serialize({ list: [{ id: 11, name: 't1' }, { id: 44, name: 't2' }] })
    ).toEqual('list%5B0%5D%5Bid%5D=11&list%5B0%5D%5Bname%5D=t1&list%5B1%5D%5Bid%5D=44&list%5B1%5D%5Bname%5D=t2')

    // ========== 边界补充 ==========
    // 空格编码为 +（键和值都会被替换）
    expect(XEUtils.serialize({ 'a b': 'c d' })).toEqual('a+b=c+d')
    // 特殊字符编码
    expect(XEUtils.serialize({ name: 'a&b=c' })).toEqual('name=a%26b%3Dc')
    expect(XEUtils.serialize({ name: 'a/b?c#d' })).toEqual('name=a%2Fb%3Fc%23d')
    // 中文编码
    expect(XEUtils.serialize({ 中文: '值' })).toEqual('%E4%B8%AD%E6%96%87=%E5%80%BC')
    // 空字符串值
    expect(XEUtils.serialize({ name: '' })).toEqual('name=')
    // 布尔 true
    expect(XEUtils.serialize({ flag: true })).toEqual('flag=true')
    // 嵌套对象
    expect(XEUtils.serialize({ user: { id: 1, name: 't' } })).toEqual('user%5Bid%5D=1&user%5Bname%5D=t')
    // 嵌套数组
    expect(XEUtils.serialize({ list: [[1, 2]] })).toEqual('list%5B0%5D%5B%5D=1&list%5B0%5D%5B%5D=2')
    // 数组中的 null 序列化为空值
    expect(XEUtils.serialize({ list: [null] })).toEqual('list%5B%5D=')
    // 空数组/空对象值不产生任何参数
    expect(XEUtils.serialize({ list: [], obj: {} })).toEqual('')
    // 数组入参按索引作为键
    expect(XEUtils.serialize([11, 22])).toEqual('0=11&1=22')
  })

  test('unserialize()', () => {
    expect(
      XEUtils.unserialize()
    ).toEqual({})
    expect(
      XEUtils.unserialize({})
    ).toEqual({})
    expect(
      XEUtils.unserialize([])
    ).toEqual({})
    expect(
      XEUtils.unserialize(null)
    ).toEqual({})
    expect(
      XEUtils.unserialize(undefined)
    ).toEqual({})
    expect(
      XEUtils.unserialize(0)
    ).toEqual({})
    expect(
      XEUtils.unserialize(-1)
    ).toEqual({})
    expect(
      XEUtils.unserialize('id=123&name=test1')
    ).toEqual({ id: '123', name: 'test1' })
    expect(
      XEUtils.unserialize('id=123&name=false')
    ).toEqual({ id: '123', name: 'false' })
    expect(
      XEUtils.unserialize('id=123&name=0')
    ).toEqual({ id: '123', name: '0' })
    expect(
      XEUtils.unserialize('id=123&name=null')
    ).toEqual({ id: '123', name: 'null' })
    expect(
      XEUtils.unserialize('id=123&name=')
    ).toEqual({ id: '123', name: '' })

    // ========== 边界补充 ==========
    expect(XEUtils.unserialize('')).toEqual({})
    // 重复键后者覆盖前者
    expect(XEUtils.unserialize('a=1&a=2')).toEqual({ a: '2' })
    // 无 = 的片段值为空串
    expect(XEUtils.unserialize('a')).toEqual({ a: '' })
    // 多个 = 属于无效格式，忽略后续 =2
    expect(XEUtils.unserialize('a=1=2')).toEqual({ a: '1' })
    // %20 解码为空格
    expect(XEUtils.unserialize('name=a%20b')).toEqual({ name: 'a b' })
    // + 解码为空格（与 serialize 对称）
    expect(XEUtils.unserialize('name=a+b')).toEqual({ name: 'a b' })
    // 编码的 + 不会被误解码为空格
    expect(XEUtils.unserialize('name=a%2Bb')).toEqual({ name: 'a+b' })
    // 中文解码
    expect(XEUtils.unserialize('%E4%B8%AD%E6%96%87=%E5%80%BC')).toEqual({ 中文: '值' })
    // 数组参数不会还原为数组，键保留字面量且后者覆盖
    expect(XEUtils.unserialize('list%5B%5D=11&list%5B%5D=22')).toEqual({ 'list[]': '22' })
    // 连续 & 产生空键
    expect(XEUtils.unserialize('&&')).toEqual({ '': '' })
    // 非法编码抛 URIError
    expect(() => XEUtils.unserialize('a=%')).toThrow(URIError)
  })

  test('parseUrl()', () => {
    expect(
      XEUtils.parseUrl('http://xuliangzhan.com')
    ).toEqual({
      hash: '',
      hashKey: '',
      hashQuery: {},
      host: 'xuliangzhan.com',
      hostname: 'xuliangzhan.com',
      href: 'http://xuliangzhan.com',
      origin: 'http://xuliangzhan.com',
      path: '/',
      pathname: '/',
      port: '',
      protocol: 'http:',
      search: '',
      searchQuery: {}
    })
    expect(
      XEUtils.parseUrl('http://127.0.0.1/demo')
    ).toEqual({
      hash: '',
      hashKey: '',
      hashQuery: {},
      host: '127.0.0.1',
      hostname: '127.0.0.1',
      href: 'http://127.0.0.1/demo',
      origin: 'http://127.0.0.1',
      path: '/demo',
      pathname: '/demo',
      port: '',
      protocol: 'http:',
      search: '',
      searchQuery: {}
    })
    expect(
      XEUtils.parseUrl('http://localhost:8080/demo?id=123')
    ).toEqual({
      hash: '',
      hashKey: '',
      hashQuery: {},
      host: 'localhost:8080',
      hostname: 'localhost',
      href: 'http://localhost:8080/demo?id=123',
      origin: 'http://localhost:8080',
      path: '/demo?id=123',
      pathname: '/demo',
      port: '8080',
      protocol: 'http:',
      search: '?id=123',
      searchQuery: {
        id: '123'
      }
    })
    expect(
      XEUtils.parseUrl('http://localhost:8080/demo/#/home?id=123')
    ).toEqual({
      hash: '#/home?id=123',
      hashKey: '/home',
      hashQuery: {
        id: '123'
      },
      host: 'localhost:8080',
      hostname: 'localhost',
      href: 'http://localhost:8080/demo/#/home?id=123',
      origin: 'http://localhost:8080',
      path: '/demo/',
      pathname: '/demo/',
      port: '8080',
      protocol: 'http:',
      search: '',
      searchQuery: {}
    })
    expect(
      XEUtils.parseUrl('http://www.xuliangzhan.com:8080/demo/?v=1#/home?id=123')
    ).toEqual({
      hash: '#/home?id=123',
      hashKey: '/home',
      hashQuery: {
        id: '123'
      },
      host: 'www.xuliangzhan.com:8080',
      hostname: 'www.xuliangzhan.com',
      href: 'http://www.xuliangzhan.com:8080/demo/?v=1#/home?id=123',
      origin: 'http://www.xuliangzhan.com:8080',
      path: '/demo/?v=1',
      pathname: '/demo/',
      port: '8080',
      protocol: 'http:',
      search: '?v=1',
      searchQuery: {
        v: '1'
      }
    })

    // ========== 边界补充 ==========
    // 空串：node 环境下无 location，path 兜底为 /
    expect(XEUtils.parseUrl('')).toEqual({
      href: '',
      hash: '',
      host: '',
      hostname: '',
      protocol: '',
      port: '',
      search: '',
      path: '/',
      pathname: '/',
      origin: '//',
      hashKey: '',
      hashQuery: {},
      searchQuery: {}
    })
    // 相对路径：node 环境下 origin 兜底为空
    expect(XEUtils.parseUrl('/demo?id=1')).toEqual({
      href: '/demo?id=1',
      hash: '',
      host: '',
      hostname: '',
      protocol: '',
      port: '',
      search: '?id=1',
      path: '/demo?id=1',
      pathname: '/demo',
      origin: '//',
      hashKey: '',
      hashQuery: {},
      searchQuery: { id: '1' }
    })
    // 无查询的 hash
    expect(XEUtils.parseUrl('http://a.com/#home')).toEqual({
      href: 'http://a.com/#home',
      hash: '#home',
      host: 'a.com',
      hostname: 'a.com',
      protocol: 'http:',
      port: '',
      search: '',
      path: '/',
      pathname: '/',
      origin: 'http://a.com',
      hashKey: 'home',
      hashQuery: {},
      searchQuery: {}
    })
    // 只有 ? 没有查询内容
    expect(XEUtils.parseUrl('http://a.com/?').search).toEqual('')
    expect(XEUtils.parseUrl('http://a.com/?').searchQuery).toEqual({})
    // 只有 # 没有 hash 内容
    expect(XEUtils.parseUrl('http://a.com/#').hash).toEqual('')
    // 查询参数编码：%20 与 + 均解码为空格
    expect(XEUtils.parseUrl('http://a.com/?name=a%20b&x=a+b').searchQuery).toEqual({ name: 'a b', x: 'a b' })
    // 多参数与 hash 查询并存
    const parsed = XEUtils.parseUrl('http://a.com/p?a=1&b=2#/h?c=3')
    expect(parsed.searchQuery).toEqual({ a: '1', b: '2' })
    expect(parsed.hashQuery).toEqual({ c: '3' })
    expect(parsed.hashKey).toEqual('/h')
    expect(parsed.pathname).toEqual('/p')
  })

  test('getBaseURL() node 环境', () => {
    // 无 location 时返回空串
    expect(XEUtils.getBaseURL()).toEqual('')
  })

  test('locat() node 环境', () => {
    // 无 location 时返回空对象
    expect(XEUtils.locat()).toEqual({})
  })

  test('browse() node 环境', () => {
    expect(XEUtils.browse()).toEqual({
      isNode: true,
      isMobile: false,
      isPC: false,
      isDoc: false
    })
  })

  test('cookie() node 环境', () => {
    // 无 document 时所有读写均返回 false，不抛错
    expect(XEUtils.cookie()).toEqual(false)
    expect(XEUtils.cookie('a')).toEqual(false)
    expect(XEUtils.cookie('a', 1)).toEqual(false)
    expect(XEUtils.cookie([{ name: 'a', value: 1 }])).toEqual(false)
    expect(XEUtils.cookie.get('a')).toEqual(false)
    expect(XEUtils.cookie.getItem('a')).toEqual(false)
    expect(XEUtils.cookie.has('a')).toEqual(false)
    expect(XEUtils.cookie.getJSON()).toEqual(false)
    expect(XEUtils.cookie.keys()).toEqual([])
    // set 返回 cookie 函数本身（链式）
    expect(XEUtils.cookie.set('a', 1) === XEUtils.cookie).toEqual(true)
    expect(XEUtils.cookie.setItem('a', 1) === XEUtils.cookie).toEqual(true)
    // remove 无返回值
    expect(XEUtils.cookie.remove('a')).toEqual(undefined)
    expect(XEUtils.cookie.removeItem('a')).toEqual(undefined)
  })
})

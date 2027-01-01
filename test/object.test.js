const XEUtils = require('../src')

test('assign()', () => {
  const obj1 = { bb: { gg: 1 } }
  const obj2 = XEUtils.assign({}, obj1, { a: 11 })
  expect(
    obj1 === obj2
  ).toEqual(false)
  expect(
    obj1.bb === obj2.bb
  ).toEqual(true)
  const obj3 = { bb: { b: 11 } }
  const obj4 = XEUtils.assign(obj3, { a: 11 })
  expect(
    obj3.bb === obj4.bb
  ).toEqual(true)
  expect(
    obj3.bb === obj4.bb
  ).toEqual(true)
  const arr1 = [11, 22]
  expect(
    XEUtils.assign(arr1, [44, 11, 55])
  ).toEqual([44, 11, 55])
  expect(XEUtils.assign(true, { a: 1 })).toEqual({ a: 1 })
  expect(XEUtils.assign(true, [11, 22])).toEqual([11, 22])
})

test('objectMap()', () => {
  expect(
    XEUtils.objectMap({ a: { type: 'a' }, b: { type: 'b' } }, item => item.type)
  ).toEqual({ a: 'a', b: 'b' })
  expect(
    XEUtils.objectMap([{ type: 'a' }, { type: 'b' }], item => item.type)
  ).toEqual({ 0: 'a', 1: 'b' })
  expect(
    XEUtils.objectMap([11, 22, 33], item => item)
  ).toEqual({ 0: 11, 1: 22, 2: 33 })
})

test('objectEach()', () => {
  const rest = []
  XEUtils.each({ a: 11, b: 22, c: 33, d: 44 }, (item, key, obj) => {
    rest.push([item, key])
  })
  expect(
    rest
  ).toEqual([[11, 'a'], [22, 'b'], [33, 'c'], [44, 'd']])
})

test('lastObjectEach()', () => {
  const rest = []
  XEUtils.lastObjectEach({ a: 11, b: 22, c: 33, d: 44 }, (item, key, obj) => {
    rest.push([item, key])
  })
  expect(
    rest
  ).toEqual([[44, 'd'], [33, 'c'], [22, 'b'], [11, 'a']])
  // 回调无效 → TypeError
  expect(() => XEUtils.lastObjectEach({ a: 11 }, null)).toThrow(TypeError)
})

test('merge()', () => {
  expect(
    XEUtils.merge()
  ).toEqual({})
  expect(
    XEUtils.merge(null)
  ).toEqual({})
  expect(
    XEUtils.merge(undefined)
  ).toEqual({})
  expect(
    XEUtils.merge({}, null)
  ).toEqual({})
  expect(
    XEUtils.merge({}, undefined)
  ).toEqual({})
  expect(
    XEUtils.merge({}, 0)
  ).toEqual({})
  expect(
    XEUtils.merge({}, -1)
  ).toEqual({})
  expect(
    XEUtils.merge({}, {})
  ).toEqual({})
  expect(
    XEUtils.merge([], [])
  ).toEqual([])
  expect(
    XEUtils.merge({}, { a: 11, b: 22 })
  ).toEqual({ a: 11, b: 22 })
  expect(
    XEUtils.merge([], [11, 22])
  ).toEqual([11, 22])
  expect(
    XEUtils.merge({ a: { a1: 11, a2: 44 } }, { a: { a2: 55, a3: 44 } }, { b: 11 })
  ).toEqual({ a: { a1: 11, a2: 55, a3: 44 }, b: 11 })
  expect(
    XEUtils.merge({ a: [11, 22, 33] }, { a: [22] })
  ).toEqual({ a: [22, 22, 33] })
  expect(
    XEUtils.merge({ a: [11, 22, 33] }, { a: [22] }, { a: [33], b: 77 }, { a: [44], c: 77 })
  ).toEqual({ a: [44, 22, 33], b: 77, c: 77 })
  expect(
    XEUtils.merge({ a: { a1: 11, a2: { bb1: 44 } } }, { a: { a2: { bdd: 55 }, a3: 44 } })
  ).toEqual({ a: { a1: 11, a2: { bb1: 44, bdd: 55 }, a3: 44 } })
  const obj1 = { a: { a1: 11, a2: { bb1: 44 } }, bb: [{ vv: 11 }], v: 11 }
  const obj2 = XEUtils.merge(obj1, { a: { a2: { bdd: 55 }, a3: 44 }, bb: [{ cc: 11 }], f: 33, v: [88] })
  expect(
    obj1 === obj2
  ).toEqual(true)
  expect(
    obj1.a === obj2.a
  ).toEqual(true)
  expect(
    obj2
  ).toEqual({ a: { a1: 11, a2: { bb1: 44, bdd: 55 }, a3: 44 }, bb: [{ vv: 11, cc: 11 }], f: 33, v: [88] })

  const obj3 = { b: [{}] }
  const val3 = { a: () => { } }
  expect(
    XEUtils.merge(obj3, val3).a === val3.a
  ).toEqual(true)
  expect(
    XEUtils.merge(obj3, val3).b === obj3.b
  ).toEqual(true)

  const fn1 = function () { return 1 }
  const fn2 = function () { return 2 }
  const obj = XEUtils.merge({ fn: fn1 }, { fn: fn2 })
  expect(obj.fn).toBe(fn2)

  // undefined/null 源值会直接覆盖目标值
  const rest1 = XEUtils.merge({ a: 1, b: 2 }, { a: undefined, b: null })
  expect(Object.keys(rest1)).toEqual(['a', 'b'])
  expect(rest1.a).toEqual(undefined)
  expect(rest1.b).toEqual(null)
  expect(XEUtils.merge({ a: { b: 1 } }, { a: null })).toEqual({ a: null })

  // 数组按索引合并，源数组较短时保留目标剩余元素
  expect(XEUtils.merge({ a: [1, 2, 3] }, { a: [9] })).toEqual({ a: [9, 2, 3] })
  expect(XEUtils.merge([1, 2, 3], [9])).toEqual([9, 2, 3])

  // 目标值类型与源不一致时，源被深拷贝后替换（不共享引用）
  const src2 = { b: 2 }
  const rest2 = XEUtils.merge({ a: 1 }, { a: src2 })
  expect(rest2.a).toEqual({ b: 2 })
  expect(rest2.a === src2).toEqual(false)
  const src3 = [1, 2]
  const rest3 = XEUtils.merge({ a: 1 }, { a: src3 })
  expect(rest3.a).toEqual([1, 2])
  expect(rest3.a === src3).toEqual(false)

  // falsy 目标兜底为空对象
  expect(XEUtils.merge(null, { a: 1 })).toEqual({ a: 1 })
  expect(XEUtils.merge(0, { a: 1 })).toEqual({ a: 1 })

  // 原型污染防护：__proto__、constructor 键被跳过
  const polluted = JSON.parse('{"__proto__":{"polluted":1},"constructor":{"bad":1}}')
  expect(XEUtils.merge({}, polluted)).toEqual({})
  expect({}.polluted).toEqual(undefined)
})

test('assign() 边界', () => {
  // falsy 目标直接原样返回
  expect(XEUtils.assign(null, { a: 1 })).toEqual(null)
  expect(XEUtils.assign(undefined, { a: 1 })).toEqual(undefined)
  expect(XEUtils.assign(0, { a: 1 })).toEqual(0)
  expect(XEUtils.assign('', { a: 1 })).toEqual('')
  // 深拷贝模式只有一个参数时原样返回 true
  expect(XEUtils.assign(true)).toEqual(true)

  // 多源覆盖顺序：后面的源覆盖前面的
  expect(XEUtils.assign({}, { a: 1, b: 1 }, { a: 2, c: 3 }, { b: 4 })).toEqual({ a: 2, b: 4, c: 3 })
  expect(XEUtils.assign({ a: { x: 1 } }, { a: 2 })).toEqual({ a: 2 })

  // 深拷贝模式：嵌套对象不共享引用
  const src = { a: { b: { c: 1 } }, list: [{ v: 1 }] }
  const deep = XEUtils.assign(true, src)
  expect(deep).toEqual(src)
  expect(deep.a === src.a).toEqual(false)
  expect(deep.a.b === src.a.b).toEqual(false)
  expect(deep.list === src.list).toEqual(false)
  expect(deep.list[0] === src.list[0]).toEqual(false)
  // 深拷贝数组源
  const deepArr = XEUtils.assign(true, [{ v: 1 }])
  expect(Array.isArray(deepArr)).toEqual(true)
  expect(deepArr[0].v).toEqual(1)
})

test('objectEach() 回调参数与返回对象', () => {
  const obj = { a: 11, b: 22 }
  const rest = []
  const context = { name: 'ctx' }
  XEUtils.objectEach(obj, function (item, key, rest1) {
    rest.push([item, key, rest1 === obj, this === context])
  }, context)
  expect(rest).toEqual([[11, 'a', true, true], [22, 'b', true, true]])
  // 返回 false 不会中断遍历（无 break 机制）
  const keys = []
  XEUtils.objectEach({ a: 1, b: 2, c: 3 }, (item, key) => {
    keys.push(key)
    return false
  })
  expect(keys).toEqual(['a', 'b', 'c'])
  // 空对象/ falsy 入参不报错
  expect(XEUtils.objectEach(null, () => { throw new Error('should not run') })).toEqual(undefined)
  expect(XEUtils.objectEach(undefined, () => { throw new Error('should not run') })).toEqual(undefined)
})

test('mapEach()', () => {
  const map = new Map([['a', 11], ['b', 22], ['c', 33]])
  const rest = []
  const context = { name: 'ctx' }
  const result = XEUtils.mapEach(map, function (item, key, obj) {
    rest.push([item, key, obj === map, this === context])
  }, context)
  expect(rest).toEqual([[11, 'a', true, true], [22, 'b', true, true], [33, 'c', true, true]])
  // 返回原 Map
  expect(result === map).toEqual(true)
  // 返回 false 不会中断遍历（forEach 无 break 机制）
  const keys = []
  XEUtils.mapEach(map, (item, key) => {
    keys.push(key)
    return false
  })
  expect(keys).toEqual(['a', 'b', 'c'])
  // falsy 入参原样返回
  expect(XEUtils.mapEach(null, () => { throw new Error('should not run') })).toEqual(null)
  // 回调无效 → TypeError
  expect(() => XEUtils.mapEach(new Map([['a', 11]]), null)).toThrow(TypeError)
  expect(XEUtils.mapEach(undefined, () => { throw new Error('should not run') })).toEqual(undefined)
  // 空 Map
  const emptyRest = []
  XEUtils.mapEach(new Map(), item => emptyRest.push(item))
  expect(emptyRest).toEqual([])
})

test('lastMapEach()', () => {
  const map = new Map([['a', 11], ['b', 22], ['c', 33]])
  const rest = []
  const context = { name: 'ctx' }
  const result = XEUtils.lastMapEach(map, function (item, key, obj) {
    rest.push([item, key, obj === map, this === context])
  }, context)
  // 反向遍历
  expect(rest).toEqual([[33, 'c', true, true], [22, 'b', true, true], [11, 'a', true, true]])
  // 无返回值
  expect(result).toEqual(undefined)
  // 返回 false 不会中断遍历
  const keys = []
  XEUtils.lastMapEach(map, (item, key) => {
    keys.push(key)
    return false
  })
  expect(keys).toEqual(['c', 'b', 'a'])
  // null 入参会抛错（Array.from(null)）
  expect(() => XEUtils.lastMapEach(null, () => {})).toThrow(TypeError)
})

test('setEach()', () => {
  const set = new Set([11, 22, 33])
  const rest = []
  const context = { name: 'ctx' }
  const result = XEUtils.setEach(set, function (item, key, obj) {
    // Set.forEach 的前两个参数都是值本身
    rest.push([item, key, obj === set, this === context])
  }, context)
  expect(rest).toEqual([[11, 11, true, true], [22, 22, true, true], [33, 33, true, true]])
  expect(result === set).toEqual(true)
  // 返回 false 不会中断遍历
  const vals = []
  XEUtils.setEach(set, item => {
    vals.push(item)
    return false
  })
  expect(vals).toEqual([11, 22, 33])
  expect(XEUtils.setEach(null, () => { throw new Error('should not run') })).toEqual(null)
  expect(XEUtils.setEach(undefined, () => { throw new Error('should not run') })).toEqual(undefined)
  // 回调无效 → TypeError
  expect(() => XEUtils.setEach(new Set([11]), null)).toThrow(TypeError)
})

test('lastSetEach()', () => {
  const set = new Set([11, 22, 33])
  const rest = []
  const context = { name: 'ctx' }
  const result = XEUtils.lastSetEach(set, function (item, key, obj) {
    rest.push([item, key, obj === set, this === context])
  }, context)
  expect(rest).toEqual([[33, 33, true, true], [22, 22, true, true], [11, 11, true, true]])
  expect(result).toEqual(undefined)
  const vals = []
  XEUtils.lastSetEach(set, item => {
    vals.push(item)
    return false
  })
  expect(vals).toEqual([33, 22, 11])
  expect(() => XEUtils.lastSetEach(null, () => {})).toThrow(TypeError)
  // 回调无效 → TypeError
  expect(() => XEUtils.lastSetEach(new Set([11]), null)).toThrow(TypeError)
})

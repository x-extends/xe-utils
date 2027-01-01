/* eslint-disable array-callback-return */

const XEUtils = require('../src')

describe('Array functions', () => {
  test('uniq()', () => {
    expect(
      XEUtils.uniq()
    ).toEqual([])
    expect(
      XEUtils.uniq(null)
    ).toEqual([])
    expect(
      XEUtils.uniq(undefined)
    ).toEqual([])
    expect(
      XEUtils.uniq(-1)
    ).toEqual([])
    expect(
      XEUtils.uniq(123)
    ).toEqual([])
    expect(
      XEUtils.uniq('')
    ).toEqual([])
    expect(
      XEUtils.uniq(/\d/)
    ).toEqual([])
    expect(
      XEUtils.uniq([])
    ).toEqual([])
    expect(
      XEUtils.uniq({})
    ).toEqual([])
    expect(
      XEUtils.uniq(function () { })
    ).toEqual([])
    expect(
      XEUtils.uniq('abcb')
    ).toEqual(['a', 'b', 'c'])
    expect(
      XEUtils.uniq([11, 22, 33, 33, 22, '22'])
    ).toEqual([11, 22, 33, '22'])
    expect(
      XEUtils.uniq([11, 22, 33, 33, 22, 55])
    ).toEqual([11, 22, 33, 55])
    expect(
      XEUtils.uniq([11, 33, 33, { a: 11 }, { a: 11 }])
    ).toEqual([11, 33, { a: 11 }, { a: 11 }])
    const a1 = { a: 11 }
    expect(
      XEUtils.uniq([11, 33, 33, a1, a1])
    ).toEqual([11, 33, { a: 11 }])
    expect(
      XEUtils.uniq([{ a: 1, b: 11 }, { a: 1, b: 22 }, { a: 4, b: 33 }, { a: 5, bb: 44 }], 'a')
    ).toEqual([{ a: 1, b: 11 }, { a: 4, b: 33 }, { a: 5, bb: 44 }])
    expect(
      XEUtils.uniq([{ a: 1, b: 11 }, { a: 1, b: 22 }, { a: 4, b: 33 }, { a: 5, b: 44 }], 'b')
    ).toEqual([{ a: 1, b: 11 }, { a: 1, b: 22 }, { a: 4, b: 33 }, { a: 5, b: 44 }])
    expect(
      XEUtils.uniq([{ a: 1, b: 11 }, { a: 1, b: 22 }, { a: 4, b: 33 }, { a: 5, b: 44 }], (item) => item.b <= 22 ? 1 : 2)
    ).toEqual([{ a: 1, b: 11 }, { a: 4, b: 33 }])
    expect(
      XEUtils.uniq([1, '1'])
    ).toEqual([1, '1'])
    const uniqZero = XEUtils.uniq([-0, 0])
    expect(uniqZero.length).toEqual(1)
    // -0 归一为 +0（对齐 lodash）
    expect(Object.is(uniqZero[0], 0)).toEqual(true)
    expect(Object.is(XEUtils.uniq([0, -0])[0], 0)).toEqual(true)
    const uniqNaN = XEUtils.uniq([1, 2, 2, NaN, NaN])
    expect(uniqNaN.length).toEqual(3)
    expect(uniqNaN.slice(0, 2)).toEqual([1, 2])
    expect(uniqNaN[2]).toBeNaN()
    const uniqNaNFirst = XEUtils.uniq([NaN, 1, NaN])
    expect(uniqNaNFirst.length).toEqual(2)
    expect(uniqNaNFirst[0]).toBeNaN()
    expect(uniqNaNFirst[1]).toEqual(1)
    expect(
      XEUtils.uniq([null, null, undefined, undefined])
    ).toEqual([null, undefined])
    // 原型链属性名、__proto__ 及对象作为去重键
    expect(XEUtils.uniq([{ t: 'toString' }, { t: 'toString' }], 't')).toEqual([{ t: 'toString' }])
    expect(XEUtils.uniq([{ t: '__proto__' }, { t: '__proto__' }], 't')).toEqual([{ t: '__proto__' }])
    const uniqObjKeys = [{ t: { a: 1 } }, { t: { a: 2 } }]
    expect(XEUtils.uniq(uniqObjKeys, 't')).toEqual(uniqObjKeys)
    expect(XEUtils.uniq([{ t: NaN }, { t: NaN }, { t: 1 }], 't').length).toEqual(2)
  })

  test('union()', () => {
    expect(
      XEUtils.union()
    ).toEqual([])
    expect(
      XEUtils.union(0)
    ).toEqual([])
    expect(
      XEUtils.union(-1)
    ).toEqual([])
    expect(
      XEUtils.union(undefined)
    ).toEqual([])
    expect(
      XEUtils.union(null)
    ).toEqual([])
    expect(
      XEUtils.union('')
    ).toEqual([])
    expect(
      XEUtils.union(/\d/)
    ).toEqual([])
    expect(
      XEUtils.union({})
    ).toEqual([])
    expect(
      XEUtils.union([])
    ).toEqual([])
    expect(
      XEUtils.union(function () { })
    ).toEqual([])
    expect(
      XEUtils.union([11, 22, 44, 11])
    ).toEqual([11, 22, 44])
    expect(
      XEUtils.union([11, 22, 44, 11], [11, 44])
    ).toEqual([11, 22, 44])
    expect(
      XEUtils.union([11, 22], [33, 22], [44, 11])
    ).toEqual([11, 22, 33, 44])
  })

  test('slice()', () => {
    expect(
      XEUtils.slice(0)
    ).toEqual([])
    expect(
      XEUtils.slice(-1)
    ).toEqual([])
    expect(
      XEUtils.slice(123)
    ).toEqual([])
    expect(
      XEUtils.slice(false)
    ).toEqual([])
    expect(
      XEUtils.slice(/\d/)
    ).toEqual([])
    expect(
      XEUtils.slice({})
    ).toEqual([])
    expect(
      XEUtils.slice([])
    ).toEqual([])
    expect(
      XEUtils.slice(function () { })
    ).toEqual([])
    expect(
      XEUtils.slice([11, 22])
    ).toEqual([11, 22])
    expect(
      XEUtils.slice([11, 22, 33, 44], 0)
    ).toEqual([11, 22, 33, 44])
    expect(
      XEUtils.slice([11, 22, 33, 44], 0, 0)
    ).toEqual([])
    expect(
      XEUtils.slice([11, 22, 33, 44], 1)
    ).toEqual([22, 33, 44])
    expect(
      XEUtils.slice([11, 22, 33, 44], 1, 3)
    ).toEqual([22, 33])
    expect(
      XEUtils.slice([11, 22, 33, 44], 0, 1)
    ).toEqual([11])
    const method = function () {
      expect(
        XEUtils.slice(arguments, 1, 3)
      ).toEqual([22, 33])
    }
    method(11, 22, 33, 44)

    expect(
      XEUtils.slice('')
    ).toEqual('')
    expect(
      XEUtils.slice('a', 0)
    ).toEqual('a')
    expect(
      XEUtils.slice('abcdefg', -1)
    ).toEqual('g')
    expect(
      XEUtils.slice('abcdefg', -3)
    ).toEqual('efg')
    expect(
      XEUtils.slice('abcdefg', 1)
    ).toEqual('bcdefg')
    expect(
      XEUtils.slice('abcdefg', 1, 3)
    ).toEqual('bc')
    expect(
      XEUtils.slice('abc', 1)
    ).toEqual('bc')
    expect(
      XEUtils.slice('abc', -1)
    ).toEqual('c')
    expect(
      XEUtils.slice('abcdefg', -3, -1)
    ).toEqual('ef')
    expect(
      XEUtils.slice([11, 22, 33, 44], -2)
    ).toEqual([33, 44])
    expect(
      XEUtils.slice([11, 22, 33, 44], -3, -1)
    ).toEqual([22, 33])
    expect(
      XEUtils.slice(null, 1)
    ).toEqual([])
    expect(
      XEUtils.slice({ 0: 'a', 1: 'b', 2: 'c', length: 3 }, 1)
    ).toEqual(['b', 'c'])
  })

  test('orderBy()', () => {
    expect(
      XEUtils.orderBy()
    ).toEqual([])
    expect(
      XEUtils.orderBy(null)
    ).toEqual([])
    expect(
      XEUtils.orderBy(undefined)
    ).toEqual([])
    expect(
      XEUtils.orderBy({})
    ).toEqual([])
    expect(
      XEUtils.orderBy(-1)
    ).toEqual([])
    expect(
      XEUtils.orderBy(0)
    ).toEqual([])
    expect(
      XEUtils.orderBy(123)
    ).toEqual([])
    expect(
      XEUtils.orderBy('')
    ).toEqual([])
    expect(
      XEUtils.orderBy(/\d/)
    ).toEqual([])
    expect(
      XEUtils.orderBy(function () { })
    ).toEqual([])
    expect(
      XEUtils.orderBy('abc')
    ).toEqual(['a', 'b', 'c'])
    expect(
      XEUtils.orderBy(['b', 'j', 'a', 'c'])
    ).toEqual(['a', 'b', 'c', 'j'])
    expect(
      XEUtils.orderBy([11, 55, 99, 22, 9, 1, 10])
    ).toEqual([1, 9, 10, 11, 22, 55, 99])
    expect(
      XEUtils.orderBy([11, 55, 99, 77, 11, 55, 22, 10, 9, 111], [])
    ).toEqual([11, 55, 99, 77, 11, 55, 22, 10, 9, 111])
    expect(
      XEUtils.orderBy([120, 103, 10, 13, 22, 23, 24, 33, 55, 8, 9, 30, 40, 90, 99, 88, 77, 0, 1, 2, 3, 11, 12, 4, 5, 6, 7, 66, 44, 77, 100])
    ).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 22, 23, 24, 30, 33, 40, 44, 55, 66, 77, 77, 88, 90, 99, 100, 103, 120])
    expect(
      XEUtils.orderBy(['11', '55', '99', '77', '11', '55', '22', '0', '9'])
    ).toEqual(['0', '11', '11', '22', '55', '55', '77', '9', '99'])
    expect(
      XEUtils.orderBy(['x', 'z', 'g', 'q', 'e', 'b', 'a', 'g', 'f', 'c', 'j'])
    ).toEqual(['a', 'b', 'c', 'e', 'f', 'g', 'g', 'j', 'q', 'x', 'z'])
    expect(
      XEUtils.orderBy([null, 'a', 'g', null, null, 'c', 'j'])
    ).toEqual(['a', 'c', 'g', 'j', null, null, null])
    expect(
      XEUtils.orderBy([null, 'a', 'g', null, undefined, null, 'c', undefined, 0, 'j'])
    ).toEqual([0, 'a', 'c', 'g', 'j', null, null, null, undefined, undefined])
    expect(
      XEUtils.orderBy([{ a: null }, { a: 'g' }, { a: undefined }, { a: 'a' }, { a: null }, { a: null }, { a: 'j' }, { a: 'c' }], 'a')
    ).toEqual([{ a: 'a' }, { a: 'c' }, { a: 'g' }, { a: 'j' }, { a: null }, { a: null }, { a: null }, { a: undefined }])
    expect(
      XEUtils.orderBy([{ age: 27 }, { age: 26 }, { age: 28 }], 'age')
    ).toEqual([{ age: 26 }, { age: 27 }, { age: 28 }])
    expect(
      XEUtils.orderBy([{ age: 27 }, { age: 26 }, { age: 28 }], ['age'])
    ).toEqual([{ age: 26 }, { age: 27 }, { age: 28 }])
    expect(
      XEUtils.orderBy([{ a: { b: 66 } }, { a: { b: 33 } }, { a: { b: 11 } }], 'a.b')
    ).toEqual([{ a: { b: 11 } }, { a: { b: 33 } }, { a: { b: 66 } }])
    expect(
      XEUtils.orderBy([{ a: { b: 66 } }, { a: { b: 33 } }, { a: { b: 11 } }], ['a.b'])
    ).toEqual([{ a: { b: 11 } }, { a: { b: 33 } }, { a: { b: 66 } }])
    expect(
      XEUtils.orderBy([{ a: { b: 66 }, c: 6 }, { a: { b: 33 }, c: 9 }, { a: { b: 11 }, c: 6 }], ['c', 'a.b'])
    ).toEqual([{ a: { b: 11 }, c: 6 }, { a: { b: 66 }, c: 6 }, { a: { b: 33 }, c: 9 }])
    expect(
      XEUtils.orderBy([{ age: 27 }, { age: 26 }, { age: 28 }], item => item.age)
    ).toEqual([{ age: 26 }, { age: 27 }, { age: 28 }])
    expect(
      XEUtils.orderBy([{ name: 'x' }, { name: 'l' }, { name: 'a' }], [item => item.name])
    ).toEqual([{ name: 'a' }, { name: 'l' }, { name: 'x' }])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 25 },
        { name: 'd', age: 27 },
        { name: 'z', age: 27 },
        { name: 'x', age: 24 },
        { name: 'x', age: 26 },
        { name: 'z', age: 26 }
      ], ['name', 'age'])
    ).toEqual([
      { name: 'd', age: 27 },
      { name: 'x', age: 24 },
      { name: 'x', age: 25 },
      { name: 'x', age: 26 },
      { name: 'z', age: 26 },
      { name: 'z', age: 27 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26 },
        { name: 'd', age: 27 },
        { name: 'z', age: 26 },
        { name: 'z', age: 26 }
      ], ['age', 'name'])
    ).toEqual([
      { name: 'x', age: 26 },
      { name: 'z', age: 26 },
      { name: 'z', age: 26 },
      { name: 'd', age: 27 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26 },
        { name: 'd', age: 27 },
        { name: 'x', age: 26 },
        { name: 'z', age: 26 }
      ], [item => item.name, item => item.age])
    ).toEqual([
      { name: 'd', age: 27 },
      { name: 'x', age: 26 },
      { name: 'x', age: 26 },
      { name: 'z', age: 26 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26 },
        { name: 'd', age: 27 },
        { name: 'z', age: 26 },
        { name: 'z', age: 26 }]
      , ['age', item => item.name])
    ).toEqual([
      { name: 'x', age: 26 },
      { name: 'z', age: 26 },
      { name: 'z', age: 26 },
      { name: 'd', age: 27 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26, height: 176 },
        { name: 'd', age: 27, height: 176 },
        { name: 'z', age: 26, height: 178 },
        { name: 'z', age: 26, height: 176 },
        { name: 'd', age: 27, height: 175 }
      ], ['name', 'age', 'height'])
    ).toEqual([
      { name: 'd', age: 27, height: 175 },
      { name: 'd', age: 27, height: 176 },
      { name: 'x', age: 26, height: 176 },
      { name: 'z', age: 26, height: 176 },
      { name: 'z', age: 26, height: 178 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26, height: 176 },
        { name: 'd', age: 27, height: 176 },
        { name: 'z', age: 26, height: 178 },
        { name: 'z', age: 26, height: 176 },
        { name: 'd', age: 27, height: 175 }
      ], [['name'], ['age'], ['height']])
    ).toEqual([
      { name: 'd', age: 27, height: 175 },
      { name: 'd', age: 27, height: 176 },
      { name: 'x', age: 26, height: 176 },
      { name: 'z', age: 26, height: 176 },
      { name: 'z', age: 26, height: 178 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26, height: 176 },
        { name: 'd', age: 27, height: 176 },
        { name: 'z', age: 26, height: 178 },
        { name: 'z', age: 26, height: 176 },
        { name: 'x', age: 30, height: 176 },
        { name: 'd', age: 27, height: 175 },
        { name: 'd', age: 21, height: 165 },
        { name: 'x', age: 22, height: 196 }
      ], [{ field: 'name', order: 'asc' }, { field: 'age', order: 'asc' }, { field: 'height', order: 'asc' }])
    ).toEqual([
      { name: 'd', age: 21, height: 165 },
      { name: 'd', age: 27, height: 175 },
      { name: 'd', age: 27, height: 176 },
      { name: 'x', age: 22, height: 196 },
      { name: 'x', age: 26, height: 176 },
      { name: 'x', age: 30, height: 176 },
      { name: 'z', age: 26, height: 176 },
      { name: 'z', age: 26, height: 178 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26, height: 176 },
        { name: 'd', age: 27, height: 176 },
        { name: 'z', age: 26, height: 178 },
        { name: 'z', age: 26, height: 176 },
        { name: 'x', age: 30, height: 176 },
        { name: 'd', age: 27, height: 175 },
        { name: 'd', age: 21, height: 165 },
        { name: 'x', age: 22, height: 196 }
      ], [['name', 'asc'], ['age', 'desc']])
    ).toEqual([
      { name: 'd', age: 27, height: 176 },
      { name: 'd', age: 27, height: 175 },
      { name: 'd', age: 21, height: 165 },
      { name: 'x', age: 30, height: 176 },
      { name: 'x', age: 26, height: 176 },
      { name: 'x', age: 22, height: 196 },
      { name: 'z', age: 26, height: 178 },
      { name: 'z', age: 26, height: 176 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26, height: 176 },
        { name: 'd', age: 27, height: 176 },
        { name: 'z', age: 26, height: 178 },
        { name: 'z', age: 26, height: 176 },
        { name: 'x', age: 30, height: 176 },
        { name: 'd', age: 27, height: 175 },
        { name: 'd', age: 21, height: 165 },
        { name: 'x', age: 22, height: 196 }
      ], [{ field: 'name', order: 'asc' }, { field: 'age', order: 'desc' }, { field: 'height', order: 'asc' }])
    ).toEqual([
      { name: 'd', age: 27, height: 175 },
      { name: 'd', age: 27, height: 176 },
      { name: 'd', age: 21, height: 165 },
      { name: 'x', age: 30, height: 176 },
      { name: 'x', age: 26, height: 176 },
      { name: 'x', age: 22, height: 196 },
      { name: 'z', age: 26, height: 176 },
      { name: 'z', age: 26, height: 178 }
    ])
    expect(
      XEUtils.orderBy([
        { name: 'x', age: 26, height: 176 },
        { name: 'd', age: 27, height: 176 },
        { name: 'z', age: 26, height: 178 },
        { name: 'z', age: 26, height: 176 },
        { name: 'x', age: 30, height: 176 },
        { name: 'd', age: 27, height: 175 },
        { name: 'd', age: 21, height: 165 },
        { name: 'x', age: 22, height: 196 }
      ], [['name', 'asc'], ['age', 'desc'], ['height', 'desc']])
    ).toEqual([
      { name: 'd', age: 27, height: 176 },
      { name: 'd', age: 27, height: 175 },
      { name: 'd', age: 21, height: 165 },
      { name: 'x', age: 30, height: 176 },
      { name: 'x', age: 26, height: 176 },
      { name: 'x', age: 22, height: 196 },
      { name: 'z', age: 26, height: 178 },
      { name: 'z', age: 26, height: 176 }
    ])
  })

  test('shuffle()', () => {
    expect(
      XEUtils.shuffle()
    ).toEqual([])
    expect(
      XEUtils.shuffle(null)
    ).toEqual([])
    expect(
      XEUtils.shuffle(undefined)
    ).toEqual([])
    expect(
      XEUtils.shuffle('')
    ).toEqual([])
    expect(
      XEUtils.shuffle(/\d/)
    ).toEqual([])
    expect(
      XEUtils.shuffle(0)
    ).toEqual([])
    expect(
      XEUtils.shuffle(-1)
    ).toEqual([])
    expect(
      XEUtils.shuffle(333)
    ).toEqual([])
    expect(
      XEUtils.shuffle(function () { })
    ).toEqual([])
    expect(
      XEUtils.shuffle([])
    ).toEqual([])
    expect(
      XEUtils.shuffle('abc').length
    ).toEqual(3)
    expect(
      XEUtils.shuffle([11, '22', 33, '44']).length
    ).toEqual(4)
    expect(
      XEUtils.shuffle([11, 22, 33, 44, 55]).length
    ).toEqual(5)
    expect(
      XEUtils.shuffle([{ a: 11 }, { b: 22 }, { c: 33 }]).length
    ).toEqual(3)
  })

  test('sample()', () => {
    expect(
      XEUtils.sample()
    ).toEqual(undefined)
    expect(
      XEUtils.sample(null)
    ).toEqual(undefined)
    expect(
      XEUtils.sample(undefined)
    ).toEqual(undefined)
    expect(
      XEUtils.sample({})
    ).toEqual(undefined)
    expect(
      XEUtils.sample(-1)
    ).toEqual(undefined)
    expect(
      XEUtils.sample(0)
    ).toEqual(undefined)
    expect(
      XEUtils.sample(456)
    ).toEqual(undefined)
    expect(
      XEUtils.sample([])
    ).toEqual(undefined)
    expect(
      XEUtils.sample(0)
    ).toEqual(undefined)
    expect(
      XEUtils.sample(function () { })
    ).toEqual(undefined)
    expect(
      XEUtils.sample(null, 4)
    ).toEqual([])
    expect(
      XEUtils.sample(undefined, 2)
    ).toEqual([])
    expect(
      XEUtils.sample([], undefined)
    ).toEqual([])
    expect(
      XEUtils.sample([], null)
    ).toEqual([])
    expect(
      XEUtils.sample({}, 2)
    ).toEqual([])
    expect(
      XEUtils.sample(-1, 3)
    ).toEqual([])
    expect(
      XEUtils.sample([], 2)
    ).toEqual([])
    expect(
      ['a', 'b', 'c'].includes(XEUtils.sample('abc'))
    ).toEqual(true)
    expect(
      XEUtils.sample('abc', 2).length
    ).toEqual(2)
    expect(
      [11, 22, 33, 44, 55].includes(XEUtils.sample([11, 22, 33, 44, 55]))
    ).toEqual(true)
    expect(
      XEUtils.sample([11, 22, 33, 44, 55], 2).length
    ).toEqual(2)
    expect(
      XEUtils.sample([11, 22, 33, 44, 55], 3).length
    ).toEqual(3)
    // count 边界：负数返回空数组
    expect(
      XEUtils.sample([11, 22, 33], -1)
    ).toEqual([])
  })

  test('some()', () => {
    expect(
      XEUtils.some()
    ).toEqual(false)
    expect(
      XEUtils.some(null)
    ).toEqual(false)
    expect(
      XEUtils.some(undefined)
    ).toEqual(false)
    expect(
      XEUtils.some({})
    ).toEqual(false)
    expect(
      XEUtils.some(/\d/)
    ).toEqual(false)
    expect(
      XEUtils.some(0)
    ).toEqual(false)
    expect(
      XEUtils.some(-1)
    ).toEqual(false)
    expect(
      XEUtils.some(123)
    ).toEqual(false)
    expect(
      XEUtils.some([])
    ).toEqual(false)
    expect(
      XEUtils.some('abc')
    ).toEqual(false)
    expect(
      XEUtils.some([{ value: 11 }, { value: 22 }], item => item.value === 55)
    ).toEqual(false)
    expect(
      XEUtils.some({ a: 11, b: 22, c: 33 }, item => item === 44)
    ).toEqual(false)
    expect(
      XEUtils.some(['a', 1, {}, 'b'], item => XEUtils.isString(item))
    ).toEqual(true)
    expect(
      XEUtils.some({ a: 11, b: 22, c: 33 }, item => item === 22)
    ).toEqual(true)
    expect(
      XEUtils.some('abc', item => item === 'b')
    ).toEqual(true)
    expect(
      XEUtils.some([{ value: 11 }, { value: 22 }], item => item.value > 10)
    ).toEqual(true)
    expect(
      XEUtils.some([], () => true)
    ).toEqual(false)
    expect(
      XEUtils.some(null, () => true)
    ).toEqual(false)
    expect(
      () => XEUtils.some([1, 2], { a: 1 })
    ).toThrow(TypeError)
    expect(
      () => XEUtils.some([1, 2], 'a')
    ).toThrow(TypeError)
  })

  test('every()', () => {
    expect(
      XEUtils.every()
    ).toEqual(true)
    expect(
      XEUtils.every(null)
    ).toEqual(true)
    expect(
      XEUtils.every(undefined)
    ).toEqual(true)
    expect(
      XEUtils.every({})
    ).toEqual(true)
    expect(
      XEUtils.every(/\W/)
    ).toEqual(true)
    expect(
      XEUtils.every(0)
    ).toEqual(true)
    expect(
      XEUtils.every(-1)
    ).toEqual(true)
    expect(
      XEUtils.every(123)
    ).toEqual(true)
    expect(
      XEUtils.every([])
    ).toEqual(true)
    expect(
      XEUtils.every(function () { })
    ).toEqual(true)
    expect(
      XEUtils.every('')
    ).toEqual(true)
    expect(
      XEUtils.every('abc')
    ).toEqual(true)
    expect(
      XEUtils.every('abc', item => XEUtils.isString(item))
    ).toEqual(true)
    expect(
      XEUtils.every([{ value: 11 }, { value: 22 }], item => item.value >= 11)
    ).toEqual(true)
    expect(
      XEUtils.every(['a', 1, {}, 'b'], item => XEUtils.isString(item))
    ).toEqual(false)
    expect(
      XEUtils.every([{ value: 11 }, { value: 22 }], item => item.value === 11)
    ).toEqual(false)
    expect(
      XEUtils.every([], () => false)
    ).toEqual(true)
    expect(
      () => XEUtils.every([1, 2], { a: 1 })
    ).toThrow(TypeError)
  })

  test('filter()', () => {
    expect(
      XEUtils.filter()
    ).toEqual([])
    expect(
      XEUtils.filter(null)
    ).toEqual([])
    expect(
      XEUtils.filter(undefined)
    ).toEqual([])
    expect(
      XEUtils.filter({})
    ).toEqual([])
    expect(
      XEUtils.filter(0)
    ).toEqual([])
    expect(
      XEUtils.filter(-1)
    ).toEqual([])
    expect(
      XEUtils.filter(123)
    ).toEqual([])
    expect(
      XEUtils.filter([])
    ).toEqual([])
    expect(
      XEUtils.filter(/\s/)
    ).toEqual([])
    expect(
      XEUtils.filter('')
    ).toEqual([])
    expect(
      XEUtils.filter('abc')
    ).toEqual([])
    expect(
      XEUtils.filter(function () { })
    ).toEqual([])
    expect(
      XEUtils.filter({ a: 11, b: 22 }, item => item > 22)
    ).toEqual([])
    expect(
      XEUtils.filter('abc', item => ['b', 'c'].includes(item))
    ).toEqual(['b', 'c'])
    expect(
      XEUtils.filter({ a: 11, b: 22 }, item => item > 11)
    ).toEqual([22])
    expect(
      XEUtils.filter([{ value: 11 }, { value: 22 }], item => item.value > 33)
    ).toEqual([])
    expect(
      XEUtils.filter([{ value: 11 }, { value: 22 }], item => item.value > 11)
    ).toEqual([{ value: 22 }])
    expect(
      XEUtils.filter([1, 2])
    ).toEqual([])
    expect(
      () => XEUtils.filter([1, 2], { a: 1 })
    ).toThrow(TypeError)
  })

  test('find()', () => {
    expect(
      XEUtils.find()
    ).toEqual(undefined)
    expect(
      XEUtils.find(null)
    ).toEqual(undefined)
    expect(
      XEUtils.find(undefined)
    ).toEqual(undefined)
    expect(
      XEUtils.find(0)
    ).toEqual(undefined)
    expect(
      XEUtils.find(-1)
    ).toEqual(undefined)
    expect(
      XEUtils.find(123)
    ).toEqual(undefined)
    expect(
      XEUtils.find('')
    ).toEqual(undefined)
    expect(
      XEUtils.find('abc')
    ).toEqual(undefined)
    expect(
      XEUtils.find({})
    ).toEqual(undefined)
    expect(
      XEUtils.find([])
    ).toEqual(undefined)
    expect(
      XEUtils.find(function () { })
    ).toEqual(undefined)
    expect(
      XEUtils.find({ a: 11, b: 22, c: 33, d: 11 }, item => item > 15)
    ).toEqual(22)
    expect(
      XEUtils.find([{ value: 11 }, { value: 22 }], item => item.value === 66)
    ).toEqual(undefined)
    expect(
      XEUtils.find([{ value: 11 }, { value: 22 }], item => item.value === 22)
    ).toEqual({ value: 22 })
    expect(
      XEUtils.find([], () => true)
    ).toEqual(undefined)
    expect(
      XEUtils.find('abc', item => item === 'b')
    ).toEqual('b')
    expect(
      () => XEUtils.find([1, 2], { a: 1 })
    ).toThrow(TypeError)
  })

  test('findLast()', () => {
    expect(
      XEUtils.findLast()
    ).toEqual(undefined)
    expect(
      XEUtils.findLast(null)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast(undefined)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast(0)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast(-1)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast(123)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast('')
    ).toEqual(undefined)
    expect(
      XEUtils.find('abc')
    ).toEqual(undefined)
    expect(
      XEUtils.findLast({})
    ).toEqual(undefined)
    expect(
      XEUtils.findLast([])
    ).toEqual(undefined)
    expect(
      XEUtils.findLast(function () { })
    ).toEqual(undefined)
    expect(
      XEUtils.findLast({ a: 11, b: 22, c: 33, d: 12 }, item => item > 15)
    ).toEqual(33)
    expect(
      XEUtils.findLast({ a: 11, b: 22, c: 33, d: 12 }, item => item > 15)
    ).toEqual(33)
    expect(
      XEUtils.findLast({ a: 11, b: 22, c: 33, d: 12 }, item => item > 99)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast([{ value: 11 }, { value: 22 }], item => item.value === 66)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast([{ a: 11, value: 22 }, { a: 22, value: 11 }, { a: 33, value: 22 }], item => item.value === 22)
    ).toEqual({ a: 33, value: 22 })
    expect(
      XEUtils.findLast([], () => true)
    ).toEqual(undefined)
    expect(
      XEUtils.findLast('abc', item => item === 'b')
    ).toEqual('b')
    expect(
      () => XEUtils.findLast([1, 2], { a: 1 })
    ).toThrow(TypeError)
  })

  test('findKey()', () => {
    expect(
      XEUtils.findKey()
    ).toEqual(undefined)
    expect(
      XEUtils.findKey([])
    ).toEqual(undefined)
    expect(
      XEUtils.findKey()
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(null)
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(undefined)
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(0)
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(-1)
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(123)
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(/\D/)
    ).toEqual(undefined)
    expect(
      XEUtils.findKey(function () { })
    ).toEqual(undefined)
    expect(
      XEUtils.findKey('')
    ).toEqual(undefined)
    expect(
      XEUtils.findKey('abc')
    ).toEqual(undefined)
    expect(
      XEUtils.findKey('abc', item => item === 'b')
    ).toEqual('1')
    expect(
      XEUtils.findKey([{ value: 11 }, { value: 22 }])
    ).toEqual(undefined)
    expect(
      XEUtils.findKey([{ value: 11 }, { value: 22 }], item => item.value === 22)
    ).toEqual('1')
    expect(
      XEUtils.findKey({ aa: 11, bb: 22, cc: 33 }, item => item === 22)
    ).toEqual('bb')
  })

  test('map()', () => {
    expect(
      XEUtils.map()
    ).toEqual([])
    expect(
      XEUtils.map(null)
    ).toEqual([])
    expect(
      XEUtils.map(undefined)
    ).toEqual([])
    expect(
      XEUtils.map(-1)
    ).toEqual([])
    expect(
      XEUtils.map(0)
    ).toEqual([])
    expect(
      XEUtils.map(123)
    ).toEqual([])
    expect(
      XEUtils.map(/\d/)
    ).toEqual([])
    expect(
      XEUtils.map('abc')
    ).toEqual([])
    expect(
      XEUtils.map([])
    ).toEqual([])
    expect(
      XEUtils.map({})
    ).toEqual([])
    expect(
      XEUtils.map(function () { })
    ).toEqual([])
    expect(
      XEUtils.map([], item => item.value)
    ).toEqual([])
    expect(
      XEUtils.map('abc', item => item)
    ).toEqual(['a', 'b', 'c'])
    expect(
      XEUtils.map({ a: 11, b: 22, c: 33 }, item => item)
    ).toEqual([11, 22, 33])
    expect(
      XEUtils.map([11, 22, 33], item => item * 2)
    ).toEqual([22, 44, 66])
    expect(
      XEUtils.map([{ value: 11 }, { value: 22 }], item => item.value)
    ).toEqual([11, 22])
    expect(
      () => XEUtils.map([1, 2], { a: 1 })
    ).toThrow(TypeError)
    expect(
      () => XEUtils.map([1, 2], 'a')
    ).toThrow(TypeError)
  })

  test('sum()', () => {
    expect(
      XEUtils.sum()
    ).toEqual(0)
    expect(
      XEUtils.sum(undefined)
    ).toEqual(0)
    expect(
      XEUtils.sum(0)
    ).toEqual(0)
    expect(
      XEUtils.sum(-1)
    ).toEqual(0)
    expect(
      XEUtils.sum(10)
    ).toEqual(0)
    expect(
      XEUtils.sum(null)
    ).toEqual(0)
    expect(
      XEUtils.sum('')
    ).toEqual(0)
    expect(
      XEUtils.sum(/\w/)
    ).toEqual(0)
    expect(
      XEUtils.sum({})
    ).toEqual(0)
    expect(
      XEUtils.sum([])
    ).toEqual(0)
    expect(
      XEUtils.sum(function () { })
    ).toEqual(0)
    expect(
      XEUtils.sum([22, 66, 88])
    ).toEqual(176)
    expect(
      XEUtils.sum([{ value: 11 }, { value: 22 }, { value: 66 }], 'value')
    ).toEqual(99)
    expect(
      XEUtils.sum({ val1: 21, val2: 34, val3: 47 })
    ).toEqual(102)
    expect(
      XEUtils.sum([0.26710027,
        30, 3, 0.0175, 18, 0.0145, 0.38, 13, 15600, 0.7, 14, 1.57, 1, 30, 760, 0.15,
        45, 1.6, 1, 1011.468, 13, 3, 1, 1.76, 0.018, 13, 15600, 3, 3, 80, 15600, 2.3,
        14.6, 485, 0.2749008, 760, 2.3, 760, 13, 123, 109.073, 760, 0.68, 0.68, 1900,
        14, 22.5, 1900, 1900, 15600, 2.05, 550, 1.23, 485, 13, 2.3, 0.2, 1900, 220,
        760, 20, 13, 1900, 485, 2050, 30, 0.65, 1, 500, 1.68, 30, 0.015, 3, 14, 1, 3,
        1.69, 13, 13, 1.68, 14.5, 1.75, 485
      ])
    ).toEqual(82733.09800107)
    expect(
      XEUtils.sum([0.26710027,
        30, 3, 0.0175, 18, 0.0145, 0.38, 13, 15600, 0.7, 14, 1.57, 1, 30, 760, 0.15,
        45, 1.6, 1, 1011.468, 13, 3, 1, 1.76, 0.018, 13, 15600, 3, 3, 80, 15600, 2.3,
        14.6, 485, 0.2749008, 760, 2.3, 760, 13, 123, 109.073, 760, 0.68, 0.68, 1900,
        14, 22.5, 1900, 1900, 15600, 2.05, 550, 1.23, 485, 13, 2.3, 0.2, 1900, 220,
        760, 20, 13, 1900, 485, 2050, 30, 0.65, 1, 500, 1.68, 30, 0.015, 3, 14, 1, 3,
        1.69, 13, 13, 1.68, 14.5, 1.75, 485
      ]) === XEUtils.sum([
        30, 3, 0.0175, 18, 0.0145, 0.38, 13, 15600, 0.7, 14, 1.57, 1, 30, 760, 0.15,
        45, 1.6, 1, 1011.468, 13, 3, 1, 1.76, 0.018, 13, 15600, 3, 3, 80, 15600, 2.3,
        14.6, 485, 0.2749008, 760, 2.3, 760, 13, 123, 109.073, 760, 0.68, 0.68, 1900,
        14, 22.5, 1900, 1900, 15600, 2.05, 550, 1.23, 485, 13, 2.3, 0.2, 1900, 220,
        760, 20, 13, 1900, 485, 2050, 30, 0.65, 1, 500, 1.68, 30, 0.015, 3, 14, 1, 3,
        1.69, 13, 13, 1.68, 14.5, 1.75, 485, 0.26710027
      ])
    ).toEqual(true)

    const numList = [11, 33, 88, 99, 3, 55, 6, 1, 5]
    expect(XEUtils.sum(numList)).toEqual(301)
    expect(numList).toEqual([11, 33, 88, 99, 3, 55, 6, 1, 5])
    expect(
      XEUtils.sum([1, '2', 3])
    ).toEqual(6)
    expect(
      XEUtils.sum([NaN])
    ).toEqual(0)
    expect(
      XEUtils.sum([NaN, 1])
    ).toEqual(1)
    expect(
      XEUtils.sum([0.1, 0.2])
    ).toEqual(0.3)
    expect(
      XEUtils.sum([1, 2], item => item * 2)
    ).toEqual(6)
    expect(
      XEUtils.sum('123')
    ).toEqual(6)
  })

  test('mean()', () => {
    expect(
      XEUtils.mean()
    ).toEqual(0)
    expect(
      XEUtils.mean(undefined)
    ).toEqual(0)
    expect(
      XEUtils.mean(0)
    ).toEqual(0)
    expect(
      XEUtils.mean(-1)
    ).toEqual(0)
    expect(
      XEUtils.mean(10)
    ).toEqual(0)
    expect(
      XEUtils.mean(null)
    ).toEqual(0)
    expect(
      XEUtils.mean('')
    ).toEqual(0)
    expect(
      XEUtils.mean(/\w/)
    ).toEqual(0)
    expect(
      XEUtils.mean([])
    ).toEqual(0)
    expect(
      XEUtils.mean({})
    ).toEqual(0)
    expect(
      XEUtils.mean(function () { })
    ).toEqual(0)
    expect(
      XEUtils.mean({ val1: 21, val2: 34, val3: 47 })
    ).toEqual(34)
    expect(
      XEUtils.mean([22, 66, 60, 60])
    ).toEqual(52)
    expect(
      XEUtils.mean([{ value: 34 }, { value: 22 }], 'value')
    ).toEqual(28)
    expect(
      XEUtils.mean([{ value: 11 }, { value: 22 }, { value: 66 }], item => item.value * 2)
    ).toEqual(66)
    expect(
      XEUtils.mean({ val1: 21, val2: 34, val3: 45, val4: 55 })
    ).toEqual(38.75)
    expect(
      XEUtils.mean([NaN])
    ).toEqual(0)
    expect(
      XEUtils.mean([1, '2', 3])
    ).toEqual(2)
    expect(
      XEUtils.mean([5])
    ).toEqual(5)
  })

  test('reduce()', () => {
  // ---- falsy / 非容器输入 ----
    expect(
      XEUtils.reduce()
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(null)
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(undefined)
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(0)
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(-1)
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(333)
    ).toEqual(undefined)
    expect(
      XEUtils.reduce('')
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(function () { })
    ).toEqual(undefined)
    expect(
      XEUtils.reduce(null, (previous, item) => previous + item)
    ).toEqual(undefined)

    // ---- 空容器：无初始值返回 undefined（当前契约，不抛错） ----
    expect(
      XEUtils.reduce({}, (previous, item) => previous + item)
    ).toBe(undefined)
    expect(
      XEUtils.reduce([], (previous, item) => previous + item)
    ).toBe(undefined)
    // 空容器 + 初始值：直接返回初始值
    expect(
      XEUtils.reduce({}, (previous, item) => previous + item, 10)
    ).toBe(10)
    expect(
      XEUtils.reduce([], (previous, item) => previous + item, 10)
    ).toBe(10)

    // ---- 数组路径（原生 reduce 存在时走快路径） ----
    expect(
      XEUtils.reduce([22, 66, 88], (previous, item) => previous + item)
    ).toEqual(176)
    expect(
      XEUtils.reduce([22, 66, 88], (previous, item) => previous + item, 0)
    ).toEqual(176)
    expect(
      XEUtils.reduce([{ num: 11 }, { num: 22 }, { num: 33 }], (previous, item) => previous + item.num, 0)
    ).toEqual(66)
    // 单元素
    expect(
      XEUtils.reduce([5], (previous, item) => previous + item)
    ).toBe(5)
    expect(
      XEUtils.reduce([5], (previous, item) => previous + item, 10)
    ).toBe(15)

    // ---- 对象路径（无原生 reduce，走手动累加，验证 isInitialVal 修复） ----
    // 无初始值：previous 取第一个值，从第二个开始
    expect(
      XEUtils.reduce({ a: 1, b: 2, c: 3 }, (previous, item) => previous + item)
    ).toBe(6)
    // 有初始值：previous 从初始值开始，从第一个元素开始
    expect(
      XEUtils.reduce({ a: 1, b: 2 }, (previous, item) => previous + item, 10)
    ).toBe(13)
    // 单元素对象
    expect(
      XEUtils.reduce({ a: 5 }, (previous, item) => previous + item)
    ).toBe(5)
    expect(
      XEUtils.reduce({ a: 5 }, (previous, item) => previous + item, 10)
    ).toBe(15)

    // ---- 类数组路径（arguments 无原生 reduce，走手动累加） ----
    function makeArgs () { return arguments }
    expect(
      XEUtils.reduce(makeArgs(1, 2, 3), (previous, item) => previous + item)
    ).toBe(6)
    expect(
      XEUtils.reduce(makeArgs(1, 2, 3), (previous, item) => previous + item, 10)
    ).toBe(16)

    // ---- callback 参数签名：数组路径 (previous, item, index, array) ----
    const arrayCalls = []
    XEUtils.reduce([10, 20, 30], (previous, item, index, arr) => {
      arrayCalls.push([previous, item, index, arr.length])
      return previous + item
    }, 0)
    expect(arrayCalls).toEqual([
      [0, 10, 0, 3],
      [10, 20, 1, 3],
      [30, 30, 2, 3]
    ])

    // ---- callback 参数签名：对象路径第三参是序号，不是键 ----
    const objectCalls = []
    XEUtils.reduce({ x: 1, y: 2 }, (previous, item, index) => {
      objectCalls.push([previous, item, index])
      return previous + item
    }, 0)
    expect(objectCalls).toEqual([
      [0, 1, 0],
      [1, 2, 1]
    ])

    // ---- 无初始值时对象路径起点：第一个元素不参与首轮回调 ----
    const noInitCalls = []
    XEUtils.reduce({ a: 1, b: 2, c: 3 }, (previous, item) => {
      noInitCalls.push([previous, item])
      return previous + item
    })
    // 首轮 previous 已是 a=1，从 b=2 开始回调，共 2 次
    expect(noInitCalls).toEqual([
      [1, 2],
      [3, 3]
    ])
    // 空集合有初始值时返回初始值（对齐 lodash）
    expect(
      XEUtils.reduce(null, (previous, item) => previous + item, 0)
    ).toEqual(0)
    expect(
      XEUtils.reduce(undefined, (previous, item) => previous + item, 0)
    ).toEqual(0)
    expect(
      XEUtils.reduce([], (previous, item) => previous + item, 0)
    ).toEqual(0)
    expect(
      XEUtils.reduce({}, (previous, item) => previous + item, 0)
    ).toEqual(0)
    expect(
      XEUtils.reduce('abc', (previous, item) => previous + item)
    ).toEqual('abc')
  })

  test('copyWithin()', () => {
    expect(
      XEUtils.copyWithin([11, 22, 33, 44], 0, 2)
    ).toEqual([33, 44, 33, 44])
    expect(
      XEUtils.copyWithin([11, 22, 33, 44], 0, -1)
    ).toEqual([44, 22, 33, 44])
    expect(
      XEUtils.copyWithin([], 0, 1)
    ).toEqual([])
    expect(
      XEUtils.copyWithin([1, 2, 3, 4], -2)
    ).toEqual([1, 2, 1, 2])
    const cwArr = [1, 2, 3]
    expect(XEUtils.copyWithin(cwArr, 1)).toBe(cwArr)
    expect(cwArr).toEqual([1, 1, 2])
    // 非数组入参 → TypeError
    expect(() => XEUtils.copyWithin(null, 1)).toThrow(TypeError)
  })

  test('chunk()', () => {
    expect(
      XEUtils.chunk()
    ).toEqual([])
    expect(
      XEUtils.chunk(0)
    ).toEqual([])
    expect(
      XEUtils.chunk(-1)
    ).toEqual([])
    expect(
      XEUtils.chunk('')
    ).toEqual([])
    expect(
      XEUtils.chunk(123)
    ).toEqual([])
    expect(
      XEUtils.chunk('123')
    ).toEqual([])
    expect(
      XEUtils.chunk(/\d/)
    ).toEqual([])
    expect(
      XEUtils.chunk(null)
    ).toEqual([])
    expect(
      XEUtils.chunk(undefined)
    ).toEqual([])
    expect(
      XEUtils.chunk({})
    ).toEqual([])
    expect(
      XEUtils.chunk([])
    ).toEqual([])
    expect(
      XEUtils.chunk(function () { })
    ).toEqual([])
    expect(
      XEUtils.chunk(['a', 'b', 'c', 'd'])
    ).toEqual([['a'], ['b'], ['c'], ['d']])
    expect(
      XEUtils.chunk(['a', 'b', 'c', 'd'], 2)
    ).toEqual([['a', 'b'], ['c', 'd']])
    expect(
      XEUtils.chunk(['a', 'b', 'c', 'd'], 3)
    ).toEqual([['a', 'b', 'c'], ['d']])
    expect(
      XEUtils.chunk([1, 2, 3], 0)
    ).toEqual([[1], [2], [3]])
    expect(
      XEUtils.chunk([1, 2, 3], -1)
    ).toEqual([[1, 2, 3]])
    expect(
      XEUtils.chunk([1, 2, 3], NaN)
    ).toEqual([[1], [2], [3]])
    expect(
      XEUtils.chunk([1, 2, 3], 1.5)
    ).toEqual([[1], [2], [3]])
    expect(
      XEUtils.chunk([1, 2, 3], 2.9)
    ).toEqual([[1, 2], [3]])
    expect(
      XEUtils.chunk([1, 2, 3], '2')
    ).toEqual([[1, 2], [3]])
    expect(
      XEUtils.chunk([1, 2, 3], 5)
    ).toEqual([[1, 2, 3]])
    expect(
      XEUtils.chunk([1, 2, 3], 3)
    ).toEqual([[1, 2, 3]])
    expect(
      XEUtils.chunk([], 2)
    ).toEqual([])
    expect(
      XEUtils.chunk(null, 2)
    ).toEqual([])
    expect(
      XEUtils.chunk('abc', 2)
    ).toEqual([])
    // size 边界：0/NaN 视为逐元素分组，负数视为整体一块
    expect(
      XEUtils.chunk(['a', 'b', 'c', 'd'], 0)
    ).toEqual([['a'], ['b'], ['c'], ['d']])
    expect(
      XEUtils.chunk(['a', 'b', 'c', 'd'], NaN)
    ).toEqual([['a'], ['b'], ['c'], ['d']])
    expect(
      XEUtils.chunk(['a', 'b', 'c', 'd'], -1)
    ).toEqual([['a', 'b', 'c', 'd']])
  })

  test('zip()', () => {
    expect(
      XEUtils.zip()
    ).toEqual([])
    expect(
      XEUtils.zip(null)
    ).toEqual([])
    expect(
      XEUtils.zip(undefined)
    ).toEqual([])
    expect(
      XEUtils.zip(-1)
    ).toEqual([])
    expect(
      XEUtils.zip(0)
    ).toEqual([])
    expect(
      XEUtils.zip(123)
    ).toEqual([])
    expect(
      XEUtils.zip('')
    ).toEqual([])
    expect(
      XEUtils.zip(/\w/)
    ).toEqual([])
    expect(
      XEUtils.zip({})
    ).toEqual([])
    expect(
      XEUtils.zip([])
    ).toEqual([])
    expect(
      XEUtils.zip(function () { })
    ).toEqual([])
    expect(
      XEUtils.zip(['name1', 'name2', 'name3'], [true, true, false], [30, 40, 20])
    ).toEqual([['name1', true, 30], ['name2', true, 40], ['name3', false, 20]])
    expect(
      XEUtils.zip(['a', 'b'], ['x'])
    ).toEqual([['a', 'x'], ['b', undefined]])
    expect(
      XEUtils.zip(['a', 'b'])
    ).toEqual([['a'], ['b']])
    expect(
      XEUtils.zip([], [])
    ).toEqual([])
  })

  test('unzip()', () => {
    expect(
      XEUtils.unzip()
    ).toEqual([])
    expect(
      XEUtils.unzip(null)
    ).toEqual([])
    expect(
      XEUtils.unzip(undefined)
    ).toEqual([])
    expect(
      XEUtils.unzip(-1)
    ).toEqual([])
    expect(
      XEUtils.unzip(0)
    ).toEqual([])
    expect(
      XEUtils.unzip(123)
    ).toEqual([])
    expect(
      XEUtils.unzip('')
    ).toEqual([])
    expect(
      XEUtils.unzip(/\d/)
    ).toEqual([])
    expect(
      XEUtils.unzip({})
    ).toEqual([])
    expect(
      XEUtils.unzip([])
    ).toEqual([])
    expect(
      XEUtils.unzip(function () { })
    ).toEqual([])
    expect(
      XEUtils.unzip([['name1', true, 30], ['name2', true, 40], ['name3', false, 20]])
    ).toEqual([['name1', 'name2', 'name3'], [true, true, false], [30, 40, 20]])
    // 非数组元素被过滤（对齐 lodash）
    expect(
      XEUtils.unzip(['a', 1])
    ).toEqual([])
    expect(
      XEUtils.unzip(['abc'])
    ).toEqual([])
    expect(
      XEUtils.unzip([['a', 1], null, ['b', 2, 3]])
    ).toEqual([['a', 'b'], [1, 2], [undefined, 3]])
    expect(
      XEUtils.unzip([['a', 'b'], ['x']])
    ).toEqual([['a', 'x'], ['b', undefined]])
  })

  test('zipObject()', () => {
    expect(
      XEUtils.zipObject()
    ).toEqual({})
    expect(
      XEUtils.zipObject(null)
    ).toEqual({})
    expect(
      XEUtils.zipObject(undefined)
    ).toEqual({})
    expect(
      XEUtils.zipObject(0)
    ).toEqual({})
    expect(
      XEUtils.zipObject(-1)
    ).toEqual({})
    expect(
      XEUtils.zipObject(123)
    ).toEqual({})
    expect(
      XEUtils.zipObject(/\d/)
    ).toEqual({})
    expect(
      XEUtils.zipObject(null)
    ).toEqual({})
    expect(
      XEUtils.zipObject(undefined)
    ).toEqual({})
    expect(
      XEUtils.zipObject(false)
    ).toEqual({})
    expect(
      XEUtils.zipObject({})
    ).toEqual({})
    expect(
      XEUtils.zipObject([])
    ).toEqual({})
    expect(
      XEUtils.zipObject(function () { })
    ).toEqual({})
    expect(
      XEUtils.zipObject({ a: 'aa', b: 'bb' }, [11, 22, 33])
    ).toEqual({ aa: 11, bb: 22 })
    expect(
      XEUtils.zipObject({ 0: 'aa', 1: 'bb', 2: 'cc' }, [11, 22])
    ).toEqual({ aa: 11, bb: 22, cc: undefined })
    expect(
      XEUtils.zipObject(['aa', 'bb', 'cc'], [11, 22, 33])
    ).toEqual({ aa: 11, bb: 22, cc: 33 })
    expect(
      XEUtils.zipObject(['aa', 'bb', 'cc'], [11, 22])
    ).toEqual({ aa: 11, bb: 22, cc: undefined })
    expect(
      XEUtils.zipObject(['a', 'b'])
    ).toEqual({ a: undefined, b: undefined })
    expect(
      XEUtils.zipObject(['a'], [1, 2, 3])
    ).toEqual({ a: 1 })
    expect(
      XEUtils.zipObject(null, [1, 2])
    ).toEqual({})
    expect(
      XEUtils.zipObject('ab', [1, 2])
    ).toEqual({ a: 1, b: 2 })
  })

  test('flatten()', () => {
  // ---- falsy / 非数组输入 ----
    expect(
      XEUtils.flatten()
    ).toEqual([])
    expect(
      XEUtils.flatten(null)
    ).toEqual([])
    expect(
      XEUtils.flatten(undefined)
    ).toEqual([])
    expect(
      XEUtils.flatten(0)
    ).toEqual([])
    expect(
      XEUtils.flatten(NaN)
    ).toEqual([])
    expect(
      XEUtils.flatten(false)
    ).toEqual([])
    expect(
      XEUtils.flatten('')
    ).toEqual([])
    expect(
      XEUtils.flatten('abc')
    ).toEqual([])
    expect(
      XEUtils.flatten([])
    ).toEqual([])
    expect(
      XEUtils.flatten({})
    ).toEqual([])
    expect(
      XEUtils.flatten({ 0: 1, 1: 2, length: 2 })
    ).toEqual([])
    expect(
      XEUtils.flatten(/\d/)
    ).toEqual([])
    expect(
      XEUtils.flatten(function () { })
    ).toEqual([])
    expect(
      XEUtils.flatten(new Set([1, 2]))
    ).toEqual([])
    expect(
      XEUtils.flatten(new Map())
    ).toEqual([])

    // ---- 一维数组：原样返回内容 ----
    expect(
      XEUtils.flatten([1, 2, 3])
    ).toEqual([1, 2, 3])
    expect(
      XEUtils.flatten([])
    ).toEqual([])

    // ---- 浅层展开（deep 不传 / false） ----
    expect(
      XEUtils.flatten([[1, 2, 3], [4, 5, 6], [7, 8]])
    ).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    expect(
      XEUtils.flatten([1, [2, [3, [4]], 5]])
    ).toEqual([1, 2, [3, [4]], 5])
    expect(
      XEUtils.flatten([[1], [2], [3]])
    ).toEqual([1, 2, 3])
    expect(
      XEUtils.flatten([[], [], []])
    ).toEqual([])
    expect(
      XEUtils.flatten([1, [], 2, [], 3])
    ).toEqual([1, 2, 3])

    // ---- deep 参数为各种 falsy：都按浅层处理 ----
    expect(
      XEUtils.flatten([1, [2, [3]]], false)
    ).toEqual([1, 2, [3]])
    expect(
      XEUtils.flatten([1, [2, [3]]], 0)
    ).toEqual([1, 2, [3]])
    expect(
      XEUtils.flatten([1, [2, [3]]], null)
    ).toEqual([1, 2, [3]])
    expect(
      XEUtils.flatten([1, [2, [3]]], undefined)
    ).toEqual([1, 2, [3]])
    expect(
      XEUtils.flatten([1, [2, [3]]], '')
    ).toEqual([1, 2, [3]])

    // ---- deep 参数为 truthy：全部展开 ----
    expect(
      XEUtils.flatten([1, [2, [3, [4]], 5]], true)
    ).toEqual([1, 2, 3, 4, 5])
    expect(
      XEUtils.flatten([1, [2, [3]]], 1)
    ).toEqual([1, 2, 3])
    expect(
      XEUtils.flatten([1, [2, [3]]], 'true')
    ).toEqual([1, 2, 3])

    // ---- 深层嵌套 ----
    expect(
      XEUtils.flatten([1, [2, [3, [4]], [[[5], [6, [7]]]]]], true)
    ).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(
      XEUtils.flatten([[[[[1]]]]], true)
    ).toEqual([1])
    expect(
      XEUtils.flatten([[], [[]], [[[]]]], true)
    ).toEqual([])

    // ---- 混合类型：只展开数组，其他原样保留 ----
    expect(
      XEUtils.flatten([null, undefined, [1, 2], 'a', [true, false]])
    ).toEqual([null, undefined, 1, 2, 'a', true, false])
    const obj = { a: 1 }
    expect(
      XEUtils.flatten([[obj], [obj]])
    ).toEqual([obj, obj])
    // 对象引用应保留，不深拷贝
    const flat = XEUtils.flatten([[obj]])
    expect(flat[0]).toBe(obj)

    // ---- 返回的是新数组，不修改原数组 ----
    const src = [1, [2, 3], [4, [5]]]
    const srcCopy = JSON.parse(JSON.stringify(src))
    const flatArr = XEUtils.flatten(src)
    expect(flatArr).not.toBe(src)
    expect(src).toEqual(srcCopy)
    expect(src[1]).toEqual([2, 3])

    const src2 = [1, [2, 3]]
    const flatDeep = XEUtils.flatten(src2, true)
    expect(flatDeep).not.toBe(src2)
    expect(src2).toEqual([1, [2, 3]])

    // ---- 空数组引用：返回 []，不等于原数组 ----
    const empty = []
    expect(XEUtils.flatten(empty)).toEqual([])
    expect(XEUtils.flatten(empty)).not.toBe(empty)
  })

  test('toArray()', () => {
    expect(
      XEUtils.toArray()
    ).toEqual([])
    expect(
      XEUtils.toArray(null)
    ).toEqual([])
    expect(
      XEUtils.toArray(undefined)
    ).toEqual([])
    expect(
      XEUtils.toArray(0)
    ).toEqual([])
    expect(
      XEUtils.toArray('')
    ).toEqual([])
    expect(
      XEUtils.toArray(true)
    ).toEqual([])
    expect(
      XEUtils.toArray(/1,2,3/)
    ).toEqual([])
    expect(
      XEUtils.toArray([])
    ).toEqual([])
    expect(
      XEUtils.toArray({})
    ).toEqual([])
    expect(
      XEUtils.toArray(10)
    ).toEqual([])
    expect(
      XEUtils.toArray(function () { })
    ).toEqual([])
    expect(
      XEUtils.toArray({ name: 'test1', age: 25 })
    ).toEqual(['test1', 25])
    expect(
      XEUtils.toArray({ a: 1, b: 2 })
    ).toEqual([1, 2])
    expect(
      XEUtils.toArray('abc')
    ).toEqual(['a', 'b', 'c'])
    const toArrayMethod = function () {
      expect(
        XEUtils.toArray(arguments)
      ).toEqual([1, 2])
    }
    toArrayMethod(1, 2)
  })

  test('includeArrays()', () => {
    expect(
      XEUtils.includeArrays()
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(null)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(null, null)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(null, undefined)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(undefined, null)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(undefined, undefined)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(undefined, -1)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(-1, undefined)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(null, [])
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(0, undefined)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(undefined, null)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays(0, -1)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays({}, [])
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([], 0)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([], null)
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([], {})
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([11, 22, 33], { 0: 11, 1: 22 })
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([11, 22, 33], [11, 22, 33, 44])
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([], [])
    ).toEqual(true)
    expect(
      XEUtils.includeArrays([11, 22, 33], [])
    ).toEqual(true)
    expect(
      XEUtils.includeArrays([11, 22, 33], [11])
    ).toEqual(true)
    expect(
      XEUtils.includeArrays([11, 22, 33], [22, 33])
    ).toEqual(true)
    expect(
      XEUtils.includeArrays([11, 22, 33], [22, 44])
    ).toEqual(false)
    expect(
      XEUtils.includeArrays([NaN, 1], [NaN])
    ).toEqual(true)
    expect(
      XEUtils.includeArrays([1, 1, 2], [1, 2])
    ).toEqual(true)
  })

  test('pluck()', () => {
    expect(
      XEUtils.pluck()
    ).toEqual([])
    expect(
      XEUtils.pluck(null)
    ).toEqual([])
    expect(
      XEUtils.pluck(undefined)
    ).toEqual([])
    expect(
      XEUtils.pluck(-1)
    ).toEqual([])
    expect(
      XEUtils.pluck(0)
    ).toEqual([])
    expect(
      XEUtils.pluck(123)
    ).toEqual([])
    expect(
      XEUtils.pluck(/\d/)
    ).toEqual([])
    expect(
      XEUtils.pluck([])
    ).toEqual([])
    expect(
      XEUtils.pluck({})
    ).toEqual([])
    expect(
      XEUtils.pluck(function () { })
    ).toEqual([])
    expect(
      XEUtils.pluck([{ a: 11, b: 22 }, { a: 33, b: 44 }], 'a')
    ).toEqual([11, 33])
    expect(
      XEUtils.pluck([[11, 22, 33], [44, 55, 66]], 1)
    ).toEqual([22, 55])
    expect(
      XEUtils.pluck([], 'a')
    ).toEqual([])
    expect(
      XEUtils.pluck([{}, { a: 1 }], 'a')
    ).toEqual([undefined, 1])
    expect(
      XEUtils.pluck([null, { a: 2 }], 'a')
    ).toEqual([undefined, 2])
    expect(
      XEUtils.pluck([{ a: { b: 1 } }], 'a.b')
    ).toEqual([undefined])
  })

  test('invoke()', () => {
    expect(
      XEUtils.invoke()
    ).toEqual([])
    expect(
      XEUtils.invoke(null)
    ).toEqual([])
    expect(
      XEUtils.invoke(undefined)
    ).toEqual([])
    expect(
      XEUtils.invoke(-1)
    ).toEqual([])
    expect(
      XEUtils.invoke(0)
    ).toEqual([])
    expect(
      XEUtils.invoke([])
    ).toEqual([])
    expect(
      XEUtils.invoke({})
    ).toEqual([])
    expect(
      XEUtils.invoke([
        [3, 1, 6, 7],
        [3, 2, 1, 8],
        [3, 2, 5, 9, 6],
        [3, 3, 1, 2]
      ], 'sort')
    ).toEqual([
      [1, 3, 6, 7],
      [1, 2, 3, 8],
      [2, 3, 5, 6, 9],
      [1, 2, 3, 3]
    ])
    expect(
      XEUtils.invoke(['123', '456'], 'split')
    ).toEqual([['123'], ['456']])
    expect(
      XEUtils.invoke([123, 456], String.prototype.split, '')
    ).toEqual([['1', '2', '3'], ['4', '5', '6']])
    expect(
      XEUtils.invoke([{ a: { b: [2, 0, 1] } }, { a: { b: [2, 1] } }, { a: { b: [4, 8, 1] } }], ['a', 'b', 'sort'])
    ).toEqual([[0, 1, 2], [1, 2], [1, 4, 8]])
    expect(
      XEUtils.invoke([], 'sort')
    ).toEqual([])
    expect(
      XEUtils.invoke([{ a: 1 }], 'b')
    ).toEqual([undefined])
    expect(
      XEUtils.invoke([1, 2], 'toFixed', 1)
    ).toEqual(['1.0', '2.0'])
    expect(
      XEUtils.invoke([[3, 1, 2]], 'slice', 1)
    ).toEqual([[1, 2]])
    expect(
      XEUtils.invoke([{ a: {} }], ['a', 'b', 'sort'])
    ).toEqual([undefined])
  })

  test('toArrayTree() keeps empty fields on wrapped records in strict mode', () => {
    const items = []
    const row = { id: 1, items }
    const [node] = XEUtils.toArrayTree([row], { strict: true, data: 'row', children: 'items' })

    expect(node.row).toBe(row)
    expect(row.items).toBe(items)
  })

  test('toArrayTree()', () => {
    expect(
      XEUtils.toArrayTree()
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(null)
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(0)
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(-1)
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(123)
    ).toEqual([])
    expect(
      XEUtils.toArrayTree([])
    ).toEqual([])
    expect(
      XEUtils.toArrayTree({})
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(function () { })
    ).toEqual([])
    const list1 = [
      { id: 1, name: '111' },
      { id: 2, parentId: 1, name: '222' },
      { id: 3, name: '333' },
      { id: 4, parentId: 2, name: '444' }
    ]
    expect(
      XEUtils.toArrayTree(list1)
    ).toEqual([
      {
        id: 1,
        name: '111',
        children: [
          {
            id: 2,
            parentId: 1,
            name: '222',
            children: [
              {
                id: 4,
                parentId: 2,
                name: '444',
                children: []
              }
            ]
          }
        ]
      },
      {
        id: 3,
        name: '333',
        children: []
      }
    ])
    const list2 = [
      { id: 1, name: '111', seq: 5 },
      { id: 2, parentId: 1, name: '222', seq: 3 },
      { id: 3, name: '333', seq: 6 },
      { id: 4, parentId: 2, name: '444', seq: 2 },
      { id: 5, parentId: 1, name: '555', seq: 1 }
    ]
    expect(
      XEUtils.toArrayTree(list2, { sortKey: 'seq' })
    ).toEqual([
      {
        id: 1,
        name: '111',
        seq: 5,
        children: [
          {
            id: 5,
            parentId: 1,
            name: '555',
            seq: 1,
            children: []
          },
          {
            id: 2,
            parentId: 1,
            name: '222',
            seq: 3,
            children: [
              {
                id: 4,
                parentId: 2,
                name: '444',
                seq: 2,
                children: []
              }
            ]
          }
        ]
      },
      {
        id: 3,
        name: '333',
        seq: 6,
        children: []
      }
    ])
    const list3 = [
      { id: 1, name: '111' },
      { id: 2, parentId: 1, name: '222' },
      { id: 3, name: '333' },
      { id: 4, parentId: 2, name: '444' },
      { id: 5, parentId: 22, name: '555' }
    ]
    expect(
      XEUtils.toArrayTree(list3, { data: 'data' })
    ).toEqual([
      {
        data: { id: 1, name: '111' },
        id: 1,
        children: [
          {
            data: { id: 2, parentId: 1, name: '222' },
            id: 2,
            parentId: 1,
            children: [
              {
                data: { id: 4, parentId: 2, name: '444' },
                id: 4,
                parentId: 2,
                children: []
              }
            ]
          }
        ]
      },
      {
        data: { id: 3, name: '333' },
        id: 3,
        children: []
      },
      {
        data: { id: 5, parentId: 22, name: '555' },
        id: 5,
        parentId: 22,
        children: []
      }
    ])
    const list4 = [
      { id: 1, name: '111' },
      { id: 2, parentId: 1, name: '222' },
      { id: 3, name: '333' },
      { id: 4, parentId: 2, name: '444' },
      { id: 5, parentId: 22, name: '555' }
    ]
    expect(
      XEUtils.toArrayTree(list4, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', data: 'data' })
    ).toEqual([
      {
        data: { id: 1, name: '111' },
        id: 1,
        children: [
          {
            data: { id: 2, parentId: 1, name: '222' },
            id: 2,
            parentId: 1,
            children: [
              {
                data: { id: 4, parentId: 2, name: '444' },
                id: 4,
                parentId: 2,
                children: []
              }
            ]
          }
        ]
      },
      {
        data: { id: 3, name: '333' },
        id: 3,
        children: []
      }
    ])

    const list5 = [
      { id: 'root', parentId: null, label: '根节点 root' },
      { id: 'null', parentId: 'root', label: '主键为字符串 "null" 的子节点' },
      { id: 'undefined', parentId: 'root', label: '主键为字符串 "undefined" 的子节点' },
      { id: 1, parentId: 'root', label: '数字 1 节点' },
      { id: '2', parentId: 'root', label: '字符串 "2" 节点' }
    ]
    expect(
      XEUtils.toArrayTree(list5, { parentKey: 'parentId', key: 'id', children: 'children' })
    ).toEqual([
      {
        id: 'root',
        parentId: null,
        label: '根节点 root',
        children: [
          { id: 'null', parentId: 'root', label: '主键为字符串 "null" 的子节点', children: [] },
          { id: 'undefined', parentId: 'root', label: '主键为字符串 "undefined" 的子节点', children: [] },
          { id: 1, parentId: 'root', label: '数字 1 节点', children: [] },
          { id: '2', parentId: 'root', label: '字符串 "2" 节点', children: [] }
        ]
      }
    ])

    const list7 = [
      { id: 0, parentId: undefined, label: '根节点 0' },
      { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' },
      { id: '2', parentId: null, label: '主键为字符串 "2" 的子节点' },
      { id: 3, parentId: '2', label: '数字 3 节点' },
      { id: '4', parentId: '2', label: '字符串 "4" 节点' }
    ]
    expect(
      XEUtils.toArrayTree(list7, { strict: true, parentKey: 'parentId', key: 'id', children: 'children' })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list7, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootParentValue: null })
    ).toEqual([
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list7, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootParentValue: 9 })
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(list7, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootParentValue: undefined })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])

    const list8 = [
      { id: 0, parentId: undefined, label: '根节点 0' },
      { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' },
      { id: '2', parentId: null, label: '主键为字符串 "2" 的子节点' },
      { id: 3, parentId: '2', label: '数字 3 节点' },
      { id: '4', parentId: '2', label: '字符串 "4" 节点' }
    ]
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: [] })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: [-1] })
    ).toEqual([])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: null })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: undefined })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: ['1'] })
    ).toEqual([
      { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: [1] })
    ).toEqual([
      { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: [0] })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: ['0'] })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list8, { strict: true, parentKey: 'parentId', key: 'id', children: 'children', rootValues: ['0', '2'] })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点' }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点' },
          { id: '4', parentId: '2', label: '字符串 "4" 节点' }
        ]
      }
    ])
    expect(
      XEUtils.toArrayTree(list8, { parentKey: 'parentId', key: 'id', children: 'children', rootValues: ['0', '2'] })
    ).toEqual([
      {
        id: 0,
        parentId: undefined,
        label: '根节点 0',
        children: [
          { id: '1', parentId: 0, label: '主键为字符串 "1" 的子节点', children: [] }
        ]
      },
      {
        id: '2',
        parentId: null,
        label: '主键为字符串 "2" 的子节点',
        children: [
          { id: 3, parentId: '2', label: '数字 3 节点', children: [] },
          { id: '4', parentId: '2', label: '字符串 "4" 节点', children: [] }
        ]
      }
    ])

    const list9 = [
      { id: 1, name: '111' },
      { id: 2, parentId: 1, name: '222' },
      { id: 3, name: '333' },
      { id: 4, parentId: 2, name: '444' },
      { id: 5, parentId: 22, name: '555' }
    ]
    expect(
      XEUtils.toArrayTree(list9, { parentKey: 'parentId', key: 'id', children: 'children' })
    ).toEqual([
      {
        id: 1,
        parentId: undefined,
        name: '111',
        children: [
          {
            id: 2,
            name: '222',
            parentId: 1,
            children: [
              { id: 4, name: '444', parentId: 2, children: [] }
            ]
          }
        ]
      },
      { id: 3, name: '333', parentId: undefined, children: [] },
      { id: 5, parentId: 22, name: '555', children: [] }
    ])
    expect(
      XEUtils.toArrayTree(list9, { parentKey: 'parentId', key: 'id', children: 'children', rootParentValue: 22 })
    ).toEqual([
      { id: 5, parentId: 22, name: '555', children: [] }
    ])
    expect(
      XEUtils.toArrayTree(list9, { parentKey: 'parentId', key: 'id', children: 'children', rootValues: [3, 5] })
    ).toEqual([
      { id: 3, name: '333', parentId: undefined, children: [] },
      { id: 5, parentId: 22, name: '555', children: [] }
    ])
  })

  test('toTreeArray()', () => {
    expect(
      XEUtils.toTreeArray()
    ).toEqual([])
    expect(
      XEUtils.toTreeArray(null)
    ).toEqual([])
    expect(
      XEUtils.toTreeArray(0)
    ).toEqual([])
    expect(
      XEUtils.toTreeArray(-1)
    ).toEqual([])
    expect(
      XEUtils.toTreeArray(123)
    ).toEqual([])
    expect(
      XEUtils.toTreeArray([])
    ).toEqual([])
    expect(
      XEUtils.toTreeArray({})
    ).toEqual([])
    expect(
      XEUtils.toTreeArray(function () { })
    ).toEqual([])
    const list1 = [
      {
        id: 1,
        name: '111',
        children: [
          {
            id: 2,
            parentId: 1,
            name: '222',
            children: [
              {
                id: 4,
                parentId: 2,
                name: '444',
                children: []
              }
            ]
          }
        ]
      },
      {
        id: 3,
        name: '333',
        children: []
      }
    ]
    expect(
      XEUtils.toTreeArray(list1)
    ).toEqual([
      list1[0],
      list1[0].children[0],
      list1[0].children[0].children[0],
      list1[1]
    ])

    const list2 = [
      {
        data: { id: 1, name: '111' },
        id: 1,
        children: [
          {
            data: { id: 2, parentId: 1, name: '222' },
            id: 2,
            parentId: 1,
            children: [
              {
                data: { id: 4, parentId: 2, name: '444' },
                id: 4,
                parentId: 2,
                children: []
              }
            ]
          }
        ]
      },
      {
        data: { id: 3, name: '333' },
        id: 3,
        children: []
      },
      {
        data: { id: 5, parentId: 222, name: '555' },
        id: 5,
        parentId: 222,
        children: []
      }
    ]
    expect(
      XEUtils.toTreeArray(list2, { data: 'data' })
    ).toEqual([
      { id: 1, parentId: null, name: '111' },
      { id: 2, parentId: 1, name: '222' },
      { id: 4, parentId: 2, name: '444' },
      { id: 3, parentId: null, name: '333' },
      { id: 5, parentId: null, name: '555' }
    ])

    const list6 = [
      {
        data: { id: 1, name: '111' },
        id: 1,
        children: [
          {
            data: { id: 2, parentId: 1, name: '222' },
            id: 2,
            parentId: 1,
            children: [
              {
                data: { id: 4, parentId: 2, name: '444' },
                id: 4,
                parentId: 2,
                children: []
              }
            ]
          }
        ]
      },
      {
        data: { id: 3, name: '333' },
        id: 3,
        children: []
      },
      {
        data: { id: 5, parentId: 222, name: '555' },
        id: 5,
        parentId: 222,
        children: []
      }
    ]
    expect(
      XEUtils.toTreeArray(list6, { data: 'data', updated: false })
    ).toEqual([
      { id: 1, name: '111' },
      { id: 2, parentId: 1, name: '222' },
      { id: 4, parentId: 2, name: '444' },
      { id: 3, name: '333' },
      { id: 5, parentId: 222, name: '555' }
    ])

    const list3 = [
      {
        id: 1,
        name: '111',
        parentId: null,
        children: [
          {
            id: 2,
            parentId: 1,
            name: '222',
            children: [
              {
                id: 4,
                parentId: 2,
                name: '444',
                children: []
              }
            ]
          }
        ]
      },
      {
        id: 3,
        name: '333',
        parentId: null,
        children: []
      }
    ]
    expect(
      XEUtils.toTreeArray(list3, { clear: true })
    ).toEqual([
      {
        id: 1,
        name: '111',
        parentId: null
      },
      {
        id: 2,
        parentId: 1,
        name: '222'
      },
      {
        id: 4,
        parentId: 2,
        name: '444'
      },
      {
        id: 3,
        name: '333',
        parentId: null
      }
    ])
  })

  test('findTree()', () => {
    let rest
    expect(
      XEUtils.findTree(0, item => item)
    ).toEqual(undefined)
    expect(
      XEUtils.findTree(null, item => item)
    ).toEqual(undefined)
    expect(
      XEUtils.findTree(undefined, item => item)
    ).toEqual(undefined)
    expect(
      XEUtils.findTree([], item => item)
    ).toEqual(undefined)
    rest = XEUtils.findTree([{ a: 11 }], item => item.a === 11)
    expect(rest.item).toEqual({ a: 11 })
    rest = XEUtils.findTree([{ a: 11 }, { a: 22 }, { a: 33, children: [{ a: 44 }] }], item => item.a === 44)
    expect(rest.item).toEqual({ a: 44 })
    rest = XEUtils.findTree([{ a: 11 }, { a: 22 }, { a: 33, childs: [{ a: 44 }] }], item => item.a === 44, { children: 'childs' })
    expect(rest.item).toEqual({ a: 44 })
    expect(
      XEUtils.findTree([{ a: 11 }], item => item.a === 99)
    ).toEqual(undefined)
    // 回调无效 → TypeError
    expect(() => XEUtils.findTree([{ children: [{ a: 1 }] }], null)).toThrow(TypeError)
  })

  test('eachTree()', () => {
    let rest = []
    XEUtils.eachTree(null, item => {
      rest.push(item)
    })
    expect(rest).toEqual([])
    rest = []
    XEUtils.eachTree([{ a: 11 }, { a: 22 }], item => {
      rest.push(item)
    })
    expect(rest).toEqual([{ a: 11 }, { a: 22 }])
    rest = []
    XEUtils.eachTree([{ a: 11 }, { a: 22, children: [{ a: 222 }, { a: 223 }] }], item => {
      rest.push(item)
    })
    expect(rest).toEqual([{ a: 11 }, { a: 22, children: [{ a: 222 }, { a: 223 }] }, { a: 222 }, { a: 223 }])
    rest = []
    XEUtils.eachTree([{ a: 11 }, { a: 22, childs: [{ a: 222 }, { a: 223 }] }], item => {
      rest.push(item)
    }, { children: 'childs' })
    expect(rest).toEqual([{ a: 11 }, { a: 22, childs: [{ a: 222 }, { a: 223 }] }, { a: 222 }, { a: 223 }])
    rest = []
    XEUtils.eachTree([], item => {
      rest.push(item)
    })
    expect(rest).toEqual([])
    // 回调无效 → TypeError
    expect(() => XEUtils.eachTree([{ children: [{ a: 1 }] }], null)).toThrow(TypeError)
  })

  test('mapTree()', () => {
    expect(
      XEUtils.mapTree(null, item => {
        return item.a * 2
      })
    ).toEqual([])
    expect(
      XEUtils.mapTree([{ a: 11 }, { a: 22 }], item => {
        return item.a * 2
      })
    ).toEqual([22, 44])
    expect(
      XEUtils.mapTree([{ a: 11 }, { a: 22 }], item => {
        return { a: item.a * 2 }
      })
    ).toEqual([{ a: 22 }, { a: 44 }])
    expect(
      XEUtils.mapTree([{ a: 11 }, { a: 22, children: [{ a: 222 }, { a: 223 }] }], item => {
        return { a: item.a * 2 }
      })
    ).toEqual([{ a: 22 }, { a: 44, children: [{ a: 444 }, { a: 446 }] }])
    expect(
      XEUtils.mapTree([{ a: 11 }, { a: 22, childs: [{ a: 222 }, { a: 223 }] }], item => {
        return { a: item.a * 2 }
      }, { children: 'childs' })
    ).toEqual([{ a: 22 }, { a: 44, childs: [{ a: 444 }, { a: 446 }] }])
    expect(
      XEUtils.mapTree([{ a: 11 }, { a: 22, childs: [{ a: 222 }, { a: 223 }] }], item => {
        return { a: item.a * 2 }
      }, { children: 'childs', mapChildren: 'childs2' })
    ).toEqual([{ a: 22 }, { a: 44, childs2: [{ a: 444 }, { a: 446 }] }])
    expect(
      XEUtils.mapTree([], item => item)
    ).toEqual([])
    // 回调无效 → TypeError
    expect(() => XEUtils.mapTree([{ children: [{ a: 1 }] }], null)).toThrow(TypeError)
  })

  test('filterTree()', () => {
    expect(
      XEUtils.filterTree(null, item => {
        return item.a === 33
      })
    ).toEqual([])
    expect(
      XEUtils.filterTree([{ a: 11 }, { a: 22 }], item => {
        return item.a === 33
      })
    ).toEqual([])
    expect(
      XEUtils.filterTree([{ a: 11 }, { a: 22 }], item => {
        return item.a === 11
      })
    ).toEqual([{ a: 11 }])
    expect(
      XEUtils.filterTree([{ a: 11 }, { a: 22, children: [{ a: 222 }, { a: 223 }] }], item => {
        return item.a >= 22
      })
    ).toEqual([{ a: 22, children: [{ a: 222 }, { a: 223 }] }, { a: 222 }, { a: 223 }])
    expect(
      XEUtils.filterTree([{ a: 11 }, { a: 22, childs: [{ a: 222 }, { a: 223 }] }], item => {
        return item.a >= 22
      }, { children: 'childs' })
    ).toEqual([{ a: 22, childs: [{ a: 222 }, { a: 223 }] }, { a: 222 }, { a: 223 }])
    expect(
      XEUtils.filterTree([], item => item)
    ).toEqual([])
  })

  test('searchTree()', () => {
    expect(
      XEUtils.searchTree(null, item => item.a === 33)
    ).toEqual([])
    expect(
      XEUtils.searchTree([{ a: 11 }, { a: 22 }], item => item.a === 33)
    ).toEqual([])
    expect(
      XEUtils.searchTree([{ a: 11 }, { a: 22 }], item => item.a === 11)
    ).toEqual([{ a: 11, children: [] }])
    expect(
      XEUtils.searchTree([{ id: 1 }, { id: 2, children: [{ id: 0 }] }, { id: 3, children: [{ id: 30 }] }], item => item.id > 1)
    ).toEqual([{ id: 2, children: [{ id: 0, children: [] }] }, { id: 3, children: [{ id: 30, children: [] }] }])
    expect(
      XEUtils.searchTree([{ id: 1 }, { id: 2, childs: [{ id: 0 }] }, { id: 3, childs: [{ id: 30 }] }], item => item.id >= 2, { children: 'childs' })
    ).toEqual([{ id: 2, childs: [{ id: 0, childs: [] }] }, { id: 3, childs: [{ id: 30, childs: [] }] }])
    expect(
      XEUtils.searchTree([{ id: 1 }, { id: 2, childs: [{ id: 0 }] }, { id: 3, childs: [{ id: 30 }] }], item => item.id >= 2, { children: 'childs', isEvery: true })
    ).toEqual([{ id: 2, childs: [] }, { id: 3, childs: [{ id: 30, childs: [] }] }])
    expect(
      XEUtils.searchTree([
        { id: 1 },
        { id: 2, childs: [{ id: 0 }] },
        { id: 3, childs: [{ id: 30 }] }
      ], item => item.id >= 2, { children: 'childs', data: '_item' })
    ).toEqual([
      { id: 2, childs: [{ id: 0, childs: [], _item: { id: 0 } }], _item: { id: 2, childs: [{ id: 0 }] } },
      { id: 3, childs: [{ id: 30, childs: [], _item: { id: 30 } }], _item: { id: 3, childs: [{ id: 30 }] } }
    ])
    expect(
      XEUtils.searchTree([
        { id: 1 },
        { id: 2, childs: [{ id: 0 }] },
        { id: 3, childs: [{ id: 30 }] }
      ], item => item.id >= 2, { children: 'childs', data: '_item', isEvery: true })
    ).toEqual([
      { id: 2, childs: [], _item: { id: 2, childs: [{ id: 0 }] } },
      { id: 3, childs: [{ id: 30, childs: [], _item: { id: 30 } }], _item: { id: 3, childs: [{ id: 30 }] } }
    ])
    expect(
      XEUtils.searchTree([], item => item)
    ).toEqual([])
    // 回调无效 → TypeError
    expect(() => XEUtils.searchTree([{ children: [{ a: 1 }] }], null)).toThrow(TypeError)
  })

  test('sortBy()', () => {
    expect(
      XEUtils.sortBy()
    ).toEqual([])
    expect(
      XEUtils.sortBy(null)
    ).toEqual([])
    expect(
      XEUtils.sortBy(undefined)
    ).toEqual([])
    expect(
      XEUtils.sortBy([])
    ).toEqual([])
    expect(
      XEUtils.sortBy('cba')
    ).toEqual(['a', 'b', 'c'])
    expect(
      XEUtils.sortBy([3, 1, 2])
    ).toEqual([1, 2, 3])
    expect(
      XEUtils.sortBy(['11', '9', '2'])
    ).toEqual(['11', '2', '9'])
    // null/undefined 稳定排在末尾（'' < 数字 < 字符 < null < undefined）
    expect(
      XEUtils.sortBy([null, 2, undefined, 1])
    ).toEqual([1, 2, null, undefined])
    expect(
      XEUtils.sortBy([2, null, 1])
    ).toEqual([1, 2, null])
    expect(
      XEUtils.sortBy([3, 1, 2], [])
    ).toEqual([3, 1, 2])
    expect(
      XEUtils.sortBy([{ age: 27 }, { age: 26 }, { age: 28 }], 'age')
    ).toEqual([{ age: 26 }, { age: 27 }, { age: 28 }])
    expect(
      XEUtils.sortBy([{ age: 27 }, { age: 26 }], item => item.age)
    ).toEqual([{ age: 26 }, { age: 27 }])
    expect(
      XEUtils.sortBy([{ a: null }, { a: 2 }, { a: undefined }, { a: 1 }], 'a')
    ).toEqual([{ a: 1 }, { a: 2 }, { a: null }, { a: undefined }])
    expect(
      XEUtils.sortBy([{ k: 1, v: 'a' }, { k: 1, v: 'b' }, { k: 0, v: 'c' }], 'k')
    ).toEqual([{ k: 0, v: 'c' }, { k: 1, v: 'a' }, { k: 1, v: 'b' }])
    expect(
      XEUtils.sortBy([{ a: 1, b: 2 }, { a: 1, b: 1 }, { a: 0, b: 9 }], ['a', 'b'])
    ).toEqual([{ a: 0, b: 9 }, { a: 1, b: 1 }, { a: 1, b: 2 }])
    expect(
      XEUtils.sortBy([{ a: 1 }, { a: 3 }, { a: 2 }], [['a', 'desc']])
    ).toEqual([{ a: 3 }, { a: 2 }, { a: 1 }])
    expect(
      XEUtils.sortBy([{ a: 1 }, { a: 3 }, { a: 2 }], [{ field: 'a', order: 'desc' }])
    ).toEqual([{ a: 3 }, { a: 2 }, { a: 1 }])
  })

  test('lastArrayEach()', () => {
    const calls = []
    const list = [10, 20, 30]
    XEUtils.lastArrayEach(list, function (item, index, arr) {
      calls.push([item, index, arr === list, this.tag])
    }, { tag: 'ctx' })
    expect(calls).toEqual([
      [30, 2, true, 'ctx'],
      [20, 1, true, 'ctx'],
      [10, 0, true, 'ctx']
    ])
    const emptyCalls = []
    XEUtils.lastArrayEach([], item => {
      emptyCalls.push(item)
    })
    expect(emptyCalls).toEqual([])
    expect(
      () => XEUtils.lastArrayEach(null, () => { })
    ).toThrow(TypeError)
  })

  test('includes()', () => {
    expect(
      XEUtils.includes()
    ).toEqual(false)
    expect(
      XEUtils.includes(null, 1)
    ).toEqual(false)
    expect(
      XEUtils.includes([], 1)
    ).toEqual(false)
    expect(
      XEUtils.includes([1, 2], 3)
    ).toEqual(false)
    expect(
      XEUtils.includes([1, 2, 3], 2)
    ).toEqual(true)
    expect(
      XEUtils.includes([1, 2, 3], 1, -2)
    ).toEqual(true)
    expect(
      XEUtils.includes([1, 2, 3], 3, 5)
    ).toEqual(true)
    expect(
      XEUtils.includes('abc', 'b', 2)
    ).toEqual(true)
    expect(
      XEUtils.includes('abc', 'z')
    ).toEqual(false)
    expect(
      XEUtils.includes([NaN], NaN)
    ).toEqual(true)
    expect(
      XEUtils.includes({ a: 11, b: 22 }, 22)
    ).toEqual(true)
  })

  test('indexOf()', () => {
    expect(
      XEUtils.indexOf()
    ).toEqual(-1)
    expect(
      XEUtils.indexOf(null, 1)
    ).toEqual(-1)
    expect(
      XEUtils.indexOf([], 1)
    ).toEqual(-1)
    expect(
      XEUtils.indexOf([11, 22, 33], 22)
    ).toEqual(1)
    expect(
      XEUtils.indexOf([1, 2, 1], 1, 1)
    ).toEqual(0)
    expect(
      XEUtils.indexOf([NaN], NaN)
    ).toEqual(-1)
    expect(
      XEUtils.indexOf('abcabc', 'b')
    ).toEqual(1)
    expect(
      XEUtils.indexOf('abcabc', 'b', 3)
    ).toEqual(1)
    expect(
      XEUtils.indexOf({ a: 11, b: 22 }, 22)
    ).toEqual('b')
  })

  test('lastIndexOf()', () => {
    expect(
      XEUtils.lastIndexOf()
    ).toEqual(-1)
    expect(
      XEUtils.lastIndexOf(null, 1)
    ).toEqual(-1)
    expect(
      XEUtils.lastIndexOf([], 1)
    ).toEqual(-1)
    expect(
      XEUtils.lastIndexOf([1, 2, 1], 1)
    ).toEqual(2)
    expect(
      XEUtils.lastIndexOf([1, 2, 1], 1, -2)
    ).toEqual(2)
    expect(
      XEUtils.lastIndexOf([NaN], NaN)
    ).toEqual(-1)
    expect(
      XEUtils.lastIndexOf('abcabc', 'b')
    ).toEqual(4)
    // 对象分支反向遍历，返回最后一个匹配键
    expect(
      XEUtils.lastIndexOf({ a: 11, b: 22, c: 11 }, 11)
    ).toEqual('c')
  })

  test('max()', () => {
    expect(
      XEUtils.max()
    ).toEqual(undefined)
    expect(
      XEUtils.max(null)
    ).toEqual(undefined)
    expect(
      XEUtils.max([])
    ).toEqual(undefined)
    expect(
      XEUtils.max([1, 3, 2])
    ).toEqual(3)
    expect(
      XEUtils.max([-3, -1, -2])
    ).toEqual(-1)
    expect(
      XEUtils.max(['b', 'a', 'c'])
    ).toEqual('c')
    expect(
      XEUtils.max([NaN, 1])
    ).toBeNaN()
    expect(
      XEUtils.max([1, NaN])
    ).toEqual(1)
    expect(
      XEUtils.max([null, undefined])
    ).toEqual(undefined)
    expect(
      XEUtils.max([{ v: 3 }, { v: 9 }], 'v')
    ).toEqual({ v: 9 })
    expect(
      XEUtils.max([{ v: 3 }, { v: 9 }], item => item.v)
    ).toEqual({ v: 9 })
  })

  test('min()', () => {
    expect(
      XEUtils.min()
    ).toEqual(undefined)
    expect(
      XEUtils.min(null)
    ).toEqual(undefined)
    expect(
      XEUtils.min([])
    ).toEqual(undefined)
    expect(
      XEUtils.min([3, 1, 2])
    ).toEqual(1)
    expect(
      XEUtils.min(['b', 'a', 'c'])
    ).toEqual('a')
    expect(
      XEUtils.min([NaN, 1])
    ).toBeNaN()
    expect(
      XEUtils.min([1, NaN])
    ).toEqual(1)
    expect(
      XEUtils.min([null, undefined])
    ).toEqual(undefined)
    expect(
      XEUtils.min([null, undefined, 2])
    ).toEqual(2)
    expect(
      XEUtils.min([{ v: 3 }, { v: 9 }], 'v')
    ).toEqual({ v: 3 })
    expect(
      XEUtils.min([{ v: 3 }, { v: 9 }], item => item.v)
    ).toEqual({ v: 3 })
  })
})

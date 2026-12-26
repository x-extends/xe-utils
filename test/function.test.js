const XEUtils = require('../src')

function awaitFn (time = 0) {
  return new Promise(resolve => {
    setTimeout(resolve, time)
  })
}

describe('Function functions', () => {
  test('noop()', () => {
    expect(
      [11, 22, 33].map(XEUtils.noop)
    ).toEqual([undefined, undefined, undefined])
    expect(XEUtils.noop()).toEqual(undefined)
    expect(XEUtils.noop(11, 22)).toEqual(undefined)
  })

  test('delay()', () => {
    jest.useFakeTimers()
    let result
    XEUtils.delay(function (name) {
      result = name
    }, 300, 'test11')

    jest.advanceTimersByTime(300)
    expect(result).toEqual('test11')
    jest.useRealTimers()
  })

  test('delay() 边界', () => {
    jest.useFakeTimers()
    // 未到时间不触发
    let result = null
    XEUtils.delay(function (a, b) {
      result = [a, b]
    }, 200, 'x', 'y')
    jest.advanceTimersByTime(199)
    expect(result).toEqual(null)
    jest.advanceTimersByTime(1)
    expect(result).toEqual(['x', 'y'])

    // wait 为 0
    let zeroResult = null
    XEUtils.delay(function () {
      zeroResult = 'done'
    }, 0)
    expect(zeroResult).toEqual(null)
    jest.advanceTimersByTime(0)
    expect(zeroResult).toEqual('done')

    // 返回值可被 clearTimeout 取消
    let cancelResult = null
    const timer = XEUtils.delay(function () {
      cancelResult = 'run'
    }, 100)
    clearTimeout(timer)
    jest.advanceTimersByTime(500)
    expect(cancelResult).toEqual(null)

    // 无额外参数
    let noArgs = null
    XEUtils.delay(function (...args) {
      noArgs = args
    }, 10)
    jest.advanceTimersByTime(10)
    expect(noArgs).toEqual([])
    jest.useRealTimers()
  })

  test('after()', done => {
    function getJSON (url, complete) {
      setTimeout(function () {
        complete({ data: url })
      }, 200)
    }
    const finish = XEUtils.after(3, function (rests) {
      expect(
        rests
      ).toEqual([{ data: '/api/list1' }, { data: '/api/list2' }, { data: '/api/list3' }])
      done()
    })
    getJSON('/api/list1', finish)
    getJSON('/api/list2', finish)
    getJSON('/api/list3', finish)
  })

  test('before()', done => {
    const meeting = XEUtils.before(4, function (rests, val) {
      if (val === 222) {
        expect(
          rests
        ).toEqual([111, 222])
        done()
      }
    })
    meeting(111)
    meeting(222)
    meeting(333)
    meeting(444)
  })

  test('bind()', () => {
    const rest = XEUtils.bind(function (val) {
      return this.name + ' = ' + val
    }, { name: 'test' })
    expect(
      rest(222)
    ).toEqual('test = 222')
    expect(
      rest(333)
    ).toEqual('test = 333')
  })

  test('once()', () => {
    const rest = XEUtils.once(function (val) {
      return this.name + ' = ' + val
    }, { name: 'test' })
    expect(
      rest(222)
    ).toEqual('test = 222')
    expect(
      rest(333)
    ).toEqual('test = 222')
  })

  test('before() 返回值与参数累积', () => {
    const calls = []
    const wrapper = XEUtils.before(3, function (rests, ...args) {
      calls.push([rests.slice(), args])
      return 'cb'
    })
    // 包装函数没有返回值
    expect(wrapper('a', 11)).toEqual(undefined)
    expect(wrapper('b', 22)).toEqual(undefined)
    // runCount >= count 后不再触发回调
    expect(wrapper('c', 33)).toEqual(undefined)
    expect(wrapper('d', 44)).toEqual(undefined)
    // 首参为历史首参累积数组（含本次），后接本次 arguments
    expect(calls).toEqual([
      [['a'], ['a', 11]],
      [['a', 'b'], ['b', 22]]
    ])
    // count=1 时一次都不触发
    const calls2 = []
    const wrapper2 = XEUtils.before(1, () => calls2.push(1))
    wrapper2()
    wrapper2()
    expect(calls2).toEqual([])
  })

  test('after() 返回值与参数累积', () => {
    const calls = []
    const wrapper = XEUtils.after(2, function (rests, ...args) {
      calls.push([rests.slice(), args])
      return 'cb'
    })
    // 未达次数不触发，包装函数返回 undefined
    expect(wrapper('a', 11)).toEqual(undefined)
    expect(calls).toEqual([])
    expect(wrapper('b', 22)).toEqual(undefined)
    expect(wrapper('c', 33)).toEqual(undefined)
    // 达到次数后每次都触发；rests 只累积前 count 次的首参
    expect(calls).toEqual([
      [['a', 'b'], ['b', 22]],
      [['a', 'b'], ['c', 33]]
    ])
  })

  test('bind() 绑定参数追加在调用参数之后', () => {
    const fn = XEUtils.bind(function (...args) {
      return args
    }, null, 'p1', 'p2')
    // 与 lodash 相反：绑定参数追加在调用参数之后
    expect(fn('q1', 'q2')).toEqual(['q1', 'q2', 'p1', 'p2'])
    expect(fn()).toEqual(['p1', 'p2'])
    // this 绑定
    const ctx = { name: 'ctx' }
    const fn2 = XEUtils.bind(function (val) {
      return this === ctx ? val : 'wrong'
    }, ctx)
    expect(fn2(123)).toEqual(123)
    // 返回值透传
    const fn3 = XEUtils.bind(function () {
      return 'rest'
    }, null)
    expect(fn3()).toEqual('rest')
  })

  test('once() 只执行一次与额外参数', () => {
    let count = 0
    const fn = XEUtils.once(function (...args) {
      count++
      return args
    }, null, 'p')
    // 额外参数同样追加在调用参数之后
    expect(fn('q')).toEqual(['q', 'p'])
    expect(fn('x')).toEqual(['q', 'p'])
    expect(count).toEqual(1)
    // 首次结果为 undefined 也缓存，不再执行
    let count2 = 0
    const fn2 = XEUtils.once(function () {
      count2++
    })
    expect(fn2()).toEqual(undefined)
    expect(fn2()).toEqual(undefined)
    expect(count2).toEqual(1)
  })

  test('debounce() 取消防抖', () => {
    jest.useFakeTimers()
    let count = 0
    let lastArgs = null
    const cb = XEUtils.debounce(function (...args) {
      count++
      lastArgs = args
    }, 300)
    // 未调用时 cancel 返回 false
    expect(cb.cancel()).toEqual(false)
    cb('a')
    jest.advanceTimersByTime(200)
    cb('b')
    jest.advanceTimersByTime(200)
    // 仍在等待中，未触发
    expect(count).toEqual(0)
    // 有待触发定时器时 cancel 返回 true
    expect(cb.cancel()).toEqual(true)
    jest.advanceTimersByTime(1000)
    expect(count).toEqual(0)
    expect(lastArgs).toEqual(null)
    // cancel 后可重新触发，使用最后一次调用的参数
    cb('c')
    jest.advanceTimersByTime(300)
    expect(count).toEqual(1)
    expect(lastArgs).toEqual(['c'])
    jest.useRealTimers()
  })

  test('debounce() boolean 参数与 leading 触发', () => {
    jest.useFakeTimers()
    // options 为 true 等价 { leading: true, trailing: false }
    let count = 0
    let lastArgs = null
    const cb = XEUtils.debounce(function (...args) {
      count++
      lastArgs = args
    }, 300, true)
    cb('a')
    // leading 立即触发
    expect(count).toEqual(1)
    expect(lastArgs).toEqual(['a'])
    cb('b')
    jest.advanceTimersByTime(300)
    // trailing 关闭，不再触发
    expect(count).toEqual(1)
    expect(lastArgs).toEqual(['a'])
    // 静默期后再次调用重新 leading 触发
    cb('c')
    expect(count).toEqual(2)
    expect(lastArgs).toEqual(['c'])

    // options 为 false 等价 { leading: false, trailing: true }
    let count2 = 0
    const cb2 = XEUtils.debounce(function () {
      count2++
    }, 300, false)
    cb2()
    expect(count2).toEqual(0)
    jest.advanceTimersByTime(300)
    expect(count2).toEqual(1)

    // 非函数回调没有 cancel 方法
    const cb3 = XEUtils.debounce(null, 100)
    expect(cb3.cancel).toEqual(undefined)
    jest.useRealTimers()
  })

  test('throttle() 取消节流', () => {
    jest.useFakeTimers()
    let count = 0
    const cb = XEUtils.throttle(function () {
      count++
    }, 300)
    // 未调用时 cancel 返回 false
    expect(cb.cancel()).toEqual(false)
    // 默认 leading 立即触发
    cb()
    expect(count).toEqual(1)
    cb()
    cb()
    expect(count).toEqual(1)
    // leading 触发后存在待回收定时器，cancel 返回 true
    expect(cb.cancel()).toEqual(true)
    jest.advanceTimersByTime(1000)
    // trailing 被取消
    expect(count).toEqual(1)
    // cancel 后可重新触发
    cb()
    expect(count).toEqual(2)
    cb.cancel()
    jest.useRealTimers()
  })

  test('throttle() leading:false 时首次不立即触发', () => {
    jest.useFakeTimers()
    let count = 0
    let lastArgs = null
    const cb = XEUtils.throttle(function (...args) {
      count++
      lastArgs = args
    }, 300, { leading: false, trailing: true })
    cb('a')
    expect(count).toEqual(0)
    jest.advanceTimersByTime(300)
    expect(count).toEqual(1)
    expect(lastArgs).toEqual(['a'])
    cb.cancel()
    jest.useRealTimers()
  })

  test('debounce()', () => {
    jest.useFakeTimers()

    let flag1 = 0
    const rest1 = []
    const cb1 = XEUtils.debounce(function () {
      flag1++
    }, 300, { leading: false, trailing: false })
    cb1()
    rest1.push(flag1)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 100)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 200)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 400)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 750)

    let flag2 = 0
    let args2 = null
    const rest2 = []
    const cb2 = XEUtils.debounce(function (...args) {
      flag2++
      args2 = args
    }, 300, { leading: false, trailing: true })
    cb2()
    rest2.push([flag2, args2])
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 100)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 200)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 400)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 750)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 1000)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 1350)

    let flag3 = 0
    let args3 = null
    const rest3 = []
    const cb3 = XEUtils.debounce(function (...args) {
      flag3++
      args3 = args
    }, 300, { leading: false, trailing: true })
    cb3()
    rest3.push([flag3, args3])
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 100)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 200)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 400)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 750)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 1000)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 1350)

    let flag4 = 0
    let args4 = null
    const rest4 = []
    const cb4 = XEUtils.debounce(function (...args) {
      flag4++
      args4 = args
    }, 300, { leading: true, trailing: true })
    cb4('a')
    rest4.push([flag4, args4])
    setTimeout(() => {
      cb4('b')
      rest4.push([flag4, args4])
    }, 100)
    setTimeout(() => {
      cb4('c')
      rest4.push([flag4, args4])
    }, 200)
    setTimeout(() => {
      cb4('d')
      rest4.push([flag4, args4])
    }, 400)
    setTimeout(() => {
      cb4('e')
      rest4.push([flag4, args4])
    }, 750)
    setTimeout(() => {
      cb4('f')
      rest4.push([flag4, args4])
    }, 1000)
    setTimeout(() => {
      cb4('g')
      rest4.push([flag4, args4])
    }, 1350)

    let flag5 = 0
    let args5 = null
    const rest5 = []
    const cb5 = XEUtils.debounce(function (...args) {
      flag5++
      args5 = args
    }, 300)
    cb5('a')
    rest5.push([flag5, args5])
    setTimeout(() => {
      cb5('b')
      rest5.push([flag5, args5])
    }, 100)
    setTimeout(() => {
      cb5('c')
      rest5.push([flag5, args5])
    }, 200)
    setTimeout(() => {
      cb5('d')
      rest5.push([flag5, args5])
    }, 400)
    setTimeout(() => {
      cb5('e')
      rest5.push([flag5, args5])
    }, 750)
    setTimeout(() => {
      cb5('f')
      rest5.push([flag5, args5])
    }, 1000)
    setTimeout(() => {
      cb5('g')
      rest5.push([flag5, args5])
    }, 1350)

    jest.advanceTimersByTime(2000)

    expect(rest1).toEqual([0, 0, 0, 0, 0])
    expect(rest2).toEqual([
      [0, null],
      [0, null],
      [0, null],
      [0, null],
      [1, []],
      [1, []],
      [2, []]
    ])
    expect(rest3).toEqual([
      [0, null],
      [0, null],
      [0, null],
      [0, null],
      [1, []],
      [1, []],
      [2, []]
    ])
    expect(rest4).toEqual([
      [1, ['a']],
      [1, ['a']],
      [1, ['a']],
      [1, ['a']],
      [3, ['e']],
      [3, ['e']],
      [5, ['g']]
    ])
    expect(rest5).toEqual([
      [0, null],
      [0, null],
      [0, null],
      [0, null],
      [1, ['d']],
      [1, ['d']],
      [2, ['f']]
    ])

    jest.useRealTimers()
  })

  test('throttle()', () => {
    jest.useFakeTimers()

    let flag1 = 0
    const rest1 = []
    const cb1 = XEUtils.throttle(function () {
      flag1++
    }, 300, { leading: false, trailing: false })
    cb1()
    rest1.push(flag1)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 100)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 200)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 400)
    setTimeout(() => {
      cb1()
      rest1.push(flag1)
    }, 750)

    let flag2 = 0
    let args2 = null
    const rest2 = []
    const cb2 = XEUtils.throttle(function (...args) {
      flag2++
      args2 = args
    }, 300, { leading: false, trailing: true })
    cb2()
    rest2.push([flag2, args2])
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 100)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 200)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 400)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 750)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 1000)
    setTimeout(() => {
      cb2()
      rest2.push([flag2, args2])
    }, 1350)

    let flag3 = 0
    let args3 = null
    const rest3 = []
    const cb3 = XEUtils.throttle(function (...args) {
      flag3++
      args3 = args
    }, 300, { leading: false, trailing: true })
    cb3()
    rest3.push([flag3, args3])
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 100)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 200)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 400)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 750)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 1000)
    setTimeout(() => {
      cb3()
      rest3.push([flag3, args3])
    }, 1350)

    let flag4 = 0
    let args4 = null
    const rest4 = []
    const cb4 = XEUtils.throttle(function (...args) {
      flag4++
      args4 = args
    }, 300, { leading: true, trailing: true })
    cb4('a')
    rest4.push([flag4, args4])
    setTimeout(() => {
      cb4('b')
      rest4.push([flag4, args4])
    }, 100)
    setTimeout(() => {
      cb4('c')
      rest4.push([flag4, args4])
    }, 200)
    setTimeout(() => {
      cb4('d')
      rest4.push([flag4, args4])
    }, 400)
    setTimeout(() => {
      cb4('e')
      rest4.push([flag4, args4])
    }, 750)
    setTimeout(() => {
      cb4('f')
      rest4.push([flag4, args4])
    }, 1000)
    setTimeout(() => {
      cb4('g')
      rest4.push([flag4, args4])
    }, 1350)

    let flag5 = 0
    let args5 = null
    const rest5 = []
    const cb5 = XEUtils.throttle(function (...args) {
      flag5++
      args5 = args
    }, 300)
    cb5('a')
    rest5.push([flag5, args5])
    setTimeout(() => {
      cb5('b')
      rest5.push([flag5, args5])
    }, 100)
    setTimeout(() => {
      cb5('c')
      rest5.push([flag5, args5])
    }, 200)
    setTimeout(() => {
      cb5('d')
      rest5.push([flag5, args5])
    }, 400)
    setTimeout(() => {
      cb5('e')
      rest5.push([flag5, args5])
    }, 750)
    setTimeout(() => {
      cb5('f')
      rest5.push([flag5, args5])
    }, 1000)
    setTimeout(() => {
      cb5('g')
      rest5.push([flag5, args5])
    }, 1350)

    // 快进时间，把所有定时器跑完
    jest.advanceTimersByTime(2000)

    expect(rest1).toEqual([0, 0, 0, 0, 0])
    expect(rest2).toEqual([
      [0, null],
      [0, null],
      [0, null],
      [1, []],
      [2, []],
      [2, []],
      [3, []]
    ])
    expect(rest3).toEqual([
      [0, null],
      [0, null],
      [0, null],
      [1, []],
      [2, []],
      [2, []],
      [3, []]
    ])
    expect(rest4).toEqual([
      [1, ['a']],
      [1, ['a']],
      [1, ['a']],
      [2, ['c']],
      [4, ['e']],
      [4, ['e']],
      [6, ['g']]
    ])
    expect(rest5).toEqual([
      [1, ['a']],
      [1, ['a']],
      [1, ['a']],
      [2, ['c']],
      [4, ['e']],
      [4, ['e']],
      [6, ['g']]
    ])

    jest.useRealTimers()
  })
})

var staticObjectToString = require('./staticObjectToString')

function getCativeCtor(val, args) {
  var Ctor = Object.getPrototypeOf(val).constructor
  return args !== undefined ? new Ctor(args) : new Ctor()
}

function handleValueClone(item, isDeep, origins, copies) {
  return isDeep ? copyValue(item, isDeep, origins, copies) : item
}

function findOriginIndex(origins, val) {
  for (var i = 0, len = origins.length; i < len; i++) {
    if (origins[i] === val) {
      return i
    }
  }
  return -1
}

function copyValue(val, isDeep, origins, copies) {
  // 基本类型直接返回
  if (!val || typeof val !== 'object') {
    return val
  }

  // 深拷贝时复用已创建的拷贝，避免循环引用导致栈溢出
  if (isDeep) {
    var cacheIndex = findOriginIndex(origins, val)
    if (cacheIndex > -1) {
      return copies[cacheIndex]
    }
  }

  // 优先用 Array.isArray 分流
  if (Array.isArray(val)) {
    var len = val.length
    var restArr = new Array(len)
    if (isDeep) {
      origins.push(val)
      copies.push(restArr)
    }
    for (var i = 0; i < len; i++) {
      restArr[i] = handleValueClone(val[i], isDeep, origins, copies)
    }
    return restArr
  }

  switch (staticObjectToString.call(val)) {
    case '[object Object]': {
      var restObj = Object.create(Object.getPrototypeOf(val))
      if (isDeep) {
        origins.push(val)
        copies.push(restObj)
      }
      var keys = Object.keys(val)
      for (var k = 0, klen = keys.length; k < klen; k++) {
        var key = keys[k]
        restObj[key] = handleValueClone(val[key], isDeep, origins, copies)
      }
      return restObj
    }
    case '[object Date]':
    case '[object RegExp]': {
      return getCativeCtor(val, val.valueOf())
    }
    case '[object Arguments]': {
      var aLen = val.length
      var restArgs = new Array(aLen)
      if (isDeep) {
        origins.push(val)
        copies.push(restArgs)
      }
      for (var j = 0; j < aLen; j++) {
        restArgs[j] = handleValueClone(val[j], isDeep, origins, copies)
      }
      return restArgs
    }
    case '[object Set]': {
      var restSet = getCativeCtor(val)
      if (isDeep) {
        origins.push(val)
        copies.push(restSet)
      }
      val.forEach(function (item) {
        restSet.add(handleValueClone(item, isDeep, origins, copies))
      })
      return restSet
    }
    case '[object Map]': {
      var restMap = getCativeCtor(val)
      if (isDeep) {
        origins.push(val)
        copies.push(restMap)
      }
      val.forEach(function (item, key) {
        // key 保持原引用，value 深拷贝
        restMap.set(key, handleValueClone(item, isDeep, origins, copies))
      })
      return restMap
    }
  }
  return val
}

/**
 * 浅拷贝/深拷贝
 *
 * @param {Object} obj 对象/数组
 * @param {Boolean} deep 是否深拷贝
 * @return {Object}
 */
function clone(obj, deep) {
  return copyValue(obj, deep, [], [])
}

module.exports = clone

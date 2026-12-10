var helperCreateEmptyObj = require('./helperCreateEmptyObj')
var helperStringReplace = require('./helperStringReplace')
var helperStringSubstring = require('./helperStringSubstring')
var helperStringUpperCase = require('./helperStringUpperCase')
var helperStringLowerCase = require('./helperStringLowerCase')

var toValueString = require('./toValueString')

var camelCacheMaps = helperCreateEmptyObj()
var camelCacheSize = 0
var camelCacheLimit = 1000

var ccDashRE = /([-]+)/g
var ccUpperRE = /([A-Z]+)/g
var ccDashAlphaRE = /(-[a-zA-Z])/g

/**
  * 将带字符串转成驼峰字符串,例如： project-name 转为 projectName
  *
  * @param {String} str 字符串
  * @return {String}
  */
function camelCase (str) {
  str = toValueString(str)
  var cached = camelCacheMaps[str]
  if (cached !== undefined) {
    return cached
  }

  var strLen = str.length
  // 删除首尾和连续 '-'，保留中间的单个 '-'
  var rest = helperStringReplace(str, ccDashRE, function (text, flag, index) {
    return index && index + flag.length < strLen ? '-' : ''
  })

  strLen = rest.length
  // 处理连续大写块
  rest = helperStringReplace(rest, ccUpperRE, function (text, upper, index) {
    var upperLen = upper.length
    var lower = helperStringLowerCase(upper)
    if (index) {
      // 非首段：首字母大写
      if (upperLen > 2 && index + upperLen < strLen) {
        // 中间大写块
        return helperStringUpperCase(helperStringSubstring(lower, 0, 1)) +
          helperStringSubstring(lower, 1, upperLen - 1) +
          helperStringUpperCase(helperStringSubstring(lower, upperLen - 1, upperLen))
      }
      return helperStringUpperCase(helperStringSubstring(lower, 0, 1)) +
        helperStringSubstring(lower, 1, upperLen)
    } else {
      if (upperLen > 1 && index + upperLen < strLen && rest[index + upperLen] !== '-') {
        return helperStringSubstring(lower, 0, upperLen - 1) +
          helperStringUpperCase(helperStringSubstring(lower, upperLen - 1, upperLen))
      }
    }
    return lower
  })

  // 处理转为大写
  rest = helperStringReplace(rest, ccDashAlphaRE, function (text, upper) {
    return helperStringUpperCase(helperStringSubstring(upper, 1, upper.length))
  })

  // 缓存
  if (camelCacheSize >= camelCacheLimit) {
    camelCacheMaps = helperCreateEmptyObj()
    camelCacheSize = 0
  }
  camelCacheMaps[str] = rest
  camelCacheSize++

  return rest
}

module.exports = camelCase

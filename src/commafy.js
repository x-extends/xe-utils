var setupDefaults = require('./setupDefaults')

var helperStringSubstring = require('./helperStringSubstring')
var helperStringReplace = require('./helperStringReplace')

var round = require('./round')
var ceil = require('./ceil')
var floor = require('./floor')

var isNumber = require('./isNumber')
var isBoolean = require('./isBoolean')
var toValueString = require('./toValueString')
var toFixed = require('./toFixed')

var toNumberString = require('./toNumberString')
var assign = require('./assign')

// 千分位分隔正则缓存
var commafyREs = {}
// 去除已有逗号的正则
var commaRE = /,/g

function getCommafyRE (spaceNumber) {
  var re = commafyREs[spaceNumber]
  if (!re) {
    re = commafyREs[spaceNumber] = new RegExp('(?=(?!(\\b))(.{' + spaceNumber + '})+$)', 'g')
  }
  return re
}

/**
  * 千分位分隔符、小数点
  *
  * @param {String/Number} num 数值
  * @param {CommafyOptions} options 参数
  * @return {String}
  */
function commafy (num, options) {
  // ±Infinity 与布尔值不做千分位格式化，直接返回字符串
  if (num === Infinity || num === -Infinity || isBoolean(num)) {
    return toValueString(num)
  }
  // 无 options 时不再创建新对象；有 options 时与原逻辑完全一致
  var opts = options ? assign({}, setupDefaults.commafyOptions, options) : (setupDefaults.commafyOptions || {})
  var optDigits = opts.digits
  var isNum = isNumber(num)
  var rest, result, isNegative, intStr, floatStr
  if (isNum) {
    rest = (opts.ceil ? ceil : (opts.floor ? floor : round))(num, optDigits)
    result = toNumberString(optDigits ? toFixed(rest, optDigits) : rest).split('.')
    intStr = result[0]
    floatStr = result[1]
    isNegative = intStr && rest < 0
    if (isNegative) {
      intStr = helperStringSubstring(intStr, 1, intStr.length)
    }
  } else {
    rest = helperStringReplace(toValueString(num), commaRE, '')
    result = rest ? [rest] : []
    intStr = result[0]
  }
  if (result.length) {
    return (isNegative ? '-' : '') + helperStringReplace(intStr, getCommafyRE(opts.spaceNumber || 3), (opts.separator || ',')) + (floatStr ? ('.' + floatStr) : '')
  }
  return rest
}

module.exports = commafy

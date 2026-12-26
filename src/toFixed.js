var round = require('./round')
var toValueString = require('./toValueString')

var helperMathAbs = require('./helperMathAbs')
var helperStringRepeat = require('./helperStringRepeat')
var helperNumberOffsetPoint = require('./helperNumberOffsetPoint')

/**
  * 将数值四舍五入并格式化为固定小数位的字符串
  *
  * @param {string|number} num 数值
  * @param {number} digits 小数保留位数
  * @param {number} awayZero 是否远离零四舍五入
  * @return {String}
  */
function toFixed (num, digits, awayZero) {
  digits = digits >> 0
  // 负精度无意义，钳制为 0，避免产生 '123.' 之类的尾随小数点
  if (digits < 0) {
    digits = 0
  }
  var str = toValueString(round(num, digits, awayZero))
  var nums = str.split('.')
  var intStr = nums[0]
  var floatStr = nums[1] || ''
  var digitOffsetIndex = digits - floatStr.length
  if (digits) {
    if (digitOffsetIndex > 0) {
      return intStr + '.' + floatStr + helperStringRepeat('0', digitOffsetIndex)
    }
    return intStr + helperNumberOffsetPoint(floatStr, helperMathAbs(digitOffsetIndex))
  }
  return intStr
}

module.exports = toFixed

var helperStringRepeat = require('./helperStringRepeat')
var helperNumberOffsetPoint = require('./helperNumberOffsetPoint')
var helperStringMatch = require('./helperStringMatch')

/**
 * 数值转字符串，科学计数转字符串
 * @param {Number|String} num 数值
 *
 * @return {String}
 */
function toNumberString (num) {
  var rest = '' + num
  var match = helperStringMatch(rest, /^([-+]?)(\d*)(?:\.(\d*))?e([-+]\d+)$/)
  if (match && (match[2] || match[3])) {
    var sign = match[1] === '-' ? '-' : ''
    var digits = match[2] + (match[3] || '')
    var offset = match[2].length + Number(match[4])
    if (offset <= 0) {
      return sign + '0.' + helperStringRepeat('0', -offset) + digits
    }
    if (offset >= digits.length) {
      return sign + digits + helperStringRepeat('0', offset - digits.length)
    }
    return sign + helperNumberOffsetPoint(digits, offset)
  }
  return rest
}

module.exports = toNumberString

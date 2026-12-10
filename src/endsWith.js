var helperStringSubstring = require('./helperStringSubstring')

var toValueString = require('./toValueString')

/**
  * 判断字符串是否在源字符串的尾部（与 lodash.endsWith 语义一致）
  *
  * @param {String} str 字符串
  * @param {String/Number} val 值
  * @param {Number} startIndex 开始索引
  * @return {Boolean}
  */
function endsWith (str, val, startIndex) {
  var args = arguments
  if (args.length < 2 || val == null) {
    return false
  }
  var rest = toValueString(str)
  var search = toValueString(val)
  var len = rest.length
  var position = args.length > 2 ? Math.min(Math.max(startIndex, 0), len) : len
  var start = position - search.length
  return start >= 0 && helperStringSubstring(rest, start, position) === search
}

module.exports = endsWith

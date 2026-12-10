var helperStringSubstring = require('./helperStringSubstring')

var toValueString = require('./toValueString')

/**
  * 判断字符串是否在源字符串的头部
  *
  * @param {String} str 字符串
  * @param {String/Number} val 值
  * @param {Number} startIndex 开始索引
  * @return {Boolean}
  */
function startsWith (str, val, startIndex) {
  var rest = toValueString(str)
  var position = arguments.length < 3 || startIndex == null ? 0 : Math.min(Math.max(Math.floor(startIndex) || 0, 0), rest.length)
  var search = String(val)
  return helperStringSubstring(rest, position, position + search.length) === search
}

module.exports = startsWith

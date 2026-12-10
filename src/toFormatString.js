var template = require('./template')

var toFormatOptions = {
  tmplRE: /\{([.\w[\]\s]+)\}/g
}

/**
 * 字符串格式化占位符
 * @param { string } str
 * @param { object | any[] } obj
 */
function toFormatString (str, obj) {
  return template(str, obj, toFormatOptions)
}

module.exports = toFormatString

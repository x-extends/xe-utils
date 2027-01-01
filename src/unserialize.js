var staticDecodeURIComponent = require('./staticDecodeURIComponent')

var helperStringReplace = require('./helperStringReplace')

var arrayEach = require('./arrayEach')

var isString = require('./isString')

/**
 * 反序列化查询参数
 * @param {String} query 字符串
 */
function unserialize(str) {
  var items
  var result = {}
  if (str && isString(str)) {
    arrayEach(str.split('&'), function (param) {
      items = param.split('=')
      result[staticDecodeURIComponent(helperStringReplace(items[0], /\+/g, ' '))] = staticDecodeURIComponent(helperStringReplace(items[1] || '', /\+/g, ' '))
    })
  }
  return result
}

module.exports = unserialize

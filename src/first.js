var isArray = require('./isArray')
var keys = require('./keys')

/**
  * 获取对象第一个值
  *
  * @param {Object} obj 对象/数组
  * @return {Object}
  */
function first (obj) {
  if (obj) {
    if (isArray(obj)) {
      return obj[0]
    }
    var keyList = keys(obj)
    return keyList.length ? obj[keyList[0]] : undefined
  }
  return undefined
}

module.exports = first

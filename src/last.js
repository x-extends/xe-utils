var isArray = require('./isArray')
var keys = require('./keys')

/**
  * 获取对象最后一个值
  *
  * @param {Object} obj 对象/数组
  * @return {Object}
  */
function last (obj) {
  if (obj) {
    if (isArray(obj)) {
      return obj[obj.length - 1]
    }
    var keyList = keys(obj)
    var len = keyList.length
    return len ? obj[keyList[len - 1]] : undefined
  }
  return undefined
}

module.exports = last

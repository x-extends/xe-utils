var staticObjectToString = require('./staticObjectToString')

/**
  * 判断是否普通对象
  *
  * @param {Object} obj 对象
  * @return {Boolean}
  */
function isPlainObject (obj) {
  if (!obj || staticObjectToString.call(obj) !== '[object Object]') {
    return false
  }
  var proto = Object.getPrototypeOf(obj)
  return proto === null || proto === Object.prototype
}

module.exports = isPlainObject

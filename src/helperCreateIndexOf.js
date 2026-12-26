var isArray = require('./isArray')
var isString = require('./isString')
var hasOwnProp = require('./hasOwnProp')

function helperCreateIndexOf (name, callback) {
  return function (obj, val) {
    if (obj) {
      if (obj[name]) {
        return obj[name](val)
      }
      if (isString(obj) || isArray(obj)) {
        return callback(obj, val)
      }
      var objKeys = []
      for (var key in obj) {
        if (hasOwnProp(obj, key)) {
          objKeys.push(key)
        }
      }
      // lastIndexOf 反向遍历，返回最后一个匹配键
      if (name === 'lastIndexOf') {
        objKeys.reverse()
      }
      for (var i = 0; i < objKeys.length; i++) {
        if (val === obj[objKeys[i]]) {
          return objKeys[i]
        }
      }
    }
    return -1
  }
}

module.exports = helperCreateIndexOf

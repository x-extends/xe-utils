var each = require('./each')
var includes = require('./includes')
var isFunction = require('./isFunction')
var property = require('./property')

/**
 * 数组去重
 *
 * @param {*} array  数组
 * @param {*} iterate 字段或回调
 * @param {*} context
 * @returns
 */
function uniq(array, iterate, context) {
  var result = []
  if (iterate) {
    if (!isFunction(iterate)) {
      iterate = property(iterate)
    }
    var val,
      valList = []
    each(array, function (item, key) {
      val = iterate.call(context, item, key, array)
      var isNaNVal = typeof val === 'number' && isNaN(val)
      var isRepeat = false
      for (var i = 0, len = valList.length; i < len; i++) {
        if (valList[i] === val || (isNaNVal && typeof valList[i] === 'number' && isNaN(valList[i]))) {
          isRepeat = true
          break
        }
      }
      if (!isRepeat) {
        valList.push(val)
        result.push(item)
      }
    })
  } else {
    each(array, function (value) {
      if (!includes(result, value)) {
        // -0 归一为 +0
        result.push(value === 0 ? 0 : value)
      }
    })
  }
  return result
}

module.exports = uniq

var isArray = require('./isArray')
var arrayEach = require('./arrayEach')

/**
  * 内部递归：把 array 的每一层元素 push 到 result，避免 concat 每次创建新数组（O(n²)）
  * @param {Array} array
  * @param {Boolean} deep 是否递归展开所有层
  * @param {Array} result 累加结果（外部调用可不传）
  */
function flattenDeep (array, deep, result) {
  result = result || []
  arrayEach(array, function (vals) {
    if (isArray(vals)) {
      if (deep) {
        flattenDeep(vals, deep, result)
      } else {
        for (var i = 0, len = vals.length; i < len; i++) {
          result.push(vals[i])
        }
      }
    } else {
      result.push(vals)
    }
  })
  return result
}

/**
  * 将一个多维数组铺平
  * @param {Array} array 数组
  * @param {Boolean} deep 是否深层
  * @return {Array}
  */
function flatten (array, deep) {
  if (isArray(array)) {
    return flattenDeep(array, deep)
  }
  return []
}

module.exports = flatten

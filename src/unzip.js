var isArray = require('./isArray')

/**
  * 与 zip 相反
  *
  * @param {Array} arrays 数组集合
  */
function unzip (arrays) {
  var result = []
  if (!arrays || !arrays.length) {
    return result
  }
  var i, j, item
  // 仅保留数组元素，过滤字符串/数字/null 等非数组项
  var list = []
  for (i = 0; i < arrays.length; i++) {
    if (isArray(arrays[i])) {
      list.push(arrays[i])
    }
  }
  var len = list.length
  // 求最大长度
  var maxLen = 0
  for (i = 0; i < len; i++) {
    item = list[i]
    if (item.length > maxLen) {
      maxLen = item.length
    }
  }
  // 按列填充
  for (j = 0; j < maxLen; j++) {
    var col = new Array(len)
    for (i = 0; i < len; i++) {
      col[i] = list[i][j]
    }
    result.push(col)
  }
  return result
}

module.exports = unzip

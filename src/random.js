var helperMathFloor = require('./helperMathFloor')

/**
 * 获取一个指定范围内随机数
 *
 * @param {Number} minVal 最小值
 * @param {Number} maxVal 最大值
 * @return {Number}
 */
function random(minVal, maxVal) {
  if (minVal === undefined) {
    minVal = 0
  }
  if (maxVal === undefined) {
    maxVal = 9
  }
  if (minVal >= maxVal) {
    return minVal
  }
  var min = Math.ceil(minVal)
  var max = helperMathFloor(maxVal)
  if (min > max) {
    return minVal
  }
  return min + helperMathFloor(Math.random() * (max - min + 1))
}

module.exports = random

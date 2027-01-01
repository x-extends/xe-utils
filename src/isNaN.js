var isNumber = require('./isNumber')

function isNumberNaN(obj) {
  return isNumber(obj) && isNaN(obj)
}

module.exports = isNumberNaN

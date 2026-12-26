var helperStringReplace = require('./helperStringReplace')

var isString = require('./isString')
var isArray = require('./isArray')
var isSymbol = require('./isSymbol')
var keys = require('./keys')
var eqNull = require('./eqNull')

function toEscapeString (val) {
  if (eqNull(val)) {
    return ''
  }
  if (isString(val)) {
    return val
  }
  if (isArray(val)) {
    var rest = []
    for (var i = 0; i < val.length; i++) {
      rest.push(toEscapeString(val[i]))
    }
    return rest.join(',')
  }
  if (isSymbol(val)) {
    return String(val)
  }
  var result = val + ''
  return result === '0' && 1 / val === -Infinity ? '-0' : result
}

function helperFormatEscaper (dataMap) {
  var replaceRegexp = new RegExp('(?:' + keys(dataMap).join('|') + ')', 'g')
  return function (str) {
    return helperStringReplace(toEscapeString(str), replaceRegexp, function (match) {
      return dataMap[match]
    })
  }
}

module.exports = helperFormatEscaper

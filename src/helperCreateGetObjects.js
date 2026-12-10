var each = require('./each')

function helperCreateGetObjects (name, getIndex) {
  var proMethod = Object[name]

  if (proMethod) {
    return function (obj) {
      return obj ? proMethod(obj) : []
    }
  }

  var getItem
  if (getIndex > 1) {
    getItem = function (value, key) {
      return ['' + key, value]
    }
  } else if (getIndex === 1) {
    getItem = function (value, key) {
      return '' + key
    }
  } else {
    getItem = function (value) {
      return value
    }
  }

  return function (obj) {
    var result = []
    if (obj) {
      each(obj, function (value, key) {
        result.push(getItem(value, key))
      })
    }
    return result
  }
}

module.exports = helperCreateGetObjects

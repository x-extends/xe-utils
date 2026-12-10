var staticObjectToString = require('./staticObjectToString')

function helperCreateInInObjectString (type) {
  return function (obj) {
    return '[object ' + type + ']' === staticObjectToString.call(obj)
  }
}

module.exports = helperCreateInInObjectString

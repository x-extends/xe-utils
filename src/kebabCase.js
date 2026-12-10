var helperCreateEmptyObj = require('./helperCreateEmptyObj')
var helperStringSubstring = require('./helperStringSubstring')
var helperStringLowerCase = require('./helperStringLowerCase')
var helperStringReplace = require('./helperStringReplace')

var toValueString = require('./toValueString')

var kebabCacheMaps = helperCreateEmptyObj()
var kebabCacheSize = 0
var kebabCacheLimit = 1000

var kebabAllUpperRE = /^[A-Z]+$/
var kebabCase1RE = /^([a-z]+)((?:[A-Z]+[a-z]*)+)$/
var kebabCase2RE = /^([A-Z]+)([a-z]+)?$/
var kebabBoundaryRE = /([a-z]?)([A-Z]+)([a-z]?)/g
var kebabDashesRE = /([-]+)/g
var kebabCase1PartsRE = /[A-Z]+[a-z]*/g
var kebabCase1SegRE = /([A-Z]+)([a-z]*)/

function replacerCase1 (text, prevLower, rest) {
  var parts = rest.match(kebabCase1PartsRE)
  var result = prevLower
  for (var i = 0; i < parts.length; i++) {
    var m = kebabCase1SegRE.exec(parts[i])
    var upper = m[1]
    var nextLower = m[2]
    var upperLen = upper.length
    if (upperLen > 1 && nextLower) {
      result += '-' + helperStringLowerCase(helperStringSubstring(upper, 0, upperLen - 1)) + '-' + helperStringLowerCase(helperStringSubstring(upper, upperLen - 1, upperLen)) + nextLower
    } else {
      result += '-' + helperStringLowerCase(upper) + nextLower
    }
  }
  return result
}

function replacerCase2 (text, upper, nextLower) {
  var upperLen = upper.length
  return helperStringLowerCase(helperStringSubstring(upper, 0, upperLen - 1) + '-' + helperStringSubstring(upper, upperLen - 1, upperLen) + (nextLower || ''))
}

function replacerBoundary (text, prevLower, upper, nextLower, index) {
  var upperLen = upper.length
  if (upperLen > 1) {
    if (prevLower) {
      prevLower += '-'
    }
    if (nextLower) {
      return (prevLower || '') + helperStringLowerCase(helperStringSubstring(upper, 0, upperLen - 1)) + '-' + helperStringLowerCase(helperStringSubstring(upper, upperLen - 1, upperLen)) + nextLower
    }
  }
  return (prevLower || '') + (index ? '-' : '') + helperStringLowerCase(upper) + (nextLower || '')
}

function cachePut (key, value) {
  if (kebabCacheSize >= kebabCacheLimit) {
    kebabCacheMaps = helperCreateEmptyObj()
    kebabCacheSize = 0
  }
  kebabCacheMaps[key] = value
  kebabCacheSize++
}

function kebabCase (str) {
  str = toValueString(str)
  var cached = kebabCacheMaps[str]
  if (cached !== undefined) {
    return cached
  }

  var rest
  if (kebabAllUpperRE.test(str)) {
    rest = helperStringLowerCase(str)
  } else {
    rest = helperStringReplace(
      helperStringReplace(
        helperStringReplace(str, kebabCase1RE, replacerCase1),
        kebabCase2RE,
        replacerCase2
      ),
      kebabBoundaryRE,
      replacerBoundary
    )
    var restLen = rest.length
    rest = helperStringReplace(rest, kebabDashesRE, function (text, flag, index) {
      return index && index + flag.length < restLen ? '-' : ''
    })
  }

  cachePut(str, rest)
  return rest
}

module.exports = kebabCase

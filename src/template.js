var setupDefaults = require('./setupDefaults')

var helperStringReplace = require('./helperStringReplace')

var toValueString = require('./toValueString')
var trim = require('./trim')

var get = require('./get')

// 默认模板正则
var defaultTemplateRE = /\{{2}([.\w[\]\s]+)\}{2}/g

/**
 * 解析动态字符串模板
 * @param {atring} str 字符串模板
 * @param {any | any[]} args 对象
 * @param {any} options
 */
function template (str, args, options) {
  return helperStringReplace(toValueString(str), (options || setupDefaults).tmplRE || defaultTemplateRE, function (match, key) {
    return get(args, trim(key))
  })
}

module.exports = template

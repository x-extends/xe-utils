function helperDeleteProperty(obj, property) {
  try {
    delete obj[property]
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (e) {
    obj[property] = undefined
  }
}

module.exports = helperDeleteProperty

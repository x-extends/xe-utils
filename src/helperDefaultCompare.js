function helperDefaultCompare(v1, v2) {
  // NaN 视为相等（SameValueZero）
  // eslint-disable-next-line no-self-compare
  return v1 === v2 || (v1 !== v1 && v2 !== v2)
}

module.exports = helperDefaultCompare

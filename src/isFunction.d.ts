/**
 * 判断是否方法
 * @param val 值
 */
export declare function isFunction(val: any): val is (...args: any[]) => any

declare module './ctor' {
  interface XEUtilsMethods {
    isFunction: typeof isFunction
  }
}

export default isFunction

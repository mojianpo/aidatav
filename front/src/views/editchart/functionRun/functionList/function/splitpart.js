export default {
  type: 'string',
  name: 'splitpart',
  desc: 'string在指定位置进行切割，并获取指定部分字符串',
  ex: '示例：splitpart("hello","e",3)=llo',
  parameter: 'string str,chart c,number length',
  returnType: 'string',
  auto: 'splitpart( )',
  func: function (str, c, length) {
    if (str === undefined || str === null) {
      return str
    }
    str = '' + str
    if (c !== undefined && c !== null && length !== undefined && length !== null) {
      if (length < 0) {
        length = 0
      }
      str = str.substr(str.indexOf(c) + 1, length)
    } else if (c !== undefined && c !== null) {
      str = str.substr(str.indexOf(c) + 1)
    }
    return str
  }

}

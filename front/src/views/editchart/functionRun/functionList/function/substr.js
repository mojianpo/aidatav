export default {
  type: 'string',
  name: 'substr',
  desc: '取start位置开始，长度为length的子串',
  ex: '示例1：substr("hello",2)=llo，示例2：substr("hello",2,3)=llo',
  parameter: 'string str,number start,number length',
  returnType: 'string',
  auto: 'substr( )',
  func: function (str, start, length) {
    if (str === undefined || str === null) {
      return str
    }
    str = '' + str
    if (start !== undefined && start !== null && length !== undefined && length !== null) {
      if (length < 0) {
        length = 0
      }
      str = str.substr(start, length)
    } else if (start !== undefined && start !== null && start > 0) {
      str = str.substr(start)
    }
    return str
  }

}

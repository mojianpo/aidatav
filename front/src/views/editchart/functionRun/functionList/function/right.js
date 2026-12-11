export default {
  type: 'string',
  name: 'right',
  desc: '从右侧开始截取指定长度字符串',
  ex: '示例：right("hello",3)=llo',
  parameter: 'string str,number length',
  returnType: 'string',
  auto: 'right( )',
  func: function (str, number) {
    if (str === undefined || str === null) {
      return str
    }
    str = '' + str
    if (number != null && number !== undefined) {
      if (number < 0) {
        number = 0
      }
      str = str.substr(str.length - number)
    }
    return str
  }
}

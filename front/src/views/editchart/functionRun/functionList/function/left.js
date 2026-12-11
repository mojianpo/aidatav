export default {
  type: 'string',
  name: 'left',
  desc: '从左侧开始截取指定长度字符串',
  ex: '示例：left("hello",3)=hel',
  parameter: 'string str,number length',
  returnType: 'string',
  auto: 'left( )',
  func: function (str, number) {
    if (str === undefined || str === null) {
      return str
    }
    str = '' + str
    if (number != null && number !== undefined) {
      if (number < 0) {
        number = 0
      }
      str = str.substr(0, number)
    }
    return str
  }
}

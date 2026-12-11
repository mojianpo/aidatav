export default {
  type: 'string',
  name: 'upper',
  desc: '将string转换成大写',
  ex: '示例：upper("APPLE")=apple',
  returnType: 'string',
  parameter: 'string str',
  auto: 'upper( )',
  func: function (str) {
    if (str === undefined || str === null) {
      str = ''
    }
    str = '' + str
    return str.toUpperCase()
  }
}

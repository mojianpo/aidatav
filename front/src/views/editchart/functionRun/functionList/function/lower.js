export default {
  type: 'string',
  name: 'lower',
  desc: '将string转换成小写',
  ex: '示例：lower("APPLE")=apple',
  returnType: 'string',
  parameter: 'string str',
  auto: 'lower( )',
  func: function (str) {
    if (str === undefined || str === null) {
      str = ''
    }
    str = '' + str
    return str.toLowerCase()
  }
}

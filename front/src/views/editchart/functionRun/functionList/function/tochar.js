export default {
  type: 'other',
  name: 'tochar',
  desc: '将数值类型转换为字符型',
  ex: '示例：tochar(3.25)= "3.25"',
  parameter: 'string str',
  returnType: 'string',
  auto: 'tochar( )',
  func: function (str) {
    let result = null
    if (str === undefined || str === null) {
      result = ''
    }
    result = '' + str
    return result
  }
}

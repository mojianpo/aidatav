export default {
  type: 'other',
  name: 'tonumber',
  desc: '将字符串类型转换为数值型',
  ex: '示例：tonumber("3.25")= 3.25',
  parameter: 'string str',
  returnType: 'number',
  auto: 'tonumber( )',
  func: function (str) {
    let result = null
    if (str === undefined || str === null) {
      result = str
    }
    str = '' + str
    result = parseFloat(str)
    return result
  }
}

export default {
  type: 'other',
  name: 'cast',
  desc: '转换数据类型',
  ex: '示例：cast("3.12","integer")=3',
  parameter: 'string str,string type',
  returnType: 'object',
  auto: 'cast( )',
  func: function (str, type) {
    let result = str
    if (str === undefined || str === null) {
      return result
    }
    if (type !== undefined && type !== null) {
      if (('' + type).toLowerCase() === 'int' || ('' + type).toLowerCase() === 'integer') {
        result = parseInt(str)
      } else if (('' + type).toLowerCase() === 'float') {
        result = parseFloat(str)
      } else if (('' + type).toLowerCase() === 'string') {
        result = '' + str
      }
    }
    return result
  }
}

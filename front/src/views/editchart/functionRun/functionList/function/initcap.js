export default {
  type: 'string',
  name: 'initcap',
  desc: '将string的首字母转换成大写,其余小写',
  ex: '示例：initcap("a guide to big data")=A Guide To Big Data',
  parameter: 'string str',
  returnType: 'string',
  auto: 'initcap( )',
  func: function (str) {
    if (str === undefined || str === null) {
      str = ''
    }
    str = '' + str
    if (!str) {
      return ''
    }
    let value = str.toLowerCase().replace(/( |^)[a-z]/g, (L) => L.toUpperCase())
    return value
  }

}

export default {
  type: 'string',
  name: 'rtrim',
  desc: '去掉字符串右端空格或指定字符串',
  ex: '示例1：rtrim(" hello ")= hello，示例2：rtrim("helloh","h")=hello',
  parameter: 'string str1,string str2',
  returnType: 'string',
  auto: 'rtrim( )',
  func: function (str1, str2) {
    if (str1 === undefined || str1 === null) {
      return ''
    }
    str1 = '' + str1
    let c = ' '
    if (str2 === undefined && str2 === null) {
      str2 = ''
    }
    str2 = '' + str2
    while (str1.endsWith(c)) {
      str1 = str1.substring(0, str1.length - c.length)
    }
    if (str2.length > 0) {
      c = str2
      while (str1.endsWith(c)) {
        str1 = str1.substring(0, str1.length - c.length)
      }
    }
    return str1
  }
}

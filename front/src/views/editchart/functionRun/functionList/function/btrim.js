export default {
  type: 'string',
  name: 'btrim',
  desc: '去掉字符串两端指定字符',
  ex: '示例：btrim("helloh","h")= ello',
  parameter: 'string str1, string str2',
  returnType: 'string',
  auto: 'btrim( )',
  func: function (str1, str2) {
    if (str1 === undefined || str1 === null) {
      str1 = ''
    }
    if (str2 === undefined || str2 === null) {
      str2 = ' '
    }
    str1 = '' + str1
    str2 = '' + str2
    if (str1.indexOf(str2) === 0) {
      str1 = str1.substring(str2.length, str1.length)
    }
    if (str1.lastIndexOf(str2) === (str1.length - str2.length)) {
      str1 = str1.substring(0, str1.length - str2.length)
    }
    return str1
  }
}

export default {
  type: 'string',
  name: 'ltrim',
  desc: '去掉字符串左端空格或指定字符串',
  ex: '示例1：ltrim(" hello ")=hello ，示例2：ltrim("helloh","h")=elloh',
  parameter: 'string str1, string str2',
  returnType: 'string',
  auto: 'ltrim( )',
  func: function (str1, str2) {
    if (str1 === undefined || str1 === null) {
      return ''
    }
    str1 = '' + str1
    if (str2 === undefined || str2 === null || str2 === '') {
      while (str1.indexOf(' ') === 0) {
        str1 = str1.substring(1)
      }
    } else {
      str2 = '' + str2
      while (str1.indexOf(str2) === 0) {
        str1 = str1.substring(str2.length, str1.length)
      }
    }
    return str1
  }
}

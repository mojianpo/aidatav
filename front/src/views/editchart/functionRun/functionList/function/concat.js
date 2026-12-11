export default {
  type: 'string',
  name: 'concat',
  desc: '连接string1、string2',
  ex: '示例：concat("DD","APPLE")=DDAPPLE',
  parameter: 'string str1,string str2',
  returnType: 'string',
  auto: 'concat( )',
  func: function (str1, str2) {
    if (str1 === undefined || str1 === null) {
      str1 = ''
    }
    if (str2 === undefined || str2 === null) {
      str2 = ''
    }
    str1 = '' + str1
    str2 = '' + str2
    return str1 + str2
  }

}

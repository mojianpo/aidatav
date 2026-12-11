export default {
  type: 'number',
  name: 'position',
  desc: '获取string1在string2的起始位置',
  ex: '示例：position("and","beans and rices")=6',
  parameter: 'string str1,string str2',
  returnType: 'number',
  auto: 'position( )',
  func: function (str1, str2) {
    if (str1 === undefined || str1 === null) {
      str1 = ''
    }
    if (str2 === undefined || str2 === null) {
      str2 = ''
    }
    str1 = '' + str1
    str2 = '' + str2
    let index = str2.indexOf(str1)
    return index
  }

}

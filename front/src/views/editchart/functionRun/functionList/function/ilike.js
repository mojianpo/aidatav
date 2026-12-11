export default {
  type: 'other',
  name: 'ilike',
  desc: '判断string1与string2是否相同',
  ex: '示例：ilike("hello","hell")=false',
  parameter: 'string str1,string str2',
  returnType: 'boolean',
  auto: 'ilike( )',
  func: function (str1, str2) {
    if (str1 === undefined || str1 === null) {
      return false
    }
    if (str2 === undefined || str2 === null) {
      return false
    }
    return str1 === str2
  }
}

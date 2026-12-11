export default {
  type: 'string',
  name: 'replace',
  desc: '替换string中的指定字符串',
  ex: '示例：replace("hallo","a","e")=hello',
  parameter: 'string str ,string oldstr,string newstr',
  returnType: 'string',
  auto: 'replace( )',
  func: function (str, oldstr, newstr) {
    if (str === undefined || str === null) {
      str = ''
    }
    if (oldstr === undefined || oldstr === null) {
      oldstr = ''
    }
    if (newstr === undefined || newstr === null) {
      newstr = ''
    }
    str = '' + str
    oldstr = '' + oldstr
    newstr = '' + newstr
    let reg = new RegExp(oldstr, 'g')
    let value = str.replace(reg, newstr)
    return value
  }
}

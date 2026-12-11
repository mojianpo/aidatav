export default {
  type: 'string',
  name: 'subreplacestr',
  desc: '截取替换字符串，将字符串按照splitchar进行分组，然后截取分组数据从start位置开始到end位置结束，其中分隔符为replacechar',
  ex: '示例1：subreplacestr("aa,bb,cc",",";",1,2)=bb;cc',
  parameter: 'string str,string splitchar,string replacechar,number start,number end',
  returnType: 'string',
  auto: 'subreplacestr( )',
  func: function (str, splitchar, replacechar, start, end) {
    if (str === undefined || str === null) {
      return str
    }
    str = '' + str
    let tmp = str.split(splitchar) || []
    let value = ''
    for (let i = start; i < tmp.length; i++) {
      if (end && i > end) {
        break
      }
      if (!value) {
        value = value + tmp[i]
      } else {
        value = value + replacechar + tmp[i]
      }
    }

    return value
  }

}

export default {
  type: 'string',
  name: 'trim',
  desc: '去掉字段两端空格',
  ex: '示例：trim(" hello ")= hello',
  parameter: 'string str',
  returnType: 'string',
  auto: 'trim( )',
  func: function (str) {
    if (str === undefined || str === null) {
      str = ''
    }
    str = '' + str
    return str.trim()
  }

}

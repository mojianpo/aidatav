export default {
  type: 'string',
  name: 'reverse',
  desc: '对string进行反转',
  ex: '示例：reverse("hello")=olleh',
  parameter: 'string str',
  returnType: 'string',
  auto: 'reverse( )',
  func: function (str) {
    if (str === undefined || str === null) {
      str = ''
    }
    str = '' + str
    return str.split('').reverse().join('')
  }
}

export default {
  type: 'number',
  name: 'length',
  desc: '取string的长度',
  ex: '示例：length("apple")=5',
  parameter: 'string str',
  returnType: 'number',
  auto: 'length( )',
  func: function (str) {
    if (str === undefined || str === null) {
      str = ''
    }
    return ('' + str).length
  }

}

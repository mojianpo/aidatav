export default {
  type: 'number',
  name: 'sign',
  desc: '判断number的正负',
  ex: '示例：sign(4)=1',
  parameter: 'number num',
  returnType: 'number',
  auto: 'sign( )',
  func: function (num) {
    if (num >= 0) {
      return 1
    } else if (num < 0) {
      return -1
    }
    return 0
  }
}

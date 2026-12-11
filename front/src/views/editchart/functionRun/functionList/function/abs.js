export default {
  type: 'number',
  name: 'abs',
  desc: 'number的绝对值',
  ex: '示例：abs(-2)=2',
  parameter: 'number num',
  returnType: 'number',
  auto: 'abs( )',
  func: function (num) {
    if (num === undefined || num === null) {
      num = 0
    }
    return Math.abs(num)
  }

}

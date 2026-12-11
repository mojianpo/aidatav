export default {
  type: 'number',
  name: 'cbrt',
  desc: 'number的立方根',
  ex: '示例：cbrt(8)=2',
  parameter: 'number num',
  returnType: 'number',
  auto: 'cbrt( )',
  func: function (num) {
    if (num === undefined || num === null) {
      num = 0
    }
    return Math.cbrt(num)
  }
}

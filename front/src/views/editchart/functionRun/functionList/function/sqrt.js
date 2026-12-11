export default {
  type: 'number',
  name: 'sqrt',
  desc: 'number的二次方根',
  ex: '示例：sqrt(4)=2',
  parameter: 'number num',
  returnType: 'number',
  auto: 'sqrt( )',
  func: function (num) {
    if (num === undefined || num === null) {
      num = 0
    }
    return Math.sqrt(num)
  }
}

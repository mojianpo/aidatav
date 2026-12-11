export default {
  type: 'number',
  name: 'floor',
  desc: '向下取整',
  ex: '示例：floor(1.89)=1',
  parameter: 'number num',
  returnType: 'number',
  auto: 'floor( )',
  func: function (num) {
    return Math.floor(num)
  }
}

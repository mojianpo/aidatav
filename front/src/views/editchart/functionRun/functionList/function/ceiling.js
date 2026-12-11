export default {
  type: 'number',
  name: 'ceiling',
  desc: '向上取整',
  ex: '示例：ceiling(2.01)=3',
  parameter: 'number num',
  returnType: 'number',
  auto: 'ceiling( )',
  func: function (num) {
    return Math.ceil(num)
  }
}

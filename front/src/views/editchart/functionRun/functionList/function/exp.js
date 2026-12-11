export default {
  type: 'number',
  name: 'exp',
  desc: 'number以e为底的指数',
  ex: '示例：exp(2)=7.389056',
  parameter: 'number num',
  returnType: 'number',
  auto: 'exp( )',
  func: function (num) {
    if (num === undefined || num === null) {
      num = 0
    }
    return Math.exp(num)
  }
}

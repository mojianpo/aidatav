export default {
  type: 'number',
  name: 'log',
  desc: 'number以a为底的对数',
  ex: '示例：log(100,10)=2',
  parameter: 'number num1 , number num2',
  returnType: 'number',
  auto: 'log( )',
  func: function (num1, num2) {
    if (!num1) {
      return num1
    }
    return Math.log(num1) / Math.log(num2)
  }
}

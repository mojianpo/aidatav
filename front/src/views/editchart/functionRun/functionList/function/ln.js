export default {
  type: 'number',
  name: 'ln',
  desc: 'number以e为底的对数',
  ex: '示例：ln(2)=0.693147',
  parameter: 'number number',
  returnType: 'number',
  auto: 'ln( )',
  func: function (number) {
    return Math.log(number)
  }
}

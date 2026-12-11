export default {
  type: 'number',
  name: 'round',
  desc: '数值a四舍五入，保留b位小数',
  ex: '示例：round(1.55,1)=1.6',
  parameter: 'number a, number b',
  returnType: 'number',
  auto: 'round( )',
  func: function (a, b) {
    return Math.round(a * Math.pow(10, b)) / Math.pow(10, b)
  }
}

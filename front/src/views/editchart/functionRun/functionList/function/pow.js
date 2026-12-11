export default {
  type: 'number',
  name: 'pow',
  desc: 'number的a次幂',
  ex: '示例：pow(2,3)=8',
  parameter: 'number num,number a',
  returnType: 'number',
  auto: 'pow( )',
  func: function (num, a) {
    if (num === undefined || num === null) {
      num = 0
    }
    if (a === undefined || a === null) {
      a = 0
    }
    return Math.pow(num, a)
  }
}

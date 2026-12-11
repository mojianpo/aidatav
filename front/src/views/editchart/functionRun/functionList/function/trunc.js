export default {
  type: 'number',
  name: 'trunc',
  desc: '截取number的小数位数,支持指定保留小数位数',
  ex: '示例：trunc(3.15,0)=3;trunc(3.15,1)=3.1',
  parameter: 'number a, number b',
  returnType: 'number',
  auto: 'trunc( )',
  func: function (a, b) {
    let flag = 1
    if (a < 0) {
      flag = -1
    }
    if (b === undefined || b === null) {
      a = 0
    }
    if (a) {
      a = Math.abs(a)
    }
    return Math.floor(a * Math.pow(10, b)) / Math.pow(10, b) * flag
  }
}

import Decimal from 'decimal.js'
export default {
  type: 'number',
  name: 'mod',
  desc: 'a除以b的余数',
  ex: '示例：mod(5,4)=1',
  parameter: 'number a, number b',
  returnType: 'number',
  auto: 'mod( )',
  func: function (a, b) {
    if (!a || !b) {
      return 0
    }
    let v = Decimal.mod(a, b).toNumber() || 0
    return v
  }
}

import Decimal from 'decimal.js'
export default {
  type: 'number',
  name: 'sum',
  desc: '总和：某项度量字段的值的总和',
  ex: '示例：sum("mfield")',
  parameter: 'string str',
  returnType: 'number',
  auto: 'sum( )',
  func: function (str) {
    let data = this._data_ || []
    let sum = 0
    if (str) {
      str = '' + str
      for (let item of data) {
        let v = item[str]
        if (v !== undefined && v !== null) {
          sum = Decimal.add(sum, v).toNumber() || 0
        }
      }
    }
    return sum
  }

}

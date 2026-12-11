
import Decimal from 'decimal.js'

export default {
  type: 'number',
  name: 'totalpercentage',
  desc: '总额百分比：某项度量的值与该项度量的值的总额的比值',
  ex: '示例：totalpercentage("mfield")',
  parameter: 'string mfield',
  returnType: 'number',
  auto: 'totalpercentage( )',
  func: function (mfield) {
    let data = JSON.parse(JSON.stringify(this._data_ || []))
    let row = this.row || {}
    // 计算累加
    let total = 0
    data.forEach((e) => {
      let curv = e[mfield]
      if (curv !== undefined && curv !== null) {
        total = Decimal.add(total, curv).toNumber() || 0
      }
    })

    if (total) {
      let nowv = row[mfield]
      if (nowv !== undefined && nowv !== null) {
        return Decimal.div(nowv, total).toNumber() || 0
      }
    }
    return 0
  }
}

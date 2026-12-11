
import { tabledataSort } from '@/utils/commonDataConverter'
import Decimal from 'decimal.js'

export default {
  type: 'number',
  name: 'percentage',
  desc: '百分比：某项度量的值与前一项的比值',
  ex: '示例：percentage("mfield","keyfield","sortfield",isAsc)',
  parameter: 'string mfield,string keyfield,string sortfield,boolean isAsc',
  returnType: 'number',
  auto: 'percentage( )',
  func: function (mfield, keyfield, sortfield, isAsc) {
    if (!mfield) {
      return null
    }
    let data = JSON.parse(JSON.stringify(this._data_ || []))
    let row = this.row || {}

    if (sortfield) {
      let type = null
      data.forEach((e) => {
        let v = e[sortfield]
        if (v !== undefined && v !== null && type === null) {
          if (typeof v === 'number') {
            type = 'number'
          } else {
            type = 'string'
          }
        }
      })
      let d = [{ fieldName: sortfield, type: type, sortTime: new Date().getTime(), sort: isAsc ? -1 : 1 }]
      if (type === 'string') {
        tabledataSort(data, d, [], [], [], false, false)
      } else {
        tabledataSort(data, [], d, [], [], false, false)
      }
    }

    // 上次的值
    let lastv = 0
    let map = {}
    data.forEach((e) => {
      let id = e[keyfield] || ''
      let curv = e[mfield]
      let result = 0
      if (curv !== undefined && curv !== null) {
        if (lastv) {
          result = Decimal.div(curv, lastv).toNumber() || 0
        }
        lastv = curv
      }
      map[id] = result
    })

    return map[row[keyfield]] || 0
  }
}

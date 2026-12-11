
import { tabledataSort } from '@/utils/commonDataConverter'
import Decimal from 'decimal.js'

export default {
  type: 'number',
  name: 'accumulation',
  desc: '累积和：某项度量的值与之前项的度量的值和',
  ex: '示例：accumulation("mfield","keyfield","sortfield",isAsc)',
  parameter: 'string mfield,string keyfield,string sortfield,boolean isAsc',
  returnType: 'number',
  auto: 'accumulation( )',
  func: function (mfield, keyfield, sortfield, isAsc) {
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

    // 计算累加
    let sum = 0
    let map = {}
    data.forEach((e) => {
      let id = e[keyfield] || ''
      let curv = e[mfield]
      if (curv !== undefined && curv !== null) {
        sum = Decimal.add(sum, curv).toNumber() || 0
      }
      map[id] = sum
    })

    return map[row[keyfield]] || 0
  }
}


import { tongBiTime } from '@/utils/commonDate'
import { isTimestamp } from '@/utils/index'

import Decimal from 'decimal.js'

export default {
  type: 'number',
  name: 'sameratio',
  desc: '同比增长：基于日期字段，本期度量字段的值与去年同期度量字段的值的变化量',
  ex: '示例：sameratio("datefield","mfield","numType",interval)',
  parameter: 'string datefield,string mfield,string numType,number interval',
  returnType: 'number',
  auto: 'sameratio( )',
  func: function (datefield, mfield, numType, interval) {
    let data = this._data_ || []
    let row = this.row || {}
    let result = 0
    let datev = row[datefield] // 当前的日期时间戳
    let mv = row[mfield]
    if (datev === undefined || datev === null || !isTimestamp(datev)) {
      return result
    }

    let mrd = tongBiTime(datev, interval) // 当前对应的同比时间戳

    let filterRow = function (data, datefield, mrd) {
      for (let r of data) {
        if (r[datefield] === mrd) {
          return r
        }
      }
      return null
    }

    let biRow = filterRow(data, datefield, mrd)
    if (biRow) {
      // 找到同比的对应的行
      let hbmv = biRow[mfield]
      mv = parseFloat(mv)
      hbmv = parseFloat(hbmv)
      if (!isNaN(mv) && !isNaN(hbmv)) {
        if (numType === '增长值' || numType === 'zzz' || numType === 'ZZZ') {
          result = Decimal.sub(mv, hbmv).toNumber() || 0
        } else if (numType === '增长率' || numType === 'zzl' || numType === 'ZZL') {
          if (hbmv !== 0) {
            result = Decimal.sub(mv, hbmv).toNumber() || 0
            result = Decimal.div(result, hbmv).toNumber() || 0
          }
        } else if (numType === '发展速度' || numType === 'fzsd' || numType === 'FZSD') {
          if (hbmv !== 0) {
            result = Decimal.div(mv, hbmv).toNumber() || 0
          }
        }
      }
    }

    return result
  }
}


import { huanBiTime } from '@/utils/commonDate'
import Decimal from 'decimal.js'

export default {
  type: 'number',
  name: 'chainratio',
  desc: '环比增长：基于日期字段，本期度量字段的值与上期度量字段的值的变化量',
  ex: '示例：chainratio("datefield","df","mfield","numType",interval)',
  parameter: 'string datefield,string df,string mfield,string numType,number interval',
  returnType: 'number',
  auto: 'chainratio( )',
  func: function (datefield, df, mfield, numType, interval) {
    let data = this._data_ || []
    let row = this.row || {}
    let result = 0
    let datev = row[datefield] // 当前的日期时间戳
    let mv = row[mfield]
    if (datev === undefined || datev === null) {
      return result
    }
    let mrd = huanBiTime(datev, df, interval) // 当前对应的环比日期时间戳

    let filterRow = function (data, datefield, df, mrd) {
      for (let r of data) {
        if (r[datefield] === mrd) {
          return r
        }
      }
      return null
    }

    let huanbiRow = filterRow(data, datefield, df, mrd)
    if (huanbiRow) {
      // 找到环比的对应的行
      let hbmv = huanbiRow[mfield]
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

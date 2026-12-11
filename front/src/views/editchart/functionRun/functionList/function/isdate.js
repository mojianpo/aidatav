import * as moment from 'moment'
export default {
  type: 'other',
  name: 'isdate',
  desc: '判断字段是否为日期',
  ex: '示例：isdate("field")=true',
  parameter: 'string field',
  returnType: 'boolean',
  auto: 'isdate( )',
  func: function (field) {
    if (field === null || field === undefined) {
      return false
    }
    let row = this.row || {}
    let v = row[field]
    if (!v) {
      return false
    }
    v = parseInt(v)
    if (isNaN(v)) {
      return false
    }
    if ((v + '').length !== 10 && (v + '').length !== 13) {
      return false
    }
    let flag = moment(v).isValid()
    return flag
  }
}

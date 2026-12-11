import * as moment from 'moment'
export default {
  type: 'string',
  name: 'datepart',
  desc: '获取date的指定部分',
  ex: '示例：datepart("YYYY","2019-09-01")=2019',
  parameter: 'string datepart, string date',
  returnType: 'string',
  auto: 'datepart( )',
  func: function (datepart, date) {
    let result = null
    result = moment(date).format(datepart)
    return result
  }
}

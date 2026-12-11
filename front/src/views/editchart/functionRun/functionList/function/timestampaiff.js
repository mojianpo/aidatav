import * as moment from 'moment'
export default {
  type: 'date',
  name: 'timestampaiff',
  desc: '对指定日期向前推',
  ex: '示例：timestampaiff("month",3,"2017-08-08")=2017-05-08',
  parameter: 'string datatype,number interval,Date date',
  returnType: 'date',
  auto: 'timestampaiff( )',
  func: function (datatype, interval, date) {
    let result = null
    if (date === undefined || date === null) {
      result = null
    }
    if (new Date(date).toString === 'Invalid Date') {
      result = null
    } else {
      result = moment(date).subtract(interval, datatype).valueOf()
    }

    return result
  }
}

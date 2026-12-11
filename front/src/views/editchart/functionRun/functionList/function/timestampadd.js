import * as moment from 'moment'
export default {
  type: 'date',
  name: 'timestampadd',
  desc: '对指定日期向后延',
  ex: '示例：timestampadd("month",3,"2017-08-08")=2017-11-08',
  parameter: 'string datatype,number interval,Date date',
  returnType: 'date',
  auto: 'timestampadd( )',
  func: function (datatype, interval, date) {
    let result = null
    if (date === undefined || date === null) {
      result = null
    }
    if (new Date(date).toString === 'Invalid Date') {
      result = null
    } else {
      result = moment(date).add(interval, datatype).valueOf()
    }

    return result
  }
}

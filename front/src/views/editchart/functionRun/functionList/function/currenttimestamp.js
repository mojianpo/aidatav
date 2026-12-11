import * as moment from 'moment'
export default {
  type: 'string',
  name: 'currenttimestamp',
  desc: '返回当前日期和时间的指定部分',
  ex: '示例：currenttimestamp("YYYY-M-D HH:mm:ss")=2019-10-11 11:48:05',
  parameter: 'string str',
  returnType: 'string',
  auto: 'currenttimestamp( )',
  func: function (str) {
    let result = null
    result = moment().format(str)
    return result
  }
}

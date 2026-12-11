export default {
  type: 'number',
  name: 'min',
  desc: '取所选字段的最小值',
  ex: '示例：min("mfield")',
  parameter: 'string str',
  returnType: 'number',
  auto: 'min( )',
  func: function (str) {
    let min = null
    let data = this._data_ || []
    if (str) {
      str = '' + str
      for (let index = 0; index < data.length; index++) {
        if (!isNaN(Number(data[index][str]))) {
          if (min === null) {
            min = Number(data[index][str])
          }
          if (Number(data[index][str] < min)) {
            min = Number(data[index][str])
          }
        }
      }
    }
    return min
  }
}

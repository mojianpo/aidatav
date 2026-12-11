export default {
  type: 'number',
  name: 'max',
  desc: '取所选字段的最大值',
  ex: '示例：max("mfield")',
  parameter: 'string str',
  returnType: 'number',
  auto: 'max( )',
  func: function (str) {
    let max = 0
    let data = this._data_ || []
    if (str) {
      str = '' + str
      for (let index = 0; index < data.length; index++) {
        if (!isNaN(Number(data[index][str]))) {
          if (max === null) {
            max = Number(data[index][str])
          }
          if (Number(data[index][str] > max)) {
            max = Number(data[index][str])
          }
        }
      }
    }
    return max
  }
}

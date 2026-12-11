export default {
  type: 'other',
  name: 'isnull',
  desc: '判断字段是否为空',
  ex: '示例：isnull("field")=true',
  parameter: 'string field',
  returnType: 'boolean',
  auto: 'isnull( )',
  func: function (field) {
    if (field === null || field === undefined) {
      return true
    }
    let row = this.row || {}
    let v = row[field]
    if (v === null || v === undefined) {
      return true
    } else {
      return false
    }
  }
}

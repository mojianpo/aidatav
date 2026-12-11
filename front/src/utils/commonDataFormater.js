import { formatTimestamp } from '@/utils/index'
export function dataFormater (_arr, d) {
  if (!_arr || _arr.length === 0 || !d || d.length === 0) {
    return
  }
  let dateFs = []

  d.forEach(item => {
    if (item.type === 'date') {
      dateFs.push(item)
    }
  })

  if (dateFs.length > 0) {
    for (let item of _arr) {
      dateFs.forEach(e => {
        item[e.fieldName] = formatTimestamp(item[e.fieldName])
      })
    }
  }
}

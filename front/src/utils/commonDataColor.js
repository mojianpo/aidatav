
import _ from 'lodash'
export function commonDataColor (_arr, m, srccolors) {
  if (!_arr || _arr.length === 0 || !srccolors || srccolors.length === 0) {
    return []
  }
  let colors = _.cloneDeep(srccolors)
  let color = null
  if (colors && colors.length > 0) {
    color = colors[0]
  }

  let exists = false
  if (color != null && color.type === 'number') {
    m.forEach(item => {
      if (item.fieldName === color._fieldName && item.polyModel === color.numbersetting.polyModel) {
        if (color.aliasName !== item.aliasName) {
          color.aliasName = item.aliasName
        }

        exists = true
      }
    })
    if (exists === false) {
      for (let row of _arr) {
        for (let name in row) {
          if (name === color.fieldName && color.fieldName !== color._fieldName) {
            exists = true
            break
          }
        }
      }
    }
    if (exists === false) {
      let fieldName = color.fieldName + '(' + color.numbersetting.polyModel + ')'
      color.fieldName = fieldName
      color.polyModel = color.numbersetting.polyModel
      _arr.forEach(e => {
        e[fieldName] = e[color._fieldName]
      })
    }
  }

  return colors
}
export function convertToDuotone (color) {
  let value = []
  value = value
    .concat(
      [color[0] / 255, 0, 0, 0, 0]
    )
    .concat(
      [0, color[1] / 255, 0, 0, 0]
    )
    .concat(
      [0, 0, color[2] / 255, 0, 0]
    )
    .concat(0, 0, 0, color[3], 0)
  return value
}

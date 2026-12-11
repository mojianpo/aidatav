/*eslint-disable*/
import { calcPoly, calcBoolVar } from '@/utils/index'
// import { _parseTime } from '@/utils/index'
import colorSrc from '@/utils/colorSrc.js'
import * as d3 from 'd3'
import _ from 'lodash'
// import chartSrv from '@/components/ChartList/charts.js'
import scaleColorHandle from '@/utils/color/scaleColorHandle.js'
import storage from '@/utils/storage.js'
import router from '@/router/index'

export function filterData(_arr, fieldName, fieldValue) {
  let arr = []
  if (_arr) {
    _arr.forEach((e) => {
      if (fieldName instanceof Array) {
        let flag = true
        for (let i = 0, len = fieldName.length; i < len; i++) {
          let f = fieldName[i]
          let v = fieldValue[i]
          if (e[f] !== v) {
            flag = false
            break
          }
        }
        if (flag) {
          arr.push(e)
        }
      } else {
        if (e[fieldName] === fieldValue) {
          arr.push(e)
        } else if (
          ('' + fieldName).indexOf(',') > 0 &&
          ('' + fieldValue).indexOf(',') > 0
        ) {
          let fs = fieldName.split(',')
          let fv = fieldValue.split(',')
          let flag = true
          for (let i = 0, len = fs.length; i < len; i++) {
            let f = fs[i]
            let v = fv[i]
            if (e[f] !== v) {
              flag = false
              break
            }
          }
          if (flag) {
            arr.push(e)
          }
        }
      }
    })
  }
  return arr
}

export function dataConverter(_arr, d, m, c, colors) {
  // 排序
  let commonSort = function (d, m, c) {
    let sortItem = null
    if (d) {
      d.forEach((item) => {
        if (
          (sortItem == null && item.sort && item.sort !== 0) ||
          (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
        ) {
          sortItem = item
          sortItem.type = item.type
        }
      })
    }

    if (cpm) {
      cpm.forEach((item) => {
        if (
          (sortItem == null && item.sort && item.sort !== 0) ||
          (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
        ) {
          sortItem = item
          sortItem.type = item.type
        }
      })
    }

    if (c) {
      c.forEach((item) => {
        if (
          (sortItem == null && item.sort && item.sort !== 0) ||
          (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
        ) {
          sortItem = item
          sortItem.type = item.type
        }
      })
    }
    if (sortItem) {
      let fieldName = sortItem.fieldName
      if (sortItem.aliasName && sortItem.aliasName.length > 0) {
        fieldName = sortItem.aliasName
      }
      let result = {}
      sortItem = calcVarSort(sortItem)
      if (sortItem.type === 'string' || sortItem.type === 'date') {
        result.number = null
        result.string = {}
        if (sortItem.sort === -1) {
          result.string.sort = (a, b) => {
            let aa = a[fieldName]
            let bb = b[fieldName]
            if (typeof aa === 'string') {
              if (
                aa &&
                bb &&
                aa.indexOf('第') === 0 &&
                aa.indexOf('周') === aa.length - 1 &&
                bb.indexOf('第') === 0 &&
                bb.indexOf('周') === bb.length - 1
              ) {
                aa = aa.substr(1, aa.length - 2)
                bb = bb.substr(1, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('年') === aa.length - 1 &&
                bb.indexOf('年') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('月') === aa.length - 1 &&
                bb.indexOf('月') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('日') === aa.length - 1 &&
                bb.indexOf('日') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('号') === aa.length - 1 &&
                bb.indexOf('号') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('小时') === aa.length - 1 &&
                bb.indexOf('小时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('时') === aa.length - 1 &&
                bb.indexOf('时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('分钟') === aa.length - 1 &&
                bb.indexOf('分钟') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
            } else {
              aa = String(aa)
              bb = String(bb)
            }
            let a1 = parseFloat(aa)
            let b1 = parseFloat(bb)
            if (isNumber(aa) && isNumber(bb) && !isNaN(a1) && !isNaN(b1)) {
              return a1 > b1 ? 1 : -1
            } else {
              if (aa && bb) {
                return aa.localeCompare(bb)
              } else {
                return 0
              }
            }
          }
        } else if (sortItem.sort === 2) {
          let customSortValues = sortItem.customSortValues || []
          result.string.sort = (a, b) => {
            let aa = a[fieldName]
            let bb = b[fieldName]
            return customSortValues.indexOf(aa) - customSortValues.indexOf(bb)
          }
        } else {
          result.string.sort = (a, b) => {
            let aa = a[fieldName]
            let bb = b[fieldName]
            if (typeof aa === 'string') {
              if (
                aa &&
                bb &&
                aa.indexOf('第') === 0 &&
                aa.indexOf('周') === aa.length - 1 &&
                bb.indexOf('第') === 0 &&
                bb.indexOf('周') === bb.length - 1
              ) {
                aa = aa.substr(1, aa.length - 2)
                bb = bb.substr(1, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('年') === aa.length - 1 &&
                bb.indexOf('年') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('月') === aa.length - 1 &&
                bb.indexOf('月') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('日') === aa.length - 1 &&
                bb.indexOf('日') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('号') === aa.length - 1 &&
                bb.indexOf('号') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('小时') === aa.length - 1 &&
                bb.indexOf('小时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('时') === aa.length - 1 &&
                bb.indexOf('时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('分钟') === aa.length - 1 &&
                bb.indexOf('分钟') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
            } else {
              aa = String(aa)
              bb = String(bb)
            }
            let a1 = parseFloat(aa)
            let b1 = parseFloat(bb)
            if (isNumber(aa) && isNumber(bb) && !isNaN(a1) && !isNaN(b1)) {
              return a1 < b1 ? 1 : -1
            } else {
              if (aa && bb) {
                return bb.localeCompare(aa)
              } else {
                return 0
              }
            }
          }
        }
      } else {
        result.string = null
        result.number = {}
        if (sortItem.sort === -1) {
          result.number.sort = (a, b) => {
            return a[fieldName] > b[fieldName] ? 1 : -1
          }
        } else {
          result.number.sort = (a, b) => {
            return a[fieldName] < b[fieldName] ? 1 : -1
          }
        }
      }
      return result
    } else {
      return null
    }
  }
  let arr = []

  let randomColorArr = []
  let getRandomColor = function () {
    return '#' + Math.random().toString(16).slice(2, 8)
  }
  for (let index = 0; index < 400; index++) {
    randomColorArr.push(getRandomColor())
  }
  let fixedColorandRandomColor = [
    '#409fff',
    '#38c082',
    '#f4ad00',
    '#4b6eef',
    '#6a50ed',
    '#d05ede',
    '#ec466b',
    '#f46d00',
    '#e4bd51',
    '#76bf4d',
    '#28bbae',
    '#8688ff',
    '#7cb5ec',
    '#434348',
    '#90ed7d',
    '#f7a35c',
    '#8085e9',
    '#f15c80',
    '#e4d354',
    '#8085e8',
    '#8d4653',
    '#91e8e1',
    '#C1232B',
    '#B5C334',
    '#FCCE10',
    '#E87C25',
    '#27727B',
    '#FE8463',
    '#9BCA63',
    '#FAD860',
    '#F3A43B',
    '#60C0DD',
    '#D7504B',
    '#C6E579',
    '#F4E001',
    '#F0805A',
    '#26C0C0',
  ].concat(randomColorArr)
  if (!_arr || _arr.length === 0) {
    return {
      data: [],
      scaleColor: fixedColorandRandomColor,
      columns: [],
      mindata: [],
    }
  }

  let cpm = _.cloneDeep(m)
  let color = null
  if (colors && colors.length > 0) {
    color = colors[0]
  }

  if (color != null && color.type === 'number') {
    let exists = false
    cpm.forEach((item) => {
      if (item.fieldName === color.fieldName) {
        exists = true
      }
    })
    if (exists === false) {
      if (!cpm) {
        cpm = []
      } else {
        cpm = JSON.parse(JSON.stringify(m))
      }
      let cc = {
        fieldName: color.fieldName,
        aliasName: color.aliasName || '',
        polyModel: color.numbersetting.polyModel || color.polyModel || '总和',
        sort: 0,
        sortTime: 0,
      }
      cpm.push(cc)
    }
  }

  // 合并所选字段数组
  let combineFields = function (d, c) {
    let result = []

    function chonfu(item) {
      let flag = false
      result.forEach((e) => {
        if (e.fieldName === item.fieldName) {
          flag = true
        }
      })
      return flag
    }
    if (d) {
      d.forEach((item) => {
        result.push(item)
      })
    }
    if (c) {
      c.forEach((item) => {
        if (!chonfu(item)) {
          result.push(item)
        }
      })
    }
    return result
  }

  // 获取字段对应的key
  let getKey = function (f) {
    let aliasName = f.aliasName || ''
    if (aliasName === '' && f) {
      aliasName = f.fieldName
    }
    return aliasName
  }

  // 获取字段对应的key
  let getFieldValues = function (arr, f, strFlag) {
    let r = []
    if (f) {
      arr.forEach((item) => {
        let s = item[f.fieldName]
        if (strFlag && typeof s !== 'boolean') {
          if (!s) {
            s = ''
          }
          s = s + ''
        }
        if (r.indexOf(s) === -1) {
          r.push(s)
        }
      })
    }
    return r
  }
  let getFieldAllValues = function (arr, f, strFlag) {
    let r = []
    arr.forEach((item) => {
      let s = item[f.fieldName]
      if (strFlag) {
        if (
          typeof s === 'string' ||
          typeof s === 'number' ||
          typeof s === 'boolean'
        ) {
          r.push('' + s)
        } else if (s instanceof Array) {
          r = s
        } else {
          try {
            r.push(JSON.stringify(s))
          } catch (e) {
            r.push('' + s)
          }
        }
      } else {
        r.push(s)
      }
    })
    return r
  }
  let getRows = function (arr, f, v) {
    let r = []
    let flag = false
    if (!v) {
      flag = true
    }
    arr.forEach((item) => {
      let s = item[f.fieldName]
      if (s === v || (flag && !s)) {
        r.push(item)
      }
    })
    return r
  }
  let colorarr = null

  if (!d || d.length === 0) {
    // 填充度量
    if (cpm) {
      cpm.forEach((f) => {
        let polyModel = f.polyModel || '总和'
        let fv = getFieldAllValues(_arr, f)
        arr.push(calcPoly(fv, polyModel))
      })
    }
  } else {
    let dcArr = combineFields(d, c)

    let dimF = d[0]
    let dKey = getKey(dimF)
    let dArr = getFieldValues(_arr, dimF, true)
    for (let v of dArr) {
      let item = {
        [dKey]: '' + v,
      }
      let rows = getRows(_arr, dimF, v)
      // 填充维度
      dcArr.forEach((f) => {
        if (f !== dimF) {
          let fk = getKey(f)
          let fv = getFieldAllValues(rows, f, true)
          item[fk] = fv
        }
      })
      // 填充度量
      if (cpm) {
        cpm.forEach((f, i) => {
          let polyModel = f.polyModel || '总和'
          let fk = getKey(f)
          let fv = getFieldAllValues(rows, f)
          item[fk] = calcPoly(fv, polyModel)
        })
      }
      arr.push(item)
    }
  }

  if ((d && d.length > 0) || (c && c.length > 0)) {
    let ps = commonSort(d, m, c)
    if (ps) {
      if (ps.string !== null) {
        arr.sort(ps.string.sort)
      } else {
        arr.sort(ps.number.sort)
      }
    }
  }
  let columns = []
  if (arr.length > 0) {
    let oneItem = arr[0]
    for (let key in oneItem) {
      columns.push(key)
    }
  }

  let getMinData = function (measures, data) {
    var min = 0
    if (measures && measures.length > 0 && data && data.length > 0) {
      measures.forEach((item) => {
        var mindata = d3.min(data, function (d) {
          if (d) {
            return d[item.fieldName]
          } else {
            return 0
          }
        })
        if (mindata < min) {
          min = mindata
        }
      })
    }
    return min
  }

  let mindata = getMinData(m, arr)
  d.forEach((dd) => {
    var fieldName = dd.aliasName || dd.fieldName
    arr.forEach((item) => {
      if (
        item[fieldName] === null ||
        item[fieldName] === undefined ||
        item[fieldName] === 'undefined'
      ) {
        item[fieldName] = ''
      }
    })
  })
  if (color) {
    let colorFieldName = color.aliasName || color.fieldName
    colorarr = colorSrc.gradientColors(
      color.numbersetting.startColor,
      color.numbersetting.endColor,
      arr.length
    )
    let crr = []
    let temarr = _.sortBy(arr, function (e) {
      return e[colorFieldName]
    })
    arr.forEach((e, index) => {
      if (e[colorFieldName] !== undefined && e[colorFieldName] !== null) {
        let t = temarr.findIndex((k) => {
          return e[colorFieldName] === k[colorFieldName]
        })
        if (t === -1) {
          t = 0
        }
        crr[index] = colorarr[t]
      } else {
        // 为空时默认为最小颜色
        crr[index] = colorarr[0]
      }
    })
    let numarr = arr.filter((e) => !_.isNumber(e))

    if (numarr.length === 0) {
      arr.forEach((e, index) => {
        if (e) {
          crr[index] = colorarr[0]
        }
      })
    }
    colorarr = crr
  } else {
    colorarr = fixedColorandRandomColor
  }
  let cfarr = deelConflictColor(colorarr, arr, this)
  return {
    data: arr,
    scaleColor: colorarr,
    columns: columns,
    mindata: mindata,
    cfarr: cfarr,
  }
}
export function deelConflictColor(colorarr, arr, context) {
  scaleColorHandle(context, colorarr)
  let cf = null
  if (context && context.extra) {
    cf = context.extra.cf
  }

  let tem = []
  if (cf) {
    cf.forEach((cell, cellindex) => {
      let fs = []
      if (cell.conf) {
        fs = cell.conf.map((e) => {
          return e.fieldName
        })
      }
      if (arr && arr.length > 0 && typeof arr[0] !== 'object') {
        context.ds.m.forEach((m, i) => {
          if (cell.conf) {
            cell.conf.forEach((k, ik) => {
              if (m.fieldName === k.fieldName.fieldName) {
                arr.forEach((e, ix) => {
                  if (ix === i) {
                    if (calcBoolVar(e, k.op, k.value)) {
                      tem.push([arr[ix], cellindex, ik, fs])
                    }
                  }
                })
              }
            })
          }
        })
      } else {
        arr.forEach((e, i) => {
          let flag = true
          let temarr = []
          if (cell.conf) {
            cell.conf.forEach((k, ik) => {
              if (!k.fieldName || Object.keys(k.fieldName).length === 0) {
              } else {
                if (
                  calcBoolVar(
                    e[k.fieldName.aliasName] || e[k.fieldName.fieldName],
                    k.op,
                    k.value
                  )
                ) {
                  temarr.push([arr[i], cellindex, ik, fs])
                } else {
                  flag = false
                }
              }
            })
          }
          if (flag) {
            tem.push(...temarr)
          }
        })
      }
    })
  }
  return tem
}

export function conflictColorSun(seriesName, value, cf) {
  let color = null
  if (cf) {
    cf.forEach((e) => {
      let flagcolor = e.color
      let flag = false
      for (let k of e.conf) {
        if (!k.fieldName || Object.keys(k.fieldName).length === 0) {
          continue
        }
        let name = k.fieldName.aliasName || k.fieldName.fieldName
        let op = k.op
        let v = k.value
        if (name === seriesName) {
          if (!calcBoolVar(value, op, v)) {
            flag = false
            break
          } else {
            flag = true
          }
        }
      }
      if (flag === true) {
        color = flagcolor
      }
    })
  }
  return color
}
// 处理双柱设单色
export function conflictColorArr(series, values, index, cf) {
  let color = null
  if (cf) {
    cf.forEach((e) => {
      let seriesName = series[index]
      let flagcolor = e.color
      let flag = false
      for (let k of e.conf) {
        if (!k.fieldName || Object.keys(k.fieldName).length === 0) {
          continue
        }
        let name = k.fieldName.aliasName || k.fieldName.fieldName
        let op = k.op
        let v = k.value
        if (name === seriesName) {
          if (!calcBoolVar(values[index], op, v)) {
            flag = false
            break
          } else {
            flag = true
          }
        } else if (name !== seriesName) {
          let noindex = series.findIndex((e) => {
            return e === name
          })
          if (noindex >= 0) {
            if (!calcBoolVar(values[noindex], op, v)) {
              flag = false
              break
            }
          }
        }
      }
      if (flag === true) {
        color = flagcolor
      }
    })
  }
  return color
}

export function conflictColorNormalArr(series, values, cf) {
  if (!series || !values || !cf || series.length !== values.length) {
    return null
  }
  let color = null
  cf.forEach((e) => {
    series.forEach((seriesName, index) => {
      let flagcolor = e.color
      let flag = false
      for (let k of e.conf) {
        if (!k.fieldName || Object.keys(k.fieldName).length === 0) {
          continue
        }
        let name = k.fieldName.aliasName || k.fieldName.fieldName
        let op = k.op
        let v = k.value
        if (name === seriesName) {
          if (!calcBoolVar(values[index], op, v)) {
            flag = false
            break
          } else {
            flag = true
          }
        } else if (name !== seriesName) {
          let noindex = series.findIndex((e) => {
            return e === name
          })
          if (noindex >= 0) {
            if (!calcBoolVar(values[noindex], op, v)) {
              flag = false
              break
            }
          }
        }
      }
      if (flag === true) {
        color = flagcolor
      }
    })
  })

  return color
}

export function conflictColor(seriesName, value, index, cfarr, json) {
  let ccolor = null
  let cff = {}
  if (
    json.extra &&
    json.extra.cf &&
    json.extra.cf.length > 0 &&
    json.extra.cf[0].conf &&
    json.extra.cf[0].conf.length > 0
  ) {
    cff = json.extra.cf[0].conf[0].fieldName || {}
  }
  if ((!json.colors || json.colors.length === 0) && _.isEqual(cff, {})) {
    return null
  }
  if (!_.isEqual(cff, {}) && cfarr) {
    cfarr.forEach((unit, inx) => {
      if (unit[0] === value || unit[0][seriesName] === value) {
        let fs = unit[unit.length - 1]
        let tt = fs.find((e) => {
          let a = e.aliasName || e.fieldName
          return a === seriesName
        })
        if (tt) {
          ccolor = json.extra.cf[unit[1]].color
        }
      }
    })
  }

  return ccolor
}

export function dataSort(_arr, type, fieldName, sort, sortItem) {
  let commonSort = function (type, fieldName, sort) {
    let result = {}
    if (type === 'string') {
      result.number = null
      result.string = {}
      if (sort === -1) {
        result.string.sort = (a, b) => {
          let aa = a[fieldName]
          let bb = b[fieldName]
          if (typeof aa === 'string') {
            if (
              aa &&
              bb &&
              aa.indexOf('第') === 0 &&
              aa.indexOf('周') === aa.length - 1 &&
              bb.indexOf('第') === 0 &&
              bb.indexOf('周') === bb.length - 1
            ) {
              aa = aa.substr(1, aa.length - 2)
              bb = bb.substr(1, bb.length - 2)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('年') === aa.length - 1 &&
              bb.indexOf('年') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('月') === aa.length - 1 &&
              bb.indexOf('月') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('日') === aa.length - 1 &&
              bb.indexOf('日') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('号') === aa.length - 1 &&
              bb.indexOf('号') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('小时') === aa.length - 1 &&
              bb.indexOf('小时') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 2)
              bb = bb.substr(0, bb.length - 2)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('时') === aa.length - 1 &&
              bb.indexOf('时') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('分钟') === aa.length - 1 &&
              bb.indexOf('分钟') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 2)
              bb = bb.substr(0, bb.length - 2)
            }
          }
          let a1 = parseFloat(aa)
          let b1 = parseFloat(bb)
          if (isNumber(aa) && isNumber(bb) && !isNaN(a1) && !isNaN(b1)) {
            return a1 > b1 ? 1 : -1
          } else {
            if (aa && bb) {
              return aa.localeCompare(bb)
            } else {
              return 0
            }
          }
        }
      } else if (sort === 2) {
        let customSortValues = sortItem.customSortValues || []
        result.string.sort = (a, b) => {
          let aa = a[fieldName]
          let bb = b[fieldName]
          return customSortValues.indexOf(aa) - customSortValues.indexOf(bb)
        }
      } else {
        result.string.sort = (a, b) => {
          let aa = a[fieldName]
          let bb = b[fieldName]
          if (typeof aa === 'string') {
            if (
              aa &&
              bb &&
              aa.indexOf('第') === 0 &&
              aa.indexOf('周') === aa.length - 1 &&
              bb.indexOf('第') === 0 &&
              bb.indexOf('周') === bb.length - 1
            ) {
              aa = aa.substr(1, aa.length - 2)
              bb = bb.substr(1, bb.length - 2)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('年') === aa.length - 1 &&
              bb.indexOf('年') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('月') === aa.length - 1 &&
              bb.indexOf('月') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('日') === aa.length - 1 &&
              bb.indexOf('日') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('号') === aa.length - 1 &&
              bb.indexOf('号') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('小时') === aa.length - 1 &&
              bb.indexOf('小时') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 2)
              bb = bb.substr(0, bb.length - 2)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('时') === aa.length - 1 &&
              bb.indexOf('时') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 1)
              bb = bb.substr(0, bb.length - 1)
            }
            if (
              aa &&
              bb &&
              aa.indexOf('分钟') === aa.length - 1 &&
              bb.indexOf('分钟') === bb.length - 1
            ) {
              aa = aa.substr(0, aa.length - 2)
              bb = bb.substr(0, bb.length - 2)
            }
          }
          let a1 = parseFloat(aa)
          let b1 = parseFloat(bb)
          if (isNumber(aa) && isNumber(bb) && !isNaN(a1) && !isNaN(b1)) {
            return a1 < b1 ? 1 : -1
          } else {
            if (aa && bb) {
              return bb.localeCompare(aa)
            } else {
              return 0
            }
          }
        }
      }
    } else {
      result.string = null
      result.number = {}
      if (sort === -1) {
        result.number.sort = (a, b) => {
          return a[fieldName] > b[fieldName] ? 1 : -1
        }
      } else if (sort === 2) {
        let customSortValues = sortItem.customSortValues || []
        result.number.sort = (a, b) => {
          let aa = a[fieldName]
          let bb = b[fieldName]
          return customSortValues.indexOf(aa) - customSortValues.indexOf(bb)
        }
      } else {
        result.number.sort = (a, b) => {
          return a[fieldName] < b[fieldName] ? 1 : -1
        }
      }
    }
    return result
  }

  let ps = commonSort(type, fieldName, sort)
  if (ps) {
    if (ps.string !== null) {
      _arr.sort(ps.string.sort)
    } else {
      _arr.sort(ps.number.sort)
    }
  }
}

function isNumber(str) {
  return /^\d+$/.test(str)
}
export function calcSortField(d, m, c) {
  let sortItem = null
  if (d) {
    d.forEach((item) => {
      if (
        (sortItem == null && item.sort && item.sort !== 0) ||
        (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
      ) {
        sortItem = item
      }
    })
  }

  if (m) {
    m.forEach((item) => {
      if (
        (sortItem == null && item.sort && item.sort !== 0) ||
        (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
      ) {
        sortItem = item
      }
    })
  }

  if (c) {
    c.forEach((item) => {
      if (
        (sortItem == null && item.sort && item.sort !== 0) ||
        (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
      ) {
        sortItem = item
      }
    })
  }
  sortItem = calcVarSort(sortItem)
  return sortItem
}

export function tabledataSort(_arr, d, m, c, colors, dflag, mflag) {
  let commonSort = function (d, m, c) {
    let sortItem = null
    if (d) {
      d.forEach((item) => {
        if (
          (sortItem == null && item.sort && item.sort !== 0) ||
          (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
        ) {
          sortItem = item
          sortItem.type = 'string'
        }
      })
    }

    if (m) {
      m.forEach((item) => {
        if (
          (sortItem == null && item.sort && item.sort !== 0) ||
          (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
        ) {
          sortItem = item
          sortItem.type = 'number'
        }
      })
    }

    if (c) {
      c.forEach((item) => {
        if (
          (sortItem == null && item.sort && item.sort !== 0) ||
          (item.sort && item.sort !== 0 && item.sortTime > sortItem.sortTime)
        ) {
          sortItem = item
          sortItem.type = item.type
        }
      })
    }
    if (sortItem) {
      sortItem = calcVarSort(sortItem)
      let fieldName = sortItem.fieldName
      let result = {}
      if (sortItem.type === 'string') {
        result.number = null
        result.string = {}
        if (sortItem.sort === -1) {
          result.string.sort = (a, b) => {
            let aa = a[fieldName]
            let bb = b[fieldName]
            if (typeof aa === 'string') {
              if (
                aa &&
                bb &&
                aa.indexOf('第') === 0 &&
                aa.indexOf('周') === aa.length - 1 &&
                bb.indexOf('第') === 0 &&
                bb.indexOf('周') === bb.length - 1
              ) {
                aa = aa.substr(1, aa.length - 2)
                bb = bb.substr(1, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('年') === aa.length - 1 &&
                bb.indexOf('年') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('月') === aa.length - 1 &&
                bb.indexOf('月') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('日') === aa.length - 1 &&
                bb.indexOf('日') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('号') === aa.length - 1 &&
                bb.indexOf('号') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('小时') === aa.length - 1 &&
                bb.indexOf('小时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('时') === aa.length - 1 &&
                bb.indexOf('时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('分钟') === aa.length - 1 &&
                bb.indexOf('分钟') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
            }
            let a1 = parseFloat(aa)
            let b1 = parseFloat(bb)
            if (isNumber(aa) && isNumber(bb) && !isNaN(a1) && !isNaN(b1)) {
              return a1 > b1 ? 1 : -1
            } else {
              if (aa && bb) {
                return aa.localeCompare(bb)
              } else {
                return 0
              }
            }
          }
        } else if (sortItem.sort === 2) {
          let customSortValues = sortItem.customSortValues || []
          result.string.sort = (a, b) => {
            let aa = a[fieldName]
            let bb = b[fieldName]
            return customSortValues.indexOf(aa) - customSortValues.indexOf(bb)
          }
        } else {
          result.string.sort = (a, b) => {
            let aa = a[fieldName]
            let bb = b[fieldName]
            if (typeof aa === 'string') {
              if (
                aa &&
                bb &&
                aa.indexOf('第') === 0 &&
                aa.indexOf('周') === aa.length - 1 &&
                bb.indexOf('第') === 0 &&
                bb.indexOf('周') === bb.length - 1
              ) {
                aa = aa.substr(1, aa.length - 2)
                bb = bb.substr(1, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('年') === aa.length - 1 &&
                bb.indexOf('年') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('月') === aa.length - 1 &&
                bb.indexOf('月') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('日') === aa.length - 1 &&
                bb.indexOf('日') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('号') === aa.length - 1 &&
                bb.indexOf('号') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('小时') === aa.length - 1 &&
                bb.indexOf('小时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('时') === aa.length - 1 &&
                bb.indexOf('时') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 1)
                bb = bb.substr(0, bb.length - 1)
              }
              if (
                aa &&
                bb &&
                aa.indexOf('分钟') === aa.length - 1 &&
                bb.indexOf('分钟') === bb.length - 1
              ) {
                aa = aa.substr(0, aa.length - 2)
                bb = bb.substr(0, bb.length - 2)
              }
            }
            let a1 = parseFloat(aa)
            let b1 = parseFloat(bb)
            if (isNumber(aa) && isNumber(bb) && !isNaN(a1) && !isNaN(b1)) {
              return a1 < b1 ? 1 : -1
            } else {
              if (aa && bb) {
                return bb.localeCompare(aa)
              } else {
                return 0
              }
            }
          }
        }
      } else {
        result.string = null
        result.number = {}
        if (sortItem.sort === -1) {
          result.number.sort = (a, b) => {
            // return a[fieldName] > b[fieldName] ? 1 : -1
            return (a[fieldName] ? a[fieldName] : 0) >
              (b[fieldName] ? b[fieldName] : 0)
              ? 1
              : -1
          }
        } else {
          result.number.sort = (a, b) => {
            return (a[fieldName] ? a[fieldName] : 0) <
              (b[fieldName] ? b[fieldName] : 0)
              ? 1
              : -1
          }
        }
      }
      return result
    } else {
      return null
    }
  }
  let d1 = JSON.parse(JSON.stringify(d))
  let m1 = JSON.parse(JSON.stringify(m))
  let c1 = JSON.parse(JSON.stringify(c))

  function f1(item) {
    let flag = false
    c.forEach((e) => {
      if (e.fieldName === item.fieldName) {
        flag = true
      }
    })
    return flag
  }
  if (c.length === 0) {
    c1 = []
    if (dflag) {
      for (let i = 0; i < d1.length; i++) {
        c1.push({
          type: d1[i].type,
          aliasName: d1[i].aliasName,
          fieldName: d1[i].fieldName,
          sort: d1[i].sort,
          sortTime: d1[i].sortTime,
        })
      }
    }
    if (mflag) {
      for (let i = 0; i < m1.length; i++) {
        c1.push({
          type: m1[i].type,
          aliasName: m1[i].aliasName,
          fieldName: m1[i].fieldName,
          sort: m1[i].sort,
          sortTime: m1[i].sortTime,
        })
      }
    }
  }
  let ps = commonSort(d, m, c1)
  if (ps) {
    if (ps.string !== null) {
      _arr.sort(ps.string.sort)
    } else {
      _arr.sort(ps.number.sort)
    }
  }
}

export function dataGroupByKeys(arr, keys) {
  if (!arr || arr.length === 0 || !keys || keys.length === 0) {
    return []
  }
  let list = arr || []
  let groups = []
  for (let i = 0, count = list.length; i < count; i++) {
    let item = list[i]
    let key = {}
    for (let j = 0; j < keys.length; j++) {
      let k = keys[j]
      key[k] = item[k]
    }
    let group = groups.find((e) => {
      return e._key_ === JSON.stringify(key)
    })
    if (!group) {
      group = {
        _key_: JSON.stringify(key),
        key: key,
      }
      groups.push(group)
    }
    group.data = group.data || []
    group.data.push(item)
  }
  return groups
}

export function dataGroupByKeysTree(arr, keys) {
  if (!arr || arr.length === 0 || !keys || keys.length === 0) {
    return {}
  }
  let list = arr || []
  let f = keys.shift()
  let root = _.groupBy(list, f)

  function gbTree(obj, fs) {
    if (obj === null || obj === undefined || fs.length === 0) {
      return
    }
    let subf = fs.shift()
    for (let k in obj) {
      let va = obj[k]
      let subobj = _.groupBy(va, subf)
      obj[k] = subobj
      gbTree(subobj, [...fs])
    }
  }
  gbTree(root, keys)

  return root
}
export function singleKeys(arr) {
  let tem = []
  if (arr) {
    arr.forEach((e) => {
      let index = tem.findIndex((t) => {
        return t === e
      })
      if (index === -1) {
        tem.push(e)
      }
    })
  }
  return tem
}

export function fillTreeLstState(
  treeLst,
  stateKey,
  colormap,
  leafStateEnable,
  errorStatusValue
) {
  function getTreeState(tree, stateKey) {
    let children = tree.children || []
    if (children.length === 0) {
      let vv = tree[stateKey]
      if (vv === undefined || vv === null) {
        vv = ''
      }
      return vv
    } else {
      let vs = []
      for (let subtree of children) {
        let vv = getTreeState(subtree, stateKey)
        if (vv !== '') {
          if (vs.indexOf(vv) === -1) {
            vs.push(vv)
          }
        }
      }
      if (vs.length === 0) {
        return ''
      } else if (vs.length === 1) {
        return vs[0]
      } else {
        return errorStatusValue
      }
    }
  }

  function fc(tree, k, v, cs, colormap) {
    let children = tree.children || []
    if (children.length > 0) {
      tree[k] = v
      let c = colormap[v + ''] || ''
      cs.push(c)
      for (let subtree of children) {
        v = getTreeState(subtree, k)
        fc(subtree, k, v, cs, colormap)
      }
    } else {
      if (tree[k] === undefined || tree[k] === null) {
        tree[k] = v
      }
      let c = colormap[tree[k] + ''] || ''
      cs.push(c)
    }
  }

  function ffc(tree, k, cs, colormap) {
    let children = tree.children || []
    let v = tree[k]
    if (children.length > 0) {
      let c = colormap[v + ''] || ''
      cs.push(c)
      for (let subtree of children) {
        ffc(subtree, k, cs, colormap)
      }
    } else {
      let c = colormap[v + ''] || ''
      cs.push(c)
    }
  }

  let colors = []
  if (!colormap) {
    colormap = {}
  }
  if (treeLst) {
    for (let tree of treeLst) {
      if (leafStateEnable) {
        let v = getTreeState(tree, stateKey)
        fc(tree, stateKey, v, colors, colormap)
      } else {
        ffc(tree, stateKey, colors, colormap)
      }
    }
  }
  return colors
}
export function autohandledataJson(dataJson, srcdata, customdataJson) {
  if (!customdataJson) {
    return
  }
  try {
    // eslint-disable-next-line no-new-func
    let func = new Function('dataJson', 'srcdata', customdataJson)
    func(dataJson, srcdata)
  } catch (e) {}
}

function getVarValue(key) {
  let v = ''
  try {
    let vgfs = storage.getItemObj(storage.VGFS) || []
    if (vgfs.length > 0) {
      for (let i = vgfs.length - 1; i >= 0; i--) {
        let g = vgfs[i]
        if (g.id === key || g.key === key) {
          v = g.value
        }
      }
    }
    if (!v) {
      let url = window.location.search.substring(1)
      let vars = url.split('&')
      for (let i = 0; i < vars.length; i++) {
        let pars = vars[i].split('=')
        if (pars.length === 2 && pars[0] === key) {
          v = pars[1]
        }
      }
    }
    if (!v && router.currentRoute) {
      let ps = router.currentRoute.query || {}
      for (let k in ps) {
        if (k === key) {
          v = router.currentRoute.query[k]
        }
      }
    }
  } catch (e) {}
  return v
}

function calcVarSort(item) {
  if (item && item.sort === -2) {
    let v = parseInt(getVarValue('varsort'))
    if (!isNaN(v)) {
      item = JSON.parse(JSON.stringify(item))
      item.sort = v
    }
  }
  return item
}

export function srcdated2m1(srcdata = [], d = [], m = [], c = []) {
  let _arr = srcdata || []
  let dcarr = []
  let sortitem = calcSortField(d, m, c)
  if (sortitem) {
    dataSort(_arr, sortitem.type, sortitem.fieldName, sortitem.sort)
  }
  let dimFields = []
  for (let i = 0; i < d.length; i++) {
    let subd = d[i]
    let dimField = subd.aliasName || ''
    if (dimField === '') {
      dimField = subd.fieldName
    } else {
      dcarr.push([subd.fieldName, subd.aliasName])
    }
    dimFields.push(dimField)
  }

  // 获取度量
  let scaleFields = []
  for (let i = 0; i < m.length; i++) {
    let subm = m[i]
    let scaleField = subm.aliasName || ''
    if (scaleField === '') {
      scaleField = subm.fieldName
    } else {
      dcarr.push([subm.fieldName, subm.aliasName])
    }
    scaleFields.push(scaleField)
  }
  let temarr = JSON.parse(JSON.stringify(_arr))
  temarr.map((e, i) => {
    dcarr.forEach((m, k) => {
      e[m[1]] = e[m[0]]
      delete e[m[0]]
    })
  })
  let dataGroups = dataGroupByKeys(temarr, dimFields)

  let datas = []
  let groups = []
  for (let r in dataGroups) {
    let group = dataGroups[r]
    let fv = []
    group.data.forEach((item) => {
      fv.push(item[scaleFields])
    })
    let v = calcPoly(fv, m[0].polyModel)
    let data = {
      ...group.key,
      ...{
        value: v,
      },
    }
    datas.push(data)
  }
  if (dimFields.length > 0) {
    for (let d of datas) {
      let v = d[dimFields[0]]
      if (groups.indexOf(v) === -1) {
        groups.push(v)
      }
    }
  }
  return {
    groups: groups,
    items: datas,
  }
}

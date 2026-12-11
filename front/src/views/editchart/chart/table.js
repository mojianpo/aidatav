/*eslint-disable */
import {
  tabledataSort,
  dataGroupByKeysTree
} from '@/utils/commonDataConverter'
import {
  numberGolbalFormat,
  calcPoly
} from '@/utils/index.js'
import chartSrv from '@/components/ChartList/charts.js'
import i18n from '@/lang'
import Decimal from 'decimal.js'
import $ from 'jquery'
import {
  formatDate
} from '@/utils/commonDate.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata) {
      return {
        type: 'table'
      }
    }

    let _arr = srcdata || []
    let d = json.ds.d || []
    let m = json.ds.m || []
    let c = json.ds.c || []
    let cf = null
    if (json.extra) {
      cf = json.extra.cf
    }
    let colors = param.colors || []
    let attrs = json.attrs || []
    let mlen = m.length
    let clen = c.length
    let obj = chartSrv.mergeAttrs(json.type, attrs)
    if (obj.pagerAble) {
      if (_arr.length > 0) {
        let one = _arr[0] || {}
        let items = one[obj.pageitemsfield || 'items'] || []
        if (items && items.length > 0 && json.ds && json.ds.c) {
          let c = json.ds.c
          c.forEach(item => {
            if (item.type === 'date') {
              items.forEach(row => {
                let vv = row[item.fieldName]
                if (typeof vv === 'string') {
                  vv = row['_' + item.fieldName]
                } else {
                  row['_' + item.fieldName] = row[item.fieldName]
                }
                row[item.fieldName] = formatDate(vv, item.format)
              })
            }
          })
          _arr = items
        }
        obj.curpage = one[obj.pagecurpagefield || 'curpage'] || 1
        obj.pagesize = one[obj.pagesizefield || 'pagesize'] || 10
        obj.totalcount = one[obj.pagetotalcountfield || 'totalcount'] || 0
      }
    }

    tabledataSort(_arr, d, m, c, colors, true, false)

    let js = obj.labelCustomJs

    const calcHeaderName = (aliasName,fieldName,js)=>{
      if(js){
        let func = null
        try {
          func = new Function('name','aliasName','srcdata',js)
          return func(fieldName,aliasName,srcdata)
        } catch (error) {
          console.log("ERROR!",error)
          return aliasName || fieldName
        }
      }else{
        return aliasName || fieldName
      }
    }

    let header = []
    let aliasHeader = []
    let datas = {}
    let keys = []
    c.forEach(item => {
      aliasHeader.push(calcHeaderName(item.aliasName,item.fieldName,js))
      header.push(item.fieldName)
      keys.push(item.fieldName)
    })
    m.forEach(item => {
      aliasHeader.push(calcHeaderName(item.aliasName,item.fieldName,js))
      header.push(item.fieldName)
    })


    function calcRows(value) {
      let row = 1
      if (value instanceof Array) {
        return row
      } else {
        let rs = 0
        for (let k in value) {
          let kv = value[k]
          rs += calcRows(kv)
        }
        return rs
      }
    }

    function getFieldAllValues(arr, f, strFlag) {
      let r = []
      arr.forEach(item => {
        let s = item[f.fieldName]
        if (strFlag) {
          r.push('' + s)
        } else {
          r.push(s)
        }
      })
      return r
    }

    // 分组处理
    function pushDeepNum(rows, row, obj, m) {
      if (obj === null || obj === undefined) {
        m.forEach(f => {
          row.push(null)
        })
        return
      }
      if (obj instanceof Array) {
        m.forEach(f => {
          let polyModel = f.polyModel
          let fv = getFieldAllValues(obj, f)
          let v = calcPoly(fv, polyModel)
          row.push(v)
        })
      } else {
        let flag = true
        for (let k in obj) {
          let kv = obj[k]
          if (flag) {
            flag = false
            if (kv && !(kv instanceof Array)) {
              row.push([k, calcRows(kv)])
            } else {
              row.push(k)
            }
          } else {
            row = []
            row.push([k, calcRows(kv)])
            rows.push(row)
          }
          pushDeepNum(rows, row, kv, m)
        }
      }
    }

    // 不分组处理
    function pushNum(pkeys, rows, row, obj, m) {
      if (obj === null || obj === undefined) {
        m.forEach(f => {
          row.push(null)
        })
        return
      }
      if (obj instanceof Array) {
        m.forEach(f => {
          let polyModel = f.polyModel
          let fv = getFieldAllValues(obj, f)
          let v = calcPoly(fv, polyModel)
          row.push(v)
        })
      } else {
        let flag = true
        for (let k in obj) {
          let kv = obj[k]
          if (flag) {
            flag = false
            if (kv && !(kv instanceof Array)) {
              // row.push(...pkeys)
            }
            row.push(k)
          } else {
            row = []
            row.push(...pkeys)
            row.push(k)
            rows.push(row)
          }
          pushNum([...pkeys, k], rows, row, kv, m)
        }
      }
    }

    let rowdatas = []
    if (obj.combineshow) {
      datas = dataGroupByKeysTree(_arr, keys)
      for (let r in datas) {
        let rv = datas[r]
        let rc = calcRows(rv)
        let row = []
        row.push([r, rc])
        rowdatas.push(row)
        pushDeepNum(rowdatas, row, rv, m)
      }
    } else {
      let f = keys[0]
      let obj={};
      for(let i=0;i<_arr.length;i++) {
        if(!obj[_arr[i][f]]) {
          obj[_arr[i][f]]=true;
        } else {
          _arr[i][f] += ' '
        }
      }
      datas = dataGroupByKeysTree(_arr, keys)
      for (let r in datas) {
        let rv = datas[r]
        let row = []
        let pkeys = [r]
        row.push(r)
        rowdatas.push(row)
        pushNum(pkeys, rowdatas, row, rv, m)
      }
    }

    if (rowdatas.length > 0 && m.length > 0) {
      // 多一列
      if (obj.columncalc) {
        aliasHeader.push(i18n.t('charts.attrs.sumcalc'))
        for (let r of rowdatas) {
          let sum = 0
          for (let i = 0; i < mlen; i++) {
            let tmpv = r[r.length - i - 1]
            if (tmpv) {
              sum = Decimal.add(sum, tmpv).toNumber() || 0
            }
          }
          r.push(sum)
        }
        mlen = mlen + 1
      }
      if (obj.rowcalc) {
        // 多一行
        let newrow = []
        newrow.push([i18n.t('charts.attrs.sumcalc'), 1, clen])
        let tmpr = new Array(mlen)
        for (let r of rowdatas) {
          for (let i = 0; i < mlen; i++) {
            let tmpv = r[r.length - i - 1]
            if (tmpv === null || tmpv === undefined) {
              tmpv = 0
            }
            let sum = tmpr[mlen - i - 1]
            if (sum === null || sum === undefined) {
              sum = 0
            }
            sum = Decimal.add(sum, tmpv).toNumber() || 0
            tmpr[mlen - i - 1] = sum
          }
        }

        for (let i = 0; i < mlen; i++) {
          let v = tmpr[i]
          newrow.push(v)
        }
        rowdatas.push(newrow)
      }
      if (rowdatas.length > 1 && obj.combineshow && obj.xiaojishow && json.ds && json.ds.c && json.ds.c.length > 1 && json.ds.m && json.ds.m.length > 0) {
        // 一级分类进行小计合并展示, 数据大于1，列需要大于1，值大于0
        let index = 0
        let len = m.length
        if (obj.columncalc) {
          len = len + 1
        }

        do {
          let row = rowdatas[index]
          if (index === rowdatas.length - 1) {
            break
          }
          // var type = row[0][0]
          let count = row[0][1]
          // 创建新行
          const cs = new Array(len).fill(0)
          let newrow = [
            ['', 0, 0], ...cs
          ]
          newrow[0][0] = '小计'
          newrow[0][1] = 1
          newrow[0][2] = json.ds.c.length - 1
          // 填充数值
          for (let v = 0; v < len; v++) {
            let sum = 0
            for (let i = index; i < (index + count); i++) {
              let rr = rowdatas[i]
              let tmpv = rr[rr.length - 1 - v] || 0
              sum = Decimal.add(sum, tmpv).toNumber() || 0
            }
            newrow[newrow.length - 1 - v] = sum
          }
          row[0][1] = count + 1
          rowdatas.splice(index + count, 0, newrow)
          index = index + row[0][1]
        } while (index < (rowdatas.length))
      }
      // 进行数据格式化
      for (let r of rowdatas) {
        let rlen = r.length
        for (let k = 0; k < mlen; k++) {
          let index = rlen - k - 1
          let tmpv = numberGolbalFormat(obj.formatterNum, r[index])
          r[index] = tmpv
        }
      }
    }

    obj.align = []
    obj.data = rowdatas

    obj.header = aliasHeader || []
    obj.cf = cf

    let formulaset = []
    if (obj.formulaset) {
      try {
        formulaset = JSON.parse(obj.formulaset)
      } catch (e) {
        // console.log(e)
      }
    }

    // 分组列
    obj.headerGroups = []
    if (obj.showHeader && obj.header.length > 0) {
      let headerlen = obj.header.length

      let columnGroupPos = (obj.columnGroupPos || '').split(',')
      let columnGroupNames = (obj.columnGroupNames || '').split(',')
      if ((obj.columnGroupPos || '').length > 0 && columnGroupPos.length > 0 && columnGroupPos.length === columnGroupNames.length) {
        let start = 0
        let end = 0
        for (let i = 0; i < columnGroupPos.length; i++) {
          if (columnGroupPos[i] === '') {
            continue
          }
          if (start > (headerlen - 1) || end > (headerlen - 1)) {
            break
          }
          let v = parseInt(columnGroupPos[i])
          if (isNaN(v) || v >= headerlen || v < start) {
            v = obj.header.length - 1
          }
          end = v
          let groupItem = {
            start: start,
            end: end,
            name: columnGroupNames[i],
            title: columnGroupNames[i]
          }
          obj.headerGroups.push(groupItem)
          start = end + 1
        }
        if (end < (headerlen - 1)) {
          end = headerlen - 1
          let groupItem = {
            start: start,
            end: end,
            name: '-',
            title: '-'
          }
          obj.headerGroups.push(groupItem)
        }
      }
    }

    if (json.ds) {
      obj.fieldMap = json.ds.fieldMap || ''
    }

    let result = {
      config: obj
    }
    let initJs = obj.initJs || ''
    if (initJs) {
      let func = null
      try {
        // eslint-disable-next-line no-new-func
        func = new Function('config', '$', 'windowg', initJs)
        func(result.config, $, window.g)
      } catch (e) {
        // console.log(e)
      }
    }
    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    // result.srcdata = srcdata
    result.type = json.type
    result.json = json
    result.data = _arr
    result.formulaset = formulaset

    return result
  }
}

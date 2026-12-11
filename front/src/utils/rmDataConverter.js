import { dataConverter } from '@/utils/commonDataConverter'
import i18n from '@/lang'
import { getUrlParam } from '@/utils/index'

// 实现将key:value json 数组数据转换为 picasso 标准数据
export function picaDataConverter (_arr, d, m, c, colors) {
  let _result = dataConverter(_arr, d, m, c, colors)
  _arr = _result.data
  let _columns = _result.columns
  let _scaleColor = _result.scaleColor
  let arr = []

  // 获取合并所选字段对应的value数组
  let getRowValues = function (columns, item) {
    let result = []
    if (columns && item) {
      columns.forEach(element => {
        result.push(item[element])
      })
    }
    return result
  }

  arr.push(_columns)
  _arr.forEach(element => {
    arr.push(getRowValues(_columns, element))
  })

  return {
    data: arr,
    scaleColor: _scaleColor,
    columns: _columns,
    mindata: _result.mindata
  }
}

export function buildDDMenus (ins, attrs, dd, fieldName, fieldValue, _index, type, format) {
  let temattrs = attrs
  let temvalue = []
  if (!type) {
    type = 'string'
  }
  if (!format) {
    format = ''
  }
  temattrs.forEach(e => {
    if (e.key === 'drillfields') {
      temvalue = e.value
    }
  })
  if (!dd) {
    dd = []
  }
  if (fieldName instanceof Array) {
    fieldName = fieldName[0]
  }
  if (fieldValue instanceof Array) {
    fieldValue = fieldValue[0]
  }

  let _data = { fieldName: fieldName, fieldValue: fieldValue, type: type, format: format, _index: _index }
  function existField (f, dd) {
    for (let e of dd) {
      if (e.fieldName === f.fieldName || f.fieldName === fieldName) {
        return true
      }
    }
    return false
  }
  let result = []
  if (dd.length > 0) {
    result.push({ fieldName: i18n.t('common.shangjuan'), type: 'return' })
  }

  if (temvalue) {
    if (typeof temvalue === 'string') {
      temvalue = JSON.parse(temvalue)
    } else {
      temvalue = JSON.parse(JSON.stringify(temvalue))
    }

    temvalue.forEach(item => {
      if (!existField(item, dd)) {
        item._data = _data
        result.push(item)
      }
    })
  }
  return result
}

export function buildJumpMenus (ins, attrs, label, value, data) {
  let result = []
  if (!attrs) {
    attrs = []
  }
  let jumpconfigs = []
  attrs.forEach(e => {
    if (e.key === 'jumpConfigs') {
      jumpconfigs = e.value
      if (typeof jumpconfigs === 'string') {
        jumpconfigs = JSON.parse(jumpconfigs)
      } else {
        jumpconfigs = JSON.parse(JSON.stringify(jumpconfigs))
      }
    }
  })
  if (!jumpconfigs || jumpconfigs.length === 0) {
    return result
  }

  jumpconfigs.forEach((e) => {
    let name = e.name || ''
    let type = e.type || 'url'
    let url = e.url || ''
    let target = e.target || '_blank'
    if (url.startsWith('/')) {
      url = window.g.vue_app_url + url
    }
    let params = e.params || []
    params.forEach((p) => {
      let varname = p.varname || ''
      let datatype = p.datatype || 'data' // url
      let dataname = p.dataname || ''
      let v = ''
      if (dataname) {
        if (datatype === 'data') {
          if (dataname === 'label') {
            v = label || ''
          } else if (dataname === 'value') {
            v = value || ''
          } else {
            try {
              v = data[dataname]
            } catch (e) { }
            if (v === null || v === undefined) {
              let func = null
              try {
                // eslint-disable-next-line no-new-func
                func = new Function('data', dataname)
                v = func(data)
              } catch (e) { }
            }
          }
        } else {
          if (ins && ins.$route && ins.$route.query) {
            v = ins.$route.query[dataname] || ''
          }
          if (!v) {
            v = getUrlParam(dataname) || ''
          }
        }

        if (v === null || v === undefined || v === 'undefined') {
          v = ''
        }
        if (varname) {
          let index = url.indexOf('?')
          if (index >= 0) {
            let tem = url.indexOf('#/')
            if (tem > 0) {
              let sub = url.substr(tem)
              if (sub.indexOf('?') >= 0) {
                url = url + '&' + varname + '=' + v || ''
              } else {
                url = url + '?' + varname + '=' + v || ''
              }
            } else {
              if (url) { url = url + '&' + varname + '=' + v || '' }
            }
          } else {
            url = url + '?' + varname + '=' + v || ''
          }
        }
      } else {
        url = url + v || ''
      }
    })

    let item = { name: name, type: type, url: url, target: target }

    result.push(item)
  })

  return result
}

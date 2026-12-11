/* eslint-disable */

import * as d3 from 'd3'
import Decimal from 'decimal.js'
import { maxBy, minBy, meanBy, round } from 'lodash'
import { isValidDate } from './validate.js'
import { _checkurl } from '@/api/dashboard'
import scrollTo from '@/utils/scrollTo.js'
import storage from '@/utils/storage.js'
import { formatDate } from '@/utils/commonDate.js'
import router from '@/router/index'
import { isValidVarname } from '@/utils/validate.js'
import bus from '@/utils/bus.js'
import $ from 'jquery'

const urlImageMap = {}

export function sleepRealTime(delay) {
  let start = new Date().getTime()
  while (new Date().getTime() - start < delay) {
    continue
  }
}

export function formatVar(str, params) {
  let result = str
  if (params === undefined || params === null) {
    return result
  }
  if (typeof params === 'string') {
    params = [params]
  }
  if (params instanceof Array === false) {
    for (let key in params) {
      var v = params[key]
      if (v === undefined || v === null || v === '') {
        v = '-'
      }
      let reg = new RegExp('({' + key + '})', 'g')
      result = result.replace(reg, v)
    }
  } else {
    for (let i = 0; i < params.length; i++) {
      let v = params[i]
      if (v === undefined || v === null || v === '') {
        v = '-'
      }
      let reg = new RegExp('({)' + i + '(})', 'g')
      result = result.replace(reg, params[i])
    }
  }
  let p = /\{.*?\}/g
  result = result.replace(p, '')
  return result
}

export function formatShortTimestamp(t) {
  if (t === null || t === undefined) {
    return ''
  }
  try {
    if (('' + t).length <= 10) {
      t = t * 1000
    }
    let date = new Date(t)
    let Y = date.getFullYear()
    let M =
      date.getMonth() + 1 < 10
        ? '0' + (date.getMonth() + 1)
        : date.getMonth() + 1
    let D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
    return Y + '-' + M + '-' + D
  } catch (e) {
    return t
  }
}

export function formatTimestamp(t) {
  if (t === null || t === undefined) {
    return ''
  }
  try {
    if (('' + t).length <= 10) {
      t = t * 1000
    }
    let date = new Date(t)
    let Y = date.getFullYear()
    let M =
      date.getMonth() + 1 < 10
        ? '0' + (date.getMonth() + 1)
        : date.getMonth() + 1
    let D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
    let h = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
    let m = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
    let s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
    return Y + '-' + M + '-' + D + ' ' + h + ':' + m + ':' + s
  } catch (e) {
    return t
  }
}

export function isTimestamp(t) {
  if (t === null || t === undefined) {
    return false
  }
  try {
    if (('' + t).length <= 10) {
      t = t * 1000
    }
    let date = new Date(t)
    if (date) {
      return true
    } else {
      return false
    }
  } catch (e) {
    return false
  }
}

export function json2Param(json, prefix) {
  prefix = prefix || ''
  let str = ''
  if (json) {
    for (let key in json) {
      let subprefix = ''
      if (prefix !== '' && prefix.substr(prefix.length - 1, 1) !== '.') {
        subprefix = prefix + '.' + key
      } else {
        subprefix = prefix + key
      }
      let value = json[key]
      if (str !== '') {
        str = str + '&'
      }
      if (typeof value === 'object') {
        str = str + json2Param(value, subprefix)
      } else {
        str = str + subprefix + '=' + value
      }
    }
  }
  return str
}

export function _parseTime(time, cFormat) {
  if (arguments.length === 0) {
    return ''
  }
  if (!time || time <= 0) {
    return ''
  }

  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (('' + time).length === 10) time = parseInt(time) * 1000
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  }
  const timeStr = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return timeStr
}

export function _isFirefox() {
  var userAgent = navigator.userAgent.toLowerCase()
  return userAgent.indexOf('firefox') > 0
}

export function _isIE11() {
  var userAgent = navigator.userAgent.toLowerCase()
  var IEReg = /(window\s|trident.*rv:)([\w.]+)/
  var match = IEReg.exec(userAgent)
  if (match) {
    return true
  } else {
    return false
  }
}

export function _isEdge() {
  var userAgent = navigator.userAgent.toLowerCase()
  return userAgent.indexOf('edge/') > 0
}

export function _isIE() {
  return !!window.ActiveXObject || 'ActiveXObject' in window
}

export function randomStr(len) {
  len = len || 4
  let chars = 'ABCDEFGHJKLMNPQRSTWXYZ123456789'
  let length = chars.length
  let result = ''
  for (let i = 0; i < len; i++) {
    result += chars.charAt(Math.floor(Math.random() * length))
  }
  return result
}

/**
 * 树形数据转换
 * @param {*} data
 * @param {*} id
 * @param {*} pid
 */
export function _treeDataTranslate(data, id = 'id', pid = 'parentId') {
  var res = []
  var temp = {}
  for (var i = 0; i < data.length; i++) {
    temp[data[i][id]] = data[i]
  }
  for (var k = 0; k < data.length; k++) {
    if (temp[data[k][pid]] && data[k][id] !== data[k][pid]) {
      if (!temp[data[k][pid]]['children']) {
        temp[data[k][pid]]['children'] = []
      }
      if (!temp[data[k][pid]]['_level']) {
        temp[data[k][pid]]['_level'] = 1
      }
      data[k]['_level'] = temp[data[k][pid]]._level + 1
      temp[data[k][pid]]['children'].push(data[k])
    } else {
      res.push(data[k])
    }
  }
  return res
}

export function _textBecomeImg(text, fontsize, fontcolor) {
  let canvas = document.createElement('canvas')
  // 小于32字加1  小于60字加2  小于80字加4    小于100字加6
  let $buHeight = 0
  if (fontsize <= 32) {
    $buHeight = 1
  } else if (fontsize > 32 && fontsize <= 60) {
    $buHeight = 2
  } else if (fontsize > 60 && fontsize <= 80) {
    $buHeight = 4
  } else if (fontsize > 80 && fontsize <= 100) {
    $buHeight = 6
  } else if (fontsize > 100) {
    $buHeight = 10
  }
  // 对于g j 等有时会有遮挡，这里增加一些高度
  canvas.height = fontsize + $buHeight
  var context = canvas.getContext('2d')
  // 擦除(0,0)位置大小为200x200的矩形，擦除的意思是把该区域变为透明
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = fontcolor
  context.font = fontsize + 'px Arial'
  // top（顶部对齐） hanging（悬挂） middle（中间对齐） bottom（底部对齐） alphabetic是默认值
  context.textBaseline = 'middle'
  context.fillText(text, 0, fontsize / 2)

  canvas.width = context.measureText(text).width
  context.fillStyle = fontcolor
  context.font = fontsize + 'px Arial'
  context.textBaseline = 'middle'
  context.fillText(text, 0, fontsize / 2)

  return canvas
}

export function json2Formdata(json) {
  var o = ''
  if (json) {
    for (var p in json) {
      var v = json[p]
      if (o !== '') {
        o += '&'
      }
      if (v.push) {
        for (var i = 0; i < v.length; i++) {
          if (i > 0) {
            o += '&'
          }
          o = o + p + '=' + v[i]
        }
      } else {
        o = o + p + '=' + v
      }
    }
  }
  return o
}
export function formatMediaUrl(url) {
  return '$[path]' + url
}
export function showMediaUrl(url) {
  url = url.replace(/\$%5Bpath%5D/g, window.g.vue_app_media_api)
  url = url.replace(/\$\[path\]/g, window.g.vue_app_media_api)
  return url
}
export function getUrlParam(key) {
  try {
    let url = window.location.search.substring(1)
    let vars = url.split('&')
    for (let i = 0; i < vars.length; i++) {
      let pars = vars[i].split('=')
      if (pars.length === 2 && pars[0] === key) {
        return pars[1]
      }
    }
  } catch (e) { }
  return ''
}

export function getHashUrlParam(key) {
  try {
    let url = decodeURIComponent(window.location.hash.split('?')[1])
    let vars = url.split('&')
    for (let i = 0; i < vars.length; i++) {
      let pars = vars[i].split('=')
      if (pars.length === 2 && pars[0] === key) {
        return pars[1]
      }
    }
  } catch (e) { }
  return ''
}

export function getHashUrlParam1(key) {
  try {
    let url = decodeURIComponent(window.location.hash.split('?')[1])
    let vars = url.split('&')
    for (let i = 0; i < vars.length; i++) {
      let pars = vars[i].split('=')
      if (pars.length === 2 && pars[0] === key) {
        return pars[1]
      }
    }
  } catch (e) { }
  return null
}

function kmFormat(base, value) {
  let cores = ['', 'K', 'M', 'G', 'T', 'P']
  let divider = 1
  let power = 0
  while (value / divider >= base && power < cores.length - 1) {
    divider *= base
    power += 1
  }
  let v = (value = d3.format(',.2f')(value / divider))
  if ((v + '').endsWith('.00')) {
    let ll = (v + '').length - 3
    v = (v + '').substring(0, ll)
  }
  let suffix = cores[power]
  return v + suffix
}

function kmiFormat(base, value) {
  let cores = ['', 'Ki', 'Mi', 'Gi', 'Ti', 'Pi']
  let divider = 1
  let power = 0
  while (value / divider >= base && power < cores.length - 1) {
    divider *= base
    power += 1
  }
  let v = (value = d3.format(',.2f')(value / divider))
  if ((v + '').endsWith('.00')) {
    let ll = (v + '').length - 3
    v = (v + '').substring(0, ll)
  }
  let suffix = cores[power]
  return v + suffix
}

function numberFormat(type, value, lang) {
  // 定义格式化函数，保留三位小数
  const formatter = d3.format(".3f");

  // 根据类型和语言返回相应的格式化字符串
  switch (type) {
    case 'k': // 千
      if (lang === 'en') {
        return formatter(value / 1e3) + 'K';
      } else if (lang === 'zh') {
        return formatter(value / 1e3) + '千';
      }
      break;
    case 'w': // 万
      if (lang === 'en') {
        return formatter(value / 1e4) + 'W';
      } else if (lang === 'zh') {
        return formatter(value / 1e4) + '万';
      }
      break;
    case 'e': // 亿
      if (lang === 'en') {
        return formatter(value / 1e8) + 'B'; // 使用 'B' 表示亿
      } else if (lang === 'zh') {
        return formatter(value / 1e8) + '亿';
      }
      break;
    default:
      return value.toString(); // 如果类型不匹配，返回原始值的字符串形式
  }
}

function timeFormat(type, value, lang) {
  const formatter = d3.format(".3f");

  switch (type) {
    case 'ms': // 毫秒
      if (lang === 'en') {
        return value + 'MS';
      } else if (lang === 'zh') {
        return value + '毫秒';
      }
      break;
    case 's': // 秒
      if (lang === 'en') {
        return formatter(value / 1e3) + 'S';
      } else if (lang === 'zh') {
        return formatter(value / 1e3) + '秒';
      }
      break;
    case 'm': // 分
      if (lang === 'en') {
        return formatter(value / 1e3 / 60) + 'M'; 
      } else if (lang === 'zh') {
        return formatter(value / 1e3 / 60) + '分';
      }
      break;
    case 'h': // 时
      if (lang === 'en') {
        return formatter(value / 1e3 / 60 / 60) + 'H'; 
      } else if (lang === 'zh') {
        return formatter(value / 1e3 / 60 / 60) + '时';
      }
      break;
    default:
      return value.toString(); 
  }
}

function storageFormat(type, value, lang){
  const formatter = d3.format(".3f");

  switch (type) {
    case 'kb': 
      if (lang === 'en') {
        return value + 'KB';
      } else if (lang === 'zh') {
        return value + '千字节';
      }
      break;
    case 'mb': 
      if (lang === 'en') {
        return formatter(value / 1024) + 'MB';
      } else if (lang === 'zh') {
        return formatter(value / 1024) + '兆字节';
      }
      break;
    case 'gb': // 分
      if (lang === 'en') {
        return formatter(value / 1024 / 1024) + 'GB'; 
      } else if (lang === 'zh') {
        return formatter(value / 1024 / 1024) + '千兆字节';
      }
      break;
    case 'tb': // 时
      if (lang === 'en') {
        return formatter(value / 1024 / 1024 / 1024) + 'TB'; 
      } else if (lang === 'zh') {
        return formatter(value / 1024 / 1024 / 1024) + '太字节';
      }
      break;
    default:
      return value.toString(); 
  }
}

export function numberGolbalFormat(flag, value, type, lang) {
  debugger
  if (value === null || value === undefined) {
    return ''
  }
  if (value === '' || value === '-') {
    return value
  }
  if (!type || type === '') {
    type = ',.2f'
  }
  if (!lang || lang === '') {
    lang = 'en'
  }
  if (!flag) {
    return value
  }
  if (typeof flag === 'string' && flag !== '') {
    type = flag
  }
  if (('' + value).indexOf('.') === -1 && type === ',.2f') {
    type = ','
  }
  if (type === '1024KM' || type === '1024km') {
    value = kmFormat(1024, value)
  } else if (type === '1000KM' || type === '1000km') {
    value = kmFormat(1000, value)
  } else if (type === '1024KMI' || type === '1024kmi') {
    value = kmiFormat(1024, value)
  } else if (type === '1000KMI' || type === '1000kmi') {
    value = kmiFormat(1000, value)
  } else if (type === 'numberK' || type === 'numberk') {
    value = numberFormat('k', value, lang)
  } else if (type === 'number10K' || type === 'number10k') {
    value = numberFormat('w', value, lang)
  } else if (type === 'number100M' || type === 'number100m') {
    value = numberFormat('e', value, lang)
  } else if (type === 'timeMS' || type === 'timems') {
    value = timeFormat('ms', value, lang)
  } else if (type === 'timeS' || type === 'times') {
    value = timeFormat('s', value, lang)
  } else if (type === 'timeM' || type === 'timem') {
    value = timeFormat('m', value, lang)
  } else if (type === 'timeH' || type === 'timeh') {
    value = timeFormat('h', value, lang)
  }else if (type === 'KB' || type === 'kb') {
    value = storageFormat('kb', value, lang)
  }else if (type === 'MB' || type === 'mb') {
    value = storageFormat('mb', value, lang)
  }else if (type === 'GB' || type === 'gb') {
    value = storageFormat('gb', value, lang)
  }else if (type === 'TB' || type === 'tb') {
    value = storageFormat('tb', value, lang)
  }else {
    try {
      value = d3.format(type)(Math.round(value * 100) / 100)
    } catch (e) {
      value = d3.format(',.2f')(Math.round(value * 100) / 100)
    }
  }
  return value
}
// export function echartsNumberFormat (flag, value, type) {
//   if (flag) {
//     if (value.length <= 3) {
//       return value
//     }
//     if (!/^(\+|-)?(\d+)(\.\d+)?$/.test(value)) {
//       return value
//     }
//     let a = RegExp.$1
//     let b = RegExp.$2
//     let c = RegExp.$3
//     let re = new RegExp()
//     re.compile('(\\d)(\\d{3})(,|$)')
//     while (re.test(b)) {
//       b = b.replace(re, '$1,$2$3')
//     }
//     return a + '' + b + '' + c
//   } else {
//     return value
//   }
// }

export function covertImgToBase64(url, callback, f) {
  let canvas = document.createElement('canvas')
  let ctx = canvas.getContext('2d')
  let img = new Image()
  img.crossOrigin = 'Anonymous'
  img.onload = () => {
    canvas.height = img.height
    canvas.width = img.width
    ctx.drawImage(img, 0, 0)
    let data = canvas.toDataURL(f || 'image/png')
    canvas = null
    if (callback) {
      callback.call(this, data)
    }
  }
  img.src = url
}

export function isMob() {
  if (!navigator || !navigator.userAgent) {
    return false
  }
  if (
    navigator.userAgent.match(
      /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
    )
  ) {
    return true
  } else {
    let h = window.innerWidth
    if (h <= 800) {
      return true
    }
    return false
  }
}

function calcPolySelf(v, polyModel) {
  if (polyModel === '计数') {
    // 计数
    return v.length || 0
  } else if (polyModel === '第一个') {
    // 第一个
    let tt = v[0]
    if (typeof tt === 'string') {
      tt = parseFloat(tt)
    }
    if (isNaN(tt)) {
      return null
    }
    return tt
  } else if (polyModel === '最后一个') {
    // 最后一个
    let tt = v[v.length - 1]
    if (typeof tt === 'string') {
      tt = parseFloat(tt)
    }
    if (isNaN(tt)) {
      return null
    }
    return tt
  } else if (polyModel === '总和') {
    // 总和

    let tt = null
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      } else if (tt === null) {
        tt = subv
        return
      }
      tt = Decimal.add(tt, subv).toNumber() || 0
    })
    return tt
  } else if (polyModel === '平均值') {
    // 平均值
    let tt = null
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      } else if (tt === null) {
        tt = subv
        return
      }
      tt = Decimal.add(tt, subv).toNumber() || 0
    })
    if (tt !== null && v.length > 0) {
      tt = Decimal.div(tt, v.length).toNumber() || 0
    }
    return tt
  } else if (polyModel === '最大值') {
    // 最大值
    let tt = null
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      if (tt === null || tt < subv) {
        tt = subv
      }
    })
    return tt
  } else if (polyModel === '最小值') {
    // 最小值
    let tt = null
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      if (tt === null || tt > subv) {
        tt = subv
      }
    })
    return tt
  } else if (polyModel === '极差') {
    // 最大值
    let tmax = null
    let tmin = null
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      if (tmax === null || tmax < subv) {
        tmax = subv
      }
      if (tmin === null || tmin > subv) {
        tmin = subv
      }
    })
    let value = tmax - tmin
    if (isNaN(value)) {
      value = null
    }
    return value
  } else if (polyModel === '下四分位') {
    // 下四分位
    let compare = function (x, y) {
      if (x < y) {
        return -1
      } else if (x > y) {
        return 1
      } else {
        return 0
      }
    }
    let arr = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      arr.push(subv)
    })
    arr.sort(compare)
    if (arr.length === 0) {
      return null
    }
    let index = parseInt((arr.length + 1) * 0.25 - 1)
    if (index < 0) {
      index = 0
    }
    if (index >= arr.length) {
      index = arr.length - 1
    }
    return arr[index]
  } else if (polyModel === '上四分位') {
    // 上四分位
    let compare = function (x, y) {
      if (x < y) {
        return -1
      } else if (x > y) {
        return 1
      } else {
        return 0
      }
    }
    let arr = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      arr.push(subv)
    })
    arr.sort(compare)
    if (arr.length === 0) {
      return null
    }
    let index = parseInt((arr.length + 1) * 0.75 - 1)
    if (index < 0) {
      index = 0
    }
    if (index >= arr.length) {
      index = arr.length - 1
    }
    return arr[index]
  } else if (polyModel === '唯一计数') {
    // 唯一计数
    let tt = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        subv = 0
      }
      let sv = subv || 0
      if (tt.indexOf(sv) === -1) {
        tt.push(sv)
      }
    })
    return tt.length
  } else if (polyModel === '中位数') {
    // 中位数
    let arr = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      arr.push(subv)
    })
    let tt = d3.median(arr)
    if (isNaN(tt)) {
      return null
    }
    return tt
  } else if (polyModel === '标准差') {
    // 方差
    let arr = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      arr.push(subv)
    })
    let tt = d3.deviation(arr)
    if (isNaN(tt)) {
      return null
    }
    return tt
  } else if (polyModel === '总方差') {
    // 方差
    let arr = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      arr.push(subv)
    })
    let tt = d3.variance(arr)
    if (isNaN(tt)) {
      return null
    }
    return tt
  } else if (polyModel === '方差') {
    // 方差
    let arr = []
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      arr.push(subv)
    })
    let tt = d3.variance(arr)
    if (isNaN(tt)) {
      return null
    }
    return tt / arr.length
  } else if (polyModel === '众数') {
    // 众数
    let tt = null
    let aa = []
    let max = null
    v.forEach((subv) => {
      if (typeof subv === 'string') {
        subv = parseFloat(subv)
      }
      if (isNaN(subv)) {
        return
      }
      let item = aa.find((e) => {
        if (e.value === subv) {
          return true
        } else {
          return false
        }
      })
      if (item) {
        item.count = item.count + 1
      } else {
        item = { value: subv, count: 1 }
        aa.push(item)
      }
    })
    aa.forEach((e) => {
      if (max === null) {
        max = e.count
        tt = e.value
      } else if (e.count > max) {
        max = e.count
        tt = e.value
      }
    })

    return tt
  } else {
    return 0
  }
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
  } catch (e) { }
  return v
}

export function calcPoly(v, polyModel) {
  if (polyModel === 'polymodelvar' || polyModel === '变量') {
    // 动态变量
    polyModel = getVarValue('polymodelvar')
    if (!polyModel) {
      polyModel = '总和'
    }
  }
  let value = calcPolySelf(v, polyModel)
  if (isNaN(value)) {
    return null
  } else {
    return value
  }
}

export function deepClone(object, recursion = false) {
  if (!object) return object

  const { parse, stringify } = JSON

  if (!recursion) return parse(stringify(object))

  const clonedObj = object instanceof Array ? [] : {}

  if (object && typeof object === 'object') {
    for (let key in object) {
      if (object.hasOwnProperty(key)) {
        if (object[key] && typeof object[key] === 'object') {
          clonedObj[key] = deepClone(object[key], true)
        } else {
          clonedObj[key] = object[key]
        }
      }
    }
  }

  return clonedObj
}

export function deepMerge(target, merged) {
  for (var key in merged) {
    if (target[key] && typeof target[key] === 'object') {
      deepMerge(target[key], merged[key])
      continue
    }

    if (merged[key] && typeof merged[key] === 'object') {
      target[key] = deepClone(merged[key], true)
      continue
    }

    target[key] = merged[key]
  }

  return target
}

export function getTwoPointDistance(pointOne, pointTwo) {
  const minusX = Math.abs(pointOne[0] - pointTwo[0])

  const minusY = Math.abs(pointOne[1] - pointTwo[1])

  return Math.sqrt(minusX * minusX + minusY * minusY)
}

export function getLinearGradientColor(ctx, begin, end, color) {
  if (!ctx || !begin || !end || !color.length) return

  let colors = color

  typeof colors === 'string' && (colors = [color, color])

  const linearGradientColor = ctx.createLinearGradient(...begin, ...end)

  const colorGap = 1 / (colors.length - 1)

  colors.forEach((c, i) => linearGradientColor.addColorStop(colorGap * i, c))

  return linearGradientColor
}

export function filterNonNumber(array) {
  return array.filter((n) => typeof n === 'number')
}

export function mulAdd(nums) {
  nums = filterNonNumber(nums)

  return nums.reduce((all, num) => all + num, 0)
}

export function getPolylineLength(points) {
  const lineSegments = new Array(points.length - 1)
    .fill(0)
    .map((foo, i) => [points[i], points[i + 1]])

  const lengths = lineSegments.map((item) => getTwoPointDistance(...item))

  return mulAdd(lengths)
}

export function getPointToLineDistance(point, linePointOne, linePointTwo) {
  const a = getTwoPointDistance(point, linePointOne)
  const b = getTwoPointDistance(point, linePointTwo)
  const c = getTwoPointDistance(linePointOne, linePointTwo)

  return (
    (0.5 * Math.sqrt((a + b + c) * (a + b - c) * (a + c - b) * (b + c - a))) / c
  )
}

export function initNeedSeries(series, config, type) {
  series = series.filter(({ type: st }) => st === type)

  series = series.map((item) => deepMerge(deepClone(config, true), item))

  return series.filter(({ show }) => show)
}

export function radianToAngle(radian) {
  return (radian / Math.PI) * 180
}

export function urlImageToBase64(url) {
  if (url.indexOf('http:') === 0 || url.indexOf('https:') === 0) {
  } else {
    return url
  }
  if (urlImageMap[url]) {
    return urlImageMap[url]
  }
  let remoteImg = getUrlParam('remoteImg')
  if (remoteImg && remoteImg !== '0' && remoteImg !== 'false') {
    return url
  }
  let base64Url = url
  let image = new Image()
  image.setAttribute('crossOrigin', 'anonymous')
  image.src = url
  image.onload = function () {
    try {
      let canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      let context = canvas.getContext('2d')
      context.drawImage(image, 0, 0, image.width, image.height)
      let type = 'image/jpeg'
      if (url.indexOf('.png') > 0) {
        type = 'image/png'
      } else if (url.indexOf('.svg') > 0) {
        type = 'image/svg+xml'
      } else if (url.indexOf('.gif') > 0) {
        type = 'image/gif'
      }

      base64Url = canvas.toDataURL(type, 1)
      if (base64Url) {
        urlImageMap[url] = base64Url
      }
    } catch (e) { }
  }
  sleepRealTime(10)
  return base64Url
}

export function imageLoad(dom) {
  let images = dom.getElementsByTagName('img')
  let svgs = dom.getElementsByTagName('svg')
  let divs = dom.getElementsByClassName('line-text-c automove')
  if (divs) {
    for (let i = 0; i < divs.length; i++) {
      let div = divs[i]
      let borderImageHref = div.style.borderImage
      if (borderImageHref) {
        if (borderImageHref.startsWith('url("/assets')) {
          borderImageHref =
            window.g.vue_app_url +
            borderImageHref.substr(5, borderImageHref.length - 30)
          if (borderImageHref && borderImageHref.indexOf('http') >= 0) {
            let base64 = urlImageToBase64(borderImageHref)
            if (base64 && base64.length > 0) {
              div.style['border-image'] =
                'url("' + base64 + '") ' + '1 fill / 1 / 0 stretch'
            }
          }
        }
      }
    }
  }

  if (svgs) {
    for (let i = 0; i < svgs.length; i++) {
      let svg = svgs[i]
      let svgimages = svg.getElementsByTagName('image')
      if (svgimages) {
        for (let j = 0; j < svgimages.length; j++) {
          let svgImageHerf = svgimages[j].getAttribute('xlink:href')
          if (svgImageHerf) {
            if (svgImageHerf.startsWith('/assets')) {
              svgImageHerf = window.g.vue_app_url + svgImageHerf
            } else if (svgImageHerf.startsWith('assets/')) {
              svgImageHerf = window.g.vue_app_url + '/' + svgImageHerf
            }
            if (svgImageHerf && svgImageHerf.indexOf('http') >= 0) {
              let base64 = urlImageToBase64(svgImageHerf)
              if (base64 && base64.length > 0) {
                svgimages[j].setAttribute('xlink:href', base64)
                svgimages[j].setAttribute('_url_', svgImageHerf)
              }
            }
          } else {
            svgImageHerf = svgimages[j].getAttribute('href')
            if (svgImageHerf) {
              if (svgImageHerf.startsWith('/assets')) {
                svgImageHerf = window.g.vue_app_url + svgImageHerf
              } else if (svgImageHerf.startsWith('assets/')) {
                svgImageHerf = window.g.vue_app_url + '/' + svgImageHerf
              }
              // console.log(svgImageHerf)
              if (svgImageHerf && svgImageHerf.indexOf('http') >= 0) {
                let base64 = urlImageToBase64(svgImageHerf)
                // console.log(base64)
                if (base64 && base64.length > 0) {
                  svgimages[j].setAttribute('href', base64)
                  svgimages[j].setAttribute('_url_', svgImageHerf)
                }
              }
            }
          }
        }
      }
    }
  }
  if (images) {
    for (let i = 0; i < images.length; i++) {
      let image = images[i]
      image.setAttribute(
        'onerror',
        'this.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC"'
      )
    }
  }
  beforeExportFillStyle(dom)
  setTimeout(() => {
    afterExportFillStyle(dom)
  }, 5000)
}

export function calcBoolVar(srcvalue, op, value) {
  try {
    // 等于、大于、大于等于、小于、小于等于、介于
    if (op === '介于') {
      let arr = value.split(',')
      let v0 = parseFloat(arr[0])
      let v1 = parseFloat(arr[1])
      return srcvalue >= v0 && srcvalue < v1
    } else {
      value = parseFloat(value)
      if (op === '等于') {
        return srcvalue === value
      } else if (op === '不等于') {
        return srcvalue !== value
      } else if (op === '大于') {
        return srcvalue > value
      } else if (op === '大于等于') {
        return srcvalue >= value
      } else if (op === '小于') {
        return srcvalue < value
      } else if (op === '小于等于') {
        return srcvalue <= value
      } else if (op === '为空') {
        return srcvalue === null || srcvalue === undefined || srcvalue === ''
      } else if (op === '不为空') {
        return srcvalue !== null && srcvalue !== undefined && srcvalue !== ''
      }
    }
  } catch (e) {
    console.warn(e)
    return false
  }
}

export function htmlEncode(str) {
  if (!str || str === '') {
    return str
  }
  if (str.replace) {
    let temp = ''
    temp = str.replace(/&/g, '&amp;')
    temp = temp.replace(/</g, '&lt;')
    temp = temp.replace(/>/g, '&gt;')
    temp = temp.replace(/\s/g, '&nbsp;')
    temp = temp.replace(/\\'/g, '&#39;')
    temp = temp.replace(/\\"/g, '&quot;')
    return temp
  } else {
    return str
  }
}

export function htmlDecode(str) {
  if (!str || str === '') {
    return str
  }
  if (str.replace) {
    let temp = ''
    temp = str.replace(/&amp;/g, '&')
    temp = temp.replace(/&lt;/g, '<')
    temp = temp.replace(/&gt;/g, '>')
    temp = temp.replace(/&nbsp;/g, ' ')
    temp = temp.replace(/&#39;/g, "'")
    temp = temp.replace(/&quot;/g, '"')

    return temp
  } else {
    return str
  }
}
export function getMarkData(obj, data, type) {
  let markshow = obj.markshow
  let marklinecolor = obj.marklinecolor
  let markvalue = obj.markvalue
  let markmeasure = obj.markmeasure
  let marktype = obj.marktype
  let marknameshow = obj.marknameshow
  let markfname = ''

  if (markmeasure) {
    markfname = markmeasure.aliasName || markmeasure.fieldName
    if (marktype === 'max') {
      markvalue = maxBy(data, function (e) {
        return e[markfname]
      })[markfname]
    }
    if (marktype === 'min') {
      markvalue = minBy(data, function (e) {
        return e[markfname]
      })[markfname]
    }
    if (marktype === 'average') {
      markvalue = round(
        meanBy(data, function (e) {
          return e[markfname]
        })
      )
    }
  }
  let markObj = { markshow, marklinecolor, markvalue }
  if (!markshow) {
    return {}
  }
  let markline = {
    symbol: 'none',
    label: {
      position:
        type === 'tiao'
          ? 'end'
          : 'insideEndTop' || type === 'tiaoxingduijitu'
            ? 'end'
            : 'insedeEndTop',
      formatter: '{b}',
      distance: 5,
    },
    lineStyle: {
      opacity: 1,
    },
    data: [
      {
        name: marknameshow ? '参考线: ' + markObj.markvalue : '',
        lineStyle: {
          color: markObj.marklinecolor || 'transparent',
        },
      },
    ],
  }
  if (type === 'tiao' || type === 'tiaoxingduijitu') {
    markline.data[0].xAxis = markObj.markvalue
  } else {
    markline.data[0].yAxis = markObj.markvalue
  }
  return markline
}

export function hasPermission(ps) {
  if (!ps || ps.length === 0) {
    return true
  }
  let permissions = storage.getItem('permissions')
  for (let i of ps) {
    if (permissions && permissions.includes(i)) {
      return true
    }
  }

  return false
}

export function fieldNameIsOk(fieldName) {
  if (!fieldName) {
    return true
  }
  let arr = [
    'fvalue',
    'srcitem',
    'indicator',
    'level',
    'children',
    'parent',
    'key',
    'name',
    'value',
    'label',
    'scaleFields',
    'dimFields',
    'scales',
    'dims',
    'colorname',
    'colorvalue',
    '__data',
    'srcdata',
  ]
  let v = arr.indexOf(fieldName) === -1
  if (!v) {
    return false
  }
  return isValidVarname(fieldName)
}

export function formatBg(bg) {
  if (bg) {
    bg = '' + bg
    if (bg.startsWith('linear') || bg.startsWith('rgb')) {
      return bg
    }
    if (bg.startsWith('/')) {
      let tenantid = getUrlParam('t') || getHashValue('t') || ''

      if (tenantid === '') {
        tenantid = 'bes'
      }
      if (bg.startsWith('/pagemock/')) {
        bg = window.g.vue_app_base_api + bg
      } else if (bg.startsWith('/global/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (
        bg.startsWith('/' + tenantid + '/') ||
        bg.startsWith('/bes/')
      ) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/pm/image/')) {
        bg = window.g.vue_app_media_api + '/' + tenantid + bg
      } else if (bg.startsWith('/' + tenantid + '/pm/image/')) {
        bg = window.g.vue_app_media_api + bg
      } else {
        if (!bg.startsWith('/datacool-dvc') && !bg.startsWith(window.g.vue_app_base_api)) {
          bg = window.g.vue_app_media_api + '/' + tenantid + '/pm/image' + bg
        }
      }

    } else if (
      bg.startsWith('http:') ||
      bg.startsWith('linear-gradient') ||
      bg.startsWith('https:') ||
      bg.startsWith('data:') ||
      bg.startsWith('blob:')
    ) {

    } else {
      bg = window.g.vue_app_media_api + '/global/bg/' + bg
    }
  } else {
    bg = ''
  }
  return bg
}
export function formatShareAppBg(bg) {
  if (bg) {
    bg = '' + bg
    if (bg.startsWith('/')) {
      let tenantid = getUrlParam('t') || getHashValue('t') || ''

      if (tenantid === '') {
        tenantid = 'bes'
      }
      if (bg.startsWith('/pagemock/')) {
        bg = window.g.vue_app_base_api + bg
      } else if (bg.startsWith('/global/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/' + tenantid + '/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/pm/image/')) {
        bg = window.g.vue_app_media_api + '/' + tenantid + bg
      } else if (bg.startsWith('/' + tenantid + '/pm/image/')) {
        bg = window.g.vue_app_media_api + bg
      } else {
        bg = window.g.vue_app_media_api + '/' + tenantid + '/pm/image' + bg
      }
    } else if (
      bg.startsWith('http:') ||
      bg.startsWith('https:') ||
      bg.startsWith('data:')
    ) {
    } else {
      bg = window.g.vue_app_media_api + '/global/bg/' + bg
    }
  } else {
    bg = ''
  }
  return bg
}
export function formatTitleBg(bg) {
  if (bg) {
    bg = `${bg}`
    if (bg.startsWith('linear') || bg.startsWith('rgb')) {
      return bg
    }
    if (bg.startsWith('/')) {
      let tenantid = getUrlParam('t') || ''
      if (!tenantid && Storage.getItemObj(Storage.CUR_PO)) {
        tenantid = Storage.getItemObj(Storage.CUR_PO).tenantId || ''
      }
      if (tenantid === '') {
        tenantid = 'bes'
      }
      if (bg.startsWith('/pagemock/')) {
        bg = window.g.vue_app_base_api + bg
      } else if (bg.startsWith(`/${tenantid}/`) || bg.startsWith('/bes/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/pm/image/')) {
        bg = `${window.g.vue_app_media_api}/${tenantid}${bg}`
      } else if (bg.startsWith(`/${tenantid}/pm/image/`)) {
        bg = window.g.vue_app_media_api + bg
      } else {
        bg = `${window.g.vue_app_media_api}/${tenantid}/pm/image${bg}`
      }
    } else if (
      bg.startsWith('http:') ||
      bg.startsWith('linear-gradient') ||
      bg.startsWith('https:') ||
      bg.startsWith('data:') ||
      bg.startsWith('blob:')
    ) {
      return bg
    } else {
      bg = `${window.g.vue_app_media_api}/global/img/title/${bg}`
    }
  } else {
    bg = ''
  }
  return bg
}

export function formatMap(bg) {
  if (bg) {
    if (bg.startsWith('/')) {
      let tenantid = getUrlParam('t') || getHashValue('t') || ''

      if (tenantid === '') {
        tenantid = 'bes'
      }
      if (bg.startsWith('/pagemock/')) {
        bg = window.g.vue_app_base_api + bg
      } else if (bg.startsWith('/global/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/' + tenantid + '/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/pm/image/')) {
        bg = window.g.vue_app_media_api + '/' + tenantid + bg
      } else if (bg.startsWith('/' + tenantid + '/pm/image/')) {
        bg = window.g.vue_app_media_api + bg
      } else {
        bg = window.g.vue_app_media_api + bg
      }
    } else if (
      bg.startsWith('http:') ||
      bg.startsWith('https:') ||
      bg.startsWith('data:')
    ) {
    } else {
      bg = window.g.vue_app_media_api + '/global/map/' + bg
    }
  } else {
    bg = ''
  }
  return bg
}

export function formatVideo(bg) {
  if (bg) {
    if (bg.startsWith('/')) {
      let tenantid = getUrlParam('t') || getHashValue('t') || ''

      if (tenantid === '') {
        tenantid = 'bes'
      }
      if (bg.startsWith('/pagemock/')) {
        bg = window.g.vue_app_base_api + bg
      } else if (bg.startsWith('/global/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/' + tenantid + '/')) {
        bg = window.g.vue_app_media_api + bg
      } else if (bg.startsWith('/pm/video/')) {
        bg = window.g.vue_app_media_api + '/' + tenantid + bg
      } else if (bg.startsWith('/' + tenantid + '/pm/video/')) {
        bg = window.g.vue_app_media_api + bg
      } else {
        bg = window.g.vue_app_media_api + '/' + tenantid + '/pm/video/' + bg
      }
    } else if (bg.startsWith('http:') || bg.startsWith('https:')) {
    } else {
      if (bg.indexOf(':') > 0) {
      } else {
        bg = window.g.vue_app_media_api + '/global/video/' + bg
      }
    }
  } else {
    bg = ''
  }
  return bg
}
export function autoplayAnimate(url) {
  if (!url) return
  var video = document.querySelector('#dcVideoVideo')
  video.src = formatVideo(url)
  document
    .querySelector('#dcVideoDiv')
    .setAttribute('class', 'vcon animate__animated animate__backInDown')
  document.querySelector('#dcVideoDiv').style.display = 'block'
  document.querySelector('#dcVideoVideo').style.opacity = 1
  video.addEventListener(
    'ended',
    function () {
      document.querySelector('#dcVideoVideo').style.opacity = 0
      setTimeout(() => {
        bus.$emit('dcVideoVideoEndEvent', {})
      }, 2000)
      setTimeout(() => {
        document.querySelector('#dcVideoDiv').remove()
      }, 4000)
    },
    false
  )
}

export const calcStrLen = function (str) {
  let len = 0
  if (!str) {
    return len
  }
  for (let i = 0; i < str.length; i++) {
    const ascCode = str.charCodeAt(i)
    if (ascCode > 0 && ascCode < 128) {
      len++
    } else {
      len += 2
    }
  }
  return len / 2
}

export const fittingString = function (str, maxWidth, fontSize) {
  let width = 0
  let res = ''
  const ell = '…'
  str.split('').some((item) => {
    let len = 0
    const ascCode = item.charCodeAt(0)
    if (ascCode > 0 && ascCode < 128) {
      len = 0.5
    } else {
      len = 1
    }

    let curWidth = len * fontSize

    if (width + curWidth <= maxWidth) {
      res += item
      width += curWidth
    } else {
      let lastIndex = res.length - 1
      let last = res.slice(lastIndex)
      res = res.slice(0, lastIndex)
      res += ell
      let lastAsc = last.charCodeAt(0)
      if (lastAsc > 0 && lastAsc < 128) {
        width -= fontSize * 0.5
      } else {
        width -= fontSize * 1
      }
      width += 10 // 算上ell后缀的宽度
      return true
    }
  })
  return {
    fitted: str !== res,
    res: res,
    width,
  }
}

export function formatVars(vars) {
  let result = []
  let dd = [
    'var',
    'let',
    'const',
    'break',
    'else',
    'new',
    'var',
    'case',
    'finally',
    'return',
    'void',
    'catch',
    'for',
    'switch',
    'while',
    'continue',
    'function',
    'this',
    'with',
    'default',
    'if',
    'throw',
    'delete',
    'in',
    'try',
    'do',
    'instranceof',
    'typeof',
  ]

  let p = new RegExp('^[a-zA-Z_$].*$')
  if (vars) {
    vars.forEach((e) => {
      e = e.trim()
      e = e.replace(/\(/g, '')
      e = e.replace(/\)/g, '')
      e = e.replace(/\./g, '')
      if (p.test(e)) {
        if (dd.indexOf(e) >= 0) {
          e = '_' + e
        }
      } else {
        e = '_' + e
      }
      result.push(e)
    })
  }
  return result
}

export function formatOneVar(e) {
  let dd = [
    'var',
    'let',
    'const',
    'break',
    'else',
    'new',
    'var',
    'case',
    'finally',
    'return',
    'void',
    'catch',
    'for',
    'switch',
    'while',
    'continue',
    'function',
    'this',
    'with',
    'default',
    'if',
    'throw',
    'delete',
    'in',
    'try',
    'do',
    'instranceof',
    'typeof',
  ]
  let p = new RegExp('^[a-zA-Z_$].*$')

  if (p.test(e)) {
    if (dd.indexOf(e) >= 0) {
      e = '_' + e
    }
  } else {
    e = '_' + e
  }

  return e
}

export function getHashValue(key) {
  let v = location.hash || ''
  let index = v.indexOf('?')
  if (index > 0) {
    v = v.substr(index + 1)
  }
  var matches = v.match(new RegExp(key + '=([^&]*)'))
  let result = matches ? matches[1] : null
  if (result === true || result === 'true') {
    result = ''
  }
  return result
}

export function generateDM(data) {
  let dimensions = []
  let measures = []
  let cols = []
  if (data && data.length > 0) {
    for (let row of data) {
      for (let name in row) {
        let index = cols.findIndex((e) => {
          return e === name
        })

        if (index >= 0) {
          continue
        }
        let v = row[name]
        if (v !== undefined) {
          if (typeof v === 'string') {
            dimensions.push({ fieldName: name, type: 'string' })
          } else {
            if (isValidDate(v)) {
              dimensions.push({ fieldName: name, type: 'date' })
            } else {
              measures.push({ fieldName: name, type: 'number' })
            }
          }
          cols.push(name)
        }
      }
    }
  }
  return { dimensions: dimensions, measures: measures }
}
export async function parentCheck() {
  let origin = document.referrer
  if (
    !origin ||
    origin === location.href ||
    location.href.indexOf(origin) === 0
  ) {
    return 1
  }
  let url = origin.substring(
    0,
    origin.indexOf('?') > 0 ? origin.indexOf('?') : origin.length
  )
  if (url.endsWith('#/')) {
    url.substring(0, url.length - 2)
  }
  let goTo = false
  await _checkurl({ url: url }).then((res) => {
    goTo = res.data.flag
  })

  if (!goTo) {
    return 0
  }
  return 1
}

export async function postmessageCheck(event) {
  let url = event.origin.substring(
    0,
    event.origin.indexOf('?') > 0
      ? event.origin.indexOf('?')
      : event.origin.length
  )
  if (url.endsWith('#/')) {
    url.substring(0, url.length - 2)
  }
  let data = event.data
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data)
    } catch (e) {
      console.warn(e)
    }
  }

  if (!data) {
    return -1
  }
  let goTo = false
  await _checkurl({ url: url }).then((res) => {
    goTo = res.data.flag
  })

  if (!goTo) {
    return 0
  }
  return 1
}

export function domAutoScroll(dom, defaultTime = 5000) {
  defaultTime = defaultTime || 5000
  if (!dom) {
    return
  }
  let isScroll = dom.scrollHeight > dom.clientHeight
  if (isScroll) {
    let scrollHeight = dom.clientHeight
    let callback = function () {
      dom.scrollTop = 0
      scrollTo(dom, scrollHeight, defaultTime, callback)
    }
    scrollTo(dom, scrollHeight, defaultTime, callback)
  }
}

export function base64ToBlob(data, mime) {
  let index = data.indexOf(',')
  if (index > 0) {
    data = data.split(',')[1]
  }
  data = window.atob(data)
  var ia = new Uint8Array(data.length)
  for (var i = 0; i < data.length; i++) {
    ia[i] = data.charCodeAt(i)
  }
  // canvas.toDataURL 返回的默认格式就是 image/png
  return new Blob([ia], {
    type: mime,
  })
}

export function downloadExcelData(blob, filename) {
  var dataUrl = URL.createObjectURL(
    new Blob([blob], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    })
  )
  let saveLink = document.createElement('a')
  saveLink.setAttribute('class', 'hide')
  saveLink.setAttribute('download', filename)
  saveLink.href = dataUrl
  saveLink.download = filename
  let event = document.createEvent('MouseEvents')
  event.initMouseEvent(
    'click',
    true,
    false,
    window,
    0,
    0,
    0,
    0,
    0,
    false,
    false,
    false,
    false,
    0,
    null
  )
  saveLink.dispatchEvent(event)
  setTimeout(function () {
    URL.revokeObjectURL(dataUrl)
  }, 100)
}

export function replaceUrlVars(value) {
  let findValueByName = function (name, values, gfs, vgfs) {
    if (values) {
      for (let item of values) {
        if (item.name === name) {
          return item.value
        }
      }
    }
    if (gfs) {
      for (let item of gfs) {
        if (item.name === name) {
          return item.value
        }
      }
    }
    if (vgfs) {
      for (let item of vgfs) {
        if (item.name === name) {
          return item.value
        }
      }
    }

    return null
  }
  let buildUrlParams = function () {
    let items = []
    try {
      let url = window.location.search.substring(1)
      let vars = url.split('&')
      for (let i = 0; i < vars.length; i++) {
        let pars = vars[i].split('=')
        if (pars.length === 2) {
          let item = { name: pars[0], value: pars[1] }
          items.push(item)
        }
      }
    } catch (e) { }
    try {
      let url = decodeURIComponent(window.location.hash.substring(1))
      let index = url.indexOf('?')
      if (index > 0) {
        url = url.substring(index + 1)
      }
      let vars = url.split('&')
      for (let i = 0; i < vars.length; i++) {
        let pars = vars[i].split('=')
        if (pars.length === 2) {
          let item = { name: pars[0], value: pars[1] }
          items.push(item)
        }
      }
    } catch (e) { }

    let po = storage.getItemObj(Storage.CUR_PO)
    if (po && po.ssoToken) {
      let item = { name: 'dcSsoToken', value: po.ssoToken }
      items.push(item)
    }

    return items
  }
  let buildgfsbeans = function () {
    let arr = []

    let gfs = storage.getItemObj(storage.GFS) || []
    gfs.forEach((e) => {
      arr.push(e.bean)
    })

    return arr
  }
  let buildvgfsbeans = function () {
    let arr = []
    let gfs = storage.getItemObj(storage.VGFS) || []
    gfs.forEach((e) => {
      arr.push(e)
    })

    return arr
  }
  try {
    let vars = buildUrlParams() || []
    let gfs = buildgfsbeans() || []
    let vgfs = buildvgfsbeans() || []

    const sysPre = '${'
    const sysPost = '}'
    let fIndex = value.indexOf(sysPre)
    if (fIndex === -1) {
      return value
    }
    while (fIndex > -1) {
      const lIndex = value.indexOf(sysPost)
      if (lIndex <= 0) {
        return value
      }
      const start = fIndex + sysPre.length
      const varName = value.substring(start, lIndex)
      let tem = varName.split('=')
      if (tem.length < 2) {
        if (varName.startsWith('window.')) {
          if (varName === 'window.location.href') {
            value = value.replace(
              sysPre + varName + sysPost,
              window.location.href || ''
            )
          } else if (varName === 'window.document.title') {
            value = value.replace(
              sysPre + varName + sysPost,
              document.title || ''
            )
          } else if (varName === 'window.g.extra') {
            let v = window.g.extra[varName.substring(15)]
            value = value.replace(sysPre + varName + sysPost, v || '')
          } else {
            value = value.replace(
              sysPre + varName + sysPost,
              findValueByName(varName, vars, gfs, vgfs) || ''
            )
          }
        } else {
          value = value.replace(
            sysPre + varName + sysPost,
            findValueByName(varName, vars, gfs, vgfs) || ''
          )
        }
        fIndex = value.indexOf(sysPre)
      } else {
        let v = ''
        if (tem[1] === 'now()' || tem[1] === 'nowtime()') {
          v = new Date().getTime()
        } else {
          v = findValueByName(tem[1], vars, gfs, vgfs)
        }
        value = value.replace(
          sysPre + varName + sysPost,
          formatDate(v, tem[0]) || ''
        )
        fIndex = value.indexOf(sysPre)
      }
    }
    return value
  } catch (e) {
    return value
  }
}

export function replaceDyVars(dots, value) {
  try {
    const sysPre = '$['
    const sysPost = ']'
    let fIndex = value.indexOf(sysPre)
    if (fIndex === -1 || value === sysPre) {
      return value
    }
    while (fIndex > -1) {
      const lIndex = value.substring(fIndex).indexOf(sysPost)
      if (lIndex === -1) {
        return value
      }
      const start = fIndex + sysPre.length
      const end = lIndex + fIndex
      const varName = value.substring(start, end)
      let v = null
      const vs = varName.split('-')
      if (vs.length === 2) {
        try {
          const a = parseInt(vs[0], 10)
          if (dots && dots.length > a) {
            let row = dots[a] || {}
            let key = vs[1]
            v = row[key]
          }
        } catch (e) { }
      }
      if (v || v === 0) {
        v = v.toString()
      }
      value = value.replace(sysPre + varName + sysPost, v || '')
      fIndex = value.indexOf(sysPre)
    }
    return value
  } catch (e) {
    return value
  }
}
/**
 * 生成uuid方法
 * @returns {string}
 */
export const createUUID = function () {
  var d = new Date().getTime()
  if (window.performance && typeof window.performance.now === 'function') {
    d += performance.now() // use high-precision timer if available
  }
  var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
    /[xy]/g,
    function (c) {
      var r = (d + Math.random() * 16) % 16 | 0
      d = Math.floor(d / 16)
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
    }
  )
  return uuid
}

export function transferString(content) {
  let string = content
  try {
    string = string.replace(/\r\n/g, '<br>')
    string = string.replace(/\n/g, '<br>')
  } catch (e) { }
  return string
}

export function addRowupKeyFrames(h) {
  var style = document.createElement('style')
  style.type = 'text/css'
  var keyFrames = `
@-webkit-keyframes kvrowup {
    0% {
        -webkit-transform: translate3d(0, 0, 0);
        transform: translate3d(0, 0, 0);
    }
    100% {
        -webkit-transform: translate3d(0, ${h}, 0);
        transform: translate3d(0, ${h}, 0);
    }
}
@keyframes kvrowup {
    0% {
        -webkit-transform: translate3d(0, 0, 0);
        transform: translate3d(0, 0, 0);
    }
    100% {
        -webkit-transform: translate3d(0, ${h}, 0);
        transform: translate3d(0, ${h}, 0);
    }
}`
  style.innerHTML = keyFrames

  document.getElementsByTagName('head')[0].appendChild(style)
}

export function rfc7946tod3(geojson) {
  switch ((geojson && geojson.type) || null) {
    case 'FeatureCollection':
      geojson.features.forEach(rfc7946tod3)
      break
    case 'GeometryCollection':
      geojson.geometries.forEach(rfc7946tod3)
      break
    case 'Feature':
      rfc7946tod3(geojson.geometry)
      break
    case 'MultiPolygon':
      geojson.coordinates.forEach(function (polygon) {
        polygon.forEach(function (ring) {
          ring.reverse()
        })
      })
      break
    case 'Polygon':
      geojson.coordinates.forEach(function (ring) {
        ring.reverse()
      })
      break
  }
  return geojson
}

export function sleepTime(time) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export function scrollIntoElement(selector) {
  document.onreadystatechange = async function () {
    if (document.readyState === 'complete') {
      let execOk = false
      // 最多10s 每一秒执行一次，执行成功退出
      for (let i = 0; i < 10; i++) {
        if (execOk) {
          break
        }
        await sleepTime(1000) // .then(() => {
        if (selector) {
          let e = document.querySelector(selector)
          if (!e) {
            selector = decodeURIComponent(selector)
            e = document.querySelector(selector)
          }
          if (e) {
            e.scrollIntoView({ behavior: 'smooth' })
            execOk = true
          }
        }
      }
    }
  }
}

export function autoScrollIntoView() {
  let key = 'anchorPoint'
  function getVarValue(key) {
    let v = ''
    try {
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
    } catch (e) { }
    return v
  }
  let value = getVarValue(key)
  if (value) {
    scrollIntoElement(value)
  }
}
export function getTreeState(tree, key, value, arr) {
  if (tree) {
    for (let item of tree) {
      if (item[key] === value) {
        arr.push(item)
        return item
      }
      let children = item.children || []
      let subtree = getTreeState(children, key, value, arr)
      if (subtree) {
        arr.push(item)
        arr.push(subtree)

        return subtree
      }
    }
  }
  return null
}

const fullscreenchange1 = function (e) {
  if (document.fullscreenElement) {
    // console.log('Entered fullscreen mode')
  } else {
    e.target.style.removeProperty('background-color')
  }
}

document.removeEventListener('fullscreenchange', fullscreenchange1)
// 标准方式
document.addEventListener('fullscreenchange', fullscreenchange1)

const fullscreenchange2 = function (e) {
  if (document.webkitFullscreenElement) {
    // console.log('Entered fullscreen mode')
  } else {
    e.target.style.removeProperty('background-color')
  }
}

document.removeEventListener('webkitfullscreenchange', fullscreenchange2)
// WebKit 浏览器
document.addEventListener('webkitfullscreenchange', fullscreenchange2)

const fullscreenchange3 = function (e) {
  if (document.mozFullScreenElement) {
    // console.log('Entered fullscreen mode')
  } else {
    e.target.style.removeProperty('background-color')
  }
}

document.removeEventListener('mozfullscreenchange', fullscreenchange3)
// Firefox
document.addEventListener('mozfullscreenchange', fullscreenchange3)

const fullscreenchange4 = function (e) {
  if (document.msFullscreenElement) {
    // console.log('Entered fullscreen mode')
  } else {
    e.target.style.removeProperty('background-color')
  }
}
document.removeEventListener('MSFullscreenChange', fullscreenchange4)
// IE11
document.addEventListener('MSFullscreenChange', fullscreenchange4)

export function fullscreen(dom) {
  const theme = $('body').attr('theme')
  let color = '#fff'
  if (theme === 'blue') {
    color = '#050a31'
  }

  if (document.fullscreenElement) {
    dom.style.removeProperty('background-color')
    document.exitFullscreen()
  } else if (document.mozFullScreenElement) {
    dom.style.removeProperty('background-color')
    document.mozCancelFullScreen()
  } else if (document.webkitFullscreenElement) {
    dom.style.removeProperty('background-color')
    document.webkitExitFullscreen()
  } else if (document.msFullscreenElement) {
    dom.style.removeProperty('background-color')
    document.msExitFullscreen()
  } else {
    // $(dom).attr('style', `background-color: ${color} !important;`)
    dom.style.setProperty('background-color', color, 'important')

    if (dom.requestFullscreen) {
      return dom.requestFullscreen()
    } else if (dom.webkitRequestFullScreen) {
      return dom.webkitRequestFullScreen()
    } else if (dom.mozRequestFullScreen) {
      return dom.mozRequestFullScreen()
    } else if (dom) {
      return dom.msRequestFullscreen()
    } else {
    }
  }
}

export function detectOrient() {
  var width = document.documentElement.clientWidth
  var height = document.documentElement.clientHeight
  var $wrapper = document.getElementById('app')
  var style = ''

  if (width >= height) {
    style += 'width:100%'
    style += 'height:100%'
    style += '-webkit-transform: rotate(0); transform: rotate(0);'
    style += '-webkit-transform-origin: 0 0;'
    style += 'transform-origin: 0 0;'
  } else {
    style += 'width:' + height + 'px;'
    style += 'height:' + width + 'px;'
    style += '-webkit-transform: rotate(90deg); transform: rotate(90deg);'
    style +=
      '-webkit-transform-origin: ' + width / 2 + 'px ' + width / 2 + 'px;'
    style += 'transform-origin: ' + width / 2 + 'px ' + width / 2 + 'px;'
  }
  $wrapper.style.cssText = style
}

export function sizeFilter(value) {
  var divider = 1
  var power = 0
  var ps = ['', 'KB', 'MB', 'GB', 'TB', 'PB']
  while (value / divider > 1024 && power < ps.length - 1) {
    divider *= 1024
    power += 1
  }
  var v = (value / divider).toFixed(2)
  var suffix = ps[power]
  return v + suffix
}

/**
 *
 * @param {*} dom dom 的 display 状态应为块级， dom 内应只有文本
 * @param {*} extraStyle 格式为  ‘background: 'red';color: 'red'’  融入到最终的样式中
 */
export function marquee(dom, extraStyle) {
  if (dom) {
    if (dom.clientWidth < dom.scrollWidth) {
      let yuansu = $(dom)
      let text = yuansu.text() || ''
      yuansu.text('')
      yuansu.css({
        margin: '0 auto',
        'white-space': 'nowrap',
        overflow: 'hidden',
      })
      yuansu.append(
        `<span style='display: inline-block;padding-left: 100%;animation: marquee 5s linear infinite;${extraStyle}'>${text}</span>`
      )
    }
  }
}
export const formatUrl = (url) => {
  if (url) {
    url = `${url}`
    if (url.startsWith('/datacool-dvc/')) {
      return url
    }
    if (url.startsWith('/')) {
      if (url.startsWith('/pagemock/') || url.startsWith('/api/')) {
        url = window.g.vue_app_base_api + url
      } else {
        url = `${window.g.vue_app_media_api}${url}`
      }
    } else if (
      url.startsWith('http:') ||
      url.startsWith('https:') ||
      url.startsWith('data:') ||
      url.startsWith('blob:')
    ) {
      return url
    } else {
      url = `${window.g.vue_app_media_api}/${url}`
    }
  }
  return url
}

export function replaceVariables(str, srcdata, dimensions, measures) {
  function parseSrcDataToRow(srcdata, dimensions, measures) {
    const data = {}
    if (srcdata && srcdata.length > 0) {
      for (const one of srcdata) {
        if (dimensions && dimensions.length > 0) {
          for (const d of dimensions) {
            const v = data[d.fieldName]
            const onev = one[d.fieldName]
            if (!v) {
              data[d.fieldName] = onev
            } else {
              const arr = `${v}`.split(',') || []
              if (arr.indexOf(onev) === -1) {
                data[d.fieldName] = `${v},${onev}`
              }
            }
          }
        }
        if (measures && measures.length > 0) {
          for (const m of measures) {
            const v = data[m.fieldName]
            let onev = one[m.fieldName]
            if (typeof onev === 'string') {
              onev = parseFloat(onev)
            }
            if (!isNaN(onev)) {
              if (!v) {
                data[m.fieldName] = onev
              } else {
                data[m.fieldName] = Decimal.add(v, onev).toNumber() || 0
              }
            }
          }
        }
      }
    }
    return data
  }

  let map = parseSrcDataToRow(srcdata, dimensions, measures) || {}
  return str.replace(/\${(.*?)}/g, (match, variable) => {
    let v = map[variable]
    if (v === null || v === undefined) {
      v = ''
    }
    return v
  })
}
export function toJsonParse(str) {
  const obj = JSON.parse(str, function (k, v) {
    if (v && typeof v === 'string' && v.indexOf && v.indexOf('function') === 0) {
      try {
        return eval(`(function(){return ${v}})()`)
      } catch (error) {
        return v
      }
    }
    return v
  })
  return obj
}

export function isStringArray(str) {
  try {
    var arr = JSON.parse(str);
    return Array.isArray(arr);
  } catch (e) {
    return false;
  }
}

export function beforeExportFillStyle(dom) {
  if (dom) {
    let css = ['.vue-virtualized-list__scroll', '.table-chart > div:nth-child(2)', '.metricshow-chart .tree .tree']
    for (let c of css) {
      $(dom).find(c).css('overflow', 'hidden')
    }
  }
}

export function afterExportFillStyle(dom) {
  if (dom) {
    let css = ['.vue-virtualized-list__scroll', '.table-chart > div:nth-child(2)', '.metricshow-chart .tree .tree']
    for (let c of css) {
      $(dom).find(c).css('overflow', 'hidden auto')
    }
  }
}

import dataService from '@/api/data'
import { _parseTime } from '@/utils/index.js'
import functionfacade from '@/views/editchart/functionRun/functionfacade.js'
import storage from '@/utils/storage.js'

function buildUrlParams(dataJson) {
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
  } catch (e) {}

  try {
    if (dataJson && dataJson.ds && dataJson.ds.requestParam) {
      let requestParam = JSON.parse(dataJson.ds.requestParam) || {}
      for (let key in requestParam) {
        let item = { name: key, value: requestParam[key] }
        items.push(item)
      }
    }
  } catch (e) {}

  try {
    let ps = this.$route.query || {}
    for (let k in ps) {
      let item = { name: k, value: this.$route.query[k] }
      items.push(item)
    }
  } catch (e) {}

  let params = { varname: '', items: items }
  return [params]
}

export function showDsData() {
  return new Promise(function (resolve, reject) {
    dataService._getDsList().then((res) => {
      resolve(res.data.items)
    })
  })
}
export function preivewDsData(param, dataJson) {
  function buildvgfsbeans() {
    let arr = []
    let vgfs = storage.getItemObj(storage.VGFS) || []
    vgfs.forEach((e) => {
      arr.push(e)
    })
    return arr
  }
  function buildgfsbeans() {
    let arr = []
    let gfs = storage.getItemObj(storage.GFS) || []
    gfs.forEach((e) => {
      arr.push(e.bean)
    })
    return arr
  }
  let tem = param.srcdata || []
  try {
    if (typeof tem === 'string') {
      tem = JSON.parse(tem)
    }
  } catch (e) {}
  param.srcdata = JSON.stringify(tem)
  param.gfs = buildgfsbeans()
  param.vgfs = buildvgfsbeans()
  param.params = buildUrlParams(dataJson)
  return new Promise(function (resolve, reject) {
    dataService._getDSDATA(param).then((res) => {
      let tem = res.data.items || []
      try {
        if (typeof tem === 'string') {
          tem = JSON.parse(tem)
        }
      } catch (e) {}

      functionfacade.exec(param.addFields || [], tem, false)
      let time = 0
      if (res.data.extra) {
        time = res.data.extra.time
      }
      let datares = [tem, _parseTime(time)]
      resolve(datares)
    })
  })
}
export function chooseData(data) {
  data.dataid = data.id
  data.params = buildUrlParams()
  return new Promise(function (resolve, reject) {
    if (!data.id) {
      return
    }
    dataService._getDSDATA(data).then((res) => {
      let tem = res.data.items || []
      try {
        if (typeof tem === 'string') {
          tem = JSON.parse(tem)
        }
      } catch (e) {}
      resolve(tem)
    })
  })
}
export function getDm(dsid, data) {
  return new Promise(function (resolve, reject) {
    dataService._getDM(dsid, data).then((res) => {
      resolve([res.data.dimensions, res.data.measures, dsid])
    })
  })
}
export function getName(dsid) {
  return new Promise(function (resolve, reject) {
    dataService._getNAME(dsid).then((res) => {
      resolve(res)
    })
  })
}

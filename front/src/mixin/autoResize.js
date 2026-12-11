/*eslint-disable */
import { debounce, observerDomResize } from './index'
import { getUrlParam, downloadExcelData, sizeFilter } from '@/utils/index'
import storage from '@/utils/storage.js'
import commandService from '@/api/command.js'
import bus from '@/utils/bus'
import service from '@/api/data.js'
import axios from 'axios'
import dataService from '@/api/data'
import { formatDate, strToTime } from '@/utils/commonDate.js'
import printJS from 'print-js'
import TWEEN from '@tweenjs/tween.js'
import { dataConverter } from '@/utils/commonDataConverter'

export default {
  data() {
    return {
      dom: '',
      width: 0,
      height: 0,
      debounceInitWHFun: '',
      domObserver: '',
      selectPoperClass: '',
    }
  },
  methods: {
    transformData(data, timestamp, indicatorName, indicatorValue) {
      if (!data || data.length === 0) {
        return []
      }
      const result = data.reduce((acc, curr) => {
        const {
          [timestamp]: ts,
          [indicatorName]: name,
          [indicatorValue]: value,
        } = curr
        const index = acc.findIndex((item) => item[timestamp] === ts)
        if (index !== -1) {
          acc[index][name] = value
        } else {
          const newObj = { [timestamp]: ts }
          newObj[name] = value
          acc.push(newObj)
        }
        return acc
      }, [])
      return result
    },

    formatDateStr(v, f) {
      return formatDate(v, f)
    },
    sizeMemoryFilter(v) {
      return sizeFilter(v)
    },
    renderUI() {
      if (this.loadChart) {
        this.loadChart(this.dataParam)
      }
    },
    handleSelectClassByTheme() {
      const { themeId } = this.dataParam
      if (themeId === 'white') {
        this.selectPoperClass = 'white popoverblue1'
        return
      }
      this.selectPoperClass = 'popoverblue1'
    },
    polyData(srcdata, d, m, c) {
      let json = null
      if (this.dataParam) {
        json = this.dataParam.dataJson || this.dataParam.json
      }
      if (!json) {
        json = {}
      }
      if (srcdata && d) {
        d.forEach((item) => {
          if (item.type === 'date') {
            srcdata.forEach((row) => {
              row['_' + item.fieldName] = row[item.fieldName]
              let vv = formatDate(row[item.fieldName], item.format)
              row[item.fieldName] = vv
            })
          }
        })
      }
      if (srcdata && c) {
        c.forEach((item) => {
          if (item.type === 'date') {
            srcdata.forEach((row) => {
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
      }
      let result = dataConverter.apply(json, [srcdata, d, m, c, []])
      return result
    },
    getUserMedia(constraints, success, error) {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        // 最新的标准API
        navigator.mediaDevices
          .getUserMedia(constraints)
          .then(success)
          .catch(error)
      } else if (navigator.webkitGetUserMedia) {
        // webkit核心浏览器
        navigator.webkitGetUserMedia(constraints, success, error)
      } else if (navigator.mozGetUserMedia) {
        // firfox浏览器
        navigator.mozGetUserMedia(constraints, success, error)
      } else if (navigator.getUserMedia) {
        // 旧版API
        navigator.getUserMedia(constraints, success, error)
      } else {
        // console.log('不支持访问用户媒体')
      }
    },
    tweenAni() {
      requestAnimationFrame(this.tweenAni)
      TWEEN.update()
    },
    attributeAni(dom, type = 'data', start = 1, end = 0, duration = 2000) {
      let time = 0
      setTimeout(() => {
        let positionstart = { y: start }
        let positionend = { y: end }
        const tween = new TWEEN.Tween(positionstart).to(positionend, duration)
        tween.easing(TWEEN.Easing.Sinusoidal.InOut)
        const tweenBack = new TWEEN.Tween(positionend).to(
          positionstart,
          duration
        )
        tweenBack.easing(TWEEN.Easing.Sinusoidal.InOut)

        let onUpdate = function (param) {
          let y = param.y
          dom.style[type] = y
        }
        tween.repeat(0)
        tweenBack.repeat(0)
        tween.chain(tweenBack)
        tween.onUpdate(onUpdate)
        tweenBack.onUpdate(onUpdate)

        tween.start()
      }, time)
    },
    styleAni(dom, type = 'opacity', start = 1, end = 0, duration = 2000) {
      let time = 0
      setTimeout(() => {
        let positionstart = { y: start }
        let positionend = { y: end }
        const tween = new TWEEN.Tween(positionstart).to(positionend, duration)
        tween.easing(TWEEN.Easing.Sinusoidal.InOut)
        const tweenBack = new TWEEN.Tween(positionend).to(
          positionstart,
          duration
        )
        tweenBack.easing(TWEEN.Easing.Sinusoidal.InOut)

        let onUpdate = function (param) {
          let y = param.y
          dom.style[type] = y
        }
        tween.repeat(0)
        tweenBack.repeat(0)
        tween.chain(tweenBack)
        tween.onUpdate(onUpdate)
        tweenBack.onUpdate(onUpdate)

        tween.start()
      }, time)
    },
    transformAni(
      dom,
      type = 'scale',
      start = 1,
      end = 0,
      unit = '',
      duration = 2000
    ) {
      let time = 0
      setTimeout(() => {
        let positionstart = { y: start }
        let positionend = { y: end }
        const tween = new TWEEN.Tween(positionstart).to(positionend, duration)
        tween.easing(TWEEN.Easing.Sinusoidal.InOut)
        const tweenBack = new TWEEN.Tween(positionend).to(
          positionstart,
          duration
        )
        tweenBack.easing(TWEEN.Easing.Sinusoidal.InOut)

        let onUpdate = function (param) {
          let y = param.y
          dom.style['transform'] = type + '(' + y + unit + ')'
        }
        tween.repeat(0)
        tweenBack.repeat(0)
        tween.chain(tweenBack)
        tween.onUpdate(onUpdate)
        tweenBack.onUpdate(onUpdate)

        tween.start()
      }, time)
    },
    textAni(dom, type = '$num', start = 0, end = 0, duration = 2000) {
      let time = Math.random() * 1000
      setTimeout(() => {
        let positionstart = { y: start }
        let positionend = { y: end }
        const tween = new TWEEN.Tween(positionstart).to(positionend, duration)
        tween.easing(TWEEN.Easing.Sinusoidal.InOut)

        let onUpdate = function (param) {
          let y = type.replace(/\$num/g, Math.round(param.y))
          dom.innerHTML = y
        }
        tween.repeat(0)
        tween.onUpdate(onUpdate)
        tween.start()
      }, time)
    },
    addSrcParam(param) {
      if (param) {
        let tmp = this.getRunChart()
        if (tmp && tmp.addSrcParam) {
          tmp.addSrcParam(param)
        }
      }
    },
    getSrcParam() {
      let tmp = this.getRunChart()
      if (tmp && tmp.srcParam) {
        return tmp.srcParam
      }
      return {}
    },
    getRunChart() {
      if (this.$parent) {
        return this.$parent.$parent
      }
      return null
    },
    refresh() {
      let tmp = this.getRunChart()
      if (tmp && tmp.refresh) {
        tmp.refresh()
      }
    },
    setTitleParam(param) {
      let runchart = this.getRunChart()
      if (runchart && runchart.setTitleParam) {
        runchart.setTitleParam(param)
      }
    },
    dateStrToTime(str) {
      return strToTime(str)
    },
    urlHasParamKey(key) {
      let items = this.buildUrlParams()[0].items || []
      for (let item of items) {
        if (item.name === key) {
          return true
        }
      }
      return false
    },
    getVGFSData(id, key) {
      let vgfs = storage.getItemObj(storage.VGFS) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id || g.key === key) {
            return g.value
          }
        }
      }
      return ''
    },
    getTMPVARData(id, key) {
      let vgfs = storage.getItemObj(storage.TMPVAR) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id || g.key === key) {
            return g.value
          }
        }
      }
      return ''
    },
    addTMPVARData(id, key, value) {
      let vgfs = storage.getItemObj(storage.TMPVAR) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id) {
            vgfs.splice(i, 1)
          }
        }
      }
      vgfs.push({ id: id, key: key, value: value })

      storage.setItem(storage.TMPVAR, vgfs)
    },
    addVGFSData(id, key, value) {
      let vgfs = storage.getItemObj(storage.VGFS) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id) {
            vgfs.splice(i, 1)
          }
        }
      }
      vgfs.push({ id: id, key: key, value: value })

      storage.setItem(storage.VGFS, vgfs)
    },
    busEmit(key, data) {
      bus.$emit(key, data || {})
    },
    exportPDF(data) {
      if (!data) {
        data = {}
      }
      let json = null
      if (this.dataParam) {
        json = this.dataParam.dataJson || this.dataParam.json
      }

      if (!json) {
        json = {}
      }
      data.id = json.id || ''
      data.emitKey = 'exportPDF'
      data.dashboardId = json.dashboardId || ''
      bus.$emit('exportPDF', data)
    },
    exportAllData() {
      let data = {}
      let json = null
      if (this.dataParam) {
        json = this.dataParam.dataJson || this.dataParam.json
      }

      if (!json) {
        json = {}
      }
      data.id = json.id || ''
      data.emitKey = 'exportAllData'
      data.dashboardId = json.dashboardId || ''

      bus.$emit('exportAllData', data)
    },
    busBroadcast(data) {
      data = data || {}
      let json = null
      if (this.dataParam) {
        json = this.dataParam.dataJson || this.dataParam.json
      }

      if (!json) {
        json = {}
      }
      data.id = json.id || ''
      data.dashboardId = json.dashboardId || ''
      bus.$emit('changecomponentsfilter', data)
    },
    busEvent(emitKey, data) {
      if (emitKey) {
        let param = { data: data, emitKey: emitKey }
        let json = null
        if (this.dataParam) {
          json = this.dataParam.dataJson || this.dataParam.json
        }
        if (!json) {
          json = {}
        }
        param.id = json.id || ''
        param.dashboardId = json.dashboardId || ''
        bus.$emit('interactionClickEvent', param)
      }
    },
    downloadExcel(data, filename) {
      downloadExcelData(data, filename)
    },
    dataFilter(data) {
      service.source = axios.CancelToken.source()
      if(!data){
        data = {}
      }
      if(!data.params){
        data.params = [...this.buildUrlParams()]
      } else {
        data.params = [...this.buildUrlParams(), ...data.params]
      }
      
      return service._getFilter(data)
    },
    ajax(option) {
      let json = {
        url: option.url,
        method: option.method || 'post',
        contentType: option.contentType || 'application/json',
        headers: option.headers || {},
        body: option.body || '',
        resEncoding: option.resEncoding || 'UTF-8',
      }
      let callback = option.callback || function () {}

      if (json.url && json.url !== 'http://') {
        return service._restApiSimpleQuery(json).then((res) => {
          let data = res.data
          callback(data)
        })
      }
    },
    ajaxCommand(data, callback, callbackParam) {
      commandService._execute(data).then((res) => {
        if (callback) {
          if (callbackParam) {
            callback(res.data, callbackParam)
          } else {
            callback(res.data)
          }
        }
      })
    },
    findValueByName(name, values, gfs, vgfs) {
      if (values) {
        for (let value of values) {
          let items = value.items || []
          for (let item of items) {
            if (item.name === name) {
              return item.value
            }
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
    },
    replaceDyVars(dots, value) {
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
                v = dots[a]
                v = v[vs[1]]
              }
            } catch (e) {}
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
    },
    replaceUrlVars(value) {
      try {
        let vars = this.buildUrlParams() || []
        let gfs = this.buildgfsbeans() || []
        let vgfs = this.buildvgfsbeans() || []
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
                  this.findValueByName(varName, vars, gfs, vgfs) || ''
                )
              }
            } else {
              value = value.replace(
                sysPre + varName + sysPost,
                this.findValueByName(varName, vars, gfs, vgfs) || ''
              )
            }
            fIndex = value.indexOf(sysPre)
          } else {
            let v = ''
            if (tem[1] === 'now()' || tem[1] === 'nowtime()') {
              v = new Date().getTime()
            } else {
              v = this.findValueByName(tem[1], vars, gfs, vgfs)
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
    },
    mapToParamStr(map) {
      let res = ''
      for (let item in map) {
        if (!res) {
          res = item + '=' + map[item]
        } else {
          res = res + '&' + item + '=' + map[item]
        }
      }
      return res
    },
    buildvgfsStr() {
      let res = ''
      let gfs = storage.getItemObj(storage.VGFS) || []
      gfs.forEach((e) => {
        if (!res) {
          res = e.key + '=' + e.value
        } else {
          res = res + '&' + e.key + '=' + e.value
        }
      })

      return res
    },
    buildUrlParamsStr() {
      let tem = this.buildUrlParams()
      tem = tem[0].items
      let res = ''
      tem.forEach((e) => {
        if (!res) {
          res = e.name + '=' + e.value
        } else {
          res = res + '&' + e.name + '=' + e.value
        }
      })
      return res
    },
    buildUrlParams() {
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
        let ps = this.$route.query || {}
        for (let k in ps) {
          let item = { name: k, value: this.$route.query[k] }
          items.push(item)
        }
      } catch (e) {}

      try {
        if (
          this.dataParam &&
          this.dataParam.json &&
          this.dataParam.json.srcparam
        ) {
          for (let k in this.dataJson.srcparam) {
            let item = { name: k, value: this.dataJson.srcparam[k] }
            items.push(item)
          }
        }
      } catch (e) {}

      try {
        if (
          this.dataParam &&
          this.dataParam.json &&
          this.dataParam.json.ds &&
          this.dataParam.json.ds.requestParam
        ) {
          let requestParam =
            JSON.parse(this.dataParam.json.ds.requestParam) || {}
          for (let key in requestParam) {
            let item = { name: key, value: requestParam[key] }
            items.push(item)
          }
        }
      } catch (e) {}

      let po = storage.getItemObj(Storage.CUR_PO)
      if (po && po.ssoToken) {
        let item = { name: 'dcSsoToken', value: po.ssoToken }
        items.push(item)
      }

      let params = { varname: '_', items: items }
      return [params]
    },
    buildgfsbeans() {
      let arr = []
      if (
        this.compName !== 'filterChart' &&
        this.compName !== 'varfilterChart'
      ) {
        let gfs = storage.getItemObj(storage.GFS) || []
        gfs.forEach((e) => {
          arr.push(e.bean)
        })
      }
      return arr
    },
    buildvgfsbeans() {
      let arr = []
      if (
        this.compName !== 'filterChart' &&
        this.compName !== 'varfilterChart'
      ) {
        let gfs = storage.getItemObj(storage.VGFS) || []
        gfs.forEach((e) => {
          arr.push(e)
        })
      }
      return arr
    },
    urlParam(key) {
      let v = getUrlParam(key)
      if (!v) {
        let q = this.$route.query
        if (q) {
          v = q[key]
        }
      }
      return v
    },
    async autoResizeMixinInit() {
      const { initWH, getDebounceInitWHFun, bindDomResizeCallback } = this
      await initWH(true)
      getDebounceInitWHFun()
      bindDomResizeCallback()
    },
    initWH(resize = true) {
      const { $nextTick, $refs, ref, onResize } = this
      return new Promise((resolve) => {
        $nextTick((e) => {
          const dom = (this.dom = $refs[ref])

          if (dom) {
            let w = dom.clientWidth
            if (w === undefined || w === null || isNaN(w)) {
              w = 0
            }
            let h = dom.clientHeight
            if (h === undefined || h === null || isNaN(h)) {
              h = 0
            }
            if (this.width === w && this.height === h) {
              return
            }
            this.width = w
            this.height = h
            if (typeof onResize === 'function' && resize) {
              onResize()
            }
          }
          resolve()
        })
      })
    },
    getDebounceInitWHFun() {
      const { initWH } = this
      this.debounceInitWHFun = debounce(100, initWH)
    },
    bindDomResizeCallback() {
      const { dom, debounceInitWHFun } = this
      this.domObserver = observerDomResize(dom, debounceInitWHFun)
      window.addEventListener('resize', debounceInitWHFun)
    },
    unbindDomResizeCallback() {
      let { domObserver, debounceInitWHFun } = this
      if (domObserver) {
        domObserver.disconnect()
        domObserver.takeRecords()
      }
      domObserver = null

      window.removeEventListener('resize', () => {
        debounceInitWHFun()
      })
    },
    ftl(srcdata, data, content) {
      return dataService._ftl({
        params: this.buildUrlParams(),
        gfs: this.buildgfsbeans(),
        content: content,
        vgfs: this.buildvgfsbeans(),
        data: data,
        srcdata: srcdata,
      })
    },
    printData(option) {
      if (option) {
        printJS(option)
      }
    },
  },
  mounted() {
    this.tweenAni()
    this.autoResizeMixinInit()
    this.$emit('loadelement')
  },
  beforeDestroy() {
    const { unbindDomResizeCallback } = this

    unbindDomResizeCallback()
  },
}

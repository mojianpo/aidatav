<template>
  <div class="dbchart" :theme="currentThemeId" :compId="d" ref="dbchart">
    <chart-run-widget
      :dataJson="dataJson"
      v-if="compType === 0"
      :key="keykey"
      ref="runchart"
    />
    <drag-grid-layout
      :chartLayout="dataJsons"
      v-else
      :key="keykey1"
      :getDashboardList="getDashboardList"
      :jsfragment="jsfragment"
      :drag="false"
      :controlToolBar="true"
    >
    </drag-grid-layout>
    <span style="display: none">
      <watermarker ref="watermarker" :setting="water"></watermarker>
    </span>
  </div>
</template>

<script>
import service from '@/api/data.js'
import DragGridLayout from '@/components/GridLayout/DragGridLayout'
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'
import {
  getUrlParam,
  formatBg,
  autoplayAnimate,
  domAutoScroll,
  scrollIntoElement,
  imageLoad,
  json2Formdata,
} from '@/utils/index'
import Watermarker from '@/components/Watermarker/index.vue'
import { _printSnapshot } from '@/api/snapshot.js'
import domtoimage from 'dom-to-image'
import $ from 'jquery'
import bus from '@/utils/bus.js'
import storage from '@/utils/storage'
import store from '@/store'
import { exportXls } from '@/utils/exportXls.js'
import { Loading } from 'element-ui'
import JsPDF from 'jspdf'
import { InteractWs } from '@/utils/interactWs.js'
import printJS from 'print-js'
import { exportOfd } from '@/views/components/sharemore/expdata.js'
import drawMixin from '@/mixin/drawMixin'
import { cloneDeep } from 'lodash'
import { _getToken, _getOauthConfig } from '@/api/config'
import { DcStJs } from '@/utils/DcStJs.js'

export default {
  name: 'dbpage',
  data() {
    return {
      t: '',
      d: '',
      data: {},
      dataJsons: [],
      water: {},
      currentThemeId: 'white',
      allDatas: [],
      compType: 1,
      dataJson: {},
      jsfragment: '{}',
      keykey: 1,
      keykey1: 1,
      dcStJs: null,
      dcStData: {},
    }
  },
  mixins: [drawMixin],
  computed: {},
  created() {
    storage.removeItem(storage.VGFS)
    storage.removeItem(storage.GFS)
    let self = this
    bus.$on('printData', (data) => {
      let id = ''
      if (data && data.domId) {
        id = data.domId
      }
      self.printData(id)
    })
    bus.$on('exportAllData', (data) => {
      self.exportAllData(data)
    })
    bus.$on('exportPDF', (data) => {
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch (e) {
          // console.log(e)
        }
      }
      if (!data) {
        return -1
      }
      this.exportPdf(data.fullPage, data.filename, data.type)
    })
    bus.$on('exportIMAGE', (data) => {
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch (e) {
          // console.log(e)
        }
      }
      if (!data) {
        return -1
      }
      self.exportIMAGE(data.fullPage, data.filename)
    })
    bus.$on('heartbeatResponseEvent', (data) => {
      if (data.dashboardId === self.d) {
        self.allDatas.push(data)
      }
    })
    window.addEventListener(
      'message',
      function (event) {
        let data = event.data
        if (data && typeof data === 'string') {
          try {
            data = JSON.parse(data)
          } catch (e) {
            return -1
          }
        }
        if (!data) {
          return -1
        }
        if (data.emitKey === 'exportPDF') {
          self.exportPdf(data.fullPage, data.filename, data.type)
        } else if (data.emitKey === 'exportIMAGE') {
          self.exportIMAGE(data.fullPage, data.filename)
        } else if (data.emitKey === 'exportDATA') {
          self.exportAllData()
        } else if (data.emitKey === 'printDATA') {
          let id = ''
          if (data && data.domId) {
            id = data.domId
          }
          self.printData(id)
        } else if (data.emitKey) {
          data.dashboardId = self.d || ''
          bus.$emit('interactionClickEvent', data)
        }
      },
      false
    )

    let wsopen = getUrlParam('wsopen')
    if (wsopen) {
      window.g.$interactWs = new InteractWs(function (data) {
        self.callbackWs(data)
      })
    }
    if (this.dcStJs) {
      this.dcStJs.close()
    }
    this.dcStJs = new DcStJs(storage.getItem(storage.CLIENTID))
  },
  mounted() {
    this.refreshPage()
  },
  unmounted() {},
  beforeDestroy() {
    let tt = document
    if (this.$refs.dbchart) {
      tt = this.$refs.dbchart
    }
    let arr = tt.querySelectorAll('div[compId]')
    if (arr) {
      for (let a of arr) {
        a.setAttribute('style', 'background-image:none;')
      }
    }
    if (window.g.$interactWs) {
      window.g.$interactWs.close()
      window.g.$interactWs = null
    }
    document.body.removeAttribute('theme')
    $(document.body).removeClass('dcgray')
    if (this.dcStJs) {
      this.dcStJs.close()
    }
  },
  methods: {
    reportStData() {
      let curPo = storage.getItemObj(storage.CUR_PO) || {}
      let t = this.t
      if (!t) {
        t = getUrlParam('t') || ''
      }
      this.dcStData = {
        path: this.$route.path + '?t=' + t + '&d=' + this.d,
        userid: curPo.id,
        username: curPo.username,
        pageType: 'dvi',
        compType: 1,
        t: t,
        d: this.d,
        title: document.title,
        starttimestamp: new Date().getTime(),
        clientId: storage.getItem(storage.CLIENTID),
      }

      this.dcStJs.report(this.dcStData)
    },
    refreshPage(dd, vgfs) {
      this.keykey1++
      this.keykey++
      let self = this
      storage.setItem(storage.GFS, '')
      storage.setItem(storage.VGFS, '')
      if (vgfs && vgfs.length > 0) {
        let temvgfs = storage.getItemObj(storage.VGFS) || []
        for (let v of vgfs) {
          temvgfs.push(v)
        }
        storage.setItem(storage.VGFS, temvgfs)
      }

      let interval = parseInt(
        this.$route.query.interval || getUrlParam('interval') || 5
      )
      if (isNaN(interval)) {
        interval = 5
      }
      this.initW()
      this.d = dd || this.$route.query.d
      this.t = this.$route.query.t
      this.getDbData({ tenantId: this.t, id: this.d })
      this.$nextTick(() => {
        if (this.$refs.watermarker) {
          this.$refs.watermarker.elChanged(this.$refs.dbchart)
        }
      })

      window.printSnapshot = () => {
        return this.printSnapshot()
      }
      window.interactEvent = function (data) {
        if (data && typeof data === 'string') {
          try {
            data = JSON.parse(data)
          } catch (e) {
            return -1
          }
        }
        if (!data) {
          return -1
        }
        if (data.emitKey === 'exportPDF') {
          self.exportPdf(data.fullPage, data.filename, data.type)
        } else if (data.emitKey === 'exportIMAGE') {
          self.exportIMAGE(data.fullPage, data.filename)
        } else if (data.emitKey === 'exportDATA') {
          self.exportAllData()
        } else if (data.emitKey === 'printDATA') {
          let id = ''
          if (data && data.domId) {
            id = data.domId
          }
          self.printData(id)
        } else if (data.emitKey) {
          data.dashboardId = self.d || ''
          bus.$emit('interactionClickEvent', data)
        }
      }

      this.autoScroll =
        this.$route.query.autoScroll || getUrlParam('autoScroll')
      this.autoScrollStep =
        this.$route.query.autoScrollStep || getUrlParam('autoScrollStep')

      if (this.autoScroll) {
        setTimeout(() => {
          let dom = document.body.querySelector('div[compId]')
          domAutoScroll(dom, this.autoScrollStep)
        }, 5000)
      }
      scrollIntoElement(
        this.$route.query.anchorPoint || getUrlParam('anchorPoint')
      )
      this.reportStData()
    },
    initW() {
      let baseWidth = 0
      if (this.$route.query.baseWidth) {
        baseWidth = parseInt(this.$route.query.baseWidth)
      } else {
        baseWidth = parseInt(getUrlParam('baseWidth'))
      }
      this.setW(baseWidth)
    },
    setW(baseWidth) {
      if (isNaN(baseWidth) || baseWidth < 1) {
        return
      }
      const appRef = this.$refs.dbchart
      if (!appRef) {
        return
      }
      $(appRef).css('max-width', baseWidth + 'px')
      $(appRef).css('margin', '0 auto')
    },
    printData(id) {
      id = id || 'dgl'
      let option = {
        printable: 'dgl',
        type: 'html',
        ignoreElements: ['drag_tools_warp'],
        documentTitle: '　 　',
        style: '',
        scanStyles: false,
        header: '',
      }
      printJS(option)
    },
    callbackWs(data) {
      let param = {
        forcerefresh: true,
        dashboardId: this.d,
        emitKey: 'callbackWs',
        data: data,
      }
      bus.$emit('interactionClickEvent', param)
    },
    exportIMAGE(fullPage, filename) {
      let loadingInstance = null

      const options = {
        target: document.body,
        text: '',
        lock: true,
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        loadingInstance.close()
      }
      showLoading()
      let obj = this.$refs.dbchart
      if (obj === null || obj === undefined) {
        return
      }
      let storyobj = obj.querySelector('.storypageprivew')
      let reportobj = obj.querySelector('.reportpageprivew')

      if (storyobj) {
        obj = storyobj
      }

      if (reportobj) {
        obj = reportobj
      }
      let object = obj
      let contentHeight = object.scrollHeight || object.offsetHeight
      imageLoad(object)
      domtoimage
        .toPng(object, {
          style: { overflow: 'hidden' },
          height: contentHeight,
          filter: null,
          background: null,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          let saveLink = document.createElement('a')
          saveLink.setAttribute('class', 'hide')
          saveLink.setAttribute('download', 'xxx')
          saveLink.href = pageData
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
          closeLoading()
        })
    },
    delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms))
    },
    async exportPdf(fullPage, filename, type) {
      let obj = this.$refs.dbchart
      if (obj === null || obj === undefined) {
        return
      }
      let loadingInstance = null
      const virlist = $('.vue-virtualized-list__scroll')
      if (virlist && virlist.length > 0) {
        virlist.each((i, e) => {
          e.scrollTo(0, 0)
        })
        await this.delay(1000)
      }

      const options = {
        target: document.body,
        text: '',
        lock: true,
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        loadingInstance.close()
      }
      showLoading()
      let storyobj = obj.querySelector('.storypageprivew')
      let reportobj = obj.querySelector('.reportpageprivew')

      if (storyobj) {
        obj = storyobj
      }

      if (reportobj) {
        obj = reportobj
      }
      let object = obj
      let contentHeight = object.scrollHeight || object.offsetHeight
      let contentWidth = object.offsetWidth
      imageLoad(object)
      domtoimage
        .toPng(object, {
          style: { overflow: 'hidden' },
          height: contentHeight,
          filter: null,
          background: null,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          var pageHeight = (contentWidth / 592.28) * 841.89

          var leftHeight = contentHeight

          var position = 0

          var imgWidth = 595.28
          var imgHeight = (592.28 / contentWidth) * contentHeight
          var doc = null
          if (!fullPage) {
            doc = new JsPDF('', 'pt', 'a4')
            if (leftHeight < pageHeight) {
              doc.setFillColor('#fff')
              doc.rect(0, 0, imgWidth, imgHeight + 841, 'F')
              doc.addImage(
                pageData,
                'JPEG',
                0,
                0,
                imgWidth,
                imgHeight,
                '',
                'FAST'
              )
            } else {
              while (leftHeight > 0) {
                doc.setFillColor('#fff')
                doc.rect(0, 0, imgWidth, imgHeight + 841, 'F')
                doc.addImage(
                  pageData,
                  'JPEG',
                  0,
                  position,
                  imgWidth,
                  imgHeight,
                  '',
                  'FAST'
                )
                leftHeight -= pageHeight
                position -= 841.89

                if (leftHeight > 0) {
                  doc.addPage()
                }
              }
            }
          } else {
            doc = new JsPDF('', 'pt', [imgWidth, imgHeight])
            doc.setFillColor('#fff')
            doc.rect(0, 0, imgWidth, imgHeight + 841, 'F')
            doc.addImage(
              pageData,
              'JPEG',
              0,
              0,
              imgWidth,
              imgHeight,
              '',
              'FAST'
            )
          }

          closeLoading()
          if (!filename) {
            filename = window.document.title + new Date().getTime()
          }
          if (!filename.endsWith('.pdf')) {
            filename += '.pdf'
          }
          if (type) {
            let base64 = doc.output('datauristring')
            let data = { name: filename, base64: base64 }
            exportOfd(data)
          } else {
            doc.save(filename)
          }
          doc = null
        })
        .catch((e) => {
          // console.log(e)
          closeLoading()
        })
    },
    exportAllData(data) {
      let loadingInstance = null

      const options = {
        target: document.body,
        text: '',
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        loadingInstance.close()
      }
      showLoading()

      let self = this
      self.allDatas = []
      bus.$emit('heartbeatEvent', { dashboardId: self.d })

      setTimeout(() => {
        // 10s 执行
        closeLoading()
        self._exportAllData(data)
      }, 5000)
    },
    /**
     * @param pageData 页面对导出报表的参数控制
     * @param fileTitle 报表名称
     * @param excludes 报表中需要屏蔽的字段名称，可为数字，字符串，数组
     */
    _exportAllData(pageData) {
      let result = []
      if (this.allDatas && this.allDatas.length > 0) {
        for (let item of this.allDatas) {
          let dataParam = item.dataParam || {}
          let title = item.title || ''
          let data = dataParam.data
          if (data && data.length > 0) {
            let one = data[0]
            if (!one || typeof one !== 'object') {
              // 不是object
              data = dataParam.srcdata
            }
          }
          if (!data || data.length === 0) {
            data = dataParam.srcdata || []
          }
          if (data && data.length > 0) {
            if (pageData.excludes) {
              data = this._exportDataByExculdes(data, pageData.excludes)
            }
            result.push({ title: title, rows: data })
          }
        }
      }
      this.allDatas = []

      if (result.length > 0) {
        // 将多个数据导出
        exportXls(
          result,
          //  window.document.title + new Date().getTime() + '.xlsx'
          pageData.fileTitle
            ? pageData.fileTitle + '.xlsx'
            : window.document.title + new Date().getTime() + '.xlsx'
        )
      }
    },
    _exportDataByExculdes(data, excludes) {
      const dataInit = cloneDeep(data)
      const excludesInit = Array.isArray(excludes) ? excludes : [excludes]
      if (Array.isArray(dataInit)) {
        dataInit.forEach((item) => {
          excludesInit.forEach((elem) => {
            if (item[elem]) delete item[elem]
          })
        })
      }
      if (dataInit instanceof Object) {
        excludesInit.forEach((elem) => {
          if (dataInit[elem]) delete dataInit[elem]
        })
      }
      return dataInit
    },
    printSnapshot() {
      let obj = this.$refs.dbchart
      if (obj === null || obj === undefined) {
        return
      }
      let storyobj = obj.querySelector('.storypageprivew')
      if (storyobj) {
        obj = storyobj
      }

      let object = obj
      let height = object.scrollHeight || object.offsetHeight
      // let width = object.scrollWidth || object.offsetWidth
      imageLoad(object)
      domtoimage
        .toPng(object, {
          style: { overflow: 'hidden' },
          height: height,
          filter: null,
          background: null,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          _printSnapshot({ t: this.t, p: this.p, d: this.d, content: pageData })
        })
        .catch((e) => {
          // console.log(e)
        })
    },
    getDbData(data) {
      service._getDbviewData(data).then((res) => {
        this.data = res.data.item || {}
        this.compType = res.data.compType
        if (this.compType === 0) {
          this.dataJson = JSON.parse(res.data.data.content)
        }
        window.document.title = this.data.title || window.g.vue_app_title
        setTimeout(() => {
          this.water = res.data.water || {}
        }, 1000)
        this.currentThemeId = this.data.themeId || 'white'
        // 在body上增加样式名称，保证挂载在body上的元素样式改动有依据
        document.body.setAttribute('theme', this.currentThemeId)
        if (res.data.item) {
          this.jsfragment = res.data.item.jsfragment
          let curJsfragment = this.jsfragmen
          if (this.jsfragment) {
            if (typeof this.jsfragment === 'string') {
              curJsfragment = JSON.parse(this.jsfragment)
            }
            if (curJsfragment.config && curJsfragment.config.authAble) {
              if (
                storage.getItem(storage.CUR_TOKEN) &&
                storage.getItemObj(storage.CUR_PO) !== null
              ) {
                this.makeComponent()
              } else {
                _getOauthConfig().then((response) => {
                  if (response.data.user && response.data.token) {
                    store.dispatch('updatePo', response.data.user)
                    store.dispatch('updateToken', response.data.token)
                    this.makeComponent()
                  } else {
                    let item = response.data.item
                    let enabled = item.enabled
                    let autoLoginEnabled = item.autoLoginEnabled

                    if (enabled && autoLoginEnabled) {
                      _getToken().then(
                        (res) => {
                          if (res.data && res.data.user) {
                            store.dispatch('updatePo', res.data.user)
                            store.dispatch('updateToken', res.data.token)
                            this.makeComponent()
                          } else {
                            let url = window.g.vue_app_url + '/'
                            if (
                              res.response &&
                              res.response.data &&
                              res.response.data.msg
                            ) {
                              url = res.response.data.msg
                            }
                            location.href = url
                          }
                        },
                        (err) => {
                          if (err.response.data.code === 302) {
                            location.href = err.response.data.msg
                          } else if (err.response.data.code === 888) {
                          } else {
                            location.href = window.g.vue_app_url + '/'
                          }
                        }
                      )
                    } else {
                      let query = json2Formdata(this.$route.query)
                      let sso = 0
                      if (enabled === true && autoLoginEnabled === false) {
                        sso = 1
                      }
                      let nowurl =
                        '/login?sso=' + sso + '&redirect=' + this.$route.path
                      if (query && query !== '') {
                        nowurl = nowurl + '&' + query
                      }
                      this.$router.push({ path: nowurl }) // 否则全部重定向到登录页
                    }
                  }
                })
              }
            } else {
              this.makeComponent()
            }
          } else {
            this.makeComponent()
          }
        } else {
          this.makeComponent()
        }
      })
    },
    makeComponent() {
      if (this.data && this.data.content) {
        let chartLayout = JSON.parse(this.data.content)
        if (chartLayout && chartLayout.length > 0) {
          chartLayout.forEach((item) => {
            item.h = item.gridPos.h
            item.w = item.gridPos.w
            item.x = item.gridPos.x
            item.y = item.gridPos.y
          })
          chartLayout.forEach((item, index) => {
            if (item.content) {
              item.content = JSON.parse(item.content)
              item.i = index
            }
            item.jsfragment = this.data.jsfragment
          })
        }
        this.dataJsons = chartLayout || []
        this.refreshBg(this.data.jsfragment)
      }
      this.data = null
    },
    refreshBg(jsfragment) {
      setTimeout(() => {
        if (window.parent && window.parent.postMessage) {
          let message = JSON.stringify({ app: 'datacool', page: 'dbpage' })
          window.parent.postMessage(message, '*')
        }
        if (jsfragment) {
          if (typeof jsfragment === 'string') {
            jsfragment = JSON.parse(jsfragment)
          }
          if (jsfragment) {
            let bg = jsfragment['bg']
            if (bg) {
              bg = formatBg(bg)
              // if (bg.indexOf('http:') === 0) {
              //   bg = urlImageToBase64(bg)
              // }
              $('div[compId]').css('background-image', 'url(' + bg + ')')
              $('div.page').css('background-image', 'url(' + bg + ')')
            } else {
              $('div.page').css('background-image', '')
              $('div[compId]').css('background-image', '')
            }
            let bgColor = ''
            let videoUrl = ''
            let bgVideoUrl = ''
            let iframeUrl = ''
            let dyGray = false
            if (jsfragment.config) {
              bgColor = jsfragment.config.bgColor || ''
              videoUrl = jsfragment.config.videoUrl || ''
              bgVideoUrl = jsfragment.config.bgVideoUrl || ''
              iframeUrl = jsfragment.config.iframeUrl || ''
              dyGray = jsfragment.config.dyGray || false
            }
            if (bgColor) {
              $('div[compId]').css('background-color', bgColor)
            }
            if (bgVideoUrl) {
              bgVideoUrl = formatBg(bgVideoUrl)
              $('.dashboard_video_obj').attr('src', bgVideoUrl)
              $('.dashboard_video_obj').css('display', '')
            } else {
              $('.dashboard_video_obj').attr('src', '')
              $('.dashboard_video_obj').css('display', 'none')
            }
            if (iframeUrl) {
              iframeUrl = formatBg(iframeUrl)
              $('.dashboard_iframe_obj').css('display', '')
              $('.dashboard_iframe_obj').attr('src', iframeUrl)
            } else {
              $('.dashboard_iframe_obj').attr('src', '')
              $('.dashboard_iframe_obj').css('display', 'none')
            }
            if (dyGray) {
              $(document.body).addClass('dcgray')
            } else {
              $(document.body).removeClass('dcgray')
            }

            autoplayAnimate(videoUrl)
          }
        }
      }, 10)
    },
    getDashboardList() {},
  },
  components: {
    ChartRunWidget,
    DragGridLayout,
    Watermarker,
  },
}
</script>
<style lang="scss" scoped>
*::-webkit-scrollbar {
  display: none;
}
::v-deep *::-webkit-scrollbar {
  display: none;
}
::v-deep .el-table {
  ::v-deep .el-table__body-wrapper::-webkit-scrollbar {
    display: inline-block;
    width: 6px; /**/
    height: 6px;
  }
  /* +*/
  ::v-deep .el-table__body-wrapper::-webkit-scrollbar-track {
    border-radius: 3px; /**/
    background-color: #eaeeef; /**/
  }
  /* +*/
  ::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb {
    border-radius: 3px; /**/
    background-color: #b0c0c5; /**/
  }
}
.dbchart {
  height: 100%;
  overflow: auto;
  margin: 0 auto;
  .commandinput {
    width: 60%;
    ::v-deep .el-input__inner {
      text-transform: uppercase;
    }
  }
}
::v-deep .el-dialog__body {
  padding: 0 16px;
}
</style>

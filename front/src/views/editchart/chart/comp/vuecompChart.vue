<template>
  <div class="vuecomp-chart"
       :ref="ref">
    <iframe v-if="mode === 'preview'"
            :src="iframeurl"
            ref="iframe"
            frameborder="0"
            allowTransparency="true"
            style="background-color:transparent;width: 100%; height: 100%;"
            width="100%"
            height="100%"></iframe>
    <el-input v-if="mode === 'edit'"
              type="textarea"
              class="textarea"
              @input="changed"
              v-focus
              v-model="code"> </el-input>

  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import bus from '@/utils/bus'
import * as XLSX from 'xlsx'
// import Vue from 'vue'

export default {
  name: 'vuecompChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function() {
        return 'preview'
      }
    }
  },
  data() {
    return {
      firstRefresh: false,
      downLoadTime: '',
      oldRefreshTime: '',
      iframeurl: '',
      ref: 'vuecompElement',
      code: '',
      dataParam: {}
    }
  },
  computed: {},
  watch: {},
  components: {},
  created() {
    // 自定义组件宿主页由部署方放在站点根的 webpage/vue/index.html
    this.iframeurl =
      'webpage/vue/index.html?a=' + new Date().getTime()
  },
  mounted() {
    window.addEventListener('resize', this.resizeWin, false)
    window.addEventListener('message', this.message, false)
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.vuecompElement) {
      this.$refs.vuecompElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
    window.removeEventListener('message', this.message, false)
  },
  methods: {
    async message(event) {
      let self = this
      let data = event.data
      if (data && typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch (e) {
          return -1
        }
      }
      if (data.uniqueId) {
        // 导出表格，判断是当前组件的监听事件
        if (data.uniqueId === self.dataParam.dataJson.id) {
          if (
            data.isDownLoad &&
            data.data &&
            data.filename &&
            data.downLoadTime !== self.downLoadTime
          ) {
            if (!self.downLoadTime) {
              self.downLoadTime = data.downLoadTime
              self.dowItem(data.data, data.filename)
            } else {
              self.downLoadTime = data.downLoadTime
              self.dowItem(data.data, data.filename)
            }
            return
          }
        }
      }
      // 改变参数再全局广播
      if (
        data.isRefreshAll &&
        data.refreshTime &&
        data.refreshTime !== self.oldRefreshTime
      ) {
        self.addVGFSData(data.key, data.key, data.value)
        self.addVGFSData('leftTableIndex', 'leftTableIndex', -1)
        self.addVGFSData('rightTableIndex', 'rightTableIndex', -1)
        self.oldRefreshTime = JSON.parse(JSON.stringify(data.refreshTime))
        self.busBroadcast()
        return
      }
      // 改变org参数再全局广播
      if (data.setOrg && data.refreshTime !== self.oldRefreshTime) {
        self.addVGFSData(data.key, data.key, data.value || '')
        self.oldRefreshTime = JSON.parse(JSON.stringify(data.refreshTime))
        self.busBroadcast({ ignoreself: true, forcerefresh: true })
        return
      }
      // 首次刷新
      if (data.firstRefresh && !self.firstRefresh) {
        self.addVGFSData('leftTableIndex', 'leftTableIndex', -1)
        self.addVGFSData('rightTableIndex', 'rightTableIndex', -1)
        self.firstRefresh = true
        self.busBroadcast()
      }
      if (!data) {
        return -1
      }

      // todo
      let method = data.method
      let param = data.param || {}
      if (data.msgType === 'vueComp') {
        // method 'interactionClickEvent'
        // param  { data: data, emitKey: emitKey }
        bus.$emit(method, param)
        // this[method](param)
        return
      }
      if (method) {
        let js = 'return self.' + method + '(param);'
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('self', 'param', js)
          let v = await func(self, param)
          data.result = v
          if (this.$refs.iframe && this.$refs.iframe.contentWindow) {
            let message = JSON.stringify(data)
            this.$refs.iframe.contentWindow.postMessage(message, '*')
          }
        } catch (e) {}
      }
    },
    dowItem: function(json, filename) {
      let keyMap = []
      let type = 'xlsx'
      for (let row of json) {
        for (let k in row) {
          if (keyMap.indexOf(k) === -1) {
            keyMap.push(k)
          }
        }
      }
      let tmpdata = []
      json
        .map((v, i) =>
          keyMap.map((k, j) =>
            Object.assign(
              {},
              {
                v: v[k] === null || v[k] === undefined ? '' : v[k],
                position:
                  (j > 25 ? this.getCharCol(j) : String.fromCharCode(65 + j)) +
                  (i + 1)
              }
            )
          )
        )
        .reduce((prev, next) => prev.concat(next))
        .forEach(function(v) {
          tmpdata[v.position] = {
            v: v.v
          }
        })
      let outputPos = Object.keys(tmpdata) // 设置区域,比如表格从A1到D10

      let tmpWB = {
        SheetNames: ['mySheet'], // 保存的表标题
        Sheets: {
          mySheet: Object.assign(
            {},
            tmpdata, // 内容
            {
              '!ref': outputPos[0] + ':' + outputPos[outputPos.length - 1] // 设置填充区域
            }
          )
        }
      }
      let tmpDown = new Blob(
        [
          this.s2ab(
            XLSX.write(
              tmpWB,
              {
                bookType: type === undefined ? 'xlsx' : type,
                bookSST: false,
                type: 'binary'
              } // 这里的数据是用来定义导出的格式类型
            )
          )
        ],
        {
          type: ''
        }
      )
      var dataUrl = URL.createObjectURL(tmpDown)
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
      setTimeout(function() {
        URL.revokeObjectURL(dataUrl)
      }, 100)
    },
    s2ab: function(s) {
      // 字符串转字符流
      var buf = new ArrayBuffer(s.length)
      var view = new Uint8Array(buf)
      for (var i = 0; i !== s.length; ++i) {
        view[i] = s.charCodeAt(i) & 0xff
      }
      return buf
    },
    getCharCol: function(n) {
      // 将指定的自然数转换为26进制表示。映射关系：[0-25] -> [A-Z]。
      let s = ''
      let m = 0
      while (n > 0) {
        m = (n % 26) + 1
        s = String.fromCharCode(m + 64) + s
        n = (n - m) / 26
      }
      return s
    },
    iframeInitOk(param) {
      if (this.$refs.iframe && this.$refs.iframe.contentWindow) {
        let message = JSON.stringify(this.dataParam)
        this.$refs.iframe.contentWindow.postMessage(message, '*')
      }
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    changed() {
      this.emitExtra()
    },
    emitExtra() {
      let extra = { code: this.code }
      bus.$emit('dataJson', { extra: extra })
    },
    disposeDom() {
      this.resizeListener = null
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        let extra = null
        if (this.dataParam.dataJson && this.dataParam.dataJson.extra) {
          extra = this.dataParam.dataJson.extra
        }
        if (extra) {
          if (typeof extra === 'string') {
            if (extra.length === 0) {
              extra = '{}'
            }
            extra = JSON.parse(extra)
          }
          this.code = extra.code
        }
        if (this.code === null || this.code === undefined) {
          /* eslint-disable */
          this.code = `<template>
        <div class="hello" @click="clickme()">
        <p>{{who}} <\/p>
        <p>{{data.srcdata}}<\/p>
   <\/div>
<\/template>
<script>
module.exports = {
    props: {
     data: Object
    },
    computed: {
    },
    data: function() {
        return {
            who: 'datacool vue panel'
        }
    },
    mounted(){
    },
    methods: {
      clickme: function(){
          console.log('clickme......')
     }
  }
}
<\/script>

<style>
.hello {
  background-color: #ffe;
}
<\/style>`
          this.emitExtra()
        }
      }
      let runchart = this.getRunChart()
      if (runchart) {
        this.dataParam['params'] = runchart.buildUrlParams()
        this.dataParam['gfs'] = runchart.buildgfsbeans()
        this.dataParam['vgfs'] = runchart.buildvgfsbeans()
      }

      if (this.$refs.iframe && this.$refs.iframe.contentWindow) {
        let message = JSON.stringify(this.dataParam)
        this.$refs.iframe.contentWindow.postMessage(message, '*')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.vuecomp-chart {
  width: 100%;
  height: 100%;
  z-index: 1;
  .textarea {
    padding: 5px;
    height: 100% !important;
    width: 100%;
    font-size: 20px;
    font-weight: bold;
    background-color: transparent !important;
    border: none !important;
    ::v-deep .el-textarea__inner {
      background-color: transparent !important;
      border: none !important;
      height: 100% !important;
      color: inherit;
    }
  }
}
</style>

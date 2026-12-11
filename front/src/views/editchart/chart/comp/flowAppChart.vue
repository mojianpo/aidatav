<template>
  <div class="flowApp-chart" :ref="ref">
    <iframe
      :key="iframeKey"
      :src="pageData.url"
      ref="iframeRef"
      frameborder="0"
      allowTransparency="true"
      style="
        background-color: transparent;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
      "
      width="100%"
      height="100%"
    />
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import service from '@/api/data'
// import { numberGolbalFormat, isMob, formatBg, urlImageToBase64 } from '@/utils/index.js'
/*eslint-disable*/
export default {
  name: 'flowAppChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      dataParam: {},
      ref: 'flowAppElement',
      mergedConfig: {},
      pageData: { url: '', t: '' },
      iframeKey: new Date().getTime(),
    }
  },
  computed: {},
  beforeDestroy() {
    this.dataParam = {}
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created() {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted() {},
  methods: {
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart(dataParam) {
      const { mergeConfig } = this
      this.dataParam = dataParam
      mergeConfig()
    },
    mergeConfig() {
      if (this.dataParam) {
        const { config } = this.dataParam
        if (config) {
          this.mergedConfig = config
          this.setUrl()
        }
      }
    },
    buildUrlParams() {
      let urlparam = ''
      try {
        let url = window.location.search.substring(1)
        let vars = url.split('&')
        for (let i = 0; i < vars.length; i++) {
          let pars = vars[i].split('=')
          if (pars.length === 2) {
            let tmp = `${pars[0]}=${encodeURIComponent(pars[1])}`
            if (!urlparam) {
              urlparam = tmp
            } else {
              urlparam += `&${tmp}`
            }
          }
        }
      } catch (e) {
        //
      }

      let ps = this.$route.query || {}
      for (let k in ps) {
        let kv = ps[k]
        let tmp = `${k}=${encodeURIComponent(kv)}`
        if (!urlparam) {
          urlparam = tmp
        } else {
          urlparam += `&${tmp}`
        }
      }
      return urlparam
    },

    async getConvertJson(json, srcdata) {
      const data = {
        content: json,
        obj: JSON.stringify(srcdata),
      }
      const res = await service._dataConvert(data)
      if (res.status === 200) {
        return res.data
      }
    },
    async setUrl() {
      this.pageData.t = ''
      if (this.mergedConfig) {
        const renderer = this.mergedConfig.renderer
        let flowJson = this.mergedConfig.flowJson
        flowJson = flowJson.replace(/\r\n/g, '')
        flowJson = flowJson.replace(/\\"/g, "'")
        const data = this.dataParam.srcdata || []
        const finalJson = JSON.stringify(
          await this.getConvertJson(flowJson, data)
        )
        let url = `${
          window.g.flow_url
        }/index.html?wm=false#/preview/?renderer=${renderer}&dataJson=${encodeURIComponent(
          finalJson
        )}`
        if (renderer && flowJson) {
          this.pageData.url = `${url}`
        } else {
          this.pageData.url = ''
        }
        this.iframeKey = new Date().getTime() + ''
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.flowApp-chart {
  width: 100%;
  height: 100%;
}
</style>

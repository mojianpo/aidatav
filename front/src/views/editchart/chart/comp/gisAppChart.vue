<template>
  <div class="gisApp-chart" ref="gisAppElement">
     <iframe
      :src="pageData.url"
      ref="iframeRef"
      frameborder="0"
      allowTransparency="true"
      style="background-color: transparent; width: 100%; height: 100%; padding: 0; margin: 0"
      width="100%"
      height="100%"
    />
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
// import { numberGolbalFormat, isMob, formatBg, urlImageToBase64 } from '@/utils/index.js'

export default {
  name: 'gisAppChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      dataParam: {},
      ref: 'gisAppElement',
      mergedConfig: {},
      pageData: { url: '', t: '' }
    }
  },
  computed: {},
  beforeDestroy () {
    this.dataParam = {}
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {},
  methods: {
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      const { mergeConfig } = this
      this.dataParam = dataParam
      mergeConfig()
    },
    mergeConfig () {
      if (this.dataParam) {
        const { config } = this.dataParam
        if (config) {
          this.mergedConfig = config
          this.setUrl()
        }
      }
    },
    buildUrlParams () {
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
    setUrl () {
      this.pageData.t = ''
      if (this.mergedConfig && this.mergedConfig.gisInfo) {
        const { gisId, urlparamAble } = this.mergedConfig.gisInfo
        let url = `${window.g.gis_url}/index.html?wm=false&t=${this.pageData.t}&a=${new Date().getTime()}#/preview/${gisId}`
        if (urlparamAble) {
          let params = this.buildUrlParams()
          if (params) {
            url = `${url}?${params}`
          }
        }
        if (gisId !== '') {
          this.pageData.url = url
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.gisApp-chart{
  width:100%;
  height:100%
}
</style>

<!--test.vue-->
<template>
  <div class="qk-svg">
    <div ref="chartRef" :style="borderStyle" v-if="svgdata()" v-html="svgHtml" />
    <img v-else :style="pageData" :src="pageData.src" />
  </div>
</template>

<script>
import { formatBg } from '@/utils/index'
import { formatDate } from '@/utils/commonDate'
export default {
  name: 'QkSvg', // 这个名字很重要，它就是未来的标签名<qk-text></qk-text>
  props: {
    svgSrc: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      pageData: {
        url: '',
        src: 'data:image/png;base64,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',
        width: '100%',
        height: '100%',
        'object-fit': 'fill'
      },
      borderStyle: {
        width: '100%',
        height: '100%',
        animation: ''
      },
      svgHtml: ''
    }
  },
  computed: {
    imageSrc1 () {
      return formatBg(this.svgSrc)
    }
  },
  mounted () {
    this.setData()
  },
  watch: {
    svgSrc () {
      this.setData()
    }
  },
  methods: {
    svgdata () {
      if (!this.svgSrc || this.svgSrc === '<svg width="" height=""></svg>') {
        return false
      } else {
        return true
      }
    },
    setData () {
      let svg = this.svgSrc || ''
      let map = this.buildParams()
      svg = this.replaceVars(map, svg)
      if (svg.indexOf('<svg') >= 0) {
        this.svgHtml = svg
      } else {
        let bg = formatBg(svg)
        this.borderStyle['background-size'] = 'auto 100%'
        this.borderStyle['background-repeat'] = 'no-repeat'
        this.borderStyle['background-position'] = 'center center'
        this.borderStyle['background-position'] = 'center center'
        if (bg.startsWith('linear')) {
          this.borderStyle['background-image'] = `${bg}`
        } else {
          this.borderStyle['background-image'] = `url(${bg}) `
        }

        this.svgHtml = ''
      }
    },
    buildParams () {
      let urlparam = {}
      try {
        let url = window.location.search.substring(1)
        let vars = url.split('&')
        for (let i = 0; i < vars.length; i++) {
          let pars = vars[i].split('=')
          if (pars.length === 2) {
            urlparam[pars[0]] = pars[1]
          }
        }
      } catch (e) {
        // message.error(e as any)
      }

      let ps = this.$route.query || {}
      for (let k in ps) {
        let kv = ps[k]
        urlparam[k] = kv
      }
      return urlparam
    },
    replaceVars (map, value) {
      if (!map) {
        map = {}
      }
      try {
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
          const tem = varName.split('=')
          if (tem.length < 2) {
            if (varName.startsWith('window.')) {
              if (varName === 'window.location.href') {
                value = value.replace(sysPre + varName + sysPost, window.location.href || '')
              } else if (varName === 'window.document.title') {
                value = value.replace(sysPre + varName + sysPost, document.title || '')
              } else if (varName === 'window.g.extra') {
                const v = window.g.extra[varName.substring(15)]
                value = value.replace(sysPre + varName + sysPost, v || '')
              } else {
                value = value.replace(sysPre + varName + sysPost, map[varName] || '')
              }
            } else {
              value = value.replace(sysPre + varName + sysPost, map[varName] || '')
            }
            fIndex = value.indexOf(sysPre)
          } else {
            if (tem[1] === 'now()' || tem[1] === 'nowtime()') {
              value = value.replace(sysPre + varName + sysPost, formatDate(new Date().getTime(), tem[0]) || '')
            } else {
              value = value.replace(sysPre + varName + sysPost, formatDate(tem[1], tem[0]) || '')
            }
            fIndex = value.indexOf(sysPre)
          }
        }
        return value
      } catch (e) {
        return value
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .qk-svg{
    width: 100%;
    height: 100%;
  }
  img{
    display: block;
    width: 100%;
    height: 100%;
  }
</style>

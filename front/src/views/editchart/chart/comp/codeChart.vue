<template>
  <div class="code-chart"
       ref="codeElement">
    <div v-if="mode === 'preview'"
         class="pre">
      <div class="markdown"
           v-html="compCode"></div>
    </div>
    <div v-if="mode === 'edit'">
      <el-input type="textarea"
                class="textarea"
                @input="changed"
                v-focus
                v-model="code"> </el-input>
    </div>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import bus from '@/utils/bus'
import { markdown } from 'markdown'

export default {
  name: 'codeChart',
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
      code: '',
      dataParam: {}
    }
  },
  computed: {
    compCode () {
      function unescapeHTML (text) {
        return text
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, '\'')
      }
      let content = (this.code || '').trim()

      content = content.replace(/\n+/g, function (ns) {
        if (ns.length === 1) {
          return '  ' + ns
        } else {
          return ns
        }
      })

      let c = unescapeHTML(markdown.toHTML(content))
      return c
    }
  },
  watch: {},
  components: {},
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {},
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.codeElement) {
      this.$refs.codeElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  methods: {
    changed () {
      this.emitExtra()
    },
    emitExtra () {
      let extra = { code: this.code }
      bus.$emit('dataJson', { extra: extra })
    },
    disposeDom () {
      this.resizeListener = null
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        if (this.dataParam.dataJson && this.dataParam.dataJson.extra) {
          let extra = this.dataParam.dataJson.extra
          if (typeof extra === 'string') {
            if (extra.length === 0) {
              extra = '{}'
            }
            extra = JSON.parse(extra)
          }
          this.code = extra.code || ''
        }
        if (this.dataParam.dataJson && this.dataParam.dataJson.attrs) {
          let attrs = this.dataParam.dataJson.attrs || []
          let paramObj = {}
          if (attrs) {
            attrs.forEach(e => {
              if (e.value === '' || e.value === null || e.value === undefined) {
                return
              }
              paramObj[e.key] = e.value
            })
          }

          this.dataParam.paramObj = paramObj
        }
        if (this.dataParam.init) {
          this.dataParam.init()
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.code-chart {
  width: 100%;
  height: 100%;
  z-index: 1;
  > div {
    height: 100%;
  }
  .pre {
    width: 100%;
    height: 100%;
    overflow: auto;
    text-align: left;
  }
  .textarea {
    padding: 5px;
    height: 100% !important;
    width: 100%;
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

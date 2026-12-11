<template>
  <div class="refreshbtn-chart"
       :ref="ref"
       :style="rootStyle">
    <div class="item"
         :style="style">
      <div class="content"
           @click="interaction($event)">
        <div class="left"
             :style="normalStyle">
          <span class="buttonname"
                v-text="name"
                :title="name"></span>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import bus from '@/utils/bus'
import { Loading } from 'element-ui'
import $ from 'jquery'

export default {
  name: 'refreshbtnChart',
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
      width: 0,
      height: 0,
      ref: 'refreshbtnChart',
      dataParam: {},
      defaultConfig: {
        fontSize: 12,
        borderRadius: 5
      },
      mergedConfig: null,
      $timer: null
    }
  },
  computed: {
    name () {
      const { mergedConfig } = this
      if (mergedConfig) {
        return mergedConfig.displayname || ''
      }
      return ''
    },
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['justify-content'] = mergedConfig.hdirect
        style['align-content'] = mergedConfig.vdirect
        style['align-items'] = mergedConfig.vdirect
      }
      return style
    },
    style () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        let w = mergedConfig.itemWidth
        style['height'] = h + 'px'
        style['line-height'] = h + 'px'
        style['width'] = w + '%'
      }

      return style
    },

    normalStyle () {
      let style = {}
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }

      let fontSize = mergedConfig.fontSize
      let color = mergedConfig.color
      let borderRadius = mergedConfig.borderRadius
      let bgColor = mergedConfig.bgColor

      style['border'] = '1px solid ' + bgColor
      style['border-radius'] = borderRadius + '%'
      style['background-color'] = bgColor
      style['font-size'] = fontSize + 'px'
      style['color'] = color

      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    showpage () {
      let loadingInstance = null

      const options = {
        target: document.body,
        text: '',
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)'
      }
      function showLoading () {
        loadingInstance = Loading.service(options)
      }
      function closeLoading () {
        loadingInstance.close()
      }
      if (this.mergedConfig && this.mergedConfig.blockpage) {
        showLoading()
        setTimeout(() => {
          closeLoading()
        }, this.mergedConfig.blocktime * 1000)
      }
    },
    interaction (event) {
      // this.showpage()

      if (this.mergedConfig && this.mergedConfig.freshWidget) {
        bus.$emit('changecomponentsfilter', {
          dashboardId: this.dataParam.dataJson.dashboardId
        })
      }
      if (!this.mergedConfig || !this.mergedConfig.freshbtnClickJs) {
        this.showpage()
        return
      }
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function(
          'dataJson',
          'srcdata',
          'self',
          '$',
          this.mergedConfig.freshbtnClickJs
        )
        let res = func(this.dataParam.dataJson, this.dataParam.srcdata, this, $)
        // WG-25349
        res !== false && this.showpage()
      } catch (e) {}
    },
    interactionClickEvent (emitKey, data) {
      if (emitKey) {
        let param = { data: data, emitKey: emitKey }
        if (this.dataParam && this.dataParam.json) {
          param.type = this.dataParam.json.type
          param.id = this.dataParam.json.id
          param.dashboardId = this.dataParam.json.dashboardId
        }
        bus.$emit('interactionClickEvent', param)
      }
    },
    rightMenu (label, value, pos, data) {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.refreshbtn-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  cursor: pointer !important;
  .item {
    display: flex;
    flex-direction: column;
    overflow-x: hidden;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    cursor: pointer;
    .content {
      width: 100%;
      height: 100%;
      display: flex;
      .left {
        flex: 1;
        position: relative;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-content: center;
        overflow: hidden;
        // box-shadow: rgba(42, 174, 255, 0.3) 0px 0px 16px inset, rgba(255, 255, 255, 0) 0px 0px 0px;
        font-weight: normal;
        text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px;
        padding: 0px 10px;
        .buttonname {
          text-align: center;
          align-self: center;
          overflow: hidden;
        }
      }
    }
  }
}
</style>

<template>
  <div class="duozhanbi-chart"
       :ref="ref"
       :style="rootstyle">
    <div class="row-item"
         v-for="(item, i) in datas"
         :key="'duozhanbi_' + i"
         :style="rowstyle"
         @click="interaction(item, i, $event)">
      <div class="ranking-info"
           :style="rankingstyle">
        <div class="info-name"
             :title="item[mergedConfig.labelName]"
             v-html="getName(item)"
             :style="infonamestyle" />
        <div class="info-name"
             :title="item[mergedConfig.valueName]"
             :style="infovaluestyle">
          <span :style="valueStyle(item,i)">
            {{getValue(item)}}
          </span>
        </div>
        <div class="info-name"
             :title="item[mergedConfig.addValueName]"
             :style="infoaddvaluestyle">
          <span>
            昨日
          </span>
          <span :style="addvalueStyle(item,i)">
            {{getAddValue(item)}}
          </span>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'duozhanbiChart',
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
      clickable: false,
      ref: 'duozhanbiElement',
      dataParam: {},
      defaultConfig: {
        labelName: '',
        valueName: ''
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    addvalueStyle: function () {
      return function (item, index) {
        let style = {}
        if (
          this.mergedConfig.aloneaddvaluecolor &&
          this.mergedConfig.aloneaddvaluecolor.length > 0
        ) {
          let arrcolor = this.mergedConfig.aloneaddvaluecolor.split(';')
          if (arrcolor.length > index) {
            style['color'] = arrcolor[index]
          }
        }
        return style
      }
    },
    valueStyle: function () {
      return function (item, index) {
        let style = {}
        if (
          this.mergedConfig.alonevaluecolor &&
          this.mergedConfig.alonevaluecolor.length > 0
        ) {
          let arrcolor = this.mergedConfig.alonevaluecolor.split(';')
          if (arrcolor.length > index) {
            style['color'] = arrcolor[index]
          }
        }
        return style
      }
    },
    rootstyle () {
      let style = {}
      if (this.mergedConfig) {
        // style['justify-content'] = this.mergedConfig.vdirect
        if (this.mergedConfig.columncount > 1) {
          style['flex-direction'] = 'row'
          style['flex-wrap'] = 'wrap'
        }
      }
      style['cursor'] = this.clickable ? 'pointer' : 'auto'
      return style
    },
    rankingstyle () {
      let style = {}
      style['flex-direction'] = 'column'
      return style
    },
    rowstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.rowheight + 'px'
        style['width'] = 100 / this.mergedConfig.columncount + '%'
      }

      return style
    },
    infonamestyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.fontSize * 2 + 'px'
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        style['color'] = this.mergedConfig.labelColor
      }
      return style
    },
    infovaluestyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.valuefontSize * 2 + 'px'
        style['font-size'] = this.mergedConfig.valuefontSize + 'px'
        style['color'] = this.mergedConfig.valueColor
      }
      return style
    },
    infoaddvaluestyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.addvaluefontSize * 2 + 'px'
        style['font-size'] = this.mergedConfig.addvaluefontSize + 'px'
        style['color'] = this.mergedConfig.addvalueColor
      }
      return style
    },
    infostyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.fontSize * 2 + 'px'
      }
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.duozhanbiElement) {
      this.$refs.duozhanbiElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () { },
  mounted () { },
  methods: {
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {
        x:
          event.clientX -
          this.$refs.duozhanbiElement.getBoundingClientRect().left +
          10,
        y:
          event.clientY -
          this.$refs.duozhanbiElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getName (item) {
      let res = ''
      res = item[this.mergedConfig.labelName]
      return res
    },
    getValue (item) {
      let res = this.formatNum(item[this.mergedConfig.valueName])
      return res
    },
    getAddValue (item) {
      let v = item[this.mergedConfig.addValueName]
      let res = this.formatNum(v)
      if (v < 0) {
        res = '-' + res
      } else {
        res = '+' + res
      }
      return res
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, Math.abs(v))
    },
    onResize () { },
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      let data = this.dataParam.data || []
      this.datas = data
      if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
        this.clickable = true
      }
    },
    disposeDom () { },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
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
.duozhanbi-chart {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  z-index: 1;

  .row-item {
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex-shrink: 0;
  }

  .ranking-info {
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    .ranking-value {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .info-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: left;
    }
  }
  .inside {
    position: relative;
  }
  .inside-column {
    position: absolute;
    left: 0;
    bottom: 0;
    top: 0;
    right: 0;
    width: 100%;
    overflow: hidden;
  }

  .shine {
    width: 100%;
    height: 100%;
  }
}
</style>

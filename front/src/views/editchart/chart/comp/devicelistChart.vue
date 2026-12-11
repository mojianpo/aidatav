<template>
  <div class="devicelist-chart" :ref="ref">
    <div :style="style" class="btable" tabindex="0" cellspacing="0" cellpadding="0" border="0" v-if="mergedConfig && mergedConfig.fieldNames && mergedConfig.fieldNames.length>0">

        <div class="fristrow" style="height: auto;">
          <div class="ftd"></div>
        </div>
        <div class="row"
         v-for="(item,index) in datas"
         :key="index"
         >
          <div class="td" title="" :style="tdStyle" @click="interaction(item,$event)">
            <div class="alarm-row" :style="alarmRowStyle" >
              <span class="statusColor" :style="stateStyle(item)" :title="stateTitle(item)"></span>
              <div class="content" v-if="mergedConfig && mergedConfig.singleRowShow">
                   <template v-for="(f,findex) in mergedConfig.fieldNames">
                      <span class="h3" v-if="findex === 0" :key="index + '_' + findex" :title="item[f]">{{item[f]}} </span>
                      <span class="p" v-else :key="index + '_' + findex" :title="item[f]">&nbsp;&nbsp;{{item[f]}} </span>
                   </template>
              </div>
              <div class="content" v-else>
                 <div v-for="(f,findex) in mergedConfig.fieldNames" :key="index + '_' + findex" >
                  <h3 class="h3" v-if="findex === 0" v-html="item[f]" :title="item[f]"></h3>
                  <p class="p" :style="pStyle" v-else v-html="item[f]" :title="item[f]"></p>
                  </div>
              </div>
            </div>
          </div>
        </div>

    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import colorSrc from '@/utils/colorSrc.js'

export default {
  name: 'devicelistChart',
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
      ref: 'devicelistChart',
      dataParam: {},
      defaultConfig: {
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    style () {
      let style = {}
      const { mergedConfig } = this
      let fontSize = 12
      let color = '#333'
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize
        color = mergedConfig.color
      }
      style['font-size'] = fontSize + 'px'
      style['color'] = color
      return style
    },
    pStyle () {
      let style = {}
      const { mergedConfig } = this
      let color = '#333'
      if (mergedConfig) {
        color = mergedConfig.color
      }
      let cc = colorSrc.normalColor(color)
      style['color'] = cc + '99'
      return style
    },
    tdStyle () {
      let style = {}
      const { mergedConfig } = this
      let borderColor = '#e3e3e3'
      if (mergedConfig) {
        borderColor = mergedConfig.borderColor
      }
      style['border-bottom'] = '1px solid ' + borderColor
      return style
    },
    alarmRowStyle () {
      let style = {}
      const { mergedConfig } = this
      let lineheight = 20
      let backgroundColor = 'rgba(59,139,255,0.1)'
      if (mergedConfig) {
        lineheight = mergedConfig.lineheight
        backgroundColor = mergedConfig.backgroundColor
      }
      style['background-color'] = backgroundColor
      style['line-height'] = lineheight + 'px'
      return style
    },
    stateStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let colormap = mergedConfig.colormap || {}
          let st = item[mergedConfig.stateField]
          if (st === undefined || st === null) {
            st = ''
          }
          let color = colormap[st] || ''
          style['background-color'] = color
        }

        return style
      }
    },
    stateTitle () {
      return function (item) {
        const { mergedConfig } = this
        if (mergedConfig) {
          let st = item[mergedConfig.stateField]
          if (st === undefined || st === null) {
            st = ''
          }
          return st
        }
        return ''
      }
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
    interaction (item, event) {
      let label = this.mergedConfig.names[0]
      let value = item[this.mergedConfig.fieldNames[0]]
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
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
      this.datas = dataParam.data || []
      this.mergedConfig = deepMerge(deepClone(defaultConfig, true), dataParam.config || {})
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
.devicelist-chart {
  width: 100%;
  height: 100%;
  padding-bottom: 5px;
  padding-right: 5px;
  position: relative;
  overflow: hidden;
  z-index: 1;

  .btable {
    overflow: hidden;
    height: inherit;
    width: 100%;
    overflow-y: auto;
  }
  .fristrow {
    height: 2px !important;
    border: 0;
    overflow: hidden;
    visibility: hidden;
  }
  .row {
    background: none;
    border: 0;
    outline-style: none;
  }
  .ftd {
    display: block;
    width: 100%;
  }
  .td {
    text-align: left;
    white-space: normal;
    word-wrap: break-word;
    padding: 5px 10px !important;
    border: 0;
    display: block;
    width: 100%;

  }

  .alarm-row {
    width: 100%;
    padding: 0 0 0 10px;
    position: relative;
    overflow: hidden;
  }
  .alarm-row * {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }
  .alarm-row .p {
overflow: hidden;
  }
  .alarm-row:last-child {
    margin: 0;
  }
  .alarm-row .statusColor {
    width: 3px;
    height: 100%;
    position: absolute;
    left: 0;
    bottom: 0;
  }
  .alarm-row .h3 {
    font-weight: bold;
    margin: 0;
    overflow: hidden;
  }

}
</style>

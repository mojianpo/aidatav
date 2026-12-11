<template>
  <div class="versionlist-chart" :ref="ref">
    <div :style="style" class="btable" tabindex="0" cellspacing="0" cellpadding="0" border="0" v-if="mergedConfig && mergedConfig.fieldNames && mergedConfig.fieldNames.length>0">

        <div class="fristrow" style="height: auto;">
          <div class="ftd"></div>
        </div>
        <div class="row"
         v-for="(item,index) in datas"
         :key="index"
         >

             <div class="td" title="" :style="tdStyle" @click.prevent="interaction(item,index,$event)">

               <div class="update-versions">
                 <span class="update-versions-font" :style="blockStyle">{{typeInfo(item,index)}}</span>
                 <h4 class="versions-title" :style="titleStyle">{{titleInfo(item,index)}}</h4>
               </div>
               <div class="date">
                 <span class="time" :style="normalStyle">{{dateInfo(item,index)}}</span>
                 <p class="time-title" :style="normalStyle">{{contentInfo(item,index)}}</p>
              </div>

            </div>
        </div>

    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'versionlistChart',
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
      ref: 'versionlistChart',
      dataParam: {},
      defaultConfig: {
      },
      mergedConfig: null,
      datas: [],
      activeIndex: -1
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
    normalStyle () {
      let style = {}
      const { mergedConfig } = this
      let color = '#333'
      let lineheight = 24
      let fontSize = 14
      if (mergedConfig) {
        color = mergedConfig.color
        lineheight = mergedConfig.lineheight
        fontSize = mergedConfig.fontSize
      }
      style['color'] = color
      style['line-height'] = lineheight + 'px'
      style['font-size'] = fontSize + 'px'

      return style
    },
    blockStyle () {
      let style = {}
      const { mergedConfig } = this
      let color = '#fff'
      let bgcolor = '#00c1de'
      let lineheight = 24
      let fontSize = 14
      if (mergedConfig) {
        color = mergedConfig.blockcolor
        bgcolor = mergedConfig.blockbgcolor
        lineheight = mergedConfig.lineheight
        fontSize = mergedConfig.fontSize
      }
      style['color'] = color
      style['line-height'] = lineheight + 'px'
      style['height'] = lineheight + 'px'
      style['font-size'] = fontSize + 'px'
      style['background-color'] = bgcolor

      return style
    },
    titleStyle () {
      let style = {}
      const { mergedConfig } = this
      let color = '#333'
      let lineheight = 24
      let fontSize = 16
      if (mergedConfig) {
        color = mergedConfig.color
        lineheight = mergedConfig.lineheight
        fontSize = mergedConfig.fontSize + 2
      }
      style['color'] = color
      style['line-height'] = lineheight + 'px'
      style['font-size'] = fontSize + 'px'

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
    typeInfo (item, index) {
      let value = item[this.mergedConfig.typeField]
      if (value === null || value === undefined) {
        value = ''
      }
      return value
    },
    titleInfo (item, index) {
      let value = item[this.mergedConfig.fieldNames[0]]
      if (value === null || value === undefined) {
        value = ''
      }
      return value
    },
    contentInfo (item, index) {
      let value = item[this.mergedConfig.fieldNames[1]]
      if (value === null || value === undefined) {
        value = ''
      }
      return value
    },
    dateInfo (item, index) {
      let value = item[this.mergedConfig.fieldNames[2]]
      if (value === null || value === undefined) {
        value = ''
      }
      return value
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.fieldNames[0]
      let value = item[this.mergedConfig.fieldNames[0]]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      this.activeIndex = -1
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
.versionlist-chart {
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
    padding: 7px 10px !important;
    border: 0;
    display: block;
    width: 100%;

    .update-versions {
        display: flex;
        padding-top: 25px;
        margin-bottom: 8px;
    }

    .update-versions-font {
        display: block;
        text-align: center;
        width: 15%;
        min-width: 100px;
        max-width: 150px;
        height: 25px;
        margin-right: 24px;
        margin-top: 2px;
    }

    .versions-title {
        width: 85%;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        font-weight: bold;
        cursor: pointer;
    }

    .date {
        display: flex;
        position: relative;
    }
    .time {
        opacity: .5;
        text-align: center;
        width: 15%;
        min-width: 100px;
        max-width: 150px;
        margin-right: 24px;
    }

    .time-title {
        margin-bottom: 8px;
        opacity: .7;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        width: 85%;
        margin-left: 2px;
        cursor: pointer;
    }

  }

}
</style>

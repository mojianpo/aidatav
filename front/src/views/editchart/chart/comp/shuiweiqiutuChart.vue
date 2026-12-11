<template>
  <div class="shuiweiqiutu-chart"
       :ref="ref"
       @mousemove="uimouseenter($event)"
       :style="shuiweiqiutuStyle"
       style="width: 100%;height: 100%;display: grid;grid-template-columns: 35% 9% 12% 9% 35%;grid-template-rows: 100%;justify-content: space-between;align-content: space-between;justify-items: center;align-items: center;">
    <div style="width: 100%;height: 100%;display: grid;grid-template-rows: 100%;"
         :style="sideblockWrapStyle">
      <div v-for="(odd,index) in oddsData"
           style="width: 100%;height: 100%;position: relative;"
           :key="index"
           :style="sideblockStyle"
           @click="interaction(odd,$event)">
        <ec ref="ec"
            :id="'ecodd'+index"
            style="width: 100%;height: 100%;" />
      </div>
      <div v-if="oddsmore"
           style="width: 100%;height: 100%;position: relative;"></div>
    </div>
    <div></div>
    <div ref="zhibiaozhi"
         style="width: 100%;height: 100%;text-align: center;display: flex;justify-content: center;align-items: center;"
         @click="interaction(centerData,$event)">
      <div :style="animatezhibiaozhiStyle"
           class="zhuansao">
        <div :class="`zhuansao1${status}`" :style="zhuansao1zhibiaozhiStyle(status)"></div>
        <div :class="`zhuansao2${status}`" :style="zhuansao2zhibiaozhiStyle(status)"></div>
      </div>
      <div :style="zhibiaoshadeStyle"></div>
      <div :style="zhibiaozhiStyle">
        <div :style="`font-size: ${calcvaluefontsize}`">{{totalScore}}</div>
        <div :style="`font-size: ${calclabelfontsize}`">{{getcenterLabel}}</div>

      </div>
    </div>
    <div></div>
    <div style="width: 100%;height: 100%;display: grid;grid-template-rows: 100%;grid-template-columns: repeat(3, 33%);"
         :style="sideblockWrapStyle">
      <div v-for="(even,index) in evensData"
           style="width: 100%;height: 100%;position: relative;"
           :key="index"
           :style="sideblockStyle"
           @click="interaction(even,$event)">
        <ec ref="ec"
            :id="'eceven'+index"
            style="width: 100%;height: 100%;" />
      </div>
      <div v-if="evenmore"
           style="width: 100%;height: 100%;position: relative;"></div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ec from '@/views/editchart/chart/comp/danshuiweituChart.vue'
import chartSrv from '@/components/ChartList/charts.js'
import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'shuiweiqiutuChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      oddsmore: false,
      evenmore: false,
      centerLabel: '',
      valuefontsize: '',
      labelfontsize: '',
      colormap: {
        red: '#CF3D64',
        yellow: '#FFB542',
        blue: '#74F4F8',
        green: '#1EC15E'
      },
      zhibiaozhiHeight: 0,
      zhibiaozhiWidth: 0,
      oddsData: [],
      centerData: {},
      evensData: [],
      isVertical: false,
      ref: 'shuiweiqiutu',
      defaultConfig: {
        columncount: 3,
        color: '#4B6EEF'
      },
      mergedConfig: null,
      itemWidth: 100,
      dataParam: {},
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      cx: 0,
      cy: 0
    }
  },
  computed: {
    getcenterLabel () {
      if (this.mergedConfig) {
        return this.mergedConfig.centerLabel
      }
      return '健康度'
    },
    calclabelfontsize () {
      if (this.mergedConfig) {
        return (this.mergedConfig.fontSize || 12) + 'px'
      }
      return 12 + 'px'
    },
    calcvaluefontsize () {
      if (this.mergedConfig) {
        return (this.mergedConfig.fontSize * 2.5 || 12) + 'px'
      }
      return 12 + 'px'
    },
    totalScore () {
      if (!this.mergedConfig) {
        return 0
      }
      return numberGolbalFormat(
        this.mergedConfig.formatterNum,
        this.mergedConfig.totalScore || 0
      )
    },
    status () {
      if (!this.mergedConfig) {
        return 'blue'
      }
      return this.mergedConfig._status || 'blue'
    },
    animatezhibiaozhiStyle () {
      let style = {}
      let width = 0
      let height = 0
      width = this.zhibiaozhiWidth
      height = this.zhibiaozhiHeight
      let min = (width > height ? height : width || 0) * 2.4
      style['width'] = min + 'px'
      style['height'] = min + 'px'
      style['z-index'] = 1
      return style
    },
    zhibiaoshadeStyle () {
      let style = {}
      let width = 0
      let height = 0
      width = this.zhibiaozhiWidth
      height = this.zhibiaozhiHeight
      let min = width > height ? height : width || 0
      style['width'] = min + 'px'
      style['height'] = min + 'px'
      if (this.mergedConfig) {
        style['background-color'] =
          this.mergedConfig.ballcenterColor || '#151a43'
      }
      style['border-radius'] = '50%'
      style['position'] = 'absolute'
      style['z-index'] = 2
      return style
    },
    zhibiaozhiStyle () {
      let style = {}
      style['border'] = '3px solid ' + this.colormap[this.status] // #CF3D64 #FFB542 #74F4F8
      style['border-radius'] = '50%'
      style['box-shadow'] = 'inset 0 0 18px 6px ' + this.colormap[this.status]
      style['display'] = 'flex'
      style['flex-direction'] = 'column'
      style['justify-content'] = 'center'
      style['position'] = 'relative'
      if (this.mergedConfig) {
        style['color'] = this.mergedConfig.centerColor || '#fff'
      }
      if (this.dataParam && this.dataParam.config) {
        if (this.dataParam.config.interactionClickJs) {
          style['cursor'] = 'pointer'
        }
      }
      style['z-index'] = 3
      let width = 0
      let height = 0
      width = this.zhibiaozhiWidth
      height = this.zhibiaozhiHeight
      let min = width > height ? height : width || 0
      style['width'] = min + 'px'
      style['height'] = min + 'px'
      return style
    },
    sideblockWrapStyle () {
      let style = {}
      if (this.oddsData && this.oddsData.length > 3) {
        style['grid-template-columns'] = 'repeat(4, 25%)'
      } else {
        style['grid-template-columns'] = 'repeat(3, 33%)'
      }
      return style
    },
    sideblockStyle () {
      let style = {}
      style['display'] = 'flex'
      if (this.dataParam && this.dataParam.config) {
        if (this.dataParam.config.interactionClickJs) {
          style['cursor'] = 'pointer'
        }
      }
      return style
    },
    shuiweiqiutuStyle () {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.shuiweiqiutubg) {
        style['background'] = `url(${
          this.mergedConfig.shuiweiqiutubg
        }) center center  / 100% 80%  no-repeat`
      }
      return style
    }
  },
  watch: {},
  components: { ec },
  created () {},
  mounted () {
    this.$nextTick(() => {
      setTimeout(() => {
        this.zhibiaozhiWidth = this.$refs['zhibiaozhi'].offsetWidth || 0
        this.zhibiaozhiHeight = this.$refs['zhibiaozhi'].offsetHeight || 0
        let observer = new MutationObserver(m => {
          if (this.$refs['zhibiaozhi']) {
            this.zhibiaozhiWidth = this.$refs['zhibiaozhi'].offsetWidth || 0
            this.zhibiaozhiHeight = this.$refs['zhibiaozhi'].offsetHeight || 0
          }
        })
        observer.observe(this.$refs[this.ref], {
          childList: true,
          subtree: true,
          characterDataOldValue: false
        })
      }, 500)
    })
  },
  methods: {
    zhuansao1zhibiaozhiStyle (status) {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.shuiweiwaiquanImgJs) {
        let imgObj = {}
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function(
            this.mergedConfig.shuiweiwaiquanImgJs
          )
          imgObj = func()
        } catch (e) {}
        style['background-image'] = `url('${imgObj[status]}')`
      }
      return style
    },
    zhuansao2zhibiaozhiStyle (status) {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.shuiweineiquanImgJs) {
        let imgObj = {}
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function(
            this.mergedConfig.shuiweineiquanImgJs
          )
          imgObj = func()
        } catch (e) {}
        style['background-image'] = `url('${imgObj[status]}')`
      }
      return style
    },
    interaction (option, event) {
      let label = option.name
      let value = option.value
      let data = option
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
      this.cx = e.clientX
      this.cy = e.clientY
      this.width = e.currentTarget.getBoundingClientRect().width
      this.height = e.currentTarget.getBoundingClientRect().height
    },
    calcWidths () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let self = this
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      const { width } = this
      const { columncount } = this.mergedConfig
      this.oddsData = this.mergedConfig.oddsData
      if (this.oddsData && this.oddsData.length > 0) {
        this.centerData = JSON.parse(JSON.stringify(this.oddsData[0]))
        this.centerData.name = this.mergedConfig.centerLabel
      } else {
        this.centerData = {}
      }
      this.evensData = this.mergedConfig.evensData
      this.oddsmore = this.mergedConfig.oddsmore
      this.evenmore = this.mergedConfig.evenmore
      if (this.mergedConfig.shuiweiqiucolorJs) {
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function(
            this.mergedConfig.shuiweiqiucolorJs
          )
          this.colormap = func()
        } catch (e) {}
      }
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = (width - 30) / columncount - 1
      }
      //   let themeId = dataParam.themeId || 'white'

      this.$nextTick(() => {
        setTimeout(() => {
          let ec = this.$refs['ec']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            let names = []
            for (let i = 0; i < ec.length; i++) {
              let obj = chartSrv.mergeAttrs('danshuiweitu', [
                { key: 'scalexy', value: this.mergedConfig.cirscale }
              ])
              if (ec[i] && ec[i].loadChart) {
                if (ec[i].$attrs.id.indexOf('ecodd') >= 0) {
                  let ix = Number(ec[i].$attrs.id.substring(5))
                  names.push(this.mergedConfig.oddsData[ix].name)
                  obj.name = this.mergedConfig.oddsData[ix].name
                  obj.valuestr =
                    typeof this.mergedConfig.oddsData[ix].value === 'string'
                      ? this.mergedConfig.oddsData[ix].value
                      : numberGolbalFormat(
                        this.mergedConfig.formatterNum,
                        this.mergedConfig.oddsData[ix].value
                      )
                  obj.value = this.mergedConfig.oddsData[ix].rate * 100
                  obj.color = this.mergedConfig.color
                  obj.valuecolor = this.mergedConfig.valuecolor
                  obj.fontSize = this.mergedConfig.fontSize
                  obj.stopOpacity = this.mergedConfig.stopOpacity
                  obj.ellipseStrokeWidth = this.mergedConfig.ellipseStrokeWidth
                  obj.namebottom = true
                  obj.data = [obj.value]
                  let cc = this.colormap['blue']
                  if (this.mergedConfig.colorJs) {
                    try {
                      // eslint-disable-next-line no-new-func
                      let func = new Function(
                        'value',
                        'colormap',
                        this.mergedConfig.colorJs
                      )
                      cc = func(obj.value, this.colormap)
                    } catch (e) {}
                  }
                  obj.cc = cc
                  // if (obj.value <= 0.6) {
                  //   obj.cc = [this.colormap['red'], this.colormap['red']]
                  // } else if (obj.value > 0.6 && obj.value <= 0.8) {
                  //   obj.cc = [this.colormap['yellow'], this.colormap['yellow']]
                  // } else {
                  //   obj.cc = [this.colormap['blue'], this.colormap['blue']]
                  // }
                  ec[i].loadChart({
                    config: obj,
                    json: {}
                  })
                } else {
                  let ix = Number(ec[i].$attrs.id.substring(6))
                  names.push(this.mergedConfig.evensData[ix].name)
                  obj.name = this.mergedConfig.evensData[ix].name
                  obj.valuestr =
                    typeof this.mergedConfig.evensData[ix].value === 'string'
                      ? this.mergedConfig.evensData[ix].value
                      : numberGolbalFormat(
                        this.mergedConfig.formatterNum,
                        this.mergedConfig.evensData[ix].value
                      )
                  obj.value = this.mergedConfig.evensData[ix].rate * 100
                  obj.color = this.mergedConfig.color
                  obj.valuecolor = this.mergedConfig.valuecolor
                  obj.fontSize = this.mergedConfig.fontSize
                  obj.formatterNum = this.mergedConfig.formatterNum
                  obj.stopOpacity = this.mergedConfig.stopOpacity
                  obj.ellipseStrokeWidth = this.mergedConfig.ellipseStrokeWidth
                  obj.namebottom = true
                  obj.data = [obj.value]
                  let cc = this.colormap['blue']
                  if (this.mergedConfig.colorJs) {
                    try {
                      // eslint-disable-next-line no-new-func
                      let func = new Function(
                        'value',
                        'colormap',
                        this.mergedConfig.colorJs
                      )
                      cc = func(obj.value, this.colormap)
                    } catch (e) {}
                  }
                  obj.cc = cc
                  // if (obj.value <= 0.6) {
                  //   obj.cc = [this.colormap['red'], this.colormap['red']]
                  // } else if (obj.value > 0.6 && obj.value <= 0.8) {
                  //   obj.cc = [this.colormap['yellow'], this.colormap['yellow']]
                  // } else {
                  //   obj.cc = [this.colormap['blue'], this.colormap['blue']]
                  // }
                  ec[i].loadChart({
                    config: obj,
                    json: {}
                  })
                }
              }
            }
            self.busEvent('shuiweiqiuInitEvent', names)
          }
        }, 10)
      })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.shuiweitu-chart {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 1;
  .shuiweiitem {
    align-self: stretch;
  }
}
</style>

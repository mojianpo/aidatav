<template>
  <div class="duozhanbi-root"
       ref="duozhanbiRoot"
       @scroll="upp">
    <div class="duozhanbi-chart"
         :ref="ref"
         :style="rootstyle">
      <div :style="subnamestyle"
           v-if="mergedConfig && mergedConfig.subname">
        <span :style="subname0style">{{subname0}}</span>
        <span :style="subname1style" v-if="mergedConfig && mergedConfig.rateName">{{subname1}}</span>
      </div>
      <div class="row-item"
           v-for="(item, i) in sliceData"
           :key="'duozhanbi_' + i"
           :style="rowstyle(i)"
           @click="interaction(item, i, $event)">
        <div class="ranking-info"
             :style="rankingstyle">
          <div class="info-name"
               :title="item[mergedConfig.labelName]"
               v-html="getName(item)"
               :style="infonamestyle" />
          <div style="display: inline-flex;width:98%;align-items: center;justify-content:center;flex-direction: row;"
               :style="infostyle">
            <div style="display: inline-flex;height:100%;align-items: center;justify-content:center;"
                 :style="subinfo0style">
              <div class="inside"
                   :style="insidestyle">
                <div class="inside-column"
                     :style="tiaobgstyle(item)"></div>
                <div class="inside-column"
                     :style="tiaostyle"></div>
              </div>
              <div class="ranking-value"
                   :style="percentStyle(item)"
                   v-html="getPercent(item)"> </div>
            </div>
            <div style="display: inline-flex;height:100%;align-items: center;justify-content:center;"
                 :style="subinfo1style"
                 v-if="mergedConfig && mergedConfig.rateName">
              <div class="inside"
                   :style="inside2style">
                <div class="inside-column"
                     :style="righttiaobgstyle(item)"></div>
                <div class="inside-column"
                     :style="tiaostyle"></div>
              </div>
              <div class="ranking-value"
                   :style="rateStyle(item)"
                   v-html="getRate(item)"> </div>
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
      datas: [],
      rowHeight: 70,
      offset: 0,
      offsetIndex: 0,
      sliceData: [],
      offsetW: '',
      offsetH: '',
      boxHeight: '',
      autoScroll: false,
      seI: null
    }
  },
  computed: {
    subname0 () {
      if (this.mergedConfig && this.mergedConfig.subname) {
        let aa = this.mergedConfig.subname.split(',')
        return aa[0]
      }
      return ''
    },
    subname1 () {
      if (this.mergedConfig && this.mergedConfig.subname) {
        let aa = this.mergedConfig.subname.split(',')
        if (aa && aa.length > 0) {
          return aa[1]
        }
      }
      return ''
    },
    rootstyle () {
      let style = {}
      if (this.mergedConfig) {
        // style['justify-content'] = this.mergedConfig.vdirect
        if (this.mergedConfig.columncount > 1) {
          style['flex-direction'] = 'row'
          style['flex-wrap'] = 'wrap'
        }
        style['height'] = this.boxHeight + 'px'
      }
      style['cursor'] = this.clickable ? 'pointer' : 'auto'
      return style
    },
    subnamestyle () {
      let style = {}
      if (this.mergedConfig) {
        let h = this.mergedConfig.rowheight / 3
        if (h < 25) {
          h = 25
        }
        style['height'] = h + 'px'
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        style['color'] = '#000' // this.mergedConfig.tiaocolor || '#409fff'
        if (this.mergedConfig.tiaocolorable) {
          style['color'] = this.mergedConfig.tiaocolor
        }
        style['width'] = '100%'
        style['margin'] = '0 auto'
        style['text-align'] = 'left'
      }
      return style
    },
    subname0style () {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.rateName) {
        style['width'] = '60%'
      } else {
        style['width'] = '100%'
      }
      style['font-size'] = this.mergedConfig.subnamefontsize + 'px'
      style['font-weight'] = this.mergedConfig.subnamefontweight
      style['color'] = this.mergedConfig.subnamecolor
      style['display'] = 'inline-block'
      style['padding-left'] = this.mergedConfig.subnameleftPadding + 'px'
      return style
    },
    subname1style () {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.rateName) {
        style['width'] = '40%'
      } else {
        style['width'] = '0%'
      }
      style['font-size'] = this.mergedConfig.subnamefontsize + 'px'
      style['font-weight'] = this.mergedConfig.subnamefontweight
      style['color'] = this.mergedConfig.subnamecolor
      style['padding-left'] = this.mergedConfig.subnamerightPadding + 'px'
      style['display'] = 'inline-block'
      return style
    },
    rankingstyle () {
      let style = {}
      if (this.mergedConfig) {
        if (this.mergedConfig.labelposition === 'top') {
          style['flex-direction'] = 'column'
        }
      }
      return style
    },
    rowstyle () {
      return function (index) {
        let style = {}
        if (this.mergedConfig) {
          let cc = this.mergedConfig.columncount || 3
          let h = this.mergedConfig.rowheight || 100
          let hh = 10
          style['height'] = this.mergedConfig.rowheight + 'px'
          style['font-size'] = this.mergedConfig.fontSize + 'px'
          style['color'] = this.mergedConfig.labelColor
          style['width'] = 100 / this.mergedConfig.columncount + '%'

          style['top'] =
            Math.floor((index + this.offsetIndex) / cc) * h + hh + 'px'
          if (index % cc === 0) {
          } else {
            style['left'] =
              (index % cc) * (this.$refs['duozhanbiRoot'].offsetWidth / cc) +
              'px'
          }
        }

        return style
      }
    },
    tiaostyle () {
      let style = {}
      if (this.mergedConfig) {
        let color = this.mergedConfig.tiaobgcolor || '#409fff'
        style['background-color'] = color
        style['height'] = this.mergedConfig.ceilheight + 'px'
      }
      style['z-index'] = 0
      style['width'] = '100%'
      return style
    },
    tiaobgstyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = this.mergedConfig.tiaocolor || '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
          let shineAble = item._shineAble
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
          style['background-color'] = color
          style['z-index'] = 1
          style['width'] = item.percent > 100 ? 100 : item.percent + '%'
          style['height'] = this.mergedConfig.ceilheight + 'px'
        }
        return style
      }
    },
    righttiaobgstyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = this.mergedConfig.righttiaocolor || '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
          let shineAble = item._shineAble
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
          style['background-color'] = color
          style['z-index'] = 1
          style['width'] =
            item[this.mergedConfig.rateName] > 100
              ? 100
              : item[this.mergedConfig.rateName] + '%'
          style['height'] = this.mergedConfig.ceilheight + 'px'
        }
        return style
      }
    },
    percentStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          if (!this.mergedConfig.rightValueShow) {
            style['display'] = 'none'
          }
          let color = this.mergedConfig.tiaocolor || '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }

          let fontsize = this.mergedConfig.rightfontsize
          let fontweight = this.mergedConfig.rightfontweight
          style['color'] = color
          style['font-weight'] = fontweight
          style['font-size'] = fontsize + 'px'
          style['width'] = parseInt(this.mergedConfig.rightwidth) + 'px'
        }
        return style
      }
    },
    rateStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = this.mergedConfig.righttiaocolor || '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
          if (!this.mergedConfig.rightSecondValueShow) {
            style['display'] = 'none'
          }
          let fontsize = this.mergedConfig.rightfontsize
          let fontweight = this.mergedConfig.rightfontweight
          style['color'] = color
          style['font-size'] = fontsize + 'px'
          style['font-weight'] = fontweight
          style['width'] = parseInt(this.mergedConfig.rightwidth) / 3 + 'px'
        }
        return style
      }
    },
    insidestyle () {
      let style = {}
      if (this.mergedConfig) {
        style['width'] = 'calc(100% - ' + this.mergedConfig.rightwidth + 'px )'
      }
      return style
    },
    inside2style () {
      let style = {}
      if (this.mergedConfig) {
        style['width'] =
          'calc(100% - ' + this.mergedConfig.rightwidth / 3 + 'px )'
      }
      return style
    },
    infonamestyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.fontSize * 2 + 'px'
        style['width'] = this.mergedConfig.labelwidth + 'px'
      }
      return style
    },
    infostyle () {
      let style = {}
      if (this.mergedConfig) {
        style['line-height'] = this.mergedConfig.fontSize * 2 + 'px'
      }
      return style
    },
    subinfo0style () {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.rateName) {
        style['width'] = '56%'
      } else {
        style['width'] = '100%'
      }
      return style
    },
    subinfo1style () {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.rateName) {
        style['width'] = '35%'
      } else {
        style['width'] = '0%'
      }
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.duozhanbiElement) {
      this.$refs.duozhanbiElement.innerHTML = ''
    }
    if (this.seI) {
      window.clearInterval(this.seI)
      this.seI = null
    }
    this.$refs[this.ref].removeEventListener(
      'mouseover',
      this.mouseoverEventFun,
      false
    )
    this.$refs[this.ref].removeEventListener(
      'mouseleave',
      this.mouseleaveEventFun,
      false
    )
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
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
      if (this.mergedConfig.tuPercent) {
        res = item[this.mergedConfig.labelName]
      } else {
        res = item[this.mergedConfig.labelName]
      }
      return res
    },
    getRate (item) {
      let res = ''
      let color = this.mergedConfig.rightfontColor || '#409fff'
      res =
        '<span style="color: ' +
        color +
        ';padding-left: 10px;">' +
        this.formatNum(item[this.mergedConfig.rateName]) +
        '%</span>'

      return res
    },
    getPercent (item) {
      let res = ''
      let color = this.mergedConfig.rightfontColor || '#409fff'
      if (this.mergedConfig.tuPercent) {
        res =
          '<span style="color: ' +
          color +
          ';padding-left: 26px;">' +
          this.formatNum(item.percent) +
          '%</span>' +
          '<span style="color: ' +
          color +
          ';padding:0 30px 0 5px;">' +
          this.formatNum(item[this.mergedConfig.valueName]) +
          '/' +
          this.formatNum(item[this.mergedConfig.sumName]) +
          (this.mergedConfig.unit || '') +
          '</span>'
      } else {
        res =
          '<span style="color: ' +
          color +
          ';padding-left: 26px;">' +
          this.formatNum(item.percent) +
          '%</span>' +
          '<span style="color: ' +
          color +
          ';padding:0 30px 0 5px;">' +
          this.formatNum(item[this.mergedConfig.valueName]) +
          '/' +
          this.formatNum(item[this.mergedConfig.sumName]) +
          '</span>'
      }
      return res
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {},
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
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
      this.sliceDatas()
      if (this.dataParam.config) {
        this.autoScroll = this.dataParam.config.autoScroll
      }
      if (this.autoScroll) {
        this.$nextTick(() => {
          this.autoScrollY()
          this.$refs[this.ref].removeEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs[this.ref].removeEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
          this.$refs[this.ref].addEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs[this.ref].addEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
        })
      } else {
        if (this.seI) {
          window.clearInterval(this.seI)
          this.seI = null
        }
      }
    },
    mouseoverEventFun () {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
    },
    mouseleaveEventFun () {
      if (this.autoScroll) {
        this.autoScrollY()
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    },
    upp () {
      if (this.$refs['duozhanbiRoot']) {
        this.offset = this.$refs['duozhanbiRoot'].scrollTop || 0
        // 每次滚动时重新计算
        this.sliceDatas()
      }
    },
    sliceDatas () {
      let data = this.datas || []
      this.rowHeight = this.mergedConfig.rowheight || 70
      this.offsetW = this.$refs['duozhanbiRoot'].offsetWidth
      this.offsetH = this.$refs['duozhanbiRoot'].offsetHeight
      let count =
        Math.ceil(this.offsetH / this.rowHeight) * this.mergedConfig.columncount
      let index =
        Math.floor(this.offset / this.rowHeight) * this.mergedConfig.columncount
      this.offsetIndex = index
      this.boxHeight =
        (data.length * this.rowHeight) / this.mergedConfig.columncount
      this.sliceData = data.slice(index, count * 2 + index)
    },
    autoScrollY () {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
      this.seI = setInterval(() => {
        let refContainer = this.$refs['duozhanbiRoot'] || null
        if (refContainer) {
          if (
            refContainer &&
            refContainer.scrollHeight -
              (refContainer.scrollTop + refContainer.clientHeight) <
              1
          ) {
            refContainer.scrollTop = 0
          }
          refContainer.scrollTop += 1
        }
      }, 100)
    }
  }
}
</script>

<style lang="scss" scoped>
.duozhanbi-root {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  overflow-y: auto;
  margin-top: 37px;
}

.duozhanbi-chart {
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  z-index: 1;
  margin-top: 11px;

  .row-item {
    position: absolute;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex-shrink: 0;
    box-sizing: border-box;
    padding: 0 10px;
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
.white{
  .ranking-info {
    .info-name {
      color: #24515d;
    }
  }
}
</style>

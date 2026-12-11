 <template>
  <div class="zhanbi-root">
    <div class="zhanbi-container"
         ref="zhanbiRoot"
         @scroll="upp">
      <div class="zhanbi-chart"
           :ref="ref"
           :style="rootstyle">
        <template v-for="(item, i) in sliceData">
          <div class="row-item"
               :key="'zhanbi_' + i+ new Date()"
               :style="rowstyle(i)"
               v-if="!mergedConfig || !mergedConfig.hengxiangShow"
               @click="interaction(item,i,$event)">
            <div class="ranking-info"
                 v-if="!mergedConfig.hengxiangShow"
                 :style="rankingstyle">
              <div class="info-name"
                   :title="item[mergedConfig.labelName]"
                   v-html="getValue(item)" />
              <div class="ranking-value"
                   :style="percentStyle(item)">{{ getPercent(item) }}</div>
            </div>
            <div v-if="!mergedConfig.hengxiangShow"
                 class="inside">
              <div class="inside-column"
                   :style="tiaobgstyle(item)">
              </div>
              <div class="inside-column"
                   :style="tiaostyle">
              </div>
            </div>
          </div>
        </template>
        <template v-for="(item, i) in sliceData">
          <div class="row-item-heng"
               :key="'zhanbiyou_' + i+ new Date()"
               :style="rowstyle(i)"
               v-if="mergedConfig && mergedConfig.hengxiangShow"
               @click="interaction(item,i,$event)">
            <div class="info-name-heng"
                 :title="item[mergedConfig.labelName]"
                 v-html="item[mergedConfig.labelName]" />
            <div class="inside-heng"
                 v-if="mergedConfig.hengxiangShow">

              <div class="inside-column-heng"
                   :style="tiaobgstyle(item)">
              </div>
              <div class="inside-column-heng"
                   :style="tiaostyle">
              </div>
            </div>
            <div v-if="mergedConfig && mergedConfig.hengxiangShow"
                 class="ranking-value-heng"
                 :style="percentStyle(item)"
                 v-html="getPercent(item)"></div>
          </div>
        </template>
      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'zhanbiChart',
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
      ref: 'zhanbiElement',
      dataParam: {},
      defaultConfig: {
        labelName: '',
        valueName: ''
      },
      mergedConfig: null,
      datas: [],
      rowHeight: 40,
      offset: 0,
      offsetIndex: 0,
      sliceData: [],
      offsetW: '',
      offsetH: '',
      boxHeight: '',
      seI: null,
      autoScroll: false
    }
  },
  computed: {
    rootstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['justify-content'] = this.mergedConfig.vdirect
      }
      style['height'] = this.boxHeight + 'px'
      return style
    },
    rankingstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['padding-bottom'] = this.mergedConfig.ceilheight + 5 + 'px'
      }
      return style
    },
    rowstyle () {
      return function (index) {
        let style = {}
        if (this.mergedConfig) {
          let h = this.dataParam.config.rowheight || 40
          style['height'] = h + 'px'
          style['font-size'] = this.mergedConfig.fontSize + 'px'
          style['color'] = this.mergedConfig.labelColor
          style['top'] = Math.floor(index + this.offsetIndex) * h + 'px'
        }
        style['cursor'] = this.clickable ? 'pointer' : 'auto'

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
    percentStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = this.mergedConfig.labelColor || '#409fff'
          let bgcolor = ''
          if (this.mergedConfig.formulalabelable) {
            bgcolor = item._color
          }
          if (bgcolor) {
            color = bgcolor
          }

          let fontsize = this.mergedConfig.rightfontsize
          if (!this.mergedConfig.hengxiangShow) {
            style['line-height'] = '25px'
          }
          style['color'] = color
          style['font-weight'] = this.mergedConfig.rightfontweight
          style['font-size'] = fontsize + 'px'
          style['width'] = 105 + 'px'
          style['text-align'] = 'right'
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.zhanbiElement) {
      this.$refs.zhanbiElement.innerHTML = ''
    }
    if (this.seI) {
      window.clearInterval(this.seI)
      this.seI = null
    }
    this.$refs['zhanbiRoot'].removeEventListener(
      'mouseover',
      this.mouseoverEventFun,
      false
    )
    this.$refs['zhanbiRoot'].removeEventListener(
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
          this.$refs.zhanbiElement.getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs.zhanbiElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getValue (item) {
      let color = this.mergedConfig.tiaocolor || '#409fff'
      let zhiTextAlign = this.mergedConfig.zhiTextAlign || '#409fff'
      let bgcolor = item._color
      if (bgcolor) {
        color = bgcolor
      }
      let res = ''
      if (this.mergedConfig.tuPercent) {
        res =
          item[this.mergedConfig.labelName] +
          '<span style="line-height: 25px;display:inline-block;text-align:' + zhiTextAlign + ';color: ' +
          color +
          ';">' +
          this.formatNum(item[this.mergedConfig.valueName]) +
          (this.mergedConfig.unit || '') +
          '</span>'
      } else {
        res =
          item[this.mergedConfig.labelName] +
          '<span style="line-height: 25px;display:inline-block;text-align:' + zhiTextAlign + ';color: ' +
          color +
          ';">' +
          this.formatNum(item.percent) +
          '%' +
          '</span>'
      }
      return res
    },
    getPercent (item) {
      let res = ''
      if (this.mergedConfig.tuPercent) {
        if (!this.mergedConfig.hengxiangShow) {
          res = this.formatNum(item.percent) + '%'
        } else {
          res =
            '<span style="display: inline-block;min-width:55px;padding-right: 5px;text-align: left;">' +
            this.formatNum(item.percent) +
            '%' +
            '</span>' +
            ' <span>' +
            this.formatNum(item[this.mergedConfig.valueName]) +
            (this.mergedConfig.unit || '</span>')
        }
      } else {
        if (!this.mergedConfig.hengxiangShow) {
          res =
            this.formatNum(item[this.mergedConfig.valueName]) +
            (this.mergedConfig.unit || '')
        } else {
          res =
            this.formatNum(item[this.mergedConfig.valueName]) +
            (this.mergedConfig.unit || '') +
            ` ${this.formatNum(item.percent) + '%'}`
        }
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
      if (this.dataParam.config) {
        this.autoScroll = this.dataParam.config.autoScroll
      }
      this.calcData()
      this.sliceDatas()
      if (this.autoScroll) {
        this.$nextTick(() => {
          this.autoScrollY()
          this.$refs['zhanbiRoot'].removeEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs['zhanbiRoot'].removeEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
          this.$refs['zhanbiRoot'].addEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs['zhanbiRoot'].addEventListener(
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
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
      this.sliceDatas()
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
    upp () {
      if (this.$refs['zhanbiRoot']) {
        this.offset = this.$refs['zhanbiRoot'].scrollTop || 0
        this.sliceDatas()
      }
    },
    sliceDatas () {
      /*eslint-disable*/
      let data = this.datas || []
      if (this.dataParam.config) {
        this.rowHeight = this.dataParam.config.rowheight || 40
        this.offsetW = this.$refs['zhanbiRoot'].offsetWidth
        this.offsetH = this.$refs['zhanbiRoot'].offsetHeight
        let count = Math.ceil(this.offsetH / this.rowHeight)
        let index = Math.floor(this.offset / this.rowHeight)
        this.offsetIndex = index
        this.boxHeight = data.length * this.rowHeight
        this.sliceData = data.slice(index, count * 2 + index)
      }
    },
    autoScrollY() {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
      this.seI = setInterval(() => {
        let refContainer = this.$refs['zhanbiRoot'] || null
        if (refContainer) {
          if (
            refContainer &&
            refContainer.scrollHeight -
              (refContainer.scrollTop + refContainer.clientHeight) <
              1
          ) {
            refContainer.scrollTop = 1
          }
          refContainer.scrollTop += 1
        }
      }, 100)
    }
  }
}
</script>

<style lang="scss" scoped>
.zhanbi-root {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: auto;
  overflow-x: hidden;
}
.zhanbi-container {
  width: 100%;
  height: 100%;
  // margin-top: 35px;
  overflow-x: hidden;
  overflow-y: auto;
}
.zhanbi-chart {
  width: 100%;
  position: relative;
  padding: 0 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  z-index: 1;
  .row-item-heng {
    width: 100%;
    padding: 0 15px 0 10px;
    position: absolute;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    .info-name-heng {
      text-align: left;
      overflow: hidden;
      box-sizing: border-box;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 20%;
      height: 100%;
    }
    .inside-heng {
      position: relative;
      width: 40%;
    }
    .inside-column-heng {
      position: absolute;
      left: 0;
      top: 2px;
      width: 100%;
      overflow: hidden;
    }
    .ranking-value-heng {
      width: 25%;
      padding: 0 0px 0 20px;
      box-sizing: border-box;
      white-space: nowrap;
    }
  }
  .row-item {
    width: 100%;
    display: flex;
    padding: 0 15px 0 10px;

    box-sizing: border-box;
    position: absolute;
    flex-direction: column;
    justify-content: center;
  }
  .ranking-info {
    display: flex;
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: flex-end;

    .info-name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-right: 20px;
    }
  }
  .inside {
    position: relative;
  }
  .inside-column {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    overflow: hidden;
  }

  .shine {
    width: 100%;
    height: 100%;
  }
}
</style>

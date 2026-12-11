<template>
  <div class="kaohestate-chart"
       :ref="ref"
       :style="rootStyle">
    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="content"
           @click="interaction(item,index,$event)"
           :style="statusStyle(item, index)">
        <span @click.stop="interactiondetail(item,index,$event)"
              :style="rowstyle(item, index)"
              :title="item.name">{{item.name}}</span>
      </div>
    </div>
    <el-dialog :title="curTitle"
               :visible.sync="previewDialog"
               append-to-body
               class="kaohedialog"
               width="1000px"
               @closed="dialogClosed"
               :close-on-click-modal="true">
      <bes-table :data="chartDataList"
                 :theadStyle="theadStyle"
                 :tablerow="tablerow"
                 :height="400"
                 :col-configs="colConfigs"> </bes-table>
      <div slot="footer"
           class="dialog-footer">
        <el-button type="primary"
                   @click="okClick">{{ $t("common.confirm") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { deepMerge, deepClone, isMob, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import BesTable from '@/views/editchart/data/BesTable.vue'
import kaohehealth from '@/assets/images/kaohehealth.png'
import kaohewarn from '@/assets/images/kaohewarn.png'
import kaohenodata from '@/assets/images/kaohenodata.png'
import kaohenostatus from '@/assets/images/kaohenostatus.png'
import { formatBg } from '@/utils/index.js'

export default {
  name: 'kaoheStateChart',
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
      tablerow: '',
      width: 0,
      height: 0,
      ref: 'kaoheStateChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        columncount: 3,
        fontSize: 12,
        borderRadius: 5,
        cardSet: '',
        autoClickEnable: false
      },
      mergedConfig: {},
      datas: [],
      itemWidth: 100,
      activeIndex: -1,
      $timer: null,
      chartDataList: [],
      colConfigs: [],
      previewDialog: false,
      curTitle: ''
    }
  },
  computed: {
    theadStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['background'] = mergedConfig.kaohedialogColor + ' !important'
      }
      return style
    },
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['justify-content'] = mergedConfig.hdirect
        style['align-content'] = mergedConfig.vdirect
      }
      return style
    },
    style () {
      let style = {}
      style['width'] = this.itemWidth + '%'
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        style['height'] = h + 'px'
      }
      return style
    },
    rowstyle () {
      return function (item, index) {
        let style = {}
        style['overflow'] = 'hidden'
        style['text-overflow'] = 'ellipsis'
        style['line-height'] = 'inherit'
        style['display'] = 'flex'
        style['align-items'] = 'center'
        style['width'] = 70 + '%'
        style['margin-right'] = 40 + '%'
        style['margin-left'] = 10 + '%'
        return style
      }
    },

    statusStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        let bg = ''
        let kaoheset = ''
        let shineAble = false
        kaoheset = mergedConfig.kaoheset
        let dd = []
        try {
          if (kaoheset) {
            dd = JSON.parse(kaoheset)
          }
        } catch (e) { }
        if (dd) {
          for (let d of dd) {
            let dv = d.value
            let bgimage = d.bgimage
            if (
              item.status === dv ||
              dv === item.name ||
              parseInt(dv) === item.status
            ) {
              bg = bgimage
              shineAble = d.shineAble
              break
            }
          }
        }
        if (bg === 'kaohehealth') {
          bg = kaohehealth
        } else if (bg === 'kaohewarn') {
          bg = kaohewarn
        } else if (bg === 'kaohenodata') {
          bg = kaohenodata
        } else if (bg === 'kaohenostatus') {
          bg = kaohenostatus
        } else {
          bg = formatBg(bg)
          if (bg.indexOf('http:') === 0) {
            bg = urlImageToBase64(bg)
          }
        }
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        style['border-image'] = `url(${bg}) 1 fill`
        style['font-size'] = (mergedConfig.titleFontSize || 12) + 'px'
        style['color'] = mergedConfig.titleColor || '#e3e3e3'
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: { BesTable },
  created () { },
  mounted () { },
  methods: {
    okClick () {
      this.previewDialog = false
    },
    dialogClosed () {
      this.chartDataList = []
      this.colConfigs = []
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.cField[0].fieldName
      let value = item.name
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    interactiondetail (item, index, event) {
      let items = item.dataList || []
      if (this.mergedConfig && this.mergedConfig.detailShowLast) {
        if (items.length > 0) {
          let tmp = items[items.length - 1]
          items = [tmp]
        }
      }
      this.chartDataList = items
      this.curTitle = item.name
      if (this.chartDataList.length > 0) {
        for (let name in this.chartDataList[0]) {
          let tem = {}
          tem.label = tem.prop = name
          this.colConfigs.push(tem)
        }
      }
      this.previewDialog = true
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcItemWidth () {
      const { mergedConfig, width } = this
      let columncount = 3
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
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
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.tablerow = this.mergedConfig.kaoherowset
      this.calcItemWidth()
      this.datas = this.mergedConfig.datas || []

      setTimeout(() => {
        if (this.$timer) {
          clearInterval(this.$timer)
          this.$timer = null
        }
        if (this.mergedConfig.autoClickEnable && this.datas.length > 0) {
          this.interaction(this.datas[0], 0, null)
          if (this.mergedConfig.autoLoop || !this.mergedConfig.firstok) {
            this.$timer = setInterval(() => {
              let nowindex = this.activeIndex + 1
              if (nowindex >= this.datas.length) {
                nowindex = 0
                if (!this.mergedConfig.autoLoop) {
                  clearInterval(this.$timer)
                  this.$timer = null
                  return
                }
              }
              this.interaction(this.datas[nowindex], nowindex, null)
            }, this.mergedConfig.autointerval * 1000)
          }
        }
      }, 10)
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
.kaohestate-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    padding: 5px;
    .content {
      display: flex;
      flex-wrap: nowrap;
      justify-content: center;
      height: 100%;
      border: 1px solid red;
    }
  }
}
</style>
<style lang="scss">
//  .kaohedialog .bestablewrap .bestable thead {
//   background: rgb(0, 186, 255) !important;
// }
</style>

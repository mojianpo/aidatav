<template>
  <div class="shaixuanbiaoge-chart" :ref="ref">
    <div class="searchform" :style="searchformStyle">
      <el-form inline label-position="right" style="text-align: left" :model="formdata">
        <el-form-item label="异常类型">
          <el-select
            v-model="formdata.abnormalType"
            placeholder="选择异常类型"
            :allow-create="false"
            :filterable="false"
            clearable
            size="mini"
            popper-class="popoverblue1"
            @change="abnormalTypeChanged"
            value-key="value" 
            label-key="label"
            :datas="abnormalTypes" 
          />
        </el-form-item>
        <el-form-item label="是否根因">
          <el-select
            v-model="formdata.rootCause"
            placeholder="选择是否根因"
            :allow-create="false"
            :filterable="false"
            :clearable="false"
            size="mini"
            popper-class="popoverblue1"
            @change="databaseNmaeChanged"
            value-key="value" 
            label-key="label"
            :datas="rootCauseList" 
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="formdata.status"
            placeholder="选择状态"
            :allow-create="false"
            :filterable="false"
            :clearable="false"
            size="mini"
            popper-class="popoverblue1"
            @change="statusChanged"
            value-key="value" 
            label-key="label"
            :datas="statusList" 
          />
        </el-form-item>
      </el-form>
    </div>
    <div class="lunbobiaogesub">
      <div class="tabs" v-if="tabs && tabs.length > 0">
        <div class="tab" v-for="(item, index) in tabs" :style="tabStyle(index)" @click="clicktab(index)" :key="index"
          :title="item || ''" v-html="item || '&nbsp;'">
        </div>
      </div>
      <div class="header" :style="headerstyle"
        v-if="mergedConfig && mergedConfig.showHeader && headerGroups && headerGroups.length > 0">
        <div class="header-item" v-for="(headerItem, i) in headerGroups" :key="headerItem + i"
          :style="columnGroupItemStyle(headerItem)" align="center" :title="titlereplace(headerItem.title)"
          v-text="titlereplace(headerItem.title)" />
      </div>
      <div class="header" :style="headerstyle" v-if="mergedConfig && mergedConfig.showHeader">
        <div class="header-item" v-for="(headerItem, i) in header" :key="headerItem + i" :style="`
            height: ${mergedConfig.headerHei}px;
            font-size: ${mergedConfig.headerFontSize}px;
            line-height: ${mergedConfig.headerHei}px;
            width: ${widths[i]};
          `" :align="aligns[i]" :title="titlereplace(headerItem)" v-text="titlereplace(headerItem)" />
        <div class="header-item" :style="`
            height: ${mergedConfig.headerHei}px;
            font-size: ${mergedConfig.headerFontSize}px;
            line-height: ${mergedConfig.headerHei}px;
            width: 100px;
          `" align="left" title="操作" v-text="'操作'" />
      </div>
      <div v-if="mergedConfig" class="rows" :style="rowsStyle">
        <div class="row-item" v-for="(row, ri) in rows" :key="row.toString() + row.scroll" @mouseover="rowItemMouseover"
          @mouseout="rowItemMouseout" :style="rowstyle(ri, row)">
          <div class="ceil" v-for="(ceil, ci) in row.ceils" :key="ri + ci" :style="ceilStyle(ci, ceil, row)"
            :align="aligns[ci]" @click="emitEvent(ri, ci, row, ceil, $event)">
            <!--<el-tooltip :content="formatCeil(ceil,ci,true)"-->
            <!--placement="bottom-start">-->
            <!--<span class="contentspan" v-html="formatCeil(ceil,ci)" :style="spanstyle(ci)"></span>-->
            <!--</el-tooltip>-->
            <span class="contentspan" v-html="formatCeil(ceil, ci)" :title="formatCeil(ceil, ci, true)"
              :style="spanstyle(ci)"></span>
          </div>
          <div class="ceil" style="width: 100px">
            <span class="contentspan" :style="spanstyle(row.ceils.length)">
              <el-tooltip content="趋势查看" placement="bottom">
                <i class="el-icon-news" @click.stop="clickqushi(ri, row.ceils, row, $event, 'trend')"
                  style="font-size: 16px;margin-right: 10px; cursor: pointer;"></i>
              </el-tooltip>
              <el-popover placement="right" width="80" trigger="click" :open-delay="0" :close-delay="0"
                popper-class="mypopover1" :visible-arrow="false" :ref="`popoverRightMenu${row.rowIndex}`">
                <div style="padding: 12px" @mouseover="rowItemMouseover" @mouseout="rowItemMouseout">
                  <div class="popoveritem" v-if="row.ceils && row.ceils[0] !== '智能预测异常'">
                    <span type="text" class="dashboard_item_func"
                      @click="clickqushi(ri, row.ceils, row, $event, 'rootCause')">{{ "根因查看" }}</span>
                  </div>
                  <div class="popoveritem" v-if="row.ceils && row.ceils[0] !== '智能预测异常'">
                    <span type="text" class="dashboard_item_func"
                      @click="clickqushi(ri, row.ceils, row, $event, 'process')">{{ "流程查看" }}</span>
                  </div>
                  <div class="popoveritem">
                    <span type="text" class="dashboard_item_func"
                      @click="clickqushi(ri, row.ceils, row, $event, 'alarm')">{{ "告警查看" }}</span>
                  </div>
                </div>
                <span type="text" slot="reference" class="el-icon-more" style="font-size: 16px;cursor: pointer;"></span>
              </el-popover>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import { Base64 } from 'js-base64'
import $ from 'jquery'

export default {
  name: 'shaixuanbiaogeChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data() {
    return {
      formdata: {
        abnormalType: '',
        rootCause: '',
        status: ''
      },
      abnormalTypes: [
        {
          value: '',
          label: '全部'
        },
        {
          value: 'metric',
          label: '指标辨析异常'
        },
        {
          value: 'forecast',
          label: '智能预测异常'
        },
        {
          value: 'log',
          label: '日志解析异常'
        }
      ],
      databaseNames: [],
      rootCauseList: [
        {
          value: -1,
          label: '全部'
        },
        {
          value: 0,
          label: '否'
        },
        {
          value: 1,
          label: '是'
        }
      ],
      statusList: [
        {
          value: -1,
          label: '全部'
        },
        {
          value: 0,
          label: '未定位'
        },
        {
          value: 1,
          label: '已定位'
        },
        {
          value: 2,
          label: '已自愈'
        },
        {
          value: 3,
          label: '无法脚本自愈'
        }
      ],
      status: '',
      startendTime: [new Date().getTime() - 1 * 60 * 60 * 1000, new Date().getTime()],
      clickable: false,
      $timer: null,
      $animationTimer: null,
      ref: 'lunbobiaoge',
      defaultConfig: {
        header: [],
        headerGroups: [],
        data: [],
        rowNum: 5,
        waitTime: 2000,
        headerHeight: 35,
        columnWidth: [],
        align: [],
        loopPlay: false,
        showNo: false,
        colorSet: false,
        indexHeader: '#',
        carousel: 'single'
      },
      columntextcolors: [],
      mergedConfig: null,
      header: [],
      headerGroups: [],
      rowsData: [],
      rows: [],
      widths: [],
      groupWidths: [],
      heights: [],
      avgHeight: 0,
      aligns: [],
      animationIndex: 0,
      animationHandler: '',
      updater: 0,
      dataParam: {},
      tabs: [],
      tabsmap: {},
      curIndex: 0
    }
  },
  computed: {
    rowsStyle() {
      let style = {}
      if (this.mergedConfig) {
        if (!this.mergedConfig.loopPlay) {
          style['height'] = this.mergedConfig.rowsheight + 'px'
          style['overflow'] = 'auto'
        }
      }
      return style
    },
    columnGroupItemStyle() {
      return function (item) {
        let style = {}

        if (this.mergedConfig) {
          style['height'] = this.mergedConfig.headerHei + 'px'
          style['font-size'] = this.mergedConfig.headerFontSize + 'px'
          style['line-height'] = this.mergedConfig.headerHei + 'px'
          style['color'] = this.mergedConfig.headerColor
        }
        let start = item.start
        let end = item.end
        let w = 0
        let wunit = 'px'
        for (; start <= end; start++) {
          let vv = this.widths[start]
          if (('' + vv).indexOf('%') > 0) {
            wunit = '%'
          }
          w = w + parseInt(vv)
        }
        style['width'] = w + wunit
        return style
      }
    },
    tabStyle() {
      return function (index) {
        let style = {}
        if (!this.mergedConfig) {
          return style
        }

        let bgcolor = this.mergedConfig.bgcolor
        this.$set(style, 'width', this.mergedConfig.tabprecent + '%')
        if (this.curIndex === index) {
          style['color'] = this.mergedConfig.tabactcolor
          bgcolor = this.mergedConfig.bgactcolor
        } else {
          style['color'] = this.mergedConfig.tabcolor
        }
        style['overflow'] = 'hidden'
        style['font-size'] = this.mergedConfig.tabFontSize + 'px'
        style['line-height'] = this.mergedConfig.tabheight + 'px'
        style['border'] = '1px solid'

        let v = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.98 35.45"><defs><style>.cls-1{fill:${bgcolor};opacity:0.2;}.cls-2{fill:${bgcolor};}.cls-3{fill:${bgcolor};}</style></defs><title></title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><polygon class="cls-1" points="155.91 0 152.16 0 0.45 0 0.45 35.45 145.23 35.45 155.91 35.45 157.79 35.45 192.98 0 155.91 0"/><polygon class="cls-2" points="0 0 0 35.45 157.35 35.45 192.53 0 0 0"/><path class="cls-3" d="M188,2.06l-31.1,31.34H2.51V2.06H188M193,0H.45V35.45H157.8L193,0Z"/></g></g></svg>`

        let cc = parseInt(100 / this.mergedConfig.tabprecent)
        if (cc && !isNaN(cc)) {
          let vv = index % cc
          if (vv > 0) {
            v = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 225.42 35.45"><defs><style>.cls-1{fill:${bgcolor};}</style></defs><title></title><g id="图层_2" data-name="图层 2"><g id="图层_1-2" data-name="图层 1"><polygon class="cls-1" points="35.18 0 0 35.45 190.24 35.45 225.42 0 35.18 0"/></g></g></svg>`
            style['transform'] =
              'translate(' + this.mergedConfig.transx * vv + 'px' + ', 0px)'
          } else {
          }
        }
        v = 'data:image/svg+xml;base64,' + Base64.encode(v)

        style['border-image'] = 'url(' + v + ') 1 fill'

        return style
      }
    },
    spanstyle() {
      return function (ci) {
        let style = {}

        if (this.mergedConfig && this.mergedConfig.linkColumn) {
          let arr = this.mergedConfig.linkColumn.split(',')
          if (arr.indexOf(ci + '') >= 0) {
            style['text-decoration'] = this.clickable ? 'underline' : 'none'
          }
        }
        return style
      }
    },
    ceilStyle() {
      return function (ci, ceil, row) {
        let style = {}
        if (!this.mergedConfig) {
          return style
        }
        if (Array.isArray(ceil)) {
          style['display'] = 'none'
        }
        style['width'] = this.widths[ci]
        if (this.mergedConfig.showNo && ci === 0) {
          style['color'] = this.mergedConfig.nocharcolor
          if (this.mergedConfig.noborderimage) {
            style['background-repeat'] = 'no-repeat'
            style['background-position'] = 'center center'
            style['background-size'] = (this.mergedConfig.nobordersize || 65) + '%'
            let borderImage = formatBg(this.mergedConfig.noborderimage)
            if (borderImage.indexOf('http:') === 0) {
              borderImage = urlImageToBase64(borderImage)
            }
            style['background-image'] = 'url(' + borderImage + ')'
          }
        }

        let hasColor = false
        if (this.mergedConfig.colorField) {
          let label = this.header[ci]
          if (label === this.mergedConfig.colorField) {
            let colormap = this.mergedConfig.colormap || {}
            let stateFieldIndex = this.mergedConfig.stateFieldIndex
            let tem = null
            if (stateFieldIndex >= 0) {
              tem = row.ceils[stateFieldIndex]
            }

            let color = colormap[tem] || ''
            if (color.length > 0) {
              hasColor = true
              if (this.mergedConfig.colorFieldType === 'color') {
                style['color'] = color
              } else {
                if (this.mergedConfig.colorSet) {
                  style['background'] = 'no-repeat'
                  style['background-position'] = 'center'
                  style['background-image'] = 'radial-gradient(farthest-side at 10% 0px, ' + color + ' 100%,' + color + ')'
                  style['background-size'] = `100% ${this.mergedConfig.itemBgSize}%`
                } else {
                  style[this.mergedConfig.colorFieldType] = color
                }
              }
            }
          }
        }
        if (!hasColor && this.columntextcolors && this.columntextcolors.length > ci) {
          let cc = this.columntextcolors[ci]
          if (cc) {
            style['color'] = cc
          }
        }
        return style
      }
    },
    headerstyle() {
      let style = {}
      if (!this.mergedConfig) {
        return style
      }
      style['color'] = this.mergedConfig.headerColor
      style['height'] = this.mergedConfig.headerHei + 'px'
      style['line-height'] = this.mergedConfig.headerHei + 'px'
      style['color'] = this.mergedConfig.headerColor
      style['background-color'] = this.mergedConfig.headerBGC
      style['border-bottom'] = '1px solid ' + this.mergedConfig.headerBottomLineBGC
      return style
    },
    rowstyle() {
      return function (ri, row) {
        let style = {}
        style['height'] = this.heights[ri] + 'px'
        style['line-height'] = this.heights[ri] + 'px'
        if (!this.mergedConfig) {
          return style
        }
        if (this.mergedConfig.colorSet) {
          if (ri % 2 === 0) {
            let cc = this.mergedConfig.oddRowBGC
            style['background-image'] = `radial-gradient(farthest-side ellipse at 10% 0,${cc} 100%,${cc}) `
          } else {
            let cc = this.mergedConfig.evenRowBGC
            style['background-image'] = `radial-gradient(farthest-side ellipse at 10% 0,${cc} 100%,${cc}) `
          }

          style['border-bottom'] =
            '1px solid ' + this.mergedConfig.bottomLineBGC
        }
        style['background-size'] = `100% ${this.mergedConfig.itemBgSize}%`
        if (this.mergedConfig.stateField) {
          let colormap = this.mergedConfig.colormap || {}
          let st
          row.ceils.forEach(e => {
            if (Array.isArray(e)) {
              st = e
            }
          })
          if (st === undefined || st === null) {
            st = ''
          }
          let tem
          if (st.length > 0) {
            tem = st[0][this.mergedConfig.stateField] || ''
          }
          let color = colormap[tem] || ''
          if (color.length > 0 && !this.mergedConfig.colorField) {
            style['background-color'] = color
          }
        }
        style['font-size'] = this.mergedConfig.biaogeFontSize + 'px'
        style['cursor'] = this.clickable ? 'pointer' : 'auto'

        return style
      }
    },
    chartstyle() {
      let style = {}
      let allHeight = this.height
      if (this.mergedConfig && this.tabs && this.tabs.length > 0) {
        let ch = this.mergedConfig.tabheight
        if (ch) {
          allHeight = allHeight - ch
        }
      }

      if (this.header && this.mergedConfig) {
        allHeight = allHeight - (this.header.length ? this.mergedConfig.headerHeight : 0)
        if (this.mergedConfig.showHeader && this.headerGroups && this.headerGroups.length > 0) {
          allHeight = allHeight - (this.header.length ? this.mergedConfig.headerHeight : 0)
        }
      }
      allHeight = allHeight - 40
      style['height'] = allHeight + 'px'
      if (this.mergedConfig && !this.mergedConfig.loopPlay) {
        style['overflow-y'] = 'auto'
      }
      return style
    }
  },
  watch: {
    rows: {
      handler(newVal) {
        // console.log(newVal)
      }
    }
  },
  components: {},
  created() { },
  mounted() { },
  methods: {
    titlereplace(title) {
      if (this.mergedConfig && this.mergedConfig.fieldMap) {
        let fieldMap = JSON.parse(this.mergedConfig.fieldMap) || {}
        if (fieldMap && fieldMap[title]) {
          return fieldMap[title]
        }
      }
      return title
    },
    rowItemMouseover() {
      this.stopAnimation()
    },
    rowItemMouseout() {
      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        this.animation()
      }
    },
    searchformStyle() {
      let style = {}
      style['width'] = '100%'
      style['height'] = '50px'
      style['display'] = 'flex'
      style['justify-content'] = 'center'
      style['align-items'] = 'flex-end'
      style['position'] = 'relative'
      return style
    },
    abnormalTypeChanged(val) {
      this.addVGFSData('anomalyType', 'anomalyType', val)
      this.$parent.$parent.refresh()
    },
    databaseNmaeChanged(val) {
      this.addVGFSData('rootCause', 'rootCause', val)
      this.$parent.$parent.refresh()
    },
    statusChanged(val) {
      this.addVGFSData('status', 'status', val)
      this.$parent.$parent.refresh()
    },
    timechanged(e) {
      // debugger
      // [1628438400000, 1629993600000, __ob__: kt]  'e608026fc0794a5396be61ce10e90f82'
      this.buildCurrentPageForLocalData()
    },
    refreshHeadGroups(arr) {
      if (arr && this.headerGroups && arr.length === this.headerGroups.length) {
        for (let i = 0; i < arr.length; i++) {
          let v = arr[i] || ''
          this.headerGroups[i].title = this.headerGroups[i].name + v
        }
      }
    },
    clicktab(index) {
      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
      this.curIndex = index

      this.showTab()
      if (this.mergedConfig.loopTab) {
        this.$timer = setInterval(() => {
          this.curIndex++
          this.showTab()
        }, this.mergedConfig.interval * 1000)
      }
    },
    showTab() {
      const { stopAnimation } = this
      stopAnimation()
      if (this.curIndex >= this.tabs.length) {
        this.curIndex = 0
      }
      if (this.tabs.length > 0) {
        this.mergedConfig.data = this.tabsmap[this.tabs[this.curIndex]] || []
      }
      const { calcHeaderData, calcRowsData, calcWidths, calcColors, calcHeights, calcAligns, calcFilter } = this
      calcHeaderData()
      calcRowsData()
      calcWidths()
      calcColors()
      calcHeights()
      calcAligns()
      calcFilter()
      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        this.animation()
      }
    },
    formatCeil(ceil, ci, titleAble) {
      let headeritem = this.header[ci]
      if (ceil === 'NaN' || ceil === 'null' || ceil === 'undefined') {
        return null
      }
      if (ceil === null || ceil === undefined) {
        return ceil
      }
      const { mergedConfig } = this
      if (!mergedConfig) return ceil

      if (mergedConfig.showNo && ci === 0) {
        if (mergedConfig.nochar && mergedConfig.nochar !== '') {
          return mergedConfig.nochar
        }
      }
      if (typeof ceil === 'string') {
        let i = 0
        if (!mergedConfig.showNo) {
          i = ci
        } else {
          i = ci - 1
        }
        if (mergedConfig.showImage && i > -1) {
          if (
            mergedConfig.setFieldImage[i] &&
            mergedConfig.setFieldImage[i].type === 'text'
          ) {
            return ceil
          } else if (
            mergedConfig.setFieldImage[i] &&
            mergedConfig.setFieldImage[i].type === 'image'
          ) {
            let src = formatBg(ceil)
            if (titleAble) {
              return ceil
            }
            let imgstyle = mergedConfig.imgstyle || ''
            let html = `<div title="${ceil}" style="width: 100%;height: 100%;display: flex;flex-direction: row;align-items: center;justify-content: center;flex-wrap: nowrap;"><img src="${src}" alt="" style="height: 90%;${imgstyle}" /></div>`
            return html
          }
        } else {
          if (titleAble && ceil.replace) {
            let regex = /<[^>]+>/ig
            return ceil.replace(regex, '')
          }
          return ceil
        }
      }

      if (mergedConfig.processBarEnable) {
        if (!mergedConfig.ratioField || mergedConfig.ratioField === headeritem) {
          let sumvalue = parseFloat(mergedConfig.sumvalue)
          if (isNaN(sumvalue) || sumvalue === 0) {
            sumvalue = 1
          }
          let tiaoHeight = mergedConfig.tiaoHeight
          let v = (ceil * 100) / sumvalue
          let bgcolor = mergedConfig.bgcolor

          let gradientColors = mergedConfig.gradientColors
          // if (mergedConfig.colorSet) {
          //   gradientColors = [mergedConfig.oddRowBGC, mergedConfig.evenRowBGC]
          // }

          let value = v || 0
          if (value > 100) {
            value = 100
          }
          if (('' + value).indexOf('.') > 0) {
            value = value.toFixed(2)
          }
          if (value < 0.000001) {
            value = '0.00%'
          } else {
            value = value + '%'
          }
          let c0 = gradientColors[0]
          let c1 = gradientColors[1]

          let bg = `linear-gradient(to right, ${c0} 30%, ${c1} 100%)`
          if (titleAble) {
            return value
          }
          let html = `<div style="width: 100%;height: 100%;display: flex;flex-direction: row;align-items: center;justify-content: center;flex-wrap: nowrap;align-content: flex-start;"><div class="progress-bar" style="width: 50%;border-radius: 50%;height: 100%;border-radius: 5px;height:${tiaoHeight}px;background-color:${bgcolor}"><div class="progress-bar-bar" style=" height: 100%;overflow: hidden;border-radius: 5px;width:${value};background:${bg}"></div></div><div class="process-bar-bar2" style="width:50%;height: 100%;overflow: hidden;">&nbsp;${value}</div></div>`

          return html
        } else {
          if (mergedConfig.formatterNum) {
            return numberGolbalFormat(mergedConfig.formatterNum, ceil)
          } else {
            if (titleAble && ceil.replace) {
              let regex = /<[^>]+>/ig
              return ceil.replace(regex, '')
            }
            return ceil
          }
        }
      } else {
        if (mergedConfig.formatterNum) {
          return numberGolbalFormat(mergedConfig.formatterNum, ceil)
        } else {
          if (titleAble && ceil.replace) {
            let regex = /<[^>]+>/ig
            return ceil.replace(regex, '')
          }
          return ceil
        }
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.calcData()
      if (this.$animationTimer) {
        clearInterval(this.$animationTimer)
        this.$animationTimer = null
      }
      this.$animationTimer = setInterval(() => {
        // this.autoShowDom()
      }, 10000)
    },
    autoShowDom() {
      if (this.$refs[this.ref]) {
        let arr = this.$refs[this.ref].querySelectorAll('.contentspan')
        if (arr) {
          for (let span of arr) {
            if (span.scrollWidth > span.clientWidth || span.offsetWidth > span.clientWidth) {
              // 有滚动条
              let v = span.scrollWidth - span.clientWidth
              if (v <= 0) {
                v = span.offsetWidth - span.clientWidth
              }
              v = v + 10
              v = -v
              $(span).css('left', v + 'px')
              setTimeout(() => {
                $(span).css('left', '0px')
              }, 5000)
            }
          }
        }
      }
    },
    onResize() {
      const { mergedConfig, calcWidths, calcColors, calcHeights } = this

      if (!mergedConfig) return

      calcWidths()
      calcColors()
      calcHeights()
    },
    calcData() {
      const { stopAnimation, mergeConfig } = this
      stopAnimation()
      mergeConfig()
      this.showTab()
      if (this.mergedConfig.loopTab && this.mergedConfig.groupfield !== '') {
        this.$timer = setInterval(() => {
          this.curIndex++
          this.showTab()
        }, this.mergedConfig.interval * 1000)
      }
    },
    mergeConfig() {
      let { dataParam, defaultConfig } = this

      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.tabs = this.mergedConfig.tabs || []
      this.tabsmap = this.mergedConfig.tabsmap || {}
      if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
        this.clickable = true
      }

      this.curIndex = 0
      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
    },
    calcHeaderData() {
      let { header, showNo, indexHeader, headerGroups } = this.mergedConfig
      if (!header || !header.length) {
        header = []
      }
      if (!headerGroups || !headerGroups.length) {
        headerGroups = []
      }
      header = [...header]
      headerGroups = [...headerGroups]
      if (showNo) header.unshift(indexHeader)
      this.header = header
      this.headerGroups = headerGroups
    },
    calcRowsData() {
      let { data, showNo, rowNum } = this.mergedConfig
      if (showNo) {
        data = data.map((row, i) => {
          row = [...row]

          const indexTag = `<span class="index">${i + 1}</span>`

          row.unshift(indexTag)

          return row
        })
      }
      data = data.map((ceils, i) => ({ ceils, rowIndex: i }))

      const rowLength = data.length

      if (rowLength > rowNum && rowLength < 2 * rowNum) {
        // data = [...data, ...data]
      }

      data = data.map((d, i) => ({ ...d, scroll: i }))

      this.rowsData = data
      this.rows = data
    },
    calcFilter() {
      // if (this.dataParam.srcdata) {
      //   let data = this.dataParam.srcdata.slice()
      //   let obj = {}
      //   let filterArr = data.reduce((cur, next) => {
      //     let a = obj[next.title] ? '' : (obj[next.title] = true && cur.push(next))
      //     console.log(a)
      //     return cur
      //   }, [])
      //   filterArr.forEach(item => {
      //     this.databaseNames.push({
      //       value: item.title
      //     })
      //   })
      // }
      if (!this.getVGFSData('anomalyType', 'anomalyType')) {
        this.addVGFSData('anomalyType', 'anomalyType', '')
      } else {
        this.formdata.abnormalType = this.getVGFSData('anomalyType', 'anomalyType')
      }
      if (!this.getVGFSData('status', 'status')) {
        this.addVGFSData('status', 'status', -1)
      } else {
        this.formdata.status = this.getVGFSData('status', 'status')
      }
      if (!this.getVGFSData('rootCause', 'rootCause') && this.getVGFSData('rootCause', 'rootCause') !== 0) {
        this.addVGFSData('rootCause', 'rootCause', -1)
      } else {
        this.formdata.rootCause = this.getVGFSData('rootCause', 'rootCause')
      }
    },
    buildCurrentPageForLocalData() {
      if (this.dataParam.srcdata) {
        let filtered = this.dataParam.srcdata.slice()
        if (this.formdata) {
          Object.entries(this.formdata).forEach((item) => {
            const key = item[0]
            const value = item[1]
            if (value !== null && (value !== '' || (typeof value === 'boolean'))) {
              filtered = filtered.filter((e) => {
                if (this.filterFun) {
                  return this.filterFun(item, e)
                } else {
                  if (typeof e[key] === 'string') {
                    return e[key].toLowerCase().indexOf(value.toLowerCase().trim()) > -1
                  }
                  return e[key] === value
                }
              })
            }
          })
        }
      }
    },
    calcColors() {
      const { mergedConfig } = this
      let { header, showNo } = mergedConfig

      let columnNum = 0
      if (header.length) {
        columnNum = header.length
      }
      if (columnNum === 0) {
        columnNum = 1
      }
      if (showNo) {
        columnNum = columnNum + 1
      }
      let cc = []
      if (
        mergedConfig &&
        mergedConfig.columntextcolors) {
        cc = mergedConfig.columntextcolors.split(';')
      }
      const cs = new Array(columnNum).fill('')

      this.columntextcolors = deepMerge(cs, cc)
    },
    calcWidths() {
      const { width, mergedConfig } = this
      let { columnWidth, header, showNo } = mergedConfig

      let columnNum = 0
      if (header.length) {
        columnNum = header.length
      }
      if (columnNum === 0) {
        columnNum = 1
      }
      if (showNo) {
        columnNum = columnNum + 1
      }
      if (
        mergedConfig &&
        mergedConfig.columnWidths &&
        mergedConfig.columnWidths !== ''
      ) {
        let cc = mergedConfig.columnWidths.split(',')
        if (cc && cc.length >= columnNum) {
          columnWidth = cc
        }
      }
      const avgWidth = width / columnNum

      const widths = new Array(columnNum).fill(avgWidth + 'px')

      this.widths = deepMerge(widths, columnWidth)
    },
    calcHeights(onresize = false) {
      const { height, mergedConfig, header } = this
      /// ///////////////////////////////////////////////////
      const { rowNum, data, headerHei } = mergedConfig

      let allHeight = height - 41
      let padding = 0
      if (mergedConfig.dataJson) {
        padding = mergedConfig.dataJson.padding
      }
      let h = 35
      if (padding) {
        let parr = padding.split(' ')
        if (parr.length === 4 || parr.length === 3) {
          h = parseInt(parr[2]) + headerHei
        } else {
          h = parseInt(parr[0]) + headerHei
        }
      } else {
        h = 60
      }
      if (this.headerGroups && this.headerGroups.length > 0) {
        h = h + 30
      }
      allHeight = allHeight - h
      if (this.mergedConfig && this.tabs && this.tabs.length > 0) {
        let ch = this.mergedConfig.tabheight
        if (ch) {
          allHeight = allHeight - ch
        }
      }

      if (header.length) allHeight -= headerHei
      let avgHeight = allHeight / rowNum
      if (!avgHeight) {
        avgHeight = 35
      }
      if (mergedConfig.rowHeight) {
        this.avgHeight = mergedConfig.rowHeight
      } else {
        this.avgHeight = avgHeight
      }

      if (!onresize) this.heights = new Array(data.length).fill(this.avgHeight)
    },
    calcAligns() {
      const { header, mergedConfig } = this

      const columnNum = header.length

      let aligns = new Array(columnNum).fill('left')
      if (this.mergedConfig.columnAligns) {
        let columnAligns = this.mergedConfig.columnAligns.split(',')
        for (let i = 0; i < columnNum; i++) {
          if (columnAligns.length > 0 && i < columnAligns.length) {
            aligns[i] = columnAligns[i]
          }
        }
      }

      const { align } = mergedConfig

      this.aligns = deepMerge(aligns, align)
    },
    async animation(start = false) {
      let {
        avgHeight,
        animationIndex,
        mergedConfig,
        rowsData,
        animation,
        updater
      } = this

      const { waitTime, carousel, rowNum } = mergedConfig

      const rowLength = rowsData.length

      if (rowNum >= rowLength) return

      if (start) {
        await new Promise(resolve => setTimeout(resolve, waitTime))
        if (updater !== this.updater) return
      }

      const animationNum = carousel === 'single' ? 1 : rowNum

      let rows = rowsData.slice(animationIndex)
      rows.push(...rowsData.slice(0, animationIndex))

      this.rows = rows
      this.heights = new Array(rowLength).fill(avgHeight)

      await new Promise(resolve => setTimeout(resolve, 300))
      if (updater !== this.updater) return

      this.heights.splice(0, animationNum, ...new Array(animationNum).fill(0))

      animationIndex += animationNum

      const back = animationIndex - rowLength
      if (back >= 0) animationIndex = back

      this.animationIndex = animationIndex
      this.animationHandler = setTimeout(animation, waitTime - 300)
    },
    stopAnimation() {
      const { animationHandler, updater } = this

      this.updater = (updater + 1) % 999999

      if (!animationHandler) return

      clearTimeout(animationHandler)
    },
    emitEvent(ri, ci, row, ceil, event) {
      let label = ''
      let value = ceil
      let data = {
        row: row,
        value: ceil,
        rowIndex: ri,
        columnIndex: ci,
        srcitem: this.dataParam.srcdata[ri]
      }
      label = this.header[ci]

      try {
        if (!event) {
          event = window.event
        }
      } catch (e) { }
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }

      this.rightMenu(label, value, pos, data)
    },
    clickqushi(ri, ci, row, event, type) {
      var dataValue = this.dataParam.srcdata[row.rowIndex]
      let startTime = this.getVGFSData('startTime', 'startTime')
      let endTime = this.getVGFSData('endTime', 'endTime')
      window.parent.postMessage({ type: type, data: dataValue, time: { startTime, endTime } }, '*')
      // console.log(this.$refs[`popoverRightMenu${row.rowIndex}`])
      this.$refs[`popoverRightMenu${row.rowIndex}`][0].doClose()
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement,
            item
          )
        }
      }
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      this.initWH(true)
    }
  },
  beforeDestroy() {
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
    if (this.$animationTimer) {
      clearInterval(this.$animationTimer)
      this.$animationTimer = null
    }
    this.dataParam = {}
    if (this.$refs.lunbobiaogeElement) {
      this.$refs.lunbobiaogeElement.innerHTML = ''
    }
    const { stopAnimation } = this

    stopAnimation()
  }
}
</script>

<style lang="scss" scoped>
.shaixuanbiaoge-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
  overflow: hidden;

  .lunbobiaogesub {
    overflow: hidden;
    height: inherit;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .tabs {
    width: 100%;
    display: flex;
    line-height: 35px;
    overflow: hidden;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: wrap;

    .tab {
      flex-shrink: 0;
      text-align: center;
      align-self: center;
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: center;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin-bottom: 5px;
    }
  }

  .text {
    padding: 0 10px;
    box-sizing: border-box;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header {
    display: flex;
    flex-direction: row;
    line-height: 35px;
    height: 35px;

    .header-item {
      padding: 0 10px;
      box-sizing: border-box;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: all 0.3s;
    }
  }

  ::-webkit-scrollbar {
    display: none;
  }

  .rows {
    flex: 1;
    overflow: hidden;
    position: relative;

    .row-item {
      display: flex;
      transition: all 0.3s;
      overflow: hidden;
      background-position: center;
      background-repeat: no-repeat;
    }

    .ceil {
      padding: 0 10px;
      box-sizing: border-box;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      position: relative;

      .contentspan {
        width: 100%;
        display: block;
        white-space: nowrap;
        transition-duration: 3s;
        transition-property: left;
        left: 0;
        position: absolute;
        padding: 0 10px;
        height: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    .index {
      border-radius: 3px;
      padding: 0px 3px;
    }
  }

  ::v-deep .el-popover {
    background: #000000;
  }
}

::v-deep .el-form-item__label {
  color: #fff;
}

::v-deep .el-date-editor {
  width: 100%;
}

::v-deep .el-form-item {
  margin-bottom: 5px !important;
}

.dashboard_item_func {
  color: #fff !important;
  cursor: pointer;
  font-size: 12px;

  &:hover {
    color: #4B6EEF !important;
  }
}
</style>

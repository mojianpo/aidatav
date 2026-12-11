<template>
  <div class="listcomparison-chart"
       :style="rootStyle"
       :ref="ref">
    <div class="listcomparisonsub">
      <div class="tabs"
           v-if="tabs && tabs.length > 0">
        <div class="tab"
             v-for="(item,index) in tabs"
             :style="tabStyle(index)"
             @click="clicktab(index)"
             :key="index"
             :title="item || ''"
             v-html="item || '&nbsp;'">
        </div>
      </div>
      <div class="header"
           :style="headerstyle"
           v-if="mergedConfig && mergedConfig.showHeader">

        <div class="header-item"
             v-for="(headerItem, i) in headers"
             :key="headerItem + i"
             :align="aligns[i]"
             :title="titlereplace(headerItem)">
          <div v-if="!Array.isArray(headerItem)"
               :style="`
          height: ${mergedConfig.headerHei}px;
          font-size: ${mergedConfig.headerFontSize}px;
          line-height: ${mergedConfig.headerHei}px;
          width: ${widths[i]};
        `"
               v-text="headerItem"></div>
          <div v-else
               :style="`
          height: ${mergedConfig.headerHei}px;
          font-size: ${mergedConfig.headerFontSize}px;
          line-height: ${mergedConfig.headerHei}px;
          width: ${widths[i]};
        `">
            <div v-if="headerItem.length>1">
              <span v-text="headerItem[0]"></span>
              <i>/</i>
              <span v-text="headerItem[1]"></span>
            </div>
            <div v-if="headerItem.length===1">
              <span v-text="headerItem[0]"></span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="mergedConfig"
           class="rows"
           :style="{overflow:mergedConfig.loopPlay?'hidden':'auto'}">
        <div class="row-item"
             v-for="(item, index) in rows"
             :key="item"
             @mouseover="rowItemMouseover"
             @mouseout="rowItemMouseout"
             :style="rowstyle(index,item)">
          <div class="ceil"
               v-for="(ceil, ci) in item.ceils"
               :key="index + ci"
               :style="ceilStyle(ci,ceil,item)"
               :align="aligns[ci]"
               :title="formatCeil(ceil,ci,true)"
               @click="emitEvent(index, ci, item, ceil,$event)">
            <span v-if="!Array.isArray(ceil)"
                  class="contentspan"
                  v-html="formatCeil(ceil,ci)"
                  :style="spanstyle(ceil,ci)"></span>
            <div v-else
                 class="grad-span"
                 :style="formatAligns(aligns[ci])">
              <span v-if="ceil.length>1"
                    class="cont-span">{{titleformart(ceil[0]) + '/' + titleformart(ceil[1])}} </span>
              <span v-if="ceil.length===1"
                    class="cont-span">{{titleformart(ceil[0])}} </span>
              <div class="gradient-color"
                   :style="offsetPos">
                <div v-for="(c,i) in ceil"
                     :key="c"
                     :style="calColorArea(c,i,ceil)"
                     class="colorSpan"></div>
              </div>
            </div>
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
  name: 'listcomparisonChart',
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
      clickable: false,
      $timer: null,
      $animationTimer: null,
      ref: 'listcomparisonElement',
      defaultConfig: {
        header: [],
        headerGroups: [],
        data: [],
        waitTime: 2000,
        headerHeight: 35,
        columnWidth: [],
        align: [],
        loopPlay: false,
        showNo: false,
        indexHeader: '#',
        carousel: 'single',
        headerBottom: 'transparent',
        headerMarginTop: 0,
        liColor: '#333'
      },
      columntextcolors: [],
      mergedConfig: null,
      header: [],
      headers: [],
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
    rootStyle () {
      let style = {}
      if (!this.mergedConfig) {
        return style
      }
      style['margin-top'] = this.mergedConfig.headerMarginTop + 'px'

      return style
    },
    formatAligns () {
      return function (align) {
        let style = {}
        if (align && align !== '') {
          style['justify-content'] = align
        }
        return style
      }
    },
    calColorArea () {
      return function (val, index, sumArr) {
        let style = {}
        let sum = 0
        let ratio = 1
        if (Array.isArray(sumArr) && sumArr.length > 1) {
          sumArr.forEach(v => {
            sum += Number(v)
          })
          ratio = val / sum
          if (this.mergedConfig) {
            if (index === 0) {
              style['background-image'] = `linear-gradient(${
                this.mergedConfig.leftGradientColor
              })`
            }
            if (index === 1) {
              style['background-image'] = `linear-gradient(${
                this.mergedConfig.rightGradientColor
              })`
            }
          }
          style['width'] = ratio * 100 + '%'
        } else if (Array.isArray(sumArr) && sumArr.length === 1) {
          sum = this.dataParam.config.data[0][1][0]
          ratio = val / sum
          // console.log(ratio)
          if (this.mergedConfig) {
            if (index === 0) {
              style['background-image'] = `linear-gradient(${
                this.mergedConfig.leftGradientColor
              })`
            }
          }
          style['width'] = ratio * 100 + '%'
        }

        return style
      }
    },
    tabStyle () {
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
    spanstyle () {
      return function (ceil, ci) {
        let style = {}
        if (this.mergedConfig && this.mergedConfig.columnStyle) {
          let label = this.header[ci]
          if (ceil === 'NaN' || ceil === 'null' || ceil === 'undefined') {
            ceil = ''
          }
          if (ceil === null || ceil === undefined) {
            ceil = ''
          }
          let js = this.mergedConfig.columnStyle
          try {
            if (js.indexOf('return') === -1) {
              js = 'return ' + js
            }
            // eslint-disable-next-line no-new-func
            let func = new Function('name', 'value', 'index', js)
            let v = func(label, ceil, ci)
            if (v) {
              style = v
            }
          } catch (e) {}
        }
        if (this.mergedConfig && this.mergedConfig.linkColumn) {
          let arr = this.mergedConfig.linkColumn.split(',')
          if (arr.indexOf(ci + '') >= 0) {
            style['text-decoration'] = this.clickable ? 'underline' : 'none'
          }
        }

        return style
      }
    },
    ceilStyle () {
      return function (ci, ceil, row) {
        let style = {}
        if (!this.mergedConfig) {
          return style
        }
        if (Array.isArray(ceil)) {
          // style['display'] = 'none'
        }
        // 国产化悬浮加上小手
        style['cursor'] = this.clickable ? 'pointer' : 'auto'
        style['width'] = this.widths[ci]
        if (this.mergedConfig.showNo && ci === 0) {
          style['color'] = this.mergedConfig.nocharcolor
          if (this.mergedConfig.noborderimage) {
            style['background-repeat'] = 'no-repeat'
            style['background-position'] = 'center center'
            style['background-size'] =
              (this.mergedConfig.nobordersize || 65) + '%'
            let borderImage = formatBg(this.mergedConfig.noborderimage)
            if (borderImage.indexOf('http:') === 0) {
              borderImage = urlImageToBase64(borderImage)
            }
            style['background-image'] = 'url(' + borderImage + ')'
          }
        } else {
          style['color'] = this.mergedConfig.liColor
        }
        return style
      }
    },
    headerstyle () {
      let style = {}
      if (!this.mergedConfig) {
        return style
      }
      style['color'] = this.mergedConfig.headerColor
      style['height'] = this.mergedConfig.headerHei + 'px'
      style['line-height'] = this.mergedConfig.headerHei + 'px'
      style['color'] = this.mergedConfig.headerColor
      style['background-color'] = this.mergedConfig.headerBGC
      style['border-bottom'] = '1px solid ' + this.mergedConfig.headerBottom
      return style
    },
    rowstyle () {
      return function (ri, row) {
        let style = {}
        style['height'] = this.heights[ri] + 'px'
        style['line-height'] = this.heights[ri] + 'px'
        if (!this.mergedConfig) {
          return style
        }
        if (row.rowIndex % 2 === 0) {
          let cc = this.mergedConfig.oddRowBGC
          style['background-image'] = `radial-gradient(
              farthest-side ellipse at 10% 0,${cc} 100%,${cc}
              ) `
        } else {
          let cc = this.mergedConfig.evenRowBGC
          style['background-image'] = `radial-gradient(
              farthest-side ellipse at 10% 0,${cc} 100%,${cc}
              ) `
        }
        style['background-size'] = `100% ${this.mergedConfig.itemBgSize}%`

        style['font-size'] = this.mergedConfig.biaogeFontSize + 'px'
        style['cursor'] = this.clickable ? 'pointer' : 'auto'

        return style
      }
    },
    offsetPos () {
      let style = {}

      if (!this.mergedConfig) {
        return style
      }
      style['left'] = this.mergedConfig.offsetPos + 'px'

      return style
    }
  },
  watch: {
    rows: {
      handler (newVal) {}
    }
  },
  created () {},
  mounted () {},
  methods: {
    titleformart (title) {
      return title || ''
    },
    titlereplace (title) {
      if (this.mergedConfig && this.mergedConfig.fieldMap) {
        let fieldMap = JSON.parse(this.mergedConfig.fieldMap) || {}
        if (fieldMap && fieldMap[title]) {
          return fieldMap[title]
        }
      }
      return title
    },
    rowItemMouseover () {
      this.stopAnimation()
    },
    rowItemMouseout () {
      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        this.animation()
      }
    },
    refreshHeadGroups (arr) {
      if (arr && this.headerGroups && arr.length === this.headerGroups.length) {
        for (let i = 0; i < arr.length; i++) {
          let v = arr[i] || ''
          this.headerGroups[i].title = this.headerGroups[i].name + v
        }
      }
    },
    clicktab (index) {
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
    showTab () {
      const { stopAnimation } = this
      stopAnimation()
      if (this.curIndex >= this.tabs.length) {
        this.curIndex = 0
      }
      if (this.tabs.length > 0) {
        this.mergedConfig.data = this.tabsmap[this.tabs[this.curIndex]] || []
      }
      const {
        calcHeaderData,
        calcRowsData,
        calcWidths,
        calcColors,
        calcHeights,
        calcAligns
      } = this
      calcHeaderData()
      calcRowsData()
      calcWidths()
      calcColors()
      calcHeights()
      calcAligns()
      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        this.animation()
      }
    },
    formatCeil (ceil, ci, titleAble) {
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
            let regex = /<[^>]+>/gi
            return ceil.replace(regex, '')
          }
          return ceil
        }
      }

      if (mergedConfig.processBarEnable) {
        if (
          !mergedConfig.ratioField ||
          mergedConfig.ratioField === headeritem
        ) {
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
              let regex = /<[^>]+>/gi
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
            let regex = /<[^>]+>/gi
            return ceil.replace(regex, '')
          }
          return ceil
        }
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
      if (this.$animationTimer) {
        clearInterval(this.$animationTimer)
        this.$animationTimer = null
      }
      this.$animationTimer = setInterval(() => {
        if (
          this.dataParam &&
          this.dataParam.config &&
          this.dataParam.config.textScroll
        ) {
          this.autoShowDom()
        }
      }, 10000)
    },
    autoShowDom () {
      if (this.$refs[this.ref]) {
        let arr = this.$refs[this.ref].querySelectorAll('.contentspan')
        if (arr) {
          for (let span of arr) {
            if (
              span.scrollWidth > span.clientWidth ||
              span.offsetWidth > span.clientWidth
            ) {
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
    onResize () {
      const { mergedConfig, calcWidths, calcColors, calcHeights } = this

      if (!mergedConfig) return

      calcWidths()
      calcColors()
      calcHeights()
    },
    calcData () {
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
    mergeConfig () {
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
    calcHeaderData () {
      let {
        header,
        showNo,
        indexHeader,
        headerGroups,
        headers
      } = this.mergedConfig
      if (!header || !header.length) {
        header = []
      }
      if (!headerGroups || !headerGroups.length) {
        headerGroups = []
      }
      header = [...header]
      headerGroups = [...headerGroups]
      if (showNo) headers.unshift(indexHeader)
      this.header = header
      this.headers = headers
      this.headerGroups = headerGroups
    },
    calcRowsData () {
      let { data, showNo } = this.mergedConfig
      if (showNo) {
        data = data.map((row, i) => {
          row = [...row]

          const indexTag = `<span class="index">${i + 1}</span>`

          row.unshift(indexTag)

          return row
        })
      }
      data = data.map((ceils, i) => ({ ceils, rowIndex: i }))
      // const rowLength = data.length

      data = data.map((d, i) => ({ ...d, scroll: i }))
      this.rowsData = data
      this.rows = data
    },
    calcColors () {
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
      if (mergedConfig && mergedConfig.columntextcolors) {
        cc = mergedConfig.columntextcolors.split(';')
      }
      const cs = new Array(columnNum).fill('')

      this.columntextcolors = deepMerge(cs, cc)
    },
    calcWidths () {
      const { width, mergedConfig } = this
      let { columnWidth, headers, showNo } = mergedConfig

      let columnNum = 0
      if (headers && headers.length) {
        columnNum = headers.length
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
    calcHeights (onresize = false) {
      const { height, mergedConfig, header } = this
      /// ///////////////////////////////////////////////////
      const { rowNum, data, headerHei } = mergedConfig

      let allHeight = height - 0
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
      if (mergedConfig.rowHeight && !mergedConfig.loopPlay) {
        this.avgHeight = mergedConfig.rowHeight
      } else {
        this.avgHeight = avgHeight
      }

      if (!onresize) this.heights = new Array(data.length).fill(this.avgHeight)
    },
    calcAligns () {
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
    async animation (start = false) {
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
    stopAnimation () {
      const { animationHandler, updater } = this

      this.updater = (updater + 1) % 999999

      if (!animationHandler) return

      clearTimeout(animationHandler)
    },
    emitEvent (ri, ci, row, ceil, event) {
      let ii = ri
      let rowIndex = this.rows[ii].rowIndex
      let label = ''
      let value = ceil
      let data = {
        row: row,
        value: ceil,
        rowIndex: ri,
        columnIndex: ci,
        srcitem: this.dataParam.srcdata[rowIndex]
      }
      label = this.header[ci]

      try {
        if (!event) {
          event = window.event
        }
      } catch (e) {}
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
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
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
    if (this.$animationTimer) {
      clearInterval(this.$animationTimer)
      this.$animationTimer = null
    }
    this.dataParam = {}
    if (this.$refs.listcomparisonElement) {
      this.$refs.listcomparisonElement.innerHTML = ''
    }
    const { stopAnimation } = this

    stopAnimation()
  }
}
</script>

<style lang="scss" scoped>
.listcomparison-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
  .listcomparisonsub {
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
    justify-content: space-between;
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
  .rows::-webkit-scrollbar {
    display: none;
  }
  .rows {
    flex: 1;
    // overflow: auto;
    position: relative;
    .row-item {
      display: flex;
      transition: all 0.3s;
      justify-content: space-between;
      overflow: hidden;
      background-position: center;
      background-repeat: no-repeat;
    }

    .ceil {
      padding: 0 10px 0 0;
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
      }
      .grad-span {
        width: 100%;
        display: flex;
        // justify-content: space-between;
        box-sizing: border-box;
        padding: 0 10px;
        .cont-span {
          max-width: 30%;
        }

        .gradient-color {
          width: 60%;
          display: flex;
          align-items: center;
          margin-left: 20px;
          position: relative;
          .colorSpan {
            width: 100%;
            height: 10px;
            background-image: linear-gradient(to right, #fff, #eb1212);
          }
        }
      }
    }

    .index {
      border-radius: 3px;
      padding: 0px 3px;
    }
  }
}
</style>

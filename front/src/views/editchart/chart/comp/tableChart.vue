<template>
  <div class="table-chart" :ref="ref">
    <div style="width: 100%;" ref="tableDiv">
      <table class="dmctable" :style="secstyle">
        <thead>
          <tr
            v-if="
              mergedConfig &&
              mergedConfig.showHeader &&
              headerGroups &&
              headerGroups.length > 0
            "
            :style="headerstyle"
          >
            <th
              v-for="(headerItem, i) in headerGroups"
              :key="headerItem + i"
              :colspan="cellGroupSpan(headerItem)"
              :style="cellGroupStyle(headerItem)"
              align="center"
              :title="titlereplace(headerItem.title)"
              v-text="titlereplace(headerItem.title)"
            ></th>
          </tr>
        </thead>
        <col
          v-for="(headerItem, i) in header"
          :key="headerItem + i + 22"
          :style="cellWidthStyle(widths[i])"
        />
        <tbody>
          <tr
            v-if="mergedConfig && mergedConfig.showHeader"
            :style="headerstyle"
          >
            <td
              v-for="(headerItem, i) in header"
              :key="headerItem + i"
              :style="cellWidthStyle(widths[i],i,headerItem)"
              :align="aligns[i]"
              :title="titlereplace(headerItem)"
              v-text="titlereplace(headerItem)"
            ></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div ref="sectable" :style="sectablestyle">
      <table class="dmctable" :style="dmctableStyle">
        <tbody style="height: 100%" v-if="combineshow">
          <tr v-for="(row, ri) in rows" :key="ri" :style="rowStyle(ri)">
            <td
              class="ceil"
              v-for="(ceil, ci) in row"
              :key="ci + '_' + ri + new Date().getTime() + 'none'"
              :align="aligns[ci]"
              @click="emitEvent(ri, ci, row, ceil, $event)"
              :title="showTd(row, ceil, ci)"
              :style="tdStyle(ceil, widths[ci], ci, showRowspan(ceil), row, ri)"
              :rowspan="showRowspan(ceil)"
              :colspan="showColspan(ceil)"
            >
              <div
                class="contentspan"
                :style="contentStyle(row, ceil, widths[ci], ci)"
                v-html="showTd(row, ceil, ci)"
              ></div>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <virtualized-list :items="rows" :item-height="40">
            <template v-slot="{ item, index }">
              <!-- <tbody style="display:table;width:100%"> -->
              <tr :style="rowStyle(index)" style="display: flex; width: 100%">
                <td
                  class="ceil"
                  v-for="(ceil, ci) in item"
                  :key="ci + '_' + index + new Date().getTime() + 'rc'"
                  :align="aligns[ci]"
                  @click="emitEvent(index, ci, item, ceil, $event)"
                  :title="mergedConfig && mergedConfig.ceilHtmlJs ? ceil : showTd(item, ceil, ci)"
                  :style="
                    tdStyle(
                      ceil,
                      widths[ci],
                      ci,
                      showRowspan(ceil),
                      item,
                      index
                    )
                  "
                  :rowspan="showRowspan(ceil)"
                  :colspan="showColspan(ceil)"
                >
                  <div>
                    <span
                      class="contentspan"
                      :style="contentStyle(item, ceil, widths[ci], ci)"
                      v-html="showTd(item, ceil, ci)"
                    ></span>
                  </div>
                </td>
              </tr>
              <!-- </tbody> -->
            </template>
          </virtualized-list>
        </tbody>
      </table>
    </div>
    <pager
      v-if="mergedConfig && mergedConfig.pagerAble"
      :key="pagerkey"
      style="position: absolute; width: 100%; height: 50px; bottom: 0"
      :config="{
        activeColor: pager.pageactivecolor,
        textColor: pager.pagetextcolor,
      }"
      :mergedColor="pager.pagecolor"
      :totalCount="pager.totalcount"
      :curpage="pager.curpage"
      :pagesize="pager.pagesize"
      :pagerType="mergedConfig.pagerType"
      @changepage="changepage"
    />
    <div :style="secbottomstyle">{{ templateHtml }}</div>
    <el-dialog
      :visible.sync="showTableDialog"
      :close-on-click-modal="true"
      :destroy-on-close="true"
      :before-close="beforeCloseDialog"
      :modal="false"
      width="60%"
    >
      <div style="width: 100%; overflow: auto; overflow-x: hidden">
        <table class="dmctable" :style="secstyle">
          <tbody>
            <tr :style="headerstyle">
              <td
                v-for="(headerItem, i) in diaLogHeader"
                :key="headerItem + i"
                :style="cellWidthStyle(dialogWidths[i])"
                :align="aligns[i]"
                :title="headerItem"
                v-text="headerItem"
              ></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div ref="sectable" :style="sectablestyle">
        <table class="dmctable" :style="dmctableStyle">
          <tbody>
            <tr v-for="(row, ri) in dialogRows" :key="ri">
              <td
                class="ceil"
                v-for="(ceil, ci) in row"
                :key="ci + '_' + ri"
                :align="aligns[ci]"
                :title="showTd(row, ceil, ci)"
                :style="
                  tdStyle(
                    ceil,
                    dialogWidths[ci],
                    ci,
                    showRowspan(ceil),
                    row,
                    ri
                  )
                "
                :rowspan="showRowspan(ceil)"
                :colspan="showColspan(ceil)"
                v-html="showTd(row, ceil, ci)"
              ></td>
            </tr>
          </tbody>
        </table>
      </div>
      <el-pagination
        ref="pagination"
        :current-page.sync="dialogRowsCurrentPage"
        :total="totalDialogRowsLen"
        :pager-count="5"
        background
        @current-change="onCurrentPageChanged"
      />
    </el-dialog>
  </div>
</template>

<script>
import {
  deepMerge,
  deepClone,
  calcBoolVar,
  numberGolbalFormat,
} from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import Pager from '@/components/Pager/index.vue'
import $ from 'jquery'
import * as d3 from 'd3'
import VirtualizedList from 'vue-virtualized-list'

export default {
  name: 'tableChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  mixins: [autoResize],
  data() {
    return {
      pagerkey: 0,
      pager: {
        totalcount: 0,
        pagecolor: '#2CDBE2',
        pageactivecolor: 'rgba(0, 225, 228, 1)',
        pagetextcolor: '#333',
        curpage: 1,
        pagesize: 10,
      },
      ref: 'table',
      animationTimer: null,
      defaultConfig: {
        header: [],
        headerGroups: [],
        data: [],
        columnWidth: '',
        align: [],
      },
      dialogRowsCurrentPage: 1,
      totalDialogRowsLen: 0,
      mergedConfig: null,
      header: [],
      headerGroups: [],
      rows: [],
      widths: [],
      dialogWidths: ['10%'],
      aligns: [],
      dialogRows: [],
      allDialogRows: [],
      diaLogHeader: [],
      dataParam: {},
      cf: {},
      templateHtml: '',
      showTableDialog: false,
      clickCellData: {},
      kk: 0,
      ceilbg:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF0AAAAkCAYAAADrXDbKAAAAT0lEQVR42u3QAQkAQAgEQftHvRJ+iRdBZmELTJV2StKeHzp06IYO3dChGzp0Q4cO3dChGzp0Q4du6NChGzp0Q4du6NANHTp0Q4fu7+jS+R4SAmE4yEVe4gAAAABJRU5ErkJggg==',
    }
  },
  updated() {},
  computed: {
    rowStyle() {
      return function (index) {
        let style = {}
        let self = this
        if (self.$refs.table) {
          let el = self.$refs.table
          el.style.setProperty(
            '--normal-color-table',
            this.mergedConfig.hovercolor
          )
        }
        if (this.mergedConfig) {
          if (index % 2 === 0) {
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
          style['background-size'] = '100% 100%'
        }
        return style
      }
    },
    combineshow() {
      let flag = true
      if (this.mergedConfig) {
        flag = this.mergedConfig.combineshow
      }
      return flag
    },
    dmctableStyle() {
      let style = {}
      style['position'] = 'relative'
      if (!this.combineshow) {
        style['height'] = '100%'
      } else {
        style['height'] = 'auto'
      }
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        // style['border-bottom'] = '1px solid ' + this.mergedConfig.borderColor
        // style['border-right'] = '1px solid ' + this.mergedConfig.borderColor
        // style['border-bottom'] = 'none'
      }
      return style
    },
    secstyle() {
      let style = {}
      let height = 41
      if (this.headerGroups && this.headerGroups.length > 0) {
        height = height + 41
      }
      style['height'] = height + 'px'
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.fontSize + 'px'
      }
      return style
    },
    secbottomstyle() {
      let style = {}
      let h = 0
      if (this.mergedConfig) {
        h = this.mergedConfig.collectHeight
        style['font-size'] = this.mergedConfig.collectFontSize + 'px'
        style['color'] = this.mergedConfig.collectColor
        style['background-color'] = this.mergedConfig.collectBgColor
        style['padding'] = this.mergedConfig.collectPadding
      }
      if (h > 10) {
        h = h - 10
        style['margin-top'] = '10px'
      }
      style['height'] = h + 'px'
      style['overflow'] = 'hidden'
      return style
    },
    sectablestyle() {
      let style = {}
      let h = 41
      if (this.headerGroups && this.headerGroups.length > 0) {
        h = h + 41
      }
      if (this.mergedConfig) {
        h = h + this.mergedConfig.collectHeight
      }
      if (this.mergedConfig && this.mergedConfig.pagerAble) {
        h = h + 41
      }
      style['height'] = 'calc(100% - ' + h + 'px)'
      style['overflow'] = 'hidden'
      if (this.dataParam && this.dataParam.config && this.combineshow) {
        style['overflow-y'] = 'auto'
      }
      return style
    },
    headerstyle() {
      let style = {}
      if (this.mergedConfig) {
        style['background-color'] = this.mergedConfig.headerBGC
        style[
          'border-bottom'
        ] = `1px solid ${this.mergedConfig.borderbottomcolor}`
      }
      return style
    },
    cellGroupSpan() {
      return function (item) {
        return item.end - item.start + 1
      }
    },
    cellGroupStyle() {
      return function (item) {
        let style = {}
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

        if (this.mergedConfig) {
          // style['border'] = '1px solid ' + this.mergedConfig.borderColor
          // style['border-bottom'] = 'none'
        }
        return style
      }
    },
    cellWidthStyle() {
      return function (vv,i,item) {
        let style = {}
        if (
            this.mergedConfig &&
            this.mergedConfig.headerstyleJs &&
            this.mergedConfig.headerstyleJs !== ''
        ) {
          let headerstyleJs = this.mergedConfig.headerstyleJs
          let fun = null
          if (headerstyleJs.indexOf('return ') === -1) {
            headerstyleJs = 'return ' + headerstyleJs
          }
          try {
            /*eslint-disable*/
            fun = new Function(
                'ceil',
                'index',
                '$',
                'd3',
                'instance',
                headerstyleJs
            )
            let vv1 = fun(
                item,
                i,
                $,
                d3,
                this,
            )
            if (vv1) {
              style = vv1
            }
          } catch (error) {
            // console.log(error)
          }
          fun = null
        }
        let w = 0
        let wunit = 'px'
        if (('' + vv).indexOf('%') > 0) {
          wunit = '%'
        }
        w = parseInt(vv)

        style['width'] = w + wunit
        // style['text-align'] = 'left'

        if (this.mergedConfig) {
          // style['border'] = '1px solid ' + this.mergedConfig.borderColor
          // style['border-bottom'] = 'none'
        }
        return style
      }
    },
    tdStyle() {
      return function (ceil, vv, ci, cs, row, ri) {
        let style = this.showTdStyle(row, ceil, ci) || {}
        if (this.cf && this.cf.length > 0) {
          this.cf.forEach((e) => {
            if (calcBoolVar(ceil, e.op, e.value)) {
              style['color'] = e.color
            }
          })
        }
        let w = 0
        let wunit = 'px'
        if (('' + vv).indexOf('%') > 0) {
          wunit = '%'
        }
        w = parseInt(vv)
        if (this.mergedConfig && this.mergedConfig.rowcalc) {
          if (ri === this.rows.length - 1) {
            let magn = this.rows[this.rows.length - 1][0][2]
            magn = Number(magn)

            if (ci === 0) {
              if (magn) {
                if (wunit === 'px') {
                  w = w * magn
                }
                if (wunit === '%') {
                  let wTotal = 0
                  for (let i = 0; i < magn; i++) {
                    wTotal += parseInt(this.widths[i])
                  }
                  w = wTotal
                }
              }
            } else {
              let val = this.widths[ci + magn - 1]
              if (('' + val).indexOf('%') > 0) {
                wunit = '%'
              } else {
                wunit = 'px'
              }
              w = parseFloat(this.widths[ci + magn - 1])
            }
          }
        }

        if (this.rows[0]) {
          if (row.length < this.rows[0].length) {
            ci = ci + this.rows[0].length - row.length
          }
        }

        style['width'] = w + wunit
        if (this.mergedConfig) {
          if (!this.mergedConfig.showHeader && ri === 0) {
            style['border-top'] = '1px solid ' + this.mergedConfig.borderColor
          }
          if (this.mergedConfig.borderleftable) {
            style['border-left'] = '1px solid ' + this.mergedConfig.borderColor
            if (ci === this.header.length - 1) {
              style['border-right'] =
                '1px solid ' + this.mergedConfig.borderColor
            }
          }
          style['border-bottom'] = '1px solid ' + this.mergedConfig.borderColor
        }
        style['text-align'] = this.aligns[ci] || 'left'
        style['vertical-align'] = 'middle'
        return style
      }
    },
  },
  watch: {
    rows: {
      handler(newVal) {},
    },
  },
  components: { Pager, 'virtualized-list': VirtualizedList },
  created() {},
  mounted() {},
  methods: {
    contentStyle(row, ceil, vv, ci) {
      let style = {}
      let _color = ''
      let _shineAble = false
      let value = this.showTd(row, ceil, ci)
      if (
        this.dataParam &&
        this.dataParam.formulaset &&
        this.dataParam.formulaset.length > 0
      ) {
        for (let f of this.dataParam.formulaset) {
          let color = f.color
          let js = f.value || ''
          let shineAble = f.shineAble
          if (js.indexOf('return ') === -1) {
            js = 'return ' + js
          }
          let func = null
          try {
            // eslint-disable-next-line no-new-func
            func = new Function('scope', 'value', 'ceil', 'index', js)
            let v = func(row, value, ceil, ci)
            if (v) {
              _color = color
              _shineAble = shineAble
            }
          } catch (e) {
            console.log(e)
          }
        }
      }
      if (_color) {
        style['color'] = _color
        style['font-weight'] = 500
        if (_shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
      }
      let w = 0
      let wunit = 'px'
      if (('' + vv).indexOf('%') > 0) {
        wunit = '%'
      }
      w = parseInt(vv)
      if (wunit === 'px') {
        w = w - 24
        style['width'] = w + wunit
      }
      if (
        this.dataParam &&
        this.dataParam.config &&
        !this.dataParam.config.autoScroll &&
        this.combineshow
      ) {
        style['white-space'] = 'break-spaces'
      }

      return style
    },
    changepage(page) {
      this.pager.curpage = page.curpage || 1
      this.pager.pagesize = page.pagesize || 10
      let runchart = this.getRunChart()
      if (runchart) {
        runchart.addSrcParam(this.pager)
        runchart.refresh()
      }
    },
    titlereplace(title) {
      if (this.mergedConfig && this.mergedConfig.fieldMap) {
        let fieldMap = JSON.parse(this.mergedConfig.fieldMap) || {}
        if (fieldMap && fieldMap[title]) {
          return fieldMap[title]
        }
      }
      return title
    },
    beforeCloseDialog(done) {
      this.dialogRowsCurrentPage = 1
      this.totalDialogRowsLen = 0
      done()
    },
    onCurrentPageChanged(val) {
      let self = this
      self.dialogRows = self.allDialogRows.slice(
        (self.dialogRowsCurrentPage - 1) * 10,
        self.dialogRowsCurrentPage * 10
      )
    },
    refreshHeadGroups(arr) {
      if (arr && this.headerGroups && arr.length === this.headerGroups.length) {
        for (let i = 0; i < arr.length; i++) {
          let v = arr[i] || ''
          this.headerGroups[i].title = this.headerGroups[i].name + v
        }
      }
    },
    showRowspan(cell) {
      if (cell instanceof Array) {
        return cell[1]
      }
      return null
    },
    showColspan(cell) {
      if (cell instanceof Array) {
        if (cell.length > 2) {
          return cell[2]
        }
        return null
      }
      return null
    },
    showTdStyle(scope, ceil, index) {
      let value = ceil
      if (ceil instanceof Array) {
        value = ceil[0]
      }
      if (value === null || value === undefined || value === 'undefined') {
        value = ''
      }
      let style = {}
      if (
        this.mergedConfig &&
        this.mergedConfig.ceilStyleJs &&
        this.mergedConfig.ceilStyleJs !== ''
      ) {
        let ceilStyleJs = this.mergedConfig.ceilStyleJs
        let fun = null
        if (ceilStyleJs.indexOf('return ') === -1) {
          ceilStyleJs = 'return ' + ceilStyleJs
        }
        try {
          /*eslint-disable*/
          fun = new Function(
            'ceil',
            'value',
            'index',
            'scope',
            '$',
            'd3',
            'rows',
            'instance',
            'pos',
            ceilStyleJs
          )
          let vv = fun(
            ceil,
            value,
            index,
            scope,
            $,
            d3,
            this.rows,
            this,
            scope.length - index - 1
          )
          if (vv) {
            style = vv
          }
        } catch (error) {
          // console.log(error)
        }
        fun = null
      }

      return style
    },
    showTd(scope, ceil, index) {
      let value = ceil
      if (ceil instanceof Array) {
        value = ceil[0]
      }
      if (value === null || value === undefined || value === 'undefined') {
        value = ''
      }
      if (
        this.mergedConfig &&
        this.mergedConfig.ceilHtmlJs &&
        this.mergedConfig.ceilHtmlJs !== ''
      ) {
        let ceilHtmlJs = this.mergedConfig.ceilHtmlJs
        let fun = null
        if (ceilHtmlJs.indexOf('return ') === -1) {
          ceilHtmlJs = 'return ' + ceilHtmlJs
        }
        try {
          /*eslint-disable*/
          fun = new Function(
            'ceil',
            'value',
            'index',
            'scope',
            '$',
            'd3',
            'rows',
            'instance',
            'pos',
            ceilHtmlJs
          )
          let vv = fun(
            ceil,
            value,
            index,
            scope,
            $,
            d3,
            this.rows,
            this,
            scope.length - index - 1
          )
          if (vv) {
            return vv
          }
        } catch (error) {
          // console.log(error)
        }
        fun = null
      }

      return value
    },
    loadChart(dataParam) {
      if (this.animationTimer) {
        clearInterval(this.animationTimer)
        this.animationTimer = null
      }
      this.dataParam = dataParam || {}
      if (this.dataParam.config) {
        this.cf = this.dataParam.config.cf || {}
      }
      this.calcData()

      if (this.dataParam.config) {
        if (this.dataParam.config.autoScroll) {
          this.animationTimer = setInterval(() => {
            this.autoShowDom()
          }, 10000)
        } else {
          clearInterval(this.animationTimer)
          this.animationTimer = null
        }
      }
    },
    onResize() {
      const { mergedConfig, calcWidths } = this
      if (!mergedConfig) return
      calcWidths()
    },
    calcData() {
      const { mergeConfig, calcHeaderData, calcRowsData } = this
      mergeConfig()
      calcHeaderData()
      calcRowsData()

      const { calcWidths, calcAligns, calcCollect } = this
      calcWidths()
      calcAligns()
      calcCollect()
      this.pagerkey++
    },
    calcCollect() {
      let result = ''
      if (this.mergedConfig) {
        let collectTemplate = this.mergedConfig.collectTemplate || ''
        if (collectTemplate) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function(
              'self',
              'rows',
              'datas',
              'numberGolbalFormat',
              '$',
              collectTemplate
            )
            result = func(this, this.rows, this.rows, numberGolbalFormat, $)
          } catch (e) {}
        }
      }
      this.templateHtml = result
    },
    mergeConfig() {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )

      this.pager.pagesize = parseInt(this.mergedConfig.pagesize) || 10
      this.pager.pagecolor = this.mergedConfig.pagecolor || '#2CDBE2'
      this.pager.pageactivecolor =
        this.mergedConfig.pageactivecolor || 'rgba(0, 225, 228, 1)'
      this.pager.pagetextcolor = this.mergedConfig.pagetextcolor || '#333'

      this.pager.curpage = parseInt(this.mergedConfig.curpage) || 1
      this.pager.totalcount = parseInt(this.mergedConfig.totalcount) || 0
    },
    calcHeaderData() {
      let { header, headerGroups } = this.mergedConfig
      if (!header || !header.length) {
        header = []
      }
      if (!headerGroups || !headerGroups.length) {
        headerGroups = []
      }
      header = [...header]
      headerGroups = [...headerGroups]
      this.header = header
      this.headerGroups = headerGroups
    },
    calcRowsData() {
      let { data } = this.mergedConfig
      this.rows = data
    },
    calcWidths() {
      const { mergedConfig } = this
      let width = this.$refs['tableDiv'].offsetWidth - 2
      const { columnWidth, header } = mergedConfig
      let columnNum = 0
      if (header && header.length) {
        columnNum = header.length
      }
      if (columnNum === 0) {
        columnNum = 1
      }
      const avgWidth = width / columnNum
      const widths = new Array(columnNum).fill(avgWidth)
      if (columnWidth && columnWidth.length > 0) {
        this.widths = deepMerge(widths, columnWidth.split(','))
      } else {
        this.widths = widths
      }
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
    emitEvent(ri, ci, row, ceil, event) {
      let label = ''
      let value = ceil
      let data = {
        row: row,
        value: ceil,
        rowIndex: ri,
        columnIndex: ci,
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
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
      }

      this.rightMenu(label, value, pos, data)
      this.clickCellData = data
      // if (this.mergedConfig.leftClick) {
      //   this.showTableDialog = true
      //   console.log(this.dataParam)
      //   this.dialogRows = this.dataParam.srcdata[ri].srcdata ? JSON.parse(this.dataParam.srcdata[ri].srcdata) : []
      //   this.diaLogHeader = this.dataParam.srcdata[ri].title ? JSON.parse(this.dataParam.srcdata[ri].title) : []
      // }
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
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
    },
    autoShowDom() {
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
  },
  beforeDestroy() {
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
    if (this.animationTimer) {
      clearInterval(this.animationTimer)
      this.animationTimer = null
    }
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
}
</script>

<style lang="scss" scoped>
:root {
  --normal-color-table: #fff;
}

::v-deep .el-dialog {
  height: 450px;
  overflow: auto;
}

.vue-virtualized-list__scroll::-webkit-scrollbar {
  width: 8px;
  background: transparent;
}

// ::v-deep .el-pagination.is-background .btn-prev {
//
// }

.table-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;

  .text {
    padding: 0 10px;
    box-sizing: border-box;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .dmctable {
    width: 100%;
    border-spacing: 0;
    margin: 0;
    padding: 0;
    border-collapse: collapse;
    table-layout: fixed;

    tbody {
      margin: 0;
      padding: 0;
    }

    thead {
      margin: 0;
      padding: 0;
    }

    th {
      padding: 5px 10px;
      white-space: nowrap;
      text-overflow: ellipsis;
      line-height: 30px;
      overflow: hidden;
    }

    tr {
      &:hover {
        //background-color: var(--normal-color-table) !important;
      }
    }

    td {
      padding: 5px 10px;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      line-height: 30px;

      .contentspan {
        width: 90%;
        display: block;
        transition-duration: 3s;
        transition-property: left;
        left: 0;
        position: relative;
      }
    }
  }
}
</style>

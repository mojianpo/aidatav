<template>
  <div class="panjiTable-chart"
       :ref="ref"
       :style="rootStyle">
    <div class="topRight"
         :style="topRightStyle">
      <div v-if="topnAble">
        <el-select v-model="topField"
                   :key="selectkey"
                   :multiple="false"
                   @change="topChange"
                   default-first-option
                   style="width: 95%;"
                   :size="dysize">
          <el-option v-for="item in topN"
                     :key="item.id"
                     :label="item.label"
                     :value="item.value"></el-option>
        </el-select>
      </div>
      <div v-else>
        <el-button icon="el-icon-arrow-left"
                   @click="lastPage"
                   :type="btnType"
                   :disabled="curpage<=1 || ( this.mergedConfig && !this.mergedConfig.localpager)"></el-button>
        <el-button icon="el-icon-arrow-right"
                   @click="nextPage"
                   :type="btnType"
                   :disabled="nextdisable || ( this.mergedConfig && !this.mergedConfig.localpager)"></el-button>
      </div>
    </div>
    <div style="height: 100%;">
      <el-table ref="tableRef"
                :key="panjiTableKey"
                :border="false"
                :stripe="false"
                :data="tableData"
                :cell-style="cellstyle"
                @row-click="interaction"
                @sort-change="onSortChange"
                :style="tableStyle">
        <template slot="empty">
          <div>
            <div class="icon">
              <img :src="healthImg"
                   :style="`width: ${14*2 + 160}px;`" />
            </div>
            <div class="text"
                 style="font-size: 14px;color: rgba(36, 81, 93, 1);">暂无数据</div>
          </div>
        </template>
        <el-table-column v-for="(item, index) in theadList"
                         :key="item.prop"
                         sortable="custom"
                         :prop="item.prop"
                         :label="item.label"
                         :align="aligns[index]"
                         :min-width="widths[index]"
                         :sort-orders="['ascending','descending']"
                         show-overflow-tooltip>
          <template slot-scope="scope">
            <span><i :style="iconStyle(scope.row, item, index)"></i>{{scope.row[item.prop]}}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import themeFacade from '@/utils/themeFacade'
export default {
  name: 'panjiTableChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      healthImg: require('@/assets/images/nodata.svg'),
      panjiTableKey: 0,
      selectkey: 0,
      ref: 'panjiTableChart',
      dataParam: {},
      defaultConfig: {},
      aligns: [],
      widths: [],
      mergedConfig: null,
      theadList: [],
      topnAble: false,
      tableData: [],
      curpage: 1,
      totalNum: 0,
      localpager: true,
      pagesize: 10,
      topField: 5,
      topN: [
        { id: 5, label: 'TOP5', value: 5 },
        { id: 10, label: 'TOP10', value: 10 },
        { id: 15, label: 'TOP15', value: 15 },
        { id: 20, label: 'TOP20', value: 20 },
        { id: 25, label: 'TOP25', value: 25 },
        { id: 30, label: 'TOP30', value: 30 },
        { id: 35, label: 'TOP35', value: 35 },
        { id: 40, label: 'TOP40', value: 40 },
        { id: 45, label: 'TOP45', value: 45 },
        { id: 50, label: 'TOP50', value: 50 },
      ],
    }
  },
  computed: {
    nextdisable() {
      if (this.localpager) {
        return (
          Math.floor((this.totalNum + this.pagesize - 1) / this.pagesize) <=
          this.curpage
        )
      } else {
        return this.totalNum < this.pagesize
      }
    },
    cellstyle() {
      let style = {}
      if (this.mergedConfig && this.mergedConfig.emitKey) {
        style['cursor'] = 'pointer'
      }
      return style
    },
    dysize() {
      let self = this
      let value = 'mini'
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        if (
          this.mergedConfig.fontSize > 16 &&
          this.mergedConfig.fontSize < 20
        ) {
          value = 'small'
          self.selectkey++
        } else if (this.mergedConfig.fontSize >= 20) {
          value = 'medium'
          self.selectkey++
        } else {
          self.selectkey++
        }
      }
      return value
    },
    btnType() {
      let themeId = ''
      if (this.dataParam && this.dataParam.json) {
        themeId = this.dataParam.json.themeId
      }
      if (!themeId) {
        themeId = 'white'
      }
      if (themeId !== 'white') {
        return 'primary'
      }
      return ''
    },
    tableStyle() {
      let style = { width: '100%', height: '100%' }
      let themeId = ''
      if (this.dataParam && this.dataParam.json) {
        themeId = this.dataParam.json.themeId
      }
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        style['font-size'] = this.mergedConfig.fontSize + 'px'
      }
      if (!themeId) {
        themeId = 'white'
      }
      let color = 'rgba(36,81,93,1)' || themeFacade[themeId].label.color
      style['color'] = color + ' !important'
      return style
    },
    curpagevar() {
      if (this.mergedConfig && this.mergedConfig.curpagevar) {
        return this.mergedConfig.curpagevar
      } else {
        return 'curpage'
      }
    },
    topnvar() {
      if (this.mergedConfig && this.mergedConfig.topnvar) {
        return this.mergedConfig.topnvar
      } else {
        return 'topn'
      }
    },
    pagesizevar() {
      if (this.mergedConfig && this.mergedConfig.pagesizevar) {
        return this.mergedConfig.pagesizevar
      } else {
        return 'pagesize'
      }
    },
    rootStyle() {
      let style = { position: 'relative' }
      return style
    },
    topRightStyle() {
      let style = {}
      style['width'] = '30%'
      style['position'] = 'absolute'
      const { mergedConfig } = this
      if (!mergedConfig) {
        return style
      }
      style['top'] = mergedConfig.topDistance + 'px'
      style['right'] = mergedConfig.rightDistance + 'px'
      return style
    },
    iconStyle() {
      return function (row, item, index) {
        let style = {}
        style['display'] = 'inline-block'
        style['width'] = '8px'
        style['height'] = '8px'
        style['border-radius'] = '50%'
        if (this.mergedConfig && this.mergedConfig.iconConf) {
          const conf = JSON.parse(this.mergedConfig.iconConf)
          conf.forEach((e) => {
            if (e.name === index.toString() || e.index === index) {
              let value = row[item.prop]
              let js = e.value || ''
              if (js.indexOf('return ') === -1) {
                js = 'return ' + js
              }
              let func = null
              try {
                // eslint-disable-next-line no-new-func
                func = new Function('index', 'value', js)
                let v = func(index, value)
                if (v) {
                  let estyle = e.style || {}
                  style = deepMerge(style, estyle)
                }
              } catch (e) {
                console.log(e)
              }
            }
          })
          // [{"name": "1","value": "value>0","style": { "background-color": "red", "margin-right": "5px" }}]
        }
        return style
      }
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {
    topnAble: {
      handler(val, oldVal) {},
      immediate: true,
    },
  },
  components: {},
  created() {},
  mounted() {},
  methods: {
    onSortChange(prop) {
      this.tableData.sort(this.compare(prop))
      // console.log(this.tableData)
    },
    compare(prop) {
      let self = this
      return function (obj1, obj2) {
        let propertyName = prop.prop || ''
        let sort = prop.order || 'ascending'
        if (self.mergedConfig && self.mergedConfig.sortByJs) {
          let js = self.mergedConfig.sortByJs
          if (js.indexOf('return ') === -1) {
            js = 'return ' + js
          }
          let func = null
          try {
            // eslint-disable-next-line no-new-func
            func = new Function('propertyName', 'sort', 'obj1', 'obj2', js)
            let v = func(propertyName, sort, obj1, obj2)
            if (v !== undefined && v !== false) {
              return v
            }
          } catch (e) {
            console.log(e)
          }
        }

        let value1 = obj1[propertyName]
        let value2 = obj2[propertyName]
        if (typeof value1 === 'string' && typeof value2 === 'string') {
          const res = value1.localeCompare(value2, 'zh')
          return sort === 'ascending' ? res : -res
        } else {
          if (sort === 'ascending') {
            return value1 - value2
          } else {
            return value2 - value1
          }
        }
      }
    },
    interaction(row, column, event) {
      let label = column.label || ''
      let value = row[label] || ''
      let data = {
        row: row,
        label: label,
        value: value,
      }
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
    },
    calcWidths(columnNum) {
      const { width, mergedConfig } = this
      const { columnWidth } = mergedConfig
      if (columnNum === 0) {
        columnNum = 1
      }
      const avgWidth = (width - 20) / columnNum
      const widths = new Array(columnNum).fill(avgWidth + 'px')
      if (columnWidth && columnWidth.length > 0) {
        this.widths = deepMerge(widths, columnWidth.split(','))
      } else {
        this.widths = widths
      }
    },
    calcAligns(columnNum) {
      if (columnNum === 0) {
        columnNum = 1
      }
      let aligns = new Array(columnNum).fill('center')

      if (this.mergedConfig.columnAligns) {
        let columnAligns = this.mergedConfig.columnAligns.split(',')
        for (let i = 0; i < columnNum; i++) {
          if (columnAligns.length > 0 && i < columnAligns.length) {
            aligns[i] = columnAligns[i]
          }
        }
      }

      this.aligns = aligns
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart(dataParam) {
      this.activeIndex = -1
      this.panjiTableKey++
      this.dataParam = dataParam
      this.calcData()
    },
    onResize() {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData() {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig() {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      if (this.mergedConfig.colField) {
        let fieldMap = this.mergedConfig.fieldMap || {}
        let theadList = this.mergedConfig.colField.map((e) => {
          let label = fieldMap[e] || e
          return { prop: e, label: label }
        })
        this.calcAligns(theadList.length)
        this.calcWidths(theadList.length)
        this.theadList = theadList
      }

      this.pagesize = this.mergedConfig.pagesize || 10
      this.curpage = this.mergedConfig.curpage || 1
      this.localpager = this.mergedConfig.localpager

      this.topnAble = this.mergedConfig.topnAble
      this.topField = this.mergedConfig.topn || 5

      let tmp = this.getSrcParam() || {}
      if (tmp[this.topnvar]) {
        this.topField = tmp[this.topnvar] || 5
      }
      if (tmp[this.curpagevar]) {
        this.curpage = tmp[this.curpagevar] || 1
      }
      if (tmp[this.pagesizevar]) {
        this.pagesize = tmp[this.pagesizevar] || 10
      }
      this.totalNum = 0
      if (dataParam.srcdata && dataParam.srcdata.length > 0) {
        this.totalNum = dataParam.srcdata.length
      }
      this.tableData = []
      if (this.topnAble && dataParam.srcdata && dataParam.srcdata.length > 0) {
        dataParam.srcdata.forEach((e, i) => {
          if (i + 1 <= this.topField) {
            this.tableData.push(e)
          }
        })
      } else {
        if (dataParam.srcdata && dataParam.srcdata.length > 0) {
          if (this.localpager) {
            this.dataParam.srcdata.forEach((e, i) => {
              let start = this.pagesize * (this.curpage - 1) + 1
              let end = this.pagesize * this.curpage
              if (start <= i + 1 && i + 1 <= end) {
                this.tableData.push(e)
              }
            })
          } else {
            this.dataParam.srcdata.forEach((e, i) => {
              this.tableData.push(e)
            })
          }
        }
      }

      // this.calcItemWidth()
    },
    resizeWin() {
      this.initWH(true)
    },
    lastPage() {
      this.autofill()
      if (this.curpage > 1) {
        this.curpage = this.curpage - 1
        if (this.mode === 'preview') {
          let tmp = {}
          tmp[this.curpagevar] = this.curpage
          tmp[this.pagesizevar] = this.pagesize
          this.addSrcParam(tmp)
        }
        if (this.localpager) {
          this.tableData.splice(0, this.tableData.length)
          this.dataParam.srcdata.forEach((e, i) => {
            let start = this.pagesize * (this.curpage - 1) + 1
            let end = this.pagesize * this.curpage
            if (start <= i + 1 && i + 1 <= end) {
              this.tableData.push(e)
            }
          })
        } else {
          this.refresh()
        }
      }
    },
    nextPage() {
      this.autofill()
      if (this.localpager) {
        if (
          Math.floor((this.totalNum + this.pagesize - 1) / this.pagesize) >
          this.curpage
        ) {
          this.curpage = this.curpage + 1
          if (this.mode === 'preview') {
            let tmp = {}
            tmp[this.curpagevar] = this.curpage
            tmp[this.pagesizevar] = this.pagesize
            this.addSrcParam(tmp)
          }
          this.tableData.splice(0, this.tableData.length)
          this.dataParam.srcdata.forEach((e, i) => {
            let start = this.pagesize * (this.curpage - 1) + 1
            let end = this.pagesize * this.curpage
            if (start <= i + 1 && i + 1 <= end) {
              this.tableData.push(e)
            }
          })
        }
      } else {
        if (this.totalNum >= this.pagesize) {
          this.curpage = this.curpage + 1
          let tmp = {}
          tmp[this.curpagevar] = this.curpage
          tmp[this.pagesizevar] = this.pagesize
          this.addSrcParam(tmp)
          this.refresh()
        }
      }
    },
    autofill() {
      // if (this.mode !== 'preview') {
      //   return
      // }
      // if (!this.dataParam || !this.dataParam.json || !this.dataParam.json.attrs) {
      // }
      // this.dataParam.json.attrs.forEach((e, i) => {
      //   if (e.key === 'topn') {
      //     this.dataParam.json.attrs[i].value = this.topField || 5
      //   } else if (e.key === 'curpage') {
      //     this.dataParam.json.attrs[i].value = this.curpage
      //   } else if (e.key === 'pagesize') {
      //     this.dataParam.json.attrs[i].value = this.pagesize
      //   }
      // })
    },
    topChange() {
      this.autofill()
      let topnvar = this.topnvar
      let topn = this.topField
      let tmp = {}
      tmp[topnvar] = topn
      this.addSrcParam(tmp)
      this.refresh()
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep .el-table td.el-table__cell,
::v-deep .el-table th.el-table__cell.is-leaf {
  border-bottom: 0px solid transparent;
}
::v-deep .el-table__body-wrapper {
  overflow-y: auto;
  height: calc(100% - 40px);
}
::v-deep .el-table {
  background-color: transparent !important;
}
::v-deep .el-table tr,
.el-table tr th {
  background-color: transparent !important;
  height: 40px;
}
::v-deep .el-table tr th.el-table__cell {
  padding: 0px !important;
  background-color: transparent !important;
}
::v-deep .el-table tr td.el-table__cell {
  padding: 7px 0px !important;
  background-color: transparent !important;
}
::v-deep .el-table thead {
  color: inherit;
}
::v-deep .el-table--border::after,
.el-table--group::after,
.el-table::before {
  background-color: transparent !important;
  height: 0;
}
.topRight {
  text-align: right;
  z-index: 1;
}
::v-deep .el-select .el-input.is-focus .el-input__inner {
  border-color: #19bbff;
}
::v-deep .el-select .el-input__inner:focus {
  border-color: #19bbff;
}
::v-deep .el-range-editor.is-active {
  border-color: #19bbff;
}
.el-select-dropdown__item.hover {
  background-color: #ecf8fb;
  color: #19bbff;
}
::v-deep .el-select-dropdown__item .hover,
.el-select-dropdown__item:hover {
  background-color: #ecf8fb;
  color: #19bbff;
}
.el-select-dropdown__item.selected {
  background-color: #ecf8fb;
  color: #19bbff;
  font-weight: 100;
}

.el-table {
  ::v-deep .el-table__body-wrapper::-webkit-scrollbar {
    display: inline-block;
    width: 6px; /**/
    height: 6px;
  }
  /* +*/
  ::v-deep .el-table__body-wrapper::-webkit-scrollbar-track {
    border-radius: 3px; /**/
    background-color: #eaeeef; /**/
  }
  /* +*/
  ::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb {
    border-radius: 3px; /**/
    background-color: #b0c0c5; /**/
  }
}
</style>

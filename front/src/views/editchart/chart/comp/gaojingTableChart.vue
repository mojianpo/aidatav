<template>
  <div class="gaojing-chart"
       :ref="ref">
    <div class="table-container"
         ref="tableRef">
      <el-table :data="tableData"
                style="width:100%"
                :height="tableHeight"
                :header-row-style="headerStyle"
                :cell-style="ceilStyle"
                :row-style="rowStyle"
                @row-click="emitEvent">
        <el-table-column v-for="(header,index) in headerColumn"
                         :sortable="isSortbale"
                         :key=" header"
                         :show-overflow-tooltip="isShowTooltip"
                         :width="calcWidth(index)"
                         :align="calcAlign(index)"
                         :prop="header.prop"
                         :label="header.label">
          <template slot-scope="scope">
            <div v-html="formatCeil(header,index,scope)"></div>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagein-container"
           v-if="pageDisable">
        <el-pagination @size-change="handleSizeChange"
                       @current-change="handleCurrentChange"
                       :page-sizes="[10,20,50,100]"
                       :page-size="page.pageSize"
                       :pager-count="5"
                       :current-page="page.currentPage"
                       layout="prev,pager,next,sizes,jumper"
                       :total="page.total">
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
// import themeFacade from '@/utils/themeFacade'
export default {
  name: 'gaojingTableChart',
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
      ref: 'gaojingTableChart',
      defaultConfig: {},
      headerColumn: [],
      mergedConfig: {},
      tableData: [],
      dataParam: {},
      tableHeight: 0,
      // highlight: false,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 100,
      },
    }
  },
  computed: {
    headerStyle() {
      let style = {}
      if (this.mergedConfig) {
        const {
          headerBorderColor,
          headerbgColor,
          fontSize,
          rowHeight,
          fontweight,
          headerFontColor,
        } = this.mergedConfig
        style['border'] = `1px solid ${headerBorderColor}`
        style['background-color'] = headerbgColor + ' !important'
        style['font-size'] = fontSize + 'px'
        style['height'] = rowHeight + 'px'
        style['font-weight'] = fontweight
        style['color'] = headerFontColor
      }
      return style
    },
    ceilStyle() {
      let style = {}
      if (this.mergedConfig) {
        const { fontSize, rowHeight, fontColor, borderBottomColor } =
          this.mergedConfig
        style['font-size'] = fontSize + 'px'
        style['height'] = rowHeight + 'px'
        style['color'] = fontColor
        style['border-bottom'] = `1px solid ${borderBottomColor}`
      }
      return style
    },
    isSortbale() {
      if (this.mergedConfig && this.mergedConfig.sortable) {
        return this.mergedConfig.sortable
      }
    },
    isShowTooltip() {
      if (this.mergedConfig && this.mergedConfig.showTooltip) {
        return this.mergedConfig.showTooltip
      }
    },
    curpagevar() {
      if (this.mergedConfig && this.mergedConfig.curpagevar) {
        return this.mergedConfig.curpagevar
      } else {
        return 'curPage'
      }
    },
    pagesizevar() {
      if (this.mergedConfig && this.mergedConfig.pagesizevar) {
        return this.mergedConfig.pagesizevar
      } else {
        return 'pageSize'
      }
    },
    pageDisable() {
      if (this.mergedConfig) {
        return this.mergedConfig.serivcePager
      }
      return false
    },

    calcWidth() {
      return function (index) {
        if (
          this.mergedConfig &&
          this.mergedConfig.columnWidthss &&
          this.mergedConfig.columnWidthss !== ''
        ) {
          let widths = this.mergedConfig.columnWidthss.split(',')
          if (widths.length > 1) {
            return widths[index]
          } else {
            return widths[0]
          }
        }
      }
    },
    calcAlign() {
      return function (index) {
        if (
          this.mergedConfig &&
          this.mergedConfig.columnAligns &&
          this.mergedConfig.columnAligns !== ''
        ) {
          let aligns = this.mergedConfig.columnAligns.split(',')
          if (aligns.length > 1) {
            return aligns[index]
          }
          return aligns[0]
        }
      }
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created() {},
  mounted() {},
  methods: {
    rowStyle(row) {
      let rowIndex = row.rowIndex
      let style = {}
      if (this.mergedConfig) {
        if (this.mergedConfig.emitKey !== '') {
          style['cursor'] = 'pointer'
          // this.highlight = true
        } else {
          // this.highlight = false
        }
        if (rowIndex % 2 === 0) {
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
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      // console.log(dataParam)
      this.calcData()
      if (this.dataParam.pageInfo) {
        const { curPage, pageSize, pageTotal } = this.dataParam.pageInfo
        this.page.pageSize = pageSize
        this.page.currentPage = curPage
        this.page.total = pageTotal
      }

      this.tableHeight = this.calcTableHeight()
    },
    calcTableHeight() {
      if (this.$refs['tableRef']) {
        return this.$refs['tableRef'].offsetHeight - 50
      } else {
        return this.height - 50
      }
    },
    formatCeil(ceil, index, scope) {
      // {{scope.row[header.prop]}}
      let html = ''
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
          fun = new Function('ceil', 'index', 'scope', ceilHtmlJs)
          html = fun(ceil, index, scope)
        } catch (error) {
          // console.log(error)
        }
        fun = null
      } else {
        html = this.initJs(ceil, index, scope)
      }
      return html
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
        this.headerColumn = this.mergedConfig.colField.map((i) => ({
          prop: i,
          label: i,
        }))
      }
      this.tableData = this.dataParam.srcdata || []
    },
    changePage() {
      let tmp = {}
      tmp[this.curpagevar] = this.page.currentPage
      tmp[this.pagesizevar] = this.page.pageSize
      this.addSrcParam(tmp)
      // console.log(tmp)
      this.refresh()
    },
    handleSizeChange(val) {
      this.page.pageSize = val
      this.changePage()
    },
    handleCurrentChange(val) {
      this.page.currentPage = val
      this.changePage()
    },
    emitEvent(row, column, event) {
      let label = column.label || ''
      let value = row
      let data = {
        row: column,
        value: row,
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
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize() {
      this.tableHeight = this.calcTableHeight()
    },
    resizeWin() {
      this.tableHeight = this.calcTableHeight()
    },
    initJs(ceil, index, scope) {
      if (ceil.prop === '收敛条数') {
        return ` <div style="width: 100%;height:100%;display: flex;align-items: center;">
            <div>
                <?xml version="1.0" encoding="UTF-8"?>
                <svg width="20px" height="20px" viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink">
                    <title>收敛条数</title>
                    <g id="收敛条数" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                        <g>
                            <circle id="椭圆形" fill="#3B8BFF" cx="10" cy="10" r="10"></circle>
                            <path
                                d="M7,4 C7.55228475,4 8,4.44771525 8,5 L8.0010775,6.26818814 C8.59828461,6.61415066 9,7.2601625 9,8 C9,8.7398375 8.59828461,9.38584934 8.0010775,9.73181186 L8,15 C8,15.5522847 7.55228475,16 7,16 C6.44771525,16 6,15.5522847 6,15 L5.99992752,9.73239368 C5.40216612,9.38657394 5,8.74025244 5,8 C5,7.25974756 5.40216612,6.61342606 5.99992752,6.26760632 L6,5 C6,4.44771525 6.44771525,4 7,4 Z M13,4 C13.5522847,4 14,4.44771525 14,5 L14.0010775,10.2681881 C14.5982846,10.6141507 15,11.2601625 15,12 C15,12.7398375 14.5982846,13.3858493 14.0010775,13.7318119 L14,15 C14,15.5522847 13.5522847,16 13,16 C12.4477153,16 12,15.5522847 12,15 L11.9999275,13.7323937 C11.4021661,13.3865739 11,12.7402524 11,12 C11,11.2597476 11.4021661,10.6134261 11.9999275,10.2676063 L12,5 C12,4.44771525 12.4477153,4 13,4 Z"
                                id="形状结合" fill="#FFFFFF"></path>
                        </g>
                    </g>
                </svg>
            </div>
            <div style="margin-left: 10px;height: 30px;line-height: 27px;">
                ${scope.row[ceil.prop]}
            </div>
        </div>`
      } else if (ceil.prop === '告警次数') {
        return `  <div style="width: 100%;height:100%;display: flex;align-items: center;">
            <div>
                <?xml version="1.0" encoding="UTF-8"?>
                <svg width="20px" height="20px" viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                    <title>图标/告警次数</title>
                    <g id="图标/告警次数" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                        <path d="M10,0 C15.5228475,0 20,4.4771525 20,10 C20,15.5228475 15.5228475,20 10,20 C4.4771525,20 0,15.5228475 0,10 C0,4.4771525 4.4771525,0 10,0 Z" id="路径" fill="#FF3535"></path>
                        <path d="M12,15 C12,16.1045695 11.1045695,17 10,17 C8.9456382,17 8.08183488,16.1841222 8.00548574,15.1492623 L8,15 L12,15 Z M10,3 C12.6887547,3 14.8818181,5.12230671 14.9953805,7.78311038 L15,8 L15,12 L16,12 C16.5522847,12 17,12.4477153 17,13 C17,13.5522847 16.5522847,14 16,14 L4,14 C3.44771525,14 3,13.5522847 3,13 C3,12.4477153 3.44771525,12 4,12 L5,12 L5,8 C5,5.3112453 7.12230671,3.11818189 9.78311038,3.00461951 L10,3 Z M10,5 C8.40231912,5 7.09633912,6.24891996 7.00509269,7.82372721 L7,8 L7,12 L13,12 L13,8 C13,6.46149248 11.8418794,5.19347852 10.3498634,5.02018319 L10.1762728,5.00509269 L10,5 Z" id="形状" fill="#FFFFFF" fill-rule="nonzero"></path>
                    </g>
                </svg>
            </div>
            <div style="margin-left: 10px;height: 30px;line-height: 27px;">
                ${scope.row[ceil.prop]}
            </div>
        </div>`
      } else if (ceil.prop === '级别') {
        if (scope.row[ceil.prop] == 'general') {
          return ` <div style="width: 40px;height: 22px;font-size: 12px;color:#3ABF81;text-align: center;line-height: 22px;font-weight: 400;border: 1px solid #3ABF81;border-radius: 2px;background:#EAFFF5;">
                    <span style="display:block;width:100%;height:100%;line-height: 20px">一般</span>
                </div>`
        }
        if (scope.row[ceil.prop] == 'minor') {
          return ` <div style="width: 40px;height: 22px;font-size: 12px;color: #4B6EEF;text-align: center;line-height: 22px;font-weight: 400;border: 1px solid #4B6EEF;border-radius: 2px;background:#EEF1FF;">
                    <span style="display:block;width:100%;height:100%;line-height: 20px">次要</span>
                </div>`
        }
        if (scope.row[ceil.prop] == 'major') {
          return `  <div style="width: 40px;height: 22px;font-size: 12px;color: #FAAD14;text-align: center;line-height: 22px;font-weight: 400;border: 1px solid  #FAAD14;border-radius: 2px;background: #FFFBE6 ;">
                    <span style="display:block;width:100%;height:100%;line-height: 20px">主要</span>
                </div>`
        }
        if (scope.row[ceil.prop] == 'serious') {
          return ` <div style="width: 40px;height: 22px;font-size: 12px;color: #FA541C;text-align: center;line-height: 22px;font-weight: 400;border: 1px solid #FA541C;border-radius: 2px;background: #FFF1F0 ;">
                    <span style="display:block;width:100%;height:100%;line-height: 20px">严重</span>
                </div>`
        }
        if (scope.row[ceil.prop] == 'fault') {
          return `<div style="width: 40px;height: 22px;font-size: 12px;color: #DB0720;text-align: center;line-height: 22px;font-weight: 400;border: 1px solid #DB0720;border-radius: 2px;background:#FFE7EA ;">
                    <span style="display:block;width:100%;height:100%;line-height: 20px">故障</span>
                </div>`
        } else {
          return `${scope.row[ceil.prop]}`
        }
      } else if (ceil.prop === '责任人') {
        let dom = ''
        let arr = scope.row[ceil.prop]

        if (Array.isArray(arr)) {
          for (let i = 0; i < arr.length; i++) {
            dom += ` <div style="height: 22px;font-size: 12px;color: #4B6EEF;text-align: center;line-height: 22px;font-weight: 400;border: 1px solid #4B6EEF;border-radius: 2px;background:#EEF1FF;margin-left:3px;margin-bottom:3px;box-sizing:border-box;padding:0 3px">
                    <span> ${arr[i]}</span>
                </div>
                 `
          }
        } else if (!arr) {
          dom = '-'
        }

        return ` <div style="width:100%;height:100%;display:flex;flex-wrap:wrap">
               ${dom}
            </div>`
      } else if (ceil.prop === '状态') {
        if (scope.row[ceil.prop] == 'confirmRecover') {
          return ` <div style="width: 100%;height:100%;display: flex;align-items: center;">
        <div>
            <?xml version="1.0" encoding="UTF-8"?>
            <svg width="14px" height="14px" viewBox="0 0 14 14" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <title>健康度/健康度01备份</title>
                <g id="表格组件" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                    <g id="表格" transform="translate(-1646.000000, -461.000000)" fill="#4B6EEF">
                        <g id="编组-2" transform="translate(442.000000, 212.000000)">
                            <g id="编组-12" transform="translate(1204.000000, 40.000000)">
                                <g id="编组-5" transform="translate(0.000000, 17.000000)">
                                    <g id="编组-11" transform="translate(0.000000, 192.000000)">
                                        <circle id="椭圆形备份-26" opacity="0.2" cx="7" cy="7" r="7"></circle>
                                        <circle id="椭圆形备份-27" cx="7" cy="7" r="4"></circle>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </svg>
        </div>
        <div style="margin-left: 10px;height: 30px;line-height: 27px;font-size:14px">
            恢复待确认
        </div>
    </div>`
        }
        if (scope.row[ceil.prop] == 'finished') {
          return ` <div style="width: 100%;height:100%;display: flex;align-items: center;">
        <div>
            <?xml version="1.0" encoding="UTF-8"?>
            <svg width="14px" height="14px" viewBox="0 0 14 14" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <title>健康度/健康度01备份 2</title>
                <g id="表格组件" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                    <g id="表格" transform="translate(-1646.000000, -509.000000)" fill="#3ABF81">
                        <g id="编组-2" transform="translate(442.000000, 212.000000)">
                            <g id="编组-12" transform="translate(1204.000000, 40.000000)">
                                <g id="编组-5" transform="translate(0.000000, 17.000000)">
                                    <g id="编组-11" transform="translate(0.000000, 240.000000)">
                                        <circle id="椭圆形备份-26" opacity="0.2" cx="7" cy="7" r="7"></circle>
                                        <circle id="椭圆形备份-27" cx="7" cy="7" r="4"></circle>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </svg>
        </div>
        <div style="margin-left: 10px;height: 30px;line-height: 27px;font-size:14px">
            处理完成
        </div>
    </div>`
        }
        if (scope.row[ceil.prop] == 'process') {
          return `  <div style="width: 100%;height:100%;display: flex;align-items: center;">
        <div>
            <?xml version="1.0" encoding="UTF-8"?>
            <svg width="14px" height="14px" viewBox="0 0 14 14" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <title>健康度/健康度01备份 4</title>
                <g id="表格组件" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                    <g id="表格" transform="translate(-1646.000000, -413.000000)">
                        <g id="编组-2" transform="translate(442.000000, 212.000000)">
                            <g id="编组-12" transform="translate(1204.000000, 40.000000)">
                                <g id="编组-5" transform="translate(0.000000, 17.000000)">
                                    <g id="编组-11" transform="translate(0.000000, 144.000000)">
                                        <circle id="椭圆形备份-26" fill="#FBC527" opacity="0.2" cx="7" cy="7" r="7"></circle>
                                        <circle id="椭圆形备份-4" fill="#D3D3D3" cx="7" cy="7" r="4"></circle>
                                        <circle id="椭圆形备份-27" fill="#FBCC27" cx="7" cy="7" r="4"></circle>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </svg>
        </div>
        <div style="margin-left: 10px;height: 30px;line-height: 27px;font-size:14px">
            处理中状态
        </div>
    </div>`
        }
        if (scope.row[ceil.prop] == 'pending') {
          return `  <div style="width: 100%;height:100%;display: flex;align-items: center;">
        <div>
            <?xml version="1.0" encoding="UTF-8"?>
            <svg width="14px" height="14px" viewBox="0 0 14 14" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <title>健康度/健康度01</title>
                <g id="表格组件" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                    <g id="表格" transform="translate(-1580.000000, -1149.000000)" fill="#F15A42">
                        <g id="编组-2备份" transform="translate(442.000000, 682.000000)">
                            <g id="编组-13备份-3" transform="translate(1138.000000, 450.000000)">
                                <g id="编组-11" transform="translate(0.000000, 17.000000)">
                                    <circle id="椭圆形备份-3" opacity="0.2" cx="7" cy="7" r="7"></circle>
                                    <circle id="椭圆形备份-4" cx="7" cy="7" r="4"></circle>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </svg>
        </div>
        <div style="margin-left: 10px;height: 30px;line-height: 27px;font-size:14px">
            待处理状态
        </div>
    </div>`
        } else {
          return `${scope.row[ceil.prop]}`
        }
      } else {
        return `${scope.row[ceil.prop]}`
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.gaojing-chart {
  width: 10px;
  height: 100%;
  position: relative;
}
.table-container {
  width: 100%;
  height: 100%;
  position: relative;

  // height: calc(100% - 15px);
  // overflow: auto;
}
.pagein-container {
  width: 100%;
  height: 45px;
  // margin-top: 5px;
  position: absolute;
  left: 0;
  bottom: 0px;
}
// ::v-deep .el-pager .number {
//   border: 1px solid #eee;
//   margin-right: 10px;
//   border-radius: 3px;
// }
// ::v-deep .btn-prev {
//   border: 1px solid #eee;
//   border-radius: 3px;
//   margin-right: 10px;
// }
// ::v-deep .btn-next {
//   border: 1px solid #eee;
//   border-radius: 3px;
//   margin-right: 10px;
// }
::v-deep .el-table td.el-table__cell,
::v-deep .el-table th.el-table__cell.is-leaf {
  border-bottom: 0px solid transparent;
}

::v-deep .el-table {
  background-color: transparent !important;
}
::v-deep .el-table__header {
  border-collapse: collapse !important;
}
::v-deep .el-table tr,
.el-table tr th {
  // background-color: transparent !important;
  height: 40px;
}
::v-deep .el-table tr {
  background-color: transparent !important;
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
::v-deep .el-table__body tr .cell {
  max-height: 300px !important;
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



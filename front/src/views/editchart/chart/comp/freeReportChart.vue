<template>
  <div style="width: 100%; height: 100%">
    <div class="freeReport-chart" :ref="ref"></div>
    <pagination
      :current="s2Options.pagination.current"
      :pageSize="mergedConfig.pagesize"
      :total="s2Options.pagination.total"
      @showSizeChange="handlePageSizeChange"
      @change="handlePageChange"
      v-if="mergedConfig.paginationAble"
    />
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import {
  PivotSheet,
  // EXTRA_FIELD,
  // TOTAL_VALUE,
  getPalette,
  generatePalette,
} from '@antv/s2'
import { debounce, merge } from 'lodash'
import pagination from '@/components/freeReportPagination/index.vue'
import bus from '@/utils/bus.js'

export default {
  name: 'freeReportChart',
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
      ref: 'freeReport',
      s2: '',
      // themeColor: 'red', // 自定义主题色
      // themeCfg: {
      //   name: 'default', // name 有三种值： default | colorful | gray  默认、多彩蓝、简约灰
      // },
      s2Options2: {},
      s2Options: {
        // width: 600,
        // height: 600,
        // hierarchyType: 'tree',
        上面的配置为表格的树状模式开启: '',
        style: {
          如下的配置也是后面的同等配置会覆盖前面的配置效果: '',
          cellCfg: {
            width: 100,
            height: 35,
            这里定义的是单元格的宽高:
              '但是这里的配置被后面的 rowCfg 以及 colCfg 的配置覆盖了',
          },
          rowCfg: {
            width: 100,
            heightByField: {
              content: 230,
            },
          },
          colCfg: {
            widthByFieldValue: {
              level: 100,
            },
            // height: 0,
            若想要隐藏列头就是把上述的height设为0: '',
            // hideMeasureColumn: true,
            当只有行头和数值时隐藏数值头可以让表格只显示行头但是若还有列头是隐藏不掉的:
              '其值为 true 时，只能看到单一的度量值',
          },
          // layoutWidthType: 'compact',
          上面的布局为紧凑布局: '',
          layoutWidthType: 'colAdaptive',
          上面的布局为列等宽布局: '',
          treeRowsWidth: 200,
          上面配置的意思是树状结构行头的宽度设置: '',
        },
        pagination: {
          pageSize: 5,
          current: 1,
          total: 500,
        },
        // conditions: {
        //   text: [
        //     {
        //       field: 'count',
        //       mapping(fieldValue, data) {
        //         return {
        //           // fill 是文本字段标记下唯一必须的字段，用于指定文本颜色
        //           fill: '#5B8FF9',
        //         }
        //       },
        //     },
        //   ],
        // },
        // totals: {
        //   row: {
        //     showGrandTotals: true,
        //     showSubTotals: true,
        //     reverseLayout: false,
        //     reverseSubLayout: false,
        //     subTotalsDimensions: ['content'],
        //     calcTotals: {
        //       aggregation: 'SUM',
        //       聚合方式:
        //         '聚合方式目前支持 SUM （求和）、 MIN （最小值）、 MAX （最大值）和 AVG （算术平均）',
        //     },
        //     calcSubTotals: {
        //       aggregation: 'SUM',
        //     },
        //   },
        //   col: {
        //     showGrandTotals: true,
        //     showSubTotals: true,
        //     reverseLayout: false,
        //     reverseSubLayout: false,
        //     subTotalsDimensions: ['level'],
        //     calcTotals: {
        //       calcFunc: (query, data) => {
        //         // 自定义计算方法: '在函数中自己写聚合方法',\
        //         // 数据传入优先级高于计算数据
        //         // 配置自定义方法优先级大于配置聚合方式，即配置 calcFunc > aggregation
        //         // 当同一个单元格为 行+列 汇总值时，优先级为：列总计/列小计 > 行总计/行小计
        //         return data.reduce(
        //           (accumulator, current) => accumulator + current.count,
        //           0
        //         )
        //       },
        //     },
        //     calcSubTotals: {
        //       calcFunc: (query, data) => {
        //         return data.reduce(
        //           (accumulator, current) => accumulator + current.count,
        //           0
        //         )
        //       },
        //     },
        //   },
        // },
        // pagination: {
        //   pageSize: 5,
        //   current: 1,
        //   total: 500,
        // },
      },
      s2DataConfig: {
        fields: {
          rows: [],
          columns: [],
          values: [],
        },
        // data: [
        //   {
        //     province: '浙江',
        //     city: '杭州',
        //     type: '笔',
        //     price: '1',
        //   },
        //   {
        //     province: '浙江',
        //     city: '杭州',
        //     type: '纸张',
        //     price: '2',
        //   },
        //   {
        //     province: '浙江',
        //     city: '舟山',
        //     type: '笔',
        //     price: '17',
        //   },
        //   {
        //     province: '浙江',
        //     city: '舟山',
        //     type: '纸张',
        //     price: '0.5',
        //   },
        //   {
        //     province: '吉林',
        //     city: '长春',
        //     type: '笔',
        //     price: '8',
        //   },
        //   {
        //     province: '吉林',
        //     city: '白山',
        //     type: '笔',
        //     price: '9',
        //   },
        //   {
        //     province: '吉林',
        //     city: '长春',
        //     type: ' 纸张',
        //     price: '3',
        //   },
        //   {
        //     province: '吉林',
        //     city: '白山',
        //     type: '纸张',
        //     price: '1',
        //   },
        // ],
        sortParams: [
          // {
          //   sortFieldId: 'content',
          //   sortMethod: 'DESC',
          //   将content字段的值进行排序: 'ASC | DESC | asc | desc',
          // },
          // {
          //   sortFieldId: 'level',
          //   sortMethod: 'ASC',
          //   将level字段的值进行排序: '',
          // },
          // {
          //   // 根据度量值对字段进行排序  即 sortByMeasure 的字段按照 sortMethod 的方式排序，query.type 的字段按照 sortMethod 的方式排序，最终 sortFieldId 就实现了根据度量值排序
          //   sortFieldId: 'content',
          //   sortMethod: 'ASC',
          //   sortByMeasure: 'count',
          //   query: {
          //     level: '预警',
          //     query中的额外的字段如level是过滤字段表示level字段只有预警列的count数据进行排序忽略其它列:
          //       '',
          //     [EXTRA_FIELD]: 'count',
          //   },
          // },
          // {
          //   sortFieldId: 'content',
          //   sortBy: ['linux', 'windows'],
          //   sortBy表示按照其数组中的顺序对该行或列进行排序: '',
          // },
          // {
          //   sortFieldId: 'content',
          //   sortMethod: 'ASC',
          //   sortByMeasure: TOTAL_VALUE,
          //   sortByMeasure为TOTAL_VALUE即表示按照该行或该列合计值的大小进行排序:
          //     '',
          //   query: {
          //     [EXTRA_FIELD]: 'count',
          //   },
          // },
          // {
          //   sortFieldId: 'level',
          //   sortMethod: 'DESC',
          //   sortByMeasure: TOTAL_VALUE,
          //   sortByMeasure为TOTAL_VALUE即表示按照该行或该列合计值的大小进行排序:
          //     '',
          //   query: {
          //     [EXTRA_FIELD]: 'count',
          //   },
          // },
        ],
      },
      mergedConfig: {
        paginationAble: false,
        freereportchartset: {},
        pagesize: 5,
        themeName: 'default',
        themeColor: '#4b6eef',
      },
    }
  },

  components: { PivotSheet, pagination },
  created() {},
  mounted() {
    // const observer = new ResizeObserver((entries) => {
    //   // this.loadChart(this.dataParam)
    //   this.s2.changeSheetSize(width, height)
    //   this.s2.render(false) // 不重新加载数据
    // })
    // Start observing the target element for resizing
    // observer.observe(this.$refs.freeReport)
    this.resizeObserver().observe(this.$refs.freeReport)
  },
  methods: {
    handlePageChange(nextCurrent) {
      this.s2Options.pagination.current = nextCurrent
      this.s2.updatePagination({
        current: this.s2Options.pagination.current,
        pageSize: this.mergedConfig.pagesize,
      })
      this.s2.render(false)
    },
    handlePageSizeChange(nextSize) {
      // this.mergedConfig.pagesize = nextSize
      this.s2.updatePagination({
        current: this.s2Options.pagination.current,
        pageSize: nextSize,
      })
      this.s2.render(false)
    },
    updatePalette(newThemeColor) {
      // 使用内置的 colorful 色板作为参考色板
      const palette = getPalette(this.mergedConfig.themeName || 'default')
      // 使用参考色板 & 主题色值生成新色板
      const newPalette = generatePalette({
        ...palette,
        brandColor: newThemeColor,
      })

      // 使用新色板设置主题
      this.s2setThemeCfg({
        name: this.mergedConfig.themeName || 'default',
        palette: newPalette,
      })
    },
    debounceRender() {
      return debounce((width, height) => {
        if (this.s2) {
          this.s2.changeSheetSize(width, height)
          this.s2.render(false) // 不重新加载数据
        }
      }, 200)
    },
    resizeObserver() {
      return new ResizeObserver(([entry] = []) => {
        const [size] = entry.borderBoxSize || []
        this.debounceRender()(size.inlineSize - 10, size.blockSize - 5)
      })
    },
    onResize() {
      const { mergedConfig } = this

      if (!mergedConfig) return

      this.loadChart(this.dataParam)
    },
    loadChart(dataParam) {
      if (this.s2) {
        this.s2.destroy()
      }
      if (!dataParam) return
      if (!dataParam.srcdata) return
      this.dataParam = dataParam

      this.$nextTick(() => {
        const { width, height } = this.$refs.freeReport.getBoundingClientRect()
        this.s2Options.width = width - 10
        this.s2Options.height = height - 5
        this.s2DataConfig.fields.rows =
          dataParam.rows && dataParam.rows.length > 0
            ? dataParam.rows.map((e) => e.fieldName)
            : []
        this.s2DataConfig.fields.columns =
          dataParam.cols && dataParam.cols.length > 0
            ? dataParam.cols.map((e) => e.fieldName)
            : []
        this.s2DataConfig.fields.values =
          dataParam.vals && dataParam.vals.length > 0
            ? dataParam.vals.map((e) => e.fieldName)
            : []

        // this.s2DataConfig.meta = [
        //   {
        //     field: 'content',
        //     name: '省份',
        //   },
        //   {
        //     field: 'level',
        //     name: '城市',
        //   },
        //   {
        //     field: 'count',
        //     name: '数量',
        //   },
        // ]

        for (var i = 0; i < dataParam.srcdata.length; i++) {
          this.s2DataConfig.fields.values.forEach((e) => {
            if (!dataParam.srcdata[i].hasOwnProperty(e)) {
              dataParam.srcdata[i][e] = 0
            }
          })
        }

        const rows = this.s2DataConfig.fields.rows || []
        const columns = this.s2DataConfig.fields.columns || []
        this.s2DataConfig.data =
          dataParam.srcdata && dataParam.srcdata.length > 0
            ? dataParam.srcdata
            : []

        this.mergedConfig = dataParam.config || {}
        const fieldIds = [
          ...this.s2DataConfig.fields.rows.map((e) => {
            return { sortFieldId: e, sortMethod: '' }
          }),
          ...this.s2DataConfig.fields.columns.map((e) => {
            return { sortFieldId: e, sortMethod: '' }
          }),
        ]

        if (
          !this.mergedConfig.freereportchartset ||
          this.mergedConfig.freereportchartset === '{}' ||
          fieldIds.length === 0
        ) {
          this.mergedConfig.freereportchartset = '{}'
          this.mergedConfig.freereportchartset = JSON.stringify(
            Object.assign(JSON.parse(this.mergedConfig.freereportchartset), {
              sortParams: fieldIds,
              Totals: {
                row: {
                  showGrandTotals: false,
                  showSubTotals: false,
                  label: '总计',
                  subLabel: '小计',
                  reverseLayout: false,
                  reverseSubLayout: false,
                  subTotalsDimensions: rows.length > 0 ? rows[0] : [],
                  calcTotals: {
                    aggregation: 'SUM',
                  },
                  calcSubTotals: {
                    aggregation: 'SUM',
                  },
                },
                col: {
                  showGrandTotals: false,
                  showSubTotals: false,
                  label: '总计',
                  subLabel: '小计',
                  reverseLayout: false,
                  reverseSubLayout: false,
                  subTotalsDimensions: columns.length > 0 ? columns[0] : [],
                  calcTotals: {
                    aggregation: 'SUM',
                  },
                  calcSubTotals: {
                    aggregation: 'SUM',
                  },
                },
              },
            })
          )
        } else {
          const temfieldIds =
            JSON.parse(this.mergedConfig.freereportchartset).sortParams || []
          let tem = [
            ...temfieldIds.filter((e) =>
              fieldIds.find((ee) => e.sortFieldId === ee.sortFieldId)
            ),
          ]
          if (tem.length === 0) {
            const tem2 = JSON.parse(this.mergedConfig.freereportchartset)
            this.mergedConfig.freereportchartset = JSON.stringify({
              sortParams: fieldIds,
              Totals: tem2.Totals,
            })
          } else {
            const tem2 = JSON.parse(this.mergedConfig.freereportchartset)
            this.mergedConfig.freereportchartset = JSON.stringify({
              sortParams: [],
              Totals: tem2.Totals,
            })
            this.mergedConfig.freereportchartset = JSON.stringify(
              Object.assign(JSON.parse(this.mergedConfig.freereportchartset), {
                sortParams: tem,
              })
            )
          }
        }

        this.s2Options.totals =
          JSON.parse(this.mergedConfig.freereportchartset).Totals || {}

        this.s2Options.totals.row.subTotalsDimensions =
          rows.length > 0 ? rows[0] : []
        this.s2Options.totals.col.subTotalsDimensions =
          columns.length > 0 ? columns[0] : []

        this.s2DataConfig.sortParams =
          JSON.parse(this.mergedConfig.freereportchartset).sortParams || []

        if (this.mergedConfig.customOption) {
          let customOption = null
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function(this.mergedConfig.customOption)
            customOption = func()
          } catch (e) {}
          if (customOption) {
            delete customOption.width
            delete customOption.height
            this.s2Options2 = merge({}, this.s2Options, customOption || {})
          }
        }

        this.s2 = new PivotSheet(
          this.$refs.freeReport,
          this.s2DataConfig,
          this.s2Options2
        )
        // const cellTheme = {
        //   cell: {
        //     backgroundColorOpacity: 0,
        //     verticalBorderColorOpacity: 0,
        //     horizontalBorderColorOpacity: 0,
        //   },
        // }
        // const s2Theme = {
        //   background: {
        //     opacity: 0,
        //   },
        //   rowCell: cellTheme,
        //   colCell: cellTheme,
        //   dataCell: cellTheme,
        //   cornerCell: cellTheme,
        // }
        // if(this.mergedConfig.bacg)
        // this.s2.setTheme(s2Theme)
        this.s2.render()

        const palette = getPalette(this.mergedConfig.themeName || 'default')
        // 使用参考色板 & 主题色值生成新色板
        const newPalette = generatePalette({
          ...palette,
          brandColor: this.mergedConfig.themeColor,
        })
        this.s2.setThemeCfg({
          name: this.mergedConfig.themeName || 'default',
          palette: newPalette,
        })

        if (this.mergedConfig.paginationAble) {
          this.s2Options.pagination.total =
            this.s2.facet.viewCellHeights.getTotalLength()

          this.s2.updatePagination({
            current: this.s2Options.pagination.current,
            pageSize: this.mergedConfig.pagesize,
          })

          this.s2.render(false)
        } else {
          this.s2.updatePagination(null)
          this.s2.render(false)
        }

        bus.$emit(
          'freeReportConfigChange',
          this.mergedConfig.freereportchartset
        )
      })
    },
  },
  beforeDestroy() {},
}
</script>

<style lang="scss" scoped>
.freeReport-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
}
</style>
<style lang="scss"></style>

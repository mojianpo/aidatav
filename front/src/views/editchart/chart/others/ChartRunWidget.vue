<template>
  <div class="chart-widget"
       ref="fullscreenec">
    <div class="drag_tools_warp"
         id="drag_tools_warp"
         v-if="showToolBar">
      <ul class="drag-tools">
        <li></li>
        <li>
          <el-tooltip v-if="!isfull"
                      placement="top">
            <div slot="content">{{ $t("common.fullscreen") }}</div>

            <el-button type="text"
                       class="iconfont bes-quanping"
                       @click="onfullscreen()"></el-button>
          </el-tooltip>

          <el-tooltip placement="bottom"
                      v-if="isfull">
            <div slot="content">{{ $t("common.exitfullscreen") }}</div>
            <el-button type="text"
                       class="iconfont bes-huanyuan"
                       @click="onfullscreen()"></el-button>
          </el-tooltip>
        </li>
        <li v-if="shangjuanAble()"
            style="width: 28px;">
          <el-tooltip placement="top">
            <div slot="content">{{ $t("common.shangjuan") }}</div>
            <el-button type="text"
                       class="iconfont bes-shangjuan"
                       @click="shangjuanChart()"></el-button>
          </el-tooltip>
        </li>

        <li v-if="showToolBar">
          <el-tooltip placement="top">
            <div slot="content">{{ $t("common.refresh") }}</div>
            <el-button type="text"
                       :style="chartBtnColorStyle"
                       class="iconfont bes-refresh"
                       @click="refreshChart()"></el-button>
          </el-tooltip>
        </li>
        <li v-if="showToolBar && !isfull">
          <el-tooltip placement="top">
            <div slot="content">{{ $t("common.lookdata") }}</div>
            <el-button type="text"
                       :style="chartBtnColorStyle"
                       class="iconfont bes-btn-icon-chakan"
                       @click="viewChart()"></el-button>
          </el-tooltip>
        </li>
        <li v-if="showToolBar && !isfull">
          <el-tooltip placement="top">
            <div slot="content">{{ $t("common.expimage") }}</div>
            <el-button type="text"
                       :style="chartBtnColorStyle"
                       class="iconfont bes-daochu"
                       @click="expImage()"></el-button>
          </el-tooltip>
        </li>
      </ul>
    </div>
    <run-chart :dataJson="dataJson"
               mode="preview"
               :ref="ref" />
    <el-dialog :visible.sync="previewDialog"
               class="pretablewidth"
               width="1000px"
               :append-to-body="true"
               :close-on-click-modal="true">
      <span slot="title"
            style="font-size: 16px;color: #333435;">
        {{ title }}<br />
        <span style="display: inline-block;font-size:12px;color: #606266;margin-top: 16px;"
              v-if="previewTime">{{ $t("common.recentuptime") }}{{ previewTime }}</span>
      </span>
      <bes-table :data="dataList"
                 :height="400"
                 :tableId="pickDsDataTableId"
                 :col-configs="colConfigs"> </bes-table>
      <div slot="footer"
           class="dialog-footer">
        <export-data :opt="previewTableOpt"></export-data>
        <el-button @click="previewDialog = false"
                   size="small"
                   class="el-icon-close"
                   style="font-size: 14px;">{{ $t("tagsView.close") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
/*eslint-disable */
import sharemore from "@/views/components/sharemore/simple.vue"
import { exportImage } from "@/views/components/sharemore/expdata.js"
import chartSrv from "@/components/ChartList/charts.js"
import { formatDate } from "@/utils/commonDate.js"
import { getUrlParam, isMob, fullscreen } from "@/utils/index.js"

import BesTable from "@/views/editchart/data/BesTable.vue"
// import RunChart from '@/views/editchart/chart/comp/RunChart.vue'
const RunChart = () => import("@/views/editchart/chart/runchart/RunChart.vue")
export default {
  name: "chartRunWidget_" + new Date().getTime() + Math.floor(Math.random() * 100),
  props: {
    dataJson: Object,
  },
  watch: {},
  data () {
    const TID = new Date().getTime() + (Math.random() * 100 + 1)
    return {
      isfull: false,
      chartBtnColor: "",
      hideChartBtn: false,
      ref: "runchart_" + new Date().getTime(),
      title: "",
      dataList: [],
      previewDialog: false,
      previewTime: "",
      colConfigs: [],
      pickDsDataTableId: "pickDsDataTableId" + TID,
      previewTableOpt: {
        objId: "pickDsDataTableId" + TID,
        filename: "export",
      },
    }
  },
  computed: {
    showToolBar () {
      if (this.hideChartBtn) {
        return false
      } else {
        if (this.dataJson && this.dataJson.moreurl && this.dataJson.more) {
          return false
        }
        if (this.dataJson && this.dataJson.type) {
          return !chartSrv.hideToolEnable(this.dataJson.type)
        }

        return true
      }
    },
    chartBtnColorStyle () {
      let style = {}
      if (this.chartBtnColor) {
        style["color"] = "#" + this.chartBtnColor
      }
      return style
    },
  },
  components: {
    sharemore,
    BesTable,
    RunChart,
  },
  created () {
    this.resizeGrid()
  },
  mounted () {
    window.addEventListener("resize", this.resizeGrid, false)
    this.hideChartBtn = this.$route.query.hideChartBtn || getUrlParam("hideChartBtn")
    if (this.hideChartBtn === "0" || this.hideChartBtn === "false" || this.hideChartBtn === "") {
      this.hideChartBtn = 0
    }
    if (isMob()) {
      this.hideChartBtn = 1
    }
    this.chartBtnColor = this.$route.query.chartBtnColor || getUrlParam("chartBtnColor")
  },
  methods: {
    resizeGrid () {
      if (!(document.fullscreenElement || document.mozFullScreenElement || document.webkitFullscreenElement || document.msFullscreenElement)) {
        this.isfull = false
        let runchart = this.$refs.runchart
        if (!runchart) {
          return
        }
        if (!Array.isArray(runchart)) {
          runchart = [runchart]
        }
        if (runchart.length > 0) {
          runchart.forEach((e) => {
            e.resize()
          })
        }
      }
    },
    onfullscreen (el, e) {
      this.isfull = !this.isfull
      fullscreen(this.$el)
    },
    expImage (index) {
      let themeId = this.dataJson.themeId || "white"
      let title = this.dataJson.title || ""

      let runchart = this.$refs[this.ref]
      let instance = runchart
      let option = { instance: instance, title: title, selector: "", themeId: themeId }
      exportImage(option)
    },
    shangjuanChart () {
      this.$nextTick(() => {
        let runchart = this.$refs[this.ref]
        if (runchart && runchart.shangjuanClick) {
          runchart.shangjuanClick()
          this.$forceUpdate()
        }
      })
    },
    // 图表
    refreshChart () {
      console.log(this.dataJson)
      let runchart = this.$refs[this.ref]
      if (runchart && runchart.refresh) {
        runchart.refresh()
      }
    },
    viewChart () {
      let fieldMap = "{}"
      let sortFields = "[]"
      if (this.dataJson && this.$refs[this.ref]) {
        let dataParam = this.$refs[this.ref].dataParam || {}
        let title = this.dataJson.title || ""
        let d = []
        let m = []
        let c = []

        if (this.dataJson && this.dataJson.ds) {
          d = this.dataJson.ds.d
          m = this.dataJson.ds.m
          c = this.dataJson.ds.c
          fieldMap = this.dataJson.ds.fieldMap || "{}"
          sortFields = this.dataJson.ds.sortFields || "{}"
        }
        let previewTime = ""
        if (this.$refs[this.ref].extra) {
          if (!title) {
            title = this.$refs[this.ref].extra.name || ""
          }
          previewTime = this.$refs[this.ref].extra.time
        }
        let data = dataParam.data
        if (data && data.length > 0) {
          let one = data[0]
          if (!one || typeof one !== "object") {
            // 不是object
            data = dataParam._data
            if (!data || data.length === 0) {
              data = dataParam.srcdata
            }
          }
        }
        if (!data || data.length === 0) {
          data = dataParam.srcdata || []
        }
        if (!data) {
          data = []
        }
        let param = { title: title, previewTime: previewTime, data: data, fieldMap, sortFields, d, m, c }

        this.preivewDsData(param)
        this.previewDialog = true
      }
    },
    preivewDsData (param) {
      this.title = param.title || ""
      this.dataList = param.data || []
      this.previewTime = formatDate(param.previewTime, "YMDHMS")
      let fieldMap = JSON.parse(param.fieldMap || "{}")

      this.colConfigs = []
      if (param.c && param.c.length > 0) {
        for (let tt of param.c) {
          let tem = {}
          tem.prop = tt.aliasName || tt.fieldName
          tem.label = fieldMap[tem.prop] || tem.prop
          this.colConfigs.push(tem)
        }
      }
      if (param.d && param.d.length > 0) {
        for (let tt of param.d) {
          let tem = {}
          tem.prop = tt.aliasName || tt.fieldName
          tem.label = fieldMap[tem.prop] || tem.prop
          this.colConfigs.push(tem)
        }
      }
      if (param.m && param.m.length > 0) {
        for (let tt of param.m) {
          let tem = {}
          tem.prop = tt.aliasName || tt.fieldName
          tem.label = fieldMap[tem.prop] || tem.prop
          this.colConfigs.push(tem)
        }
      }

      if (this.colConfigs.length === 0) {
        if (this.dataList && this.dataList.length > 0) {
          for (let row of this.dataList) {
            for (let name in row) {
              if (name === "srcitem") {
                continue
              }
              let index = this.colConfigs.findIndex((e) => {
                return e.prop === name
              })

              if (index >= 0) {
                continue
              }
              let tem = {}
              tem.prop = name
              tem.label = fieldMap[name] || name
              this.colConfigs.push(tem)
            }
          }
        }
      }
      if (param.sortFields) {
        let sortFields = JSON.parse(param.sortFields || "[]")
        if (sortFields && sortFields.length > 0) {
          let cc = []
          for (let s of sortFields) {
            let ccIndex = this.colConfigs.findIndex((n) => {
              if (n.label === s) {
                return true
              } else {
                return false
              }
            })
            if (ccIndex >= 0) {
              let tem = {}
              tem.prop = s
              tem.label = s
              cc.push(tem)
            }
          }
          // for (let s of this.colConfigs) {
          //   let name = s.label
          //   let ccIndex = cc.findIndex((n) => {
          //     if (n.label === name) {
          //       return true
          //     } else {
          //       return false
          //     }
          //   })
          //   if (ccIndex === -1) {
          //     cc.push(s)
          //   }
          // }
          if (cc.length > 0) {
            this.colConfigs = cc
          }
        }
      }
    },
    onCancel () {
      this.previewDialog = false
    },
    shangjuanAble () {
      let flag = false
      let dd = null
      if (this.dataJson && this.dataJson.ds && this.dataJson.ds.dd) {
        dd = this.dataJson.ds.dd
      }
      if (dd && dd.length > 0) {
        flag = true
      }
      return flag
    },
    updateStyle (themeId) {
      if (this.$refs[this.ref] && this.$refs[this.ref].updateStyle) {
        this.$refs[this.ref].updateStyle(themeId)
      }
    },
    loadChart () {
      // this.$nextTick(() => {
      //   setTimeout(() => {
      //     let rc = this.$refs[this.ref]
      //     if (rc && rc.resize) {
      //       rc.resize()
      //     }
      //   }, 2000)
      // })
    },
  },
  beforeDestroy () {
    window.removeEventListener("resize", this.resizeGrid, false)
  },
}
</script>

<style lang="scss" scoped>
::v-deep .drag-tools {
  .el-button {
    background-color: transparent !important;
    border-color: transparent !important;
  }
}

.chart-widget {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  &:hover {
    .drag-tools {
      display: flex !important;
    }
  }
}
@media (min-width: 800px) {
  .drag_tools_warp {
    height: 35px;
    text-align: left;
    position: absolute;
    width: 160px;
    right: 0px;
    top: 0px;
    z-index: 2000;
    .drag-tools {
      display: none;
      position: absolute;
      right: 10px;
      top: 0px;
      font-size: 14px;
      z-index: 3;
      justify-content: flex-end;
      flex-direction: row;
      width: 130px;
      li {
        list-style: none;
        width: 20%;
      }
    }
  }
}

@media (max-width: 800px) {
  .drag_tools_warp {
    height: 35px;
    text-align: left;
    position: absolute;
    width: 160px;
    right: 0px;
    top: 0px;
    z-index: 2000;
    .drag-tools {
      display: none;
      position: absolute;
      right: 10px;
      top: 0px;
      font-size: 14px;
      z-index: 3;
      height: 30px;
      display: flex;
      justify-content: space-between;
      flex-direction: row;
      width: 130px;
      li {
        list-style: none;
      }
    }
  }
}
::v-deep .el-dialog__body {
  padding: 0 16px;
}
</style>

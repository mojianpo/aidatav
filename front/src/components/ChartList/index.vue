<template>
  <div style="height: calc(100% - 48px)">

  <div v-if="isTab">
    <div class="tubiao" @click="addChart">
      <span style="align-self: center;" v-if="btnAble === true">
        <el-button class="btn iconfont bes-tianjiatubiao">{{ $t("chartlist.addChart") }}</el-button>
      </span>
      <span style="align-self: center;" v-if="btnAble === false">
        <el-button class="btn iconfont bes-tianjiatubiao">{{ $t("chartlist.addChart") }}</el-button>
      </span>
    </div>
  </div>
  <div v-else  style="height: 100%">
    <div class="com_list">
      <el-tabs v-model="activename" ref="tabsRef" class="tabsdemo" :tab-position="tabPosition" @tab-click="handleClick">
        <el-tab-pane v-for="charttype of chartlist" :key="charttype[0]" :label="$t(`charts.${charttype[0]}`)" :name="charttype[0]" :lazy="true" class="tabpanel">
          <div class="charts-panel-inner"  :ref="charttype[0]">
            <div class="charts-panel-flex">
              <div class="widget-items">
                <div
                    class="widget-item"
                    v-for="item in charttype[1]"
                    :key="item.type + item.title"
                    :alt="item.title"
                    :ref="item.type"
                    @click="chartClick(item)"
                    @mouseover="mouseShow(item)"
                    @mouseout="mouseReset(item)"
                    :data-checked="compChecked(item)"
                    :data-disabled="compDisabled(item)"
                >
                  <div class="desc-title" v-html="item.title"></div>
                  <div class="widget-info">
                    <img class="widget-chart" :src="svgIcon(item)" alt="">
<!--                      <svg class="widget-chart" aria-hidden="true">-->
<!--                        <use :xlink:href="svgIcon(item)"></use>-->
<!--                      </svg>-->
                  </div>

                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
  </div>
</template>

<script>
/*eslint-disable */
import charts from "./charts"
import bus from "@/utils/bus.js"
import PinyinMatch from "pinyin-match"
import chartSrv from "@/components/ChartList/charts";

export default {
  name: "",
  props: {
    type: {
      type: String,
      default: function() {
        return ""
      },
    },
    srctype: {
      type: String,
      default: function() {
        return ""
      },
    },
    d: {
      type: Array,
      default: function() {
        return []
      },
    },
    m: {
      type: Array,
      default: function() {
        return []
      },
    },
    c: {
      type: Array,
      default: function() {
        return []
      },
    },
    ds: {
      type: Object,
      default: function() {
        return {}
      },
    },
    colors: {
      type: Array,
      default: function() {
        return []
      },
    },
    transitionName: {
      type: String,
      default: "fade",
    },
    title: {
      type: String,
      default: "",
    },
    icon: {
      type: String,
      default: "bes-tubiao",
    },
    btnAble: {
      type: Boolean,
      default: false,
    },
    isTab: {
      type: Boolean,
      default: true,
    },
    searchdataLst: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      chartlist: [],
      tabPosition: "left",
      activename: "basicdataLst",
      collapsePanel: "basePanel",
      curItem: {
        type: "",
        title: "",
        desc: ["", ""],
      },
      mouseItem: {
        type: "",
        title: "",
        desc: ["", ""],
      },
      basicdataLst: [],
      ratiodataLst: [],
      tabledataLst: [],
      targetLst: [],
      controlLst: [],
      seniorLst: [],
      internalLst: [],
      mapdataLst: [],
      relationdataLst: [],
      circledataLst: [],
      kvdataLst: [],
      filterdataLst: [],
      statusdataLst: [],
      htmldataLst: [],
      layoutdataLst: [],
      otherdataLst: [],

      basicdataLstall: [],
      ratiodataLstall: [],
      tabledataLstall: [],
      targetLstall: [],
      controlLstall: [],
      seniorLstall: [],
      internalLstall: [],
      mapdataLstall: [],
      relationdataLstall: [],
      kvdataLstall: [],
      filterdataLstall: [],
      statusdataLstall: [],
      htmldataLstall: [],
      layoutdataLstall: [],
      otherdataLstall: [],

      searchvdataLst: "",
      searchqdataLst: "",
      autoChangedOk: false,
      visible: false,
    }
  },
  watch: {
    d: {
      handler(val, oldVal) {
        this.calcChangedDMC()
      },
      deep: true,
    },
    m: {
      handler(val, oldVal) {
        this.calcChangedDMC()
      },
      deep: true,
    },
    c: {
      handler(val, oldVal) {
        this.calcChangedDMC()
      },
      deep: true,
    },
    colors: {
      handler(val, oldVal) {
        this.calcChangedDMC()
      },
      deep: true,
    },
    type: {
      handler(val, oldVal) {
        this.typeChangeed()
      },
      deep: true,
      immediate: true,
    }
  },
  created() {
    this.getChartList()
  },
  computed: {
    titleComp() {
      if (this.title === "") {
        return this.$t("chartlist.addChart")
      } else {
        return this.$t(this.title)
      }
    },

    svgIcon() {
      return function(item) {
        try {
          return require(`@/assets/icons/${item.icon}.svg`)
        } catch (e) {
          return require(`@/assets/icons/refresh.svg`)
        }
      }
    },
    compDisabled() {
      return function(item) {
        return !charts.isSupported(item.type, this.d, this.m, this.c, this.colors)
      }
    },
    compChecked() {
      return function(item) {
        if (this.curItem) {
          return item.type === this.curItem.type
        }
      }
    },
  },
  methods: {
    addChart() {
      this.activename = this.chartlist[0][0]
      this.$nextTick(() => {
        this.chartClick(this.chartlist[0][1][0])
      })
    },

    isNeedData () {
      if (!this.dataJson || !this.dataJson.type) {
        return true
      }
      let cc = chartSrv.paneByType(this.dataJson.type)
      if (cc) {
        if (cc.dMax === 0 && cc.mMax === 0 && cc.cMax === 0) {
          if (cc.needdata) {
            return true
          }
          return false
        } else {
          return true
        }
      }
    },

    getChartList() {
      this.basicdataLst = charts.basicPabels
      this.ratiodataLst = charts.ratioPanels
      this.tabledataLst = charts.tablePanels
      this.targetLst = charts.targetPanels
      this.controlLst = charts.controlPanels
      this.seniorLst = charts.seniorPanels
      this.mapdataLst = charts.mapPanels
      this.otherdataLst = charts.otherPanels
      this.internalLst = charts.internalPanels

      this.basicdataLstall = JSON.parse(JSON.stringify(this.basicdataLst))
      this.ratiodataLstall = JSON.parse(JSON.stringify(this.ratiodataLst))
      this.tabledataLstall = JSON.parse(JSON.stringify(this.tabledataLst))
      this.targetLstall = JSON.parse(JSON.stringify(this.targetLst))
      this.controlLstall = JSON.parse(JSON.stringify(this.controlLst))
      this.seniorLstall = JSON.parse(JSON.stringify(this.seniorLst))
      this.mapdataLstall = JSON.parse(JSON.stringify(this.mapdataLst))
      this.otherdataLstall = JSON.parse(JSON.stringify(this.otherdataLst))
      this.internalLstall = JSON.parse(JSON.stringify(this.internalLst))


      this.chartlist = [
        ["basicdataLst", this.basicdataLst],
        ["ratiodataLst", this.ratiodataLst],
        ["tabledataLst", this.tabledataLst],
        ["targetLst", this.targetLst],
        ["controlLst", this.controlLst],
        ["seniorLst", this.seniorLst],
        ["mapdataLst", this.mapdataLst],
        ["otherdataLst", this.otherdataLst],
        ["internalLst", this.internalLst],
      ]
    },
    calcChangedDMC() {
      if (this.curItem && this.curItem.type !== "" && !this.ds.autom && !this.ds.autoc) {
        if (!charts.isSupported(this.curItem.type, this.d, this.m, this.c, this.colors)) {
          if (this.srctype && this.srctype !== "") {
            let srcitem = charts.paneByType(this.srctype)
            if (srcitem && charts.isSupported(srcitem.type, this.d, this.m, this.c, this.colors)) {
              this.curItem = srcitem
              this.mouseItem = this.curItem
              this.autoSelectName()
              bus.$emit("chartSelectedEvent", this.curItem)
              return
            }
          }
          // 当前选择的图表，根据拖拽的 d,m,c 不支持
          let datas = []
          let flag = false
          this.chartlist.forEach((e) => {
            if (this.activename === e[0]) {
              datas = e[1]
            }
          })

          for (let item of datas) {
            if (charts.isSupported(item.type, this.d, this.m, this.c, this.colors)) {
              this.curItem = item
              this.mouseItem = this.curItem
              this.autoSelectName()
              bus.$emit("chartSelectedEvent", this.curItem)
              flag = true
              break
            }
          }
          if (!flag) {
            for (let e of this.chartlist) {
              let datas = e[1]
              for (let item of datas) {
                if (charts.isSupported(item.type, this.d, this.m, this.c, this.colors)) {
                  this.curItem = item
                  this.mouseItem = this.curItem
                  this.autoSelectName()
                  bus.$emit("chartSelectedEvent", this.curItem)
                  flag = true
                  this.activename = e[0]
                  break
                }
              }
              if (flag) {
                break
              }
            }
          }
        } else if (this.autoChangedOk === false) {
          if ((!this.d && !this.m && !this.c) || (this.d.length === 0 && this.m.length === 0 && this.c.length === 0)) {
            return
          }
          if (this.srctype && this.srctype !== "") {
            let srcitem = charts.paneByType(this.srctype)
            if (srcitem && charts.isSupported(srcitem.type, this.d, this.m, this.c, this.colors)) {
              this.curItem = srcitem
              this.mouseItem = this.curItem
              this.autoSelectName()
              bus.$emit("chartSelectedEvent", this.curItem)
              this.autoChangedOk = true
            }
          }
        }
      }
    },
    typeChangeed() {
      if (this.type && this.type !== "") {
        let srcitem = charts.paneByType(this.type)
        if (srcitem) {
          this.curItem = srcitem
          this.mouseItem = this.curItem
          this.autoSelectName()
        }
      }
    },
    mouseReset() {
      this.mouseItem = this.curItem
    },
    mouseShow(item) {
      this.mouseItem = item
    },
    chartClick(item) {
      if (item) {
        console.log('item',item)
        // this.getChartList()
        if (charts.isSupported(item.type, this.d, this.m, this.c, this.colors)) {
          this.curItem = item
          this.mouseItem = this.curItem
          bus.$emit("chartSelectedEvent", this.curItem)
          this.$emit("chartSelectedEvent", this.curItem)
        }
        // 手动点击之后 对之前选择的图表
        this.autoChangedOk = true
        // this.chartClick(item[0])
        this.$nextTick(() => {
          if (item.hasOwnProperty('parentNode') && item.hasOwnProperty('index')){
            this.moveWithScroll(item.parentNode ,item.ref,item.index)
          }
        })

      }
    },
    moveWithScroll(parentNode,item,index) {
     let el = this.$refs.tabsRef.$el
      let tabContent = el.getElementsByClassName('el-tabs__content')[0]
      var contentClientHeight=el.clientHeight;
      let offsetHeight = 96

      let num = Math.floor(contentClientHeight/ offsetHeight)
      if (index+1 > num -1){
        tabContent.scrollTop = (index+1) * offsetHeight
      }
    },

    hideData() {
      this.searchdataLst = ""
      setTimeout(() => {
        this.inputSearchdataLst()
      }, 100)
    },
    inputSearchdataLst(value) {
      if (!value) {
        this.basicdataLst = this.basicdataLstall
        this.ratiodataLst = this.ratiodataLstall
        this.tabledataLst = this.tabledataLstall
        this.targetLst = this.targetLstall
        this.controlLst = this.controlLstall
        this.seniorLst = this.seniorLstall
        this.mapdataLst = this.mapdataLstall
        this.otherdataLst = this.otherdataLstall
        this.internalLst = this.internalLstall
        this.mouseItem = this.curItem

        this.chartlist = [
          ["basicdataLst", this.basicdataLst],
          ["ratiodataLst", this.ratiodataLst],
          ["tabledataLst", this.tabledataLst],
          ["targetLst", this.targetLst],
          ["controlLst", this.controlLst],
          ["seniorLst", this.seniorLst],
          ["mapdataLst", this.mapdataLst],
          ["otherdataLst", this.otherdataLst],
          ["internalLst", this.internalLst],
        ]

        if (this.chartlist.length > 0){
          this.activename = this.chartlist[0][0]
        }
      } else {
        this.mouseItem = {
          type: "",
          title: "",
          desc: ["", ""],
        }
        let arr = []
        this.basicdataLst = this.basicdataLstall
        this.ratiodataLst = this.ratiodataLstall
        this.tabledataLst = this.tabledataLstall
        this.targetLst = this.targetLstall
        this.controlLst = this.controlLstall
        this.seniorLst = this.seniorLstall
        this.mapdataLst = this.mapdataLstall
        this.otherdataLst = this.otherdataLstall
        this.internalLst = this.internalLstall


        const temchartlist = [
          ["basicdataLst", this.basicdataLstall],
          ["ratiodataLst", this.ratiodataLstall],
          ["tabledataLst", this.tabledataLstall],
          ["targetLst", this.targetLstall],
          ["controlLst", this.controlLstall],
          ["seniorLst", this.seniorLstall],
          ["mapdataLst", this.mapdataLstall],
          ["otherdataLst", this.otherdataLstall],
          ["internalLst", this.internalLstall]
        ]
        temchartlist.forEach((e) => {
          this[e[0]].forEach((item,index) => {
            if (PinyinMatch.match(item.title, value)) {
              item.index =index
              item.ref = item.type
              item.parentNode = e[0]
              arr.push(item)
            }
          })
        })

        let searchList = ['searchLst',arr]
        if (this.chartlist.some(item => item[0] === 'searchLst')){
          this.chartlist.splice(0,1)
          this.chartlist.unshift(searchList)
        }else {
          this.chartlist.unshift(searchList)
        }
        this.activename = 'searchLst'
      }
    },
    handleClick(tab, e) {
      this.activename = tab.name
    },
    autoSelectName() {
      if (this.curItem) {
        this.chartlist.forEach((e) => {
          for (let item of e[1]) {
            if (this.curItem.type === item.type) {
              this.activename = e[0] // .slice(0, -3) + 'chart'
              return
            }
          }
        })
      }
    },
  },
}
</script>

<style scoped lang="scss">
.widget-items {
  width: 168px;
  margin: 0 auto;
  padding-top: 14px;
  //max-height: 490px;
  overflow-y: auto;
  overflow-x: hidden;
  //display: grid;
  //grid-template-columns: repeat(5, 20%);
  //padding: 15px 0 10px 0;
  height: calc(100% - 30px);
}
.widget-item[data-checked="true"] {
  border: 1px solid #4b6eef;
  border-radius: 4px;
}
.widget-item[data-disabled="true"] {
  cursor: not-allowed;
  -webkit-filter: grayscale(100%);
  -moz-filter: grayscale(100%);
  -ms-filter: grayscale(100%);
  filter: grayscale(100%);
  border: 1px solid transparent !important;
}
.widget-item {
  width: 100%;
  //flex: 0 0 auto;
  cursor: pointer;
  position: relative;
  margin-bottom: 14px;
  border: 1px solid rgba(0, 0, 0, 0);
}

.widget-item:hover {
  box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
}

.widget-info {
  //height: 70px;
  padding: 3px 0;
  background-color: #f8f8f8;
  border-radius: 0 0 4px 4px;
  display: flex;
  justify-content: center;
  .chart-content {
    display: inline-block;
    width: 60%;
    height: 100%;
  }

  .chart-info {
    display: inline-block;
    width: 40%;
    height: 100%;
    float: right;
    .chart-panel-desc {
      height: 100%;
      display: flex;
      align-items: center;
      // justify-content: center;
      flex-wrap: wrap;

      .desc-d,
      .desc-m {
        font-size: 12px;
        color: #999;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        display: block;
        height: 22px;
        line-height: 22px;
      }
    }
  }
}

.widget-content {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  border: 1px solid transparent;
}

.widget-chart {
  height: 100%;
  width: 60%;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
}

.desc-title {
  font-size: 14px;
  color: #262626;
  height: 24px;
  line-height: 24px;
  background-color: #fff;
  padding-left: 7px;
  border-radius: 4px 4px 0 0;
  // padding: 0 5px;
  // overflow: hidden;
  // white-space: nowrap;
  // text-overflow: ellipsis;
  // border-bottom: 1px solid rgba(0, 0, 0, 0.15);
}

.btn {
  height: 32px;
  font-size: 14px;
}

.com_list ::v-deep{
  height: 100%;
  .el-tabs {
   height: 100%;
  }
  .el-tabs__header {
    margin: 0;
    width: 60px;
    .el-tabs__item {
      padding: 0;
      height: 48px;
      line-height: 48px;
      font-size: 14px;
      color: #595959;
      text-align: center;
    }
    .el-tabs__item.is-active {
      color: #4B6EEF;
      background-color: #EEF0F5;
    }
    .el-tabs__nav-wrap {
      margin-right: 0;
      &::after {
        display: none;
      }
      .el-tabs__active-bar {
        display: none;
      }
    }
  }
  .el-tabs__content {
    height: 100%;
    overflow-y: auto;
    background-color: #EEF0F5;
    &::-webkit-scrollbar {
      display: none;
    }
  }
}

.chart-search {
  margin-bottom: 10px;
}

.charts-panel-inner {
  // padding-right: 8px;
}

.iconContent {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.leftArrowIcon {
  width: 14px;
  height: 14px;
  color: var(--dvm-font-color);
  transform: rotate(90deg);
}
</style>

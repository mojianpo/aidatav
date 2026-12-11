<template>
  <div class="wg-metric-trend-chart"
       :theme="mergedConfig && mergedConfig.compTheme"
       :style="chartstyle">
    <div class="header">
      <span class="h-title">{{ dataInfo.title }}</span>
      <span class="h-sub-title">{{ dataInfo.formatterStr }}</span>
      <div class="num-info">
        <div class="info-item"
             v-for="(item, index) in infoList"
             :key="index">
          <div class="num-title">
            <span class="legend-div"
                  :style="`background:${chartColors[index]};`"></span> {{item.label}} <span v-if="item.unit">({{item.unit}})</span>
          </div>
          <h2 class="num">
            {{item.num}}
            <span style="
                font-size: 14px;
                color: #595959;
                letter-spacing: 0;
                font-weight: 400;">
              环比</span>
            <span class="p-num"
                  :style="getPercentColor(item)">{{getPercent(item)}}</span>
          </h2>
        </div>
      </div>
    </div>
    <div class="group">
      <div class="wmtChart"
           :ref="ref">

      </div>
      <div class="right-info">
        <h3 class="tips-t">
          {{dataInfo.tipsTitle}}
        </h3>
        <div v-html="dataInfo.tipsHtml">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import $ from 'jquery'
import * as echarts from 'echarts'
export default {
  name: 'WgMultiMetricTrend',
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
      ref: 'WgMultiMetricTrend',
      dataParam: {},
      dataInfo: {
        title: '',
        formatterStr: '',
        subsubtitle: '',
        unit: '',

        upIsGood: null,
        tipsHtml: null
      },
      infoList: [
        // {
        //   label: '总流量',
        //   unit: 'Gbps',
        //   num: 20000,
        //   percent: -20
        // },
        // {
        //   label: '额定带宽',
        //   unit: 'Gbps',
        //   num: 20000,
        //   percent: 0
        // },
        // {
        //   label: '互联网端口数量',
        //   unit: '个',
        //   num: 20000,
        //   percent: 20
        // }
      ],
      // 趋势数据
      chartList: [],
      // 'Gbps', '个'
      unitList: [],
      defaultConfig: {},
      mergedConfig: null,
      colors: ['#3ABF81', '#F25750'],
      chartColors: [
        '#4B6EEF',
        '#FF7534',
        '#00E0E3',
        '#FACC29',
        '#44EF8F',
        '#8193AB'
      ]
    }
  },
  computed: {
    chartstyle () {
      let style = {}
      style['position'] = 'relative'
      style['width'] = '100%'
      style['height'] = '100%'
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
  },
  created () {},
  mounted () {},
  methods: {
    getPercent (dataInfo) {
      return (
        (dataInfo.percent <= 0 ? dataInfo.percent : `+${dataInfo.percent}`) +
        '%'
      )
    },
    getPercentColor (item) {
      if (!item.hasOwnProperty('upIsGood')) {
        item.upIsGood = this.dataInfo.upIsGood
      }
      let color = '#595959'
      if (item.percent > 0) {
        color = item.upIsGood ? this.colors[0] : this.colors[1]
      }
      if (item.percent < 0) {
        color = item.upIsGood ? this.colors[1] : this.colors[0]
      }
      return `color:${color}`
    },
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {}
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize () {
      this.resetImage = false
      this.loadChart(this.dataParam)
    },
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      this.title = this.mergedConfig.title
    },
    loadChart (dataParam) {
      this.dataParam = dataParam || {}
      if (!this.dataParam.json) return
      let funcObj, formatData
      let yAxis = []
      let series = []
      if (dataParam.config && dataParam.config.functionJs) {
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'self',
            '$',
            dataParam.config.functionJs
          )
          formatData = funcObj(dataParam, this, $)
          if (formatData) {
            // 返回数据
            this.infoList = formatData.infoList
            this.chartList = formatData.chartList
            this.unitList = formatData.unitList
            yAxis = this.unitList.map((e, index) => {
              return {
                name: e,
                type: 'value',
                axisLine: {
                  show: false
                },
                splitLine: {
                  show: !index,
                  lineStyle: {
                    color: 'rgba(0, 0, 0, 0.08)'
                  }
                },
                axisTick: {
                  show: !!index
                },
                axisLabel: {
                  show: true,
                  fontSize: 12,
                  textStyle: {
                    color: 'rgba(0, 0, 0, 0.45)'
                  }
                }
              }
            })
            series = this.chartList.map((e, index) => {
              return {
                lineStyle: {
                  normal: {
                    width: 2
                  }
                },
                smooth: true,
                type: 'line',
                data: e,
                yAxisIndex: this.infoList[index].yAxisIndex,
                symbol: 'none',
                animationDuration: 2800,
                animationEasing: 'cubicInOut'
              }
            })
          }
        } catch (ex) {
          console.error('error', dataParam.config.functionJs, ex)
        }
      }
      this.dataInfo = Object.assign(
        { ...this.dataInfo, title: this.dataParam.json.title },
        dataParam.config
      )
      const { $refs, ref } = this
      const el = $refs[ref]
      if (el.myChart === null || el.myChart === undefined || !el.myChart) {
        el.myChart = echarts.init(el)
      } else {
        el.myChart.clear()
      }
      let data = [1, 2, 2, 3, 4, 4, 50000]
      let max = data[0]
      let min = data[0]
      data.forEach(e => {
        max = e > max ? e : max
        min = e < min ? e : min
      })
      max = max.toString()
      min = min.toString()
      el.myChart.setOption({
        colors: this.chartColors,
        grid: {
          left: 0,
          right: 10,
          bottom: 0,
          top: 30,
          containLabel: true
        },
        tooltip: {
          show: true,
          trigger: 'axis'
          // axisPointer: {
          //   type: 'cross'
          // }
        },
        yAxis,
        xAxis: {
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          axisLine: {
            show: false,
            lineStyle: {}
          },
          splitLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            fontSize: 12,
            color: 'rgba(0, 0, 0, 0.45)'
          }
        },
        series
      })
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
.header {
  font-weight: 600;
  font-size: 16px;
  color: #262626;
  padding-bottom: 20px;
}
.h-sub-title {
  font-size: 14px;
  color: #595959;
  letter-spacing: 0;
  font-weight: 400;
  padding-left: 12px;
}
.num-info {
  display: flex;
  .info-item {
    flex: 1;
  }
  .num-title {
    font-size: 14px;
    color: #262626;
    letter-spacing: 0;
    font-weight: 400;
    padding: 30px 0 20px 0;
    .legend-div {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 5px;
    }
  }
  .num {
    font-size: 40px;
    color: #262626;
    letter-spacing: 0;
    font-weight: 600;
  }
  .p-num {
    font-size: 14px;
  }
}
.group {
  box-sizing: border-box;
  width: 100%;
  height: auto;
  text-align: left;
  display: flex;
  .wmtChart {
    flex: 1;
    height: 140px;
    padding: 0 20px;
  }
  .right-info {
    width: 330px;
    padding: 20px;
    background: #f3f5fc;
    border: 1px solid #4b6eef44;
    border-radius: 4px;
    h3 {
      font-size: 14px;
      color: #2f343e;
      font-weight: 600;
      padding-bottom: 12px;
    }
    div {
      font-size: 14px;
      color: #2f343e;
      line-height: 20px;
    }
  }
}
.wg-link {
  text-decoration: #4b6eef;
  color: #4b6eef;
  cursor: pointer;
}
</style>

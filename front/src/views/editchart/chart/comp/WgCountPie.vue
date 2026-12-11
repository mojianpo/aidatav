<template>
  <div class="wg-count-pie"
       :theme="mergedConfig && mergedConfig.compTheme"
       :style="chartstyle">
    <div class="group">
      <div class="header">
        <span class="h-title">{{ dataInfo.title }}</span>
        <span class="h-sub-title">{{ dataInfo.formatterStr }}</span>
      </div>
      <div style="display:flex;">
        <div v-for="(item, index) in dataList"
             :key="index"
             class="chartBox">

          <div class="wmtChart"
               :ref="refs[index]">
          </div>
          <div class="legend-box">
            <div v-for="(it, i) in item.legend"
                 :key="it">
              <span class="legend-div"
                    :style="`background:${colors[i]};`"></span>
              <span class="l-l">
                {{it}}
              </span>
              <span class="l-p">
                {{getPercent(item,item.series[i])}}
              </span>
              <span class="l-num">
                {{item.series[i]}}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as _ from 'lodash'
// import $ from 'jquery'
import * as echarts from 'echarts'
export default {
  name: 'WgPie',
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
      refs: ['WgPie', 'WgPie1', 'WgPie2'],
      dataParam: {},
      dataInfo: {
        title: '',
        formatterStr: ''
      },
      // 趋势数据
      dataList: [
        {
          title: '网络分布',
          legend: ['ssid1'],
          series: [10]
        }
      ],
      defaultConfig: {},
      mergedConfig: null,
      colors: ['#4B6EEF', '#FF7534', '#00E0E3', '#FACC29', '#44EF8F', '#8193AB']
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
    getPercent (item, num) {
      let total = item.series.reduce((a, b) => a + b)
      if (num && total) {
        return _.round((num / total) * 100, 2) + '%'
      } else {
        return '0%'
      }
    },
    getPercentColor () {
      let color = '#595959'
      if (this.dataInfo.percent > 0) {
        color = this.dataInfo.upIsGood ? this.colors[0] : this.colors[1]
      }
      if (this.dataInfo.percent < 0) {
        color = this.dataInfo.upIsGood ? this.colors[1] : this.colors[0]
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
      if (dataParam.config && dataParam.config.functionJs) {
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'self',
            dataParam.config.functionJs
          )
          formatData = funcObj(dataParam, this)
          if (formatData) {
            // 返回数据
          }
        } catch (ex) {
          console.error('error', dataParam.config.functionJs, ex)
        }
      }
      this.dataInfo = Object.assign(
        { ...this.dataInfo, title: this.dataParam.json.title },
        dataParam.config
      )
      const { $refs, refs } = this
      this.dataList.forEach((e, index) => {
        if (!Object.keys($refs).length) return
        const el = $refs[refs[index]][0]
        if (el.myChart === null || el.myChart === undefined || !el.myChart) {
          el.myChart = echarts.init(el)
        } else {
          el.myChart.clear()
        }
        el.myChart.setOption({
          color: this.colors,
          title: {
            show: true,
            text: e.title,
            textStyle: {
              fontSize: 14,
              color: ' #262626'
            },
            top: 60,
            left: 40
          },
          grid: {
            top: '15%',
            left: '0%',
            right: '0%',
            bottom: '0%'
          },
          series: [
            {
              name: e.title,
              type: 'pie',

              // roseType: 'radius',
              radius: ['68%', '90%'],
              center: [70, '50%'],
              label: {
                normal: {
                  show: false,
                  position: 'center'
                },
                emphasis: {
                  show: false,
                  textStyle: {
                    fontSize: '14',
                    fontWeight: 'bold'
                  }
                }
              },
              data: e.series,
              animationEasing: 'cubicInOut',
              animationDuration: 2600
            }
          ]
        })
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
.group {
  box-sizing: border-box;
  width: 100%;
  height: auto;
  text-align: left;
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
  .chartBox {
    width: 100%;
    height: 140px;
    padding: 0 20px;
    display: flex;
    .wmtChart {
      width: 160px;
      height: 100%;
    }
    .legend-box {
      flex: 1;
      font-size: 14px;
      color: #262626;
      max-width: 300px;
      overflow-y: auto;
      ::-webkit-scrollbar {
        display: none;
      }
      .legend-div {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 5px;
        margin-top: 6px;
        margin-right: 4px;
      }
      div {
        line-height: 22px;
        display: flex;
        .l-l {
          flex: 1;
        }
        .l-p {
          width: 60px;
          padding: 0 10px;
        }
        .l-num {
          width: 60px;
          padding: 0 8px;
        }
      }
    }
  }
}
</style>

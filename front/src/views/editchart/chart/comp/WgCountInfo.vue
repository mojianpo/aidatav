<template>
  <div class="wg-metric-trend-chart"
       :theme="mergedConfig && mergedConfig.compTheme"
       :style="chartstyle">
    <div class="group">
      <div class="header">
        <span class="h-title">{{ dataInfo.title }}</span>
        <span class="h-sub-title">{{ dataInfo.formatterStr }}</span>
      </div>
      <div class="content">
        <div class="num-info">
          <div class="num-title">
            {{dataInfo.subsubtitle || dataInfo.title}} <span v-if="dataInfo.unit">({{dataInfo.unit}})</span>
          </div>
          <h2 class="num"
              @click.stop="postMsg('allSystem')">
            {{dataInfo.num}}
            <span class="percent">
              <span style="
                font-size: 14px;
                color: #595959;
                letter-spacing: 0;
                font-weight: 400;">
                环比</span>
              <span class="p-num"
                    :style="getPercentColor(dataInfo)">{{getPercent(dataInfo)}}</span>
            </span>
          </h2>
          <div class="wmtChart"
               :ref="ref">
          </div>
        </div>
        <div class="count-info">
          <div class="info-item"
               v-for="(item, index) in countList"
               :key="index">
            <div class="info-label">
              {{item.label}}
            </div>
            <h2 class="num"
                @click.stop="postMsg('domain',item)">
              {{item.num}}
            </h2>
            <div class="percent">
              <span style="
                font-size: 14px;
                color: #595959;
                letter-spacing: 0;
                font-weight: 400;">
                环比</span>
              <span class="p-num"
                    :style="getPercentColor(item)">{{getPercent(item)}}</span>
            </div>
            <div class="pre-label">
              {{dataInfo.preTitle}}
            </div>
            <div class="pre-num">
              {{item.preNum}}
            </div>
            <div class="real-label">
              {{dataInfo.realTitle}}
            </div>
            <div class="real-percent">
              <span class="p-num">
                {{calcPercent(item)}}
              </span>
              <div class="bg-p">
                <div class="r-p"
                     :style="`width:${calcPercent(item)};max-width:100%;`"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, _parseTime } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
// import $ from 'jquery'
import * as echarts from 'echarts'
import * as _ from 'lodash'
export default {
  name: 'WgCountInfo',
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
      ref: 'WgCountInfo',
      dataParam: {},
      dataInfo: {
        title: '',
        formatterStr: '',
        subsubtitle: '',
        unit: '',
        num: 0,
        tipsTitle: null,
        percent: 0,
        upIsGood: null,
        preTitle: '预期标题',
        realTitle: '实时标题'
      },
      countList: [],
      // 趋势数据
      dataList: [],
      timeList: [],
      defaultConfig: {},
      mergedConfig: null,
      colors: ['#3ABF81', '#F25750']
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
      if (dataInfo.percent === '-') {
        return ' - '
      }
      return (
        (dataInfo.percent <= 0 ? dataInfo.percent : `+${dataInfo.percent}`) +
        '%'
      )
    },
    getPercentColor (item) {
      let color = '#595959'
      if (item.percent > 0) {
        color = this.dataInfo.upIsGood ? this.colors[0] : this.colors[1]
      }
      if (item.percent < 0) {
        color = this.dataInfo.upIsGood ? this.colors[1] : this.colors[0]
      }
      return `font-size:14px;color:${color}`
    },
    generateDate (
      startTime = new Date('2023-3-1 1:20').getTime(),
      endTime = new Date('2023-4-1 23:00').getTime()
    ) {
      const startDate = new Date(startTime)
      const endDate = new Date(endTime)
      const days = (endDate - startDate) / (24 * 60 * 60 * 1000) + 1
      const dateList = Array.from({ length: days }, (_, i) => {
        const date = new Date(startDate)
        date.setDate(startDate.getDate() + i)
        return _parseTime(date, '{m}-{d}')
      })
      return dateList
    },
    matchDateData (pre = 0, dateList, dateMap) {
      const list = dateList.map(e => {
        pre += dateMap[e] || 0
        return pre
      })
      return list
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
    postMsg (key, data = null) {
      this.$emit('rightmenuevent', { label: key, value: key, pos: {}, data })
    },
    calcPercent (item) {
      if (item.num && item.preNum) {
        return _.round((item.num / item.preNum) * 100) + '%'
      } else {
        return item.preNum ? '0%' : '100%'
      }
    },
    // 环比数，这一期。 环比数/上一期数
    calcP (yoy = 0, total = 0) {
      let pre = total - yoy
      if (pre) {
        return _.round((yoy / pre) * 100, 2)
      } else {
        if (!pre) {
          return '-'
        } else {
          return 0
        }
      }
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
      // let self = this
      this.dataParam = dataParam || {}
      if (!this.dataParam.json) return
      let funcObj
      //  {
      //     label: '教学',
      //     num: 6,
      //     percent: 20,
      //     preNum: 10
      //   }
      // this.countList = []

      if (dataParam.config && dataParam.config.functionJs) {
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'self',
            dataParam.config.functionJs
          )

          funcObj(dataParam, this)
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
      let data = this.dataList || []
      let max = data[0] || 0
      let min = data[0] || 0
      data.forEach(e => {
        max = e > max ? e : max
        min = e < min ? e : min
      })
      max = max.toString()
      min = min.toString()
      el.myChart.setOption({
        grid: {
          left: 0,
          right: 10,
          bottom: 0,
          top: 25,
          containLabel: true
        },
        tooltip: {
          show: true,
          trigger: 'axis'
          // axisPointer: {
          //   type: 'cross'
          // }
        },
        yAxis: {
          axisLine: {
            show: false
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: 'rgba(0, 0, 0, 0.08)'
            }
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            show: true,
            fontSize: 12,
            textStyle: {
              color: 'rgba(0, 0, 0, 0.45)'
            }
          }
        },
        xAxis: {
          data: this.timeList,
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
        series: [
          {
            lineStyle: {
              normal: {
                width: 2,
                color: '#4B6EEF'
              }
            },
            smooth: true,
            type: 'line',
            data: data,
            symbol: 'none',
            animationDuration: 2800,
            animationEasing: 'cubicInOut',
            areaStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: 'rgba(75, 110, 239, 1)'
                    },
                    {
                      offset: 1,
                      color: 'rgba(75, 110, 239, 0)'
                    }
                  ],
                  false
                )
              }
            }
          }
        ]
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
    padding-bottom: 16px;
  }
  .h-sub-title {
    font-size: 14px;
    color: #595959;
    letter-spacing: 0;
    font-weight: 400;
    padding-left: 12px;
  }
  .content {
    display: flex;
    .num-info {
      width: 300px;
      .num-title {
        font-size: 14px;
        color: #262626;
        letter-spacing: 0;
        font-weight: 400;
      }
      .num {
        font-size: 60px;
        color: #262626;
        letter-spacing: 0;
        font-weight: 600;
        line-height: 84px;
        cursor: pointer;
      }
    }
    .wmtChart {
      flex: 1;
      height: 140px;
      padding: 0;
    }
    .count-info {
      flex: 1;
      display: flex;
      overflow-y: auto;
      .info-item {
        height: 256px;
        background: #f6f6f6;
        border-radius: 4px;
        flex: 1;
        margin-left: 20px;
        padding: 20px;
        .info-label {
          height: 22px;
          background: #4b6eef;
          border-radius: 4px;
          padding: 4px 8px;
          display: inline-block;
          font-size: 14px;
          color: #ffffff;
          letter-spacing: 0;
          font-weight: 400;
        }
        .pre-label {
          font-size: 14px;
          color: #595959;
          letter-spacing: 0;
          font-weight: 400;
          line-height: 24px;
          margin-top: 10px;
        }
        .real-label {
          font-size: 14px;
          color: #595959;
          letter-spacing: 0;
          font-weight: 400;
          line-height: 24px;
          margin-top: 10px;
        }
        .pre-num {
          font-size: 14px;
          color: #262626;
          letter-spacing: 0;
          font-weight: 600;
          line-height: 24px;
          border-bottom: 1px solid #d8d8d8;
        }
        .p-num {
          font-size: 14px;
          color: #262626;
          letter-spacing: 0;
          line-height: 24px;
          font-weight: 600;
        }
        .num {
          font-size: 40px;
          line-height: 56px;
          color: #262626;
          letter-spacing: 0;
          font-weight: 600;
          cursor: pointer;
          * {
            font-size: 14px;
          }
        }
        .real-percent {
          display: flex;
          .bg-p {
            flex: 1;
            height: 6px;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 5px;
            width: 55px;
            margin-top: 8px;
            margin-left: 6px;
            .r-p {
              height: 6px;
              background: #4b6eef;
              border-radius: 5px;
            }
          }
        }
      }
    }
  }
}
</style>

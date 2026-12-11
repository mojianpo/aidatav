<template>
  <div class="wg-metric-trend-chart"
       :theme="mergedConfig && mergedConfig.compTheme"
       :style="chartstyle">
    <div :class="`group ${dataInfo.isLR ? '' : 'normal'}`">
      <div class="left-info">
        <div class="header">
          <span class="h-title">{{ dataInfo.title }}</span>
          <span class="h-sub-title">{{ dataInfo.formatterStr }}</span>
        </div>
        <div class="content">
          <div class="num-info">
            <img :src="MakeAvgSvg()"
                 alt=""
                 v-if="dataInfo.avgSvg"
                 :style="`float: right; margin-top: ${dataInfo.isLR ?'0':'50'}px`" />
            <div class="num-title">
              {{ dataInfo.subsubtitle || dataInfo.title }}
              <span v-if="dataInfo.unit">({{ dataInfo.unit }})</span>
            </div>
            <h2 class="num">{{ dataInfo.num }}</h2>
            <div class="percent"
                 :title="getPercent(dataInfo)">
              <img :src="MakeSvg(dataInfo)"
                   v-if="dataInfo.upDownSvg"
                   style="vertical-align: middle" />
              <span style="
                  font-size: 14px;
                  color: #595959;
                  letter-spacing: 0;
                  font-weight: 400;
                ">
                环比</span>
              <span class="p-num"
                    :style="getPercentColor(dataInfo)">{{
                getPercent(dataInfo)
                }}</span>
            </div>
          </div>
          <div class="wmtChart"
               :ref="ref"></div>
        </div>
      </div>
      <div class="right-info">
        <h3 class="tips-t">
          {{ dataInfo.tipsTitle }}
        </h3>
        <div v-html="dataInfo.tipsHtml"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, _parseTime } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import $ from 'jquery'
import * as echarts from 'echarts'
import * as _ from 'lodash'
import { Base64 } from 'js-base64'
export default {
  name: 'WgMetricTrend',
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
      ref: 'WgMetricTrend',
      dataParam: {},
      dataInfo: {
        title: '',
        formatterStr: '',
        subsubtitle: '',
        unit: '',
        num: 0,
        tipsTitle: null,
        percent: 0,
        upDownSvg: false,
        avgSvg: false,
        isLR: true,
        chartColor: '#3B8BFF',
        upIsGood: null,
        tipsHtml: null
      },
      showmock: false,
      // 趋势数据
      dataList: [],
      dataMap: [],
      timeList: [],
      defaultConfig: {},
      mergedConfig: null,
      replace: [],
      parseTime: _parseTime,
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
      if (isNaN(dataInfo.percent) || dataInfo.percent === '-') {
        return ' - '
      }
      return (
        (dataInfo.percent <= 0 ? dataInfo.percent : `+${dataInfo.percent}`) +
        '%'
      )
    },
    MakeAvgSvg () {
      let v = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="50px" height="50px" viewBox="0 0 50 50" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>平均值</title>
    <g id="一点支撑教育版" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="综合运维分析报告-无线网络" transform="translate(-789.000000, -831.000000)">
            <g id="编组-5" transform="translate(499.000000, 750.000000)">
                <g id="平均值" transform="translate(290.000000, 81.000000)">
                    <g id="编组-20" fill="#FFB436">
                        <rect id="矩形" x="0" y="0" width="50" height="50" rx="8"></rect>
                    </g>
                    <g id="编组-6" transform="translate(10.000000, 10.000000)">
                        <g id="配置分布-上线" fill="#000000" fill-rule="nonzero" opacity="0">
                            <rect id="矩形" x="0" y="0" width="30" height="30"></rect>
                        </g>
                        <path d="M1.5,4 C2.05228475,4 2.5,4.44771525 2.5,5 L2.50111914,25 L28.5,25 C29.0522847,25 29.5,25.4477153 29.5,26 C29.5,26.5522847 29.0522847,27 28.5,27 L1.5,27 C0.94771525,27 0.5,26.5522847 0.5,26 L0.5,5 L0.506727731,4.88337887 C0.564492839,4.38604019 0.987164161,4 1.5,4 Z M14.9493819,11.5130547 C14.9674019,11.5671932 15.1051727,12.0016788 15.1607407,12.1728677 C15.2686498,12.505304 15.3792538,12.8328841 15.4999756,13.173212 L15.5,13 L17.5,13 L17.5,15 L16.2075153,15.0020182 C16.4146701,15.4920343 16.632401,15.9696917 16.8614833,16.4315689 C18.2964041,19.3246657 19.8889101,21 21.4238387,21 C22.7568074,21 23.7056549,20.1645936 24.5585781,18.4917352 C24.8309751,17.9574767 25.5412087,16.2697155 25.5971755,16.1522106 C25.8346631,15.6535944 26.4313931,15.4419078 26.9300093,15.6793954 C27.4286255,15.916883 27.640312,16.513613 27.4028245,17.0122292 C27.3899388,17.0392833 27.1831185,17.5290703 26.9443823,18.0766266 L26.7252769,18.5740909 C26.5792944,18.9015535 26.4393201,19.206077 26.3403501,19.4001891 C25.1825333,21.6710427 23.6731148,23 21.4238387,23 C18.8670997,23 16.817249,20.843534 15.0697577,17.3202306 C14.5470626,16.2663692 14.0844114,15.1488545 13.6695842,13.994568 C13.6109274,13.8313515 13.5546895,13.6714929 13.5001628,13.5133219 L13.5,15 L11.5,15 L11.5,13 L13.3272203,13.0004893 C13.3041296,12.9305198 13.2812271,12.8605241 13.2584494,12.7903527 C13.198893,12.6068768 13.0643367,12.1825287 13.0517402,12.1446844 C10.8953725,5.66618454 8.80857399,5.35411692 5.3500059,10.9348934 C5.05907712,11.4043387 4.44267213,11.5490549 3.97322684,11.2581262 C3.50378154,10.9671974 3.35906531,10.3507924 3.6499941,9.88134709 C8.02238601,2.82601627 12.2692949,3.46111484 14.9493819,11.5130547 Z M5.5,13 L5.5,15 L3.5,15 L3.5,13 L5.5,13 Z M9.5,13 L9.5,15 L7.5,15 L7.5,13 L9.5,13 Z M21.5,13 L21.5,15 L19.5,15 L19.5,13 L21.5,13 Z M25.5,13 L25.5,15 L23.5,15 L23.5,13 L25.5,13 Z M29.5,13 L29.5,15 L27.5,15 L27.5,13 L29.5,13 Z" id="形状结合" fill="#FFFFFF"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`
      return 'data:image/svg+xml;base64,' + Base64.encode(v)
    },
    MakeSvg (dataInfo) {
      let upIsGood = dataInfo.upIsGood
      if (
        isNaN(dataInfo.percent) ||
        dataInfo.percent === '-' ||
        !dataInfo.percent
      ) {
        return ''
      }

      let up = `<?xml version="1.0" encoding="UTF-8"?>
                <svg width="20px" height="20px" viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                    <title>环比上升</title>
                    <defs>
                        <linearGradient x1="50%" y1="35.6322289%" x2="50%" y2="100%" id="linearGradient-1">
                            <stop stop-color="#FFFFFF" offset="0%"></stop>
                            <stop stop-color="#FFFFFF" stop-opacity="0" offset="100%"></stop>
                        </linearGradient>
                    </defs>
                    <g id="一点支撑教育版" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                        <g id="综合运维分析报告-无线网络" transform="translate(-519.000000, -667.000000)">
                            <g id="编组-20备份" transform="translate(499.000000, 482.000000)">
                                <g id="编组-2" transform="translate(20.000000, 81.000000)">
                                    <g id="编组-6" transform="translate(0.000000, 104.000000)">
                                        <rect id="矩形" fill="${
                                          upIsGood ? '#3ABF81' : '#F25750'
                                        }" x="0" y="0" width="20" height="20" rx="2"></rect>
                                        <path d="M10,4.66666667 L15.3333333,8.57110862 L12.8066667,8.57066667 L12.8070175,15.3333333 L7.19298246,15.3333333 L7.19266667,8.57066667 L4.66666667,8.57110862 L10,4.66666667 Z" id="下降变化" fill="url(#linearGradient-1)" transform="translate(10.000000, 10.000000) scale(-1, 1) translate(-10.000000, -10.000000) "></path>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </svg>`
      let down = `<?xml version="1.0" encoding="UTF-8"?>
                  <svg width="20px" height="20px" viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                      <title>环比下降</title>
                      <defs>
                          <linearGradient x1="50%" y1="35.6322289%" x2="50%" y2="100%" id="linearGradient-1">
                              <stop stop-color="#FFFFFF" offset="0%"></stop>
                              <stop stop-color="#FFFFFF" stop-opacity="0" offset="100%"></stop>
                          </linearGradient>
                      </defs>
                      <g id="一点支撑教育版" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                          <g id="综合运维分析报告-无线网络" transform="translate(-1089.000000, -667.000000)">
                              <g id="编组-20备份-2" transform="translate(1069.000000, 482.000000)">
                                  <g id="编组-2" transform="translate(20.000000, 81.000000)">
                                      <g id="编组-6" transform="translate(10.000000, 114.000000) scale(1, -1) translate(-10.000000, -114.000000) translate(0.000000, 104.000000)">
                                          <rect id="矩形" fill="${
                                            upIsGood ? '#F25750' : '#3ABF81'
                                          }" x="0" y="0" width="20" height="20" rx="2"></rect>
                                          <path d="M10,4.66666667 L15.3333333,8.57110862 L12.8066667,8.57066667 L12.8070175,15.3333333 L7.19298246,15.3333333 L7.19266667,8.57066667 L4.66666667,8.57110862 L10,4.66666667 Z" id="下降变化" fill="url(#linearGradient-1)" transform="translate(10.000000, 10.000000) scale(-1, 1) translate(-10.000000, -10.000000) "></path>
                                      </g>
                                  </g>
                              </g>
                          </g>
                      </g>
                  </svg>`
      let v = up
      if (dataInfo.percent < 0) {
        v = down
      }
      return 'data:image/svg+xml;base64,' + Base64.encode(v)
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
    generateDate (startTime, endTime) {
      if (!startTime) {
        if (this.$route.query.startTime) {
          startTime = +this.$route.query.startTime
          endTime = +this.$route.query.endTime
        } else {
          startTime = new Date().getTime() - 1000 * 60 * 60 * 24 * 10
          endTime = new Date().getTime()
        }
      }
      const startDate = new Date(startTime).getTime()
      const endDate = new Date(endTime).getTime()
      const days = (endDate - startDate) / (24 * 60 * 60 * 1000) + 1
      const dateList = Array.from({ length: days }, (_, i) => {
        const date = new Date(startDate)
        date.setDate(date.getDate() + i)
        return _parseTime(date, '{m}-{d}')
      })
      return dateList
    },
    calcPercent (num, preNum) {
      let hb = num - preNum
      if (hb && preNum) {
        return _.round((hb / preNum) * 100, 2)
      } else {
        if (!preNum) {
          return '-'
        } else {
          return 0
        }
      }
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
            '$',
            dataParam.config.functionJs
          )
          formatData = funcObj(dataParam, this, $)
          if (formatData) {
            // 返回数据
          }
        } catch (ex) {
          console.error('error', dataParam.config.functionJs, ex)
        }
      }
      console.log(dataParam, this.dataParam.json.title, '图表数据')
      // if (this.dataParam.json.title === '无线网速') {
      //   debugger
      // }
      this.dataInfo = Object.assign(
        { ...this.dataInfo, title: this.dataParam.json.title },
        dataParam.config
      )
      this.showmock && (this.dataInfo.percent = Math.random() > 0.5 ? 80 : -20)
      // eslint-disable-next-line no-template-curly-in-string
      if (this.replace.length) {
        this.replace.forEach((e, index) => {
          this.dataInfo.tipsHtml = this.dataInfo.tipsHtml.replaceAll(
            `{replace_${index}}`,
            e
          )
        })
      }
      this.$nextTick(() => {
        const { $refs, ref } = this
        const el = $refs[ref]
        if (el.myChart === null || el.myChart === undefined || !el.myChart) {
          el.myChart = echarts.init(el)
        } else {
          el.myChart.clear()
        }
        let data = this.dataList || [0]
        let max = data[0] || 0
        let min = data[0] || 0
        data.forEach(e => {
          max = e > max ? e : max
          min = e < min ? e : min
        })
        this.showmock && (data = data.map(e => Math.round(100 * Math.random())))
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
                  color: this.dataInfo.chartColor
                }
              },
              itemStyle: {
                normal: {
                  color: this.dataInfo.chartColor
                }
              },
              smooth: true,
              type: 'line',
              data: data,
              markPoint: {
                itemStyle: {
                  color: 'rgba(0,0,0,0.8)',
                  borderRadius: 4
                },
                symbol: 'roundRect',
                symbolOffset: [0, -14],
                data: [
                  {
                    type: 'max',
                    name: '最大值',
                    symbolSize: [max.length * 10 + 12, 18]
                  },
                  {
                    type: 'min',
                    symbolSize: [min.length * 10 + 12, 18],
                    name: '最小值'
                  }
                ]
              },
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
                        color: this.dataInfo.chartColor
                      },
                      {
                        offset: 1,
                        color: this.dataInfo.chartColor + '00'
                      }
                    ],
                    false
                  )
                }
              }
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
  display: flex;
  .left-info {
    flex: 1;
    margin-right: 12px;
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
    .content {
      display: flex;
      .num-info {
        width: 20%;
        min-width: 136px;
        .num-title {
          font-size: 14px;
          color: #262626;
          letter-spacing: 0;
          font-weight: 400;
          padding-top: 10px;
          padding-bottom: 14px;
        }
        .num {
          font-size: 60px;
          color: #262626;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
          width: 100%;
          letter-spacing: 0;
          font-weight: 600;
          line-height: 1;
        }
        .percent {
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
      }
      .wmtChart {
        flex: 1;
        height: 140px;
      }
    }
  }
  .right-info {
    width: 25%;
    max-width: 330px;
    padding: 12px;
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
.normal {
  display: block;
  .left-info {
    margin-right: 0;
    .content {
      display: block;
      .num-info {
        width: 100%;
        .num {
          display: inline-block;
          margin-right: 20px;
          width: auto;
        }
        .percent {
          display: inline-block;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
      }
      .wmtChart {
        width: 100%;
        padding: 0 0 20px 0;
      }
    }
  }
  .right-info {
    width: 100%;
  }
}
</style>

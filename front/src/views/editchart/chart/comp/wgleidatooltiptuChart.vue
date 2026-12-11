<template>
  <div :class="`wgleidatooltiptu-chart theme-${themeId}`"
       :ref="ref"
       :style="shuiweiqiutuStyle"
       style="width: 280px;height: 145px;">
    <titleBox17 v-if="themeId !== 'white'"
                :title="reportDetail.ruleName"
                :mode="mode"
                :titleFontColor="'#fff'"
                :titleFontSize="'14px'"
                ref="titleComp"
                :style="titleStyle"></titleBox17>
    <titleBoxNone v-else
                  :title="reportDetail.ruleName"
                  :mode="mode"
                  :titleFontColor="'rgba(0,0,0,0.85)'"
                  :titleFontSize="'14px'"
                  ref="titleComp"
                  style="position:absolute;top:0;height:30px;
font-weight: 400;"></titleBoxNone>
    <div class="wgleidatooltiptu-left"
         @click="goreport(reportDetail)">
      <div class="wrap"
           :style="trendScoreStyle">
        {{reportDetail.trendScore===0?'持平':(Math.round(Math.abs(reportDetail.trendScore))||'')}}
      </div>
    </div>
    <div class="wgleidatooltiptu-right">
      <div style="width: 100%;height: 10%;"></div>
      <div style="width: 100%;height: 20%;">
        <div style="width: 100%;height: 100%;position: relative;"
             :key="index"
             :style="sideblockStyle">
          <ec ref="ec2"
              style="width: 100%;height: 100%;"
              @rightmenuevent="rightMenu" />
        </div>
      </div>
      <div style="width: 100%;height: 5%;"></div>
      <div class="score_wrap">
        <div>
          <div class="score_image_wrap">
            <span>{{(Math.round(Math.abs(reportDetail.score - reportDetail.minScore)) == 0 ? '持平' : Math.round(Math.abs(reportDetail.score - reportDetail.minScore)))|| 0}}</span>
            <img :src="minScoreSrc"
                 alt=""
                 class="score_image">
          </div>
          <div class="score_text">较最差值</div>
        </div>
        <div>
          <div class="score_image_wrap">
            <span>{{(Math.round(Math.abs(reportDetail.score - reportDetail.avgScore)) == 0 ? '持平' : Math.round(Math.abs(reportDetail.score - reportDetail.avgScore)) || 0)}}</span>
            <img :src="avgScoreSrc"
                 alt=""
                 class="score_image">
          </div>
          <div class="score_text">较平均值</div>
        </div>
        <div>
          <div class="score_image_wrap">
            <span>{{(Math.round(Math.abs(reportDetail.score - reportDetail.maxScore)) == 0 ? '持平' : Math.round(Math.abs(reportDetail.score - reportDetail.maxScore))) || 0}}</span>
            <img :src="maxScoreSrc"
                 alt=""
                 class="score_image">
          </div>
          <div class="score_text">较最优值</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ec from '@/views/editchart/chart/comp/echartsChart.vue'
import { formatDate } from '@/utils/commonDate'
import * as echarts from 'echarts'
import chartSrv from '@/components/ChartList/charts.js'
import titleBox17 from '../title/titleBox17/index'
import titleBoxNone from '../title/titleBoxNone/index'
import { Base64 } from 'js-base64'
export default {
  name: 'wgleidatooltiptuChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    },
    themeId: {
      type: String,
      default: 'blue'
    }
  },
  mixins: [autoResize],
  data () {
    return {
      centerLabel: '',
      valuefontsize: '',
      labelfontsize: '',
      colormap: {
        red: '#CF3D64',
        yellow: '#FFB542',
        blue: '#74F4F8',
        green: '#1EC15E'
      },
      zhibiaozhiHeight: 0,
      zhibiaozhiWidth: 0,
      reportDetail: {},
      isVertical: false,
      ref: 'wgleidatooltiptu',
      defaultConfig: {
        columncount: 3,
        color: '#4B6EEF'
      },
      mergedConfig: null,
      itemWidth: 100,
      dataParam: {},
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      cx: 0,
      cy: 0,
      pingImg: `${window.g.vue_app_media_api}/global/img/arrow_ping.svg`,
      upImg: `${window.g.vue_app_media_api}/global/img/arrow_up.svg`,
      downImg: `${window.g.vue_app_media_api}/global/img/arrow_down.svg`
    }
  },
  computed: {
    imageSrc () {
      if (!this.mergedConfig) {
        return this.pingImg
      }
      if (this.mergedConfig.srcdata) {
        if (this.mergedConfig.srcdata[0].trendReport.trend === 1) {
          return this.upImg
        } else if (this.mergedConfig.srcdata[0].trendReport.trend === 2) {
          return this.pingImg
        } else if (this.mergedConfig.srcdata[0].trendReport.trend === 3) {
          return this.downImg
        } else {
          return ''
        }
      }
    },
    minScoreSrc () {
      if (!this.reportDetail) {
        return this.pingImg
      }
      let imageSrc1 = ''
      let minScore = Math.round(
        this.reportDetail.score - this.reportDetail.minScore
      )
      if (minScore > 0) {
        imageSrc1 = this.upImg
      } else if (minScore === 0) {
        imageSrc1 = this.pingImg
      } else if (minScore < 0) {
        imageSrc1 = this.downImg
      } else {
        imageSrc1 = ''
      }
      return imageSrc1
    },
    maxScoreSrc () {
      if (!this.reportDetail) {
        return this.pingImg
      }
      let imageSrc1 = ''
      let maxScore = Math.round(
        this.reportDetail.score - this.reportDetail.maxScore
      )
      if (maxScore > 0) {
        imageSrc1 = this.upImg
      } else if (maxScore === 0) {
        imageSrc1 = this.pingImg
      } else if (maxScore < 0) {
        imageSrc1 = this.downImg
      } else {
        imageSrc1 = ''
      }
      return imageSrc1
    },
    avgScoreSrc () {
      if (!this.reportDetail) {
        return this.pingImg
      }
      let imageSrc1 = ''
      let avgScore = Math.round(
        this.reportDetail.score - this.reportDetail.avgScore
      )
      if (avgScore > 0) {
        imageSrc1 = this.upImg
      } else if (avgScore === 0) {
        imageSrc1 = this.pingImg
      } else if (avgScore < 0) {
        imageSrc1 = this.downImg
      } else {
        imageSrc1 = ''
      }
      return imageSrc1
    },
    sideblockStyle () {
      let style = {}
      style['display'] = 'flex'
      return style
    },
    shuiweiqiutuStyle () {
      let style = {}
      if (this.mergedConfig) {
        style['background'] = `url(${
          this.mergedConfig.shuiweiqiutubg
        }) center no-repeat`
        style['background-size'] = '100% 80%'
      }
      return style
    },
    titleStyle () {
      let style = {}
      style['text-overflow'] = 'ellipsis'
      style['position'] = 'absolute'
      // style['background-color'] = '#0c1437'
      if (this.borderName && this.borderName === 'borderBox1') {
        style['top'] = '5px'
      }
      if (this.dataJson) {
        if (this.dataJson.titlefontweight) {
          style['font-weight'] = this.dataJson.titlefontweight
        }
        if (this.dataJson.titleTop) {
          style['top'] = (this.dataJson.titleTop || 0) + 'px'
        }
        let cc = 0
        if (this.dataJson.titleLeft) {
          cc = cc + (this.dataJson.titleLeft || 0)
          style['left'] = (this.dataJson.titleLeft || 0) + 'px'
        }
        if (this.dataJson.titleRight) {
          cc = cc + (this.dataJson.titleRight || 0)
          style['right'] = (this.dataJson.titleRight || 0) + 'px'
        }
        if (cc) {
          style['width'] = 'calc( 100% - ' + cc + 'px)'
        }
      }
      return style
    },
    trendScoreStyle () {
      let style = {}
      if (this.reportDetail) {
        if (this.reportDetail.trend === 1) {
          style['background'] = `url(${this.upImg}) center no-repeat`
        } else if (this.reportDetail.trend === 2) {
          style['background'] = `url(${this.pingImg}) center no-repeat`
        } else if (this.reportDetail.trend === 3) {
          style['background'] = `url(${this.downImg}) center no-repeat`
        } else {
          style['background'] = ''
        }
      }
      return style
    }
  },
  watch: {},
  components: {
    ec,
    titleBoxNone,
    titleBox17
  },
  created () {},
  mounted () {
    // this.$nextTick(() => {
    //   setTimeout(() => {
    //     this.zhibiaozhiWidth = this.$refs['zhibiaozhi'].offsetWidth || 0
    //     this.zhibiaozhiHeight = this.$refs['zhibiaozhi'].offsetHeight || 0
    //     let observer = new MutationObserver(m => {
    //       if (this.$refs['zhibiaozhi']) {
    //         this.zhibiaozhiWidth = this.$refs['zhibiaozhi'].offsetWidth || 0
    //         this.zhibiaozhiHeight = this.$refs['zhibiaozhi'].offsetHeight || 0
    //       }
    //     })
    //     observer.observe(this.$refs[this.ref], {
    //       childList: true,
    //       subtree: true,
    //       characterDataOldValue: false
    //     })
    //   }, 500)
    // })
  },
  methods: {
    interaction (option, event) {
      let label = option.name
      let value = option.value
      let data = option
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
      this.cx = e.clientX
      this.cy = e.clientY
      this.width = e.currentTarget.getBoundingClientRect().width
      this.height = e.currentTarget.getBoundingClientRect().height
    },
    calcWidths () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
      if (this.themeId !== 'blue') {
        this.colormap.blue = 'rgb(75 110 239)'
        let svg = `<?xml version="1.0" encoding="UTF-8"?>
            <svg width="60px" height="60px" viewBox="0 0 60 60" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <title>持平</title>
                <defs>
                    <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
                        <stop stop-color="#4B6EEF" offset="0%"></stop>
                        <stop stop-color="#4B6EEF" stop-opacity="0" offset="100%"></stop>
                    </linearGradient>
                </defs>
                <g id="驾驶舱" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                    <g id="持平" fill="url(#linearGradient-1)">
                        <rect id="矩形" x="0" y="0" width="60" height="60" rx="30"></rect>
                    </g>
                </g>
            </svg>`
        this.pingImg = 'data:image/svg+xml;base64,' + Base64.encode(svg)
        let upImg = `<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>上</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="#3ABF81" offset="0%"></stop>
            <stop stop-color="#3ABF81" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="运行态势总览" transform="translate(-287.000000, -358.000000)" fill="url(#linearGradient-1)">
            <g id="编组-2" transform="translate(267.000000, 290.000000)">
                <g id="编组-9备份-4" transform="translate(20.000000, 60.000000)">
                    <g id="编组-18" transform="translate(0.000000, 8.000000)">
                        <path d="M0,27.755102 L40.0680916,0 L80,27.755102 L60.4081633,27.755102 L60.4081633,80 L21.2244898,80 L21.2244898,27.755102 L0,27.755102 Z" id="上"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`
        this.upImg = 'data:image/svg+xml;base64,' + Base64.encode(upImg)
      }
    },
    onResize () {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    goreport (item) {
      // console.log(item, 'item')
      let name = item.ruleName || ''
      this.rightMenu('', name, { x: 0, y: 0 }, item)
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.mergedConfig.dataParam = dataParam
      //   let themeId = themeId || 'white'

      this.$nextTick(() => {
        setTimeout(() => {
          let ec2 = this.$refs['ec2']
          if (ec2) {
            let obj = chartSrv.mergeAttrs('line')
            let dimensions = dataParam.dimensions
            this.reportDetail = dimensions.reportDetail
            let preValues = dimensions.predictedValues
            let xdata = []
            let data = []
            let preData = []
            dimensions.trend.forEach(item => {
              data.push(item.value)
              xdata.push(formatDate(item.time, 'YMD'))
            })
            // 新增预测的值
            if (preValues && preValues.length) {
              preData = Array.apply('-', Array(data.length - 1))
              preData.push(data[data.length - 1])
              preValues.forEach(e => {
                xdata.push(formatDate(e.time, 'YMD'))
                preData.push(e.value)
                data.push('-')
              })
            }
            let isWhite = this.themeId !== 'blue'
            let color1 = isWhite ? 'rgba(0,0,0,0.85)' : '#fff'
            let bgColor = isWhite ? '#fff' : '#08124a'
            let themeColor = isWhite ? 'rgba(75,110,239' : 'rgba(52, 252, 255'
            let bcolor = isWhite ? 'rgba(0,0,0,0.15)' : '#34fcff'
            if (ec2 && ec2.loadChart) {
              let option = {
                tooltip: {
                  trigger: 'axis',
                  appendToBody: true,
                  position: pos => {
                    return ['30%', '90%']
                  },
                  formatter: function (params) {
                    let content = ''
                    if (params[0].data === '-') {
                      content =
                      '<span>' +
                      params[1].name +
                      ' &nbsp;&nbsp;  预测值 ' +
                      Math.round(Math.abs(params[1].data)) +
                      '</span>'
                    } else {
                      content =
                        '<span>' +
                        params[0].name +
                        ' &nbsp;&nbsp;  健康度 ' +
                        Math.round(Math.abs(params[0].data)) +
                        '</span>'
                    }
                    return content
                  },
                  backgroundColor: bgColor,
                  borderColor: bcolor,
                  borderWidth: 1,
                  padding: 10,
                  textStyle: {
                    color: color1
                  }
                },
                yAxis: {
                  type: 'value',
                  show: false
                },
                xAxis: {
                  type: 'category',
                  data: xdata,
                  show: false
                },
                grid: {
                  left: -50,
                  right: 0,
                  bottom: '0',
                  top: '10px'
                },
                series: [
                  {
                    type: 'line',
                    data: data,
                    smooth: true,
                    symbolSize: 0,
                    itemStyle: {
                      normal: {
                        areaStyle: {
                          // eslint-disable-next-line no-undef
                          color: new echarts.graphic.LinearGradient(
                            0,
                            0,
                            0,
                            1,
                            [
                              {
                                offset: 0,
                                color: themeColor + ', .3)'
                              },
                              {
                                offset: 1,
                                color: themeColor + ', 0)'
                              }
                            ],
                            false
                          )
                        },
                        lineStyle: {
                          color: themeColor + ', 1)'
                        },
                        color: themeColor + ', 0)',
                        borderColor: themeColor + ', 0)'
                      }
                    }
                  },
                  {
                    type: 'line',
                    data: preData,
                    smooth: true,
                    symbolSize: 0,
                    lineStyle: {
                      normal: {
                        type: 'dotted',
                        color: themeColor + ', 3)'
                      }
                    },
                    itemStyle: {
                      color: themeColor + ', 0)'
                    }
                  }
                ]
              }
              obj.option = option
              ec2.loadChart({
                config: obj,
                json: {}
              })
              ec2.bindEvent()
            }
          }
        }, 100)
      })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .dv-border-svg-container {
  z-index: 2;
  pointer-events: none;
}
.wgleidatooltiptu-chart {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  justify-content: center;
  z-index: 1;
  .wgleidatooltiptu-left {
    font-size: 14px;
    color: #fff;
    width: 98px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    padding-top: 35px;
    box-sizing: border-box;
    .wrap {
      width: 60px;
      height: 60px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-size: 100% !important;
    }
  }
  .wgleidatooltiptu-right {
    width: calc(100% - 110px);
    padding-top: 35px;
    box-sizing: border-box;
    .score_wrap {
      height: 60%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-align: left;
      padding: 0 18px 5px 0px;
      box-sizing: border-box;
      .score_image_wrap {
        margin-bottom: 10px;
        .score_image {
          width: 12px;
          height: 12px;
          margin-left: 5px;
          vertical-align: top;
        }
      }
      .score_text {
        font-size: 12px;
        color: #87cffa;
      }
    }
  }
}
::v-deep .echarts-chart div {
  cursor: pointer !important;
}
</style>
<style lang="scss" scoped>
.theme-white {
  .wgleidatooltiptu-chart {
    .wgleidatooltiptu-right .score_wrap .score_text {
      color: rgba(0, 0, 0, 0.65);
      letter-spacing: 0;
      line-height: 26px;
      font-weight: 400;
    }
  }
}
</style>

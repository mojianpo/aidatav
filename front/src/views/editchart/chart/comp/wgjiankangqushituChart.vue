<template>
  <div :class="`wgjiankangqushitu-chart theme-${dataParam.themeId}`"
       :ref="ref"
       @mousemove="uimouseenter($event)"
       @click.stop="globalClick($event)"
       :style="shuiweiqiutuStyle"
       v-show="showblock"
       style="width: 100%;height: 100%;display: grid;grid-template-columns: 35% 9% 12% 9% 35%;grid-template-rows: 100%;justify-content: space-between;align-content: space-between;justify-items: center;align-items: center;">
    <div style="width: 100%;height: 100%;display: grid;grid-template-rows: 100%;grid-template-columns: repeat(1, 100%);">
      <div style="width: 100%;height: 100%;position: relative;"
           :key="index"
           :style="sideblockStyle">
        <ec ref="ec1"
            style="width: 100%;height: 100%;padding-top: 20px;padding-bottom: 15px;"
            @rightmenuevent="rightmenuevent0" />
      </div>
    </div>
    <div></div>
    <div ref="zhibiaozhi"
         style="width: 100%;height: 100%;text-align: center;display: flex;justify-content: center;align-items: center;">
      <div :style="animatezhibiaozhiStyle"
           class="outbackgroud">
        <div :class="`outbackgroud1${status}`"
             style="border-radius: 50%; transform: scale(0.85)"></div>
        <div :class="`outbackgroud2${status}`"
             style="border-radius: 50%"></div>
        <!--<ec3 ref="ec3" style="width: 100%;height: 100%;"/>-->
      </div>
      <div :style="zhibiaozhiStyle">
        <div :style="`margin-bottom:5px;font-size: ${calcvaluefontsize};color:${colormap[status]}`"
             class="score-value">{{Math.round(Math.abs(totalScore || 0))}}</div>
        <div :style="`font-size: ${calclabelfontsize}`"
             class="trendScore">{{getcenterLabel}}
          <img :src="imageSrc"
               style="width: 14px; height: 14px;" />
        </div>
      </div>
    </div>
    <div></div>
    <div style="width: 100%;height: 100%;display: grid;grid-template-rows: 100%;grid-template-columns: repeat(1, 100%);">
      <div style="width: 100%;height: 100%;position: relative;"
           :key="index"
           :style="sideblockStyle">
        <ec ref="ec2"
            style="width: 100%;height: 100%;padding-top: 20px;padding-bottom: 15px;"
            @rightmenuevent="rightmenuevent1" />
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
import { numberGolbalFormat } from '@/utils/index.js'
import { Base64 } from 'js-base64'
export default {
  name: 'wgjiankangqushituChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      showblock: true,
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
      oddsData: [],
      evensData: [],
      isVertical: false,
      ref: 'shuiweiqiutu',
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
      upImg: `${window.g.vue_app_media_api}/global/img/arrow_up.svg`
    }
  },
  computed: {
    getcenterLabel () {
      if (!this.mergedConfig) {
        return 0
      }
      if (
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0 &&
        this.mergedConfig.srcdata[0].trendReport
      ) {
        if (this.mergedConfig.srcdata[0].trendReport.trend === 2) {
          return '持平'
        } else {
          return numberGolbalFormat(
            this.mergedConfig.formatterNum,
            Math.round(this.mergedConfig.srcdata[0].trendReport.trendScore) || 0
          )
        }
      }
    },
    calclabelfontsize () {
      return 16 + 'px'
    },
    imageSrc () {
      if (!this.mergedConfig) {
        return this.pingImg
      }
      if (
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0 &&
        this.mergedConfig.srcdata[0].trendReport
      ) {
        if (this.mergedConfig.srcdata[0].trendReport.trend === 1) {
          return this.upImg
        } else if (this.mergedConfig.srcdata[0].trendReport.trend === 2) {
          return this.pingImg
        } else {
          return `${window.g.vue_app_media_api}/global/img/arrow_down.svg`
        }
      }
    },
    calcvaluefontsize () {
      return 28 + 'px'
    },
    totalScore () {
      if (!this.mergedConfig) {
        return 0
      }
      if (
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0 &&
        this.mergedConfig.srcdata[0].trendReport
      ) {
        return numberGolbalFormat(
          this.mergedConfig.formatterNum,
          this.mergedConfig.srcdata[0].trendReport.score || 0
        )
      }
    },
    status () {
      if (!this.mergedConfig) {
        return 'blue'
      }
      if (
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0 &&
        this.mergedConfig.srcdata[0].trendReport
      ) {
        if (this.mergedConfig.srcdata[0].trendReport.score >= 90) {
          return 'blue'
        } else if (this.mergedConfig.srcdata[0].trendReport.score >= 70) {
          return 'yellow'
        } else {
          return 'red'
        }
      } else {
        return 'blue'
      }
    },
    animatezhibiaozhiStyle () {
      let style = {}
      let width = 0
      let height = 0
      width = this.zhibiaozhiWidth
      height = this.zhibiaozhiHeight
      let min = (width > height ? height : width || 0) * 1
      style['width'] = min + 'px'
      style['height'] = min + 'px'
      style['z-index'] = 1
      return style
    },
    zhibiaozhiStyle () {
      let style = {}
      style['border'] = '3px solid ' + this.colormap[this.status] // #CF3D64 #FFB542 #74F4F8
      style['border-radius'] = '50%'
      style['box-shadow'] = 'inset 0 0 15px 6px ' + this.colormap[this.status]
      style['display'] = 'flex'
      style['flex-direction'] = 'column'
      style['justify-content'] = 'center'
      style['align-items'] = 'center'
      style['position'] = 'relative'
      if (this.mergedConfig) {
        style['color'] = this.mergedConfig.centerColor || '#fff'
      }
      style['z-index'] = 3
      let width = 0
      let height = 0
      width = this.zhibiaozhiWidth
      height = this.zhibiaozhiHeight
      let min = (width > height ? height : width || 0) * 0.8
      style['width'] = min + 'px'
      style['height'] = min + 'px'
      return style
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
    }
  },
  watch: {},
  components: { ec },
  created () {},
  mounted () {
    this.$nextTick(() => {
      setTimeout(() => {
        if (this.$refs['zhibiaozhi']) {
          this.zhibiaozhiWidth = this.$refs['zhibiaozhi'].offsetWidth || 0
          this.zhibiaozhiHeight = this.$refs['zhibiaozhi'].offsetHeight || 0
        }
        let observer = new MutationObserver(m => {
          if (this.$refs['zhibiaozhi']) {
            this.zhibiaozhiWidth = this.$refs['zhibiaozhi'].offsetWidth || 0
            this.zhibiaozhiHeight = this.$refs['zhibiaozhi'].offsetHeight || 0
          }
        })
        observer.observe(this.$refs[this.ref], {
          childList: true,
          subtree: true,
          characterDataOldValue: false
        })
      }, 500)
    })
  },
  methods: {
    globalClick (e) {
      let x = e.currentTarget.getBoundingClientRect().left
      let y = e.currentTarget.getBoundingClientRect().top
      let pos = { x: x, y: y }
      let trendReport = {}
      if (
        this.mergedConfig &&
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0
      ) {
        trendReport = this.mergedConfig.srcdata[0].trendReport || {}
      }
      this.rightMenu('', '', pos, { type: 'global', trendReport: trendReport })
    },
    rightmenuevent0 (v) {
      let { label, value, pos, data } = v
      let trendReport = {}
      if (
        this.mergedConfig &&
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0
      ) {
        trendReport = this.mergedConfig.srcdata[0].trendReport || {}
      }
      this.rightMenu(label, value, pos, {
        type: 'left',
        trendReport: trendReport,
        data: data
      })
    },
    rightmenuevent1 (v) {
      let { label, value, pos, data } = v
      let trendReport = {}
      if (
        this.mergedConfig &&
        this.mergedConfig.srcdata &&
        this.mergedConfig.srcdata.length > 0
      ) {
        trendReport = this.mergedConfig.srcdata[0].trendReport || {}
      }
      this.rightMenu(label, value, pos, {
        type: 'right',
        trendReport: trendReport,
        data: data
      })
    },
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
      if (this.dataParam.themeId !== 'blue') {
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
      this.calcData()
    },
    onResize () {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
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
      this.mergedConfig.srcdata = dataParam.srcdata

      if (
        !this.mergedConfig.srcdata ||
        this.mergedConfig.srcdata.length === 0
      ) {
        this.showblock = false
        return
      }
      this.showblock = true
      const { width } = this
      const { columncount } = this.mergedConfig
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = (width - 30) / columncount - 1
      }
      //   let themeId = dataParam.themeId || 'white'

      this.$nextTick(() => {
        setTimeout(() => {
          let ec1 = this.$refs['ec1']
          let ec2 = this.$refs['ec2']
          let leftName = '异常资产走势'
          let rightName = '健康得分走势'
          if (this.mergedConfig) {
            leftName = this.mergedConfig.leftName || '异常资产走势'
            rightName = this.mergedConfig.rightName || '健康得分走势'
          }
          let isWhite = this.dataParam.themeId !== 'blue'
          let color1 = isWhite ? 'rgba(0,0,0,0.85)' : '#fff'
          let bgColor = isWhite ? '#fff' : '#08124a'
          let themeColor = isWhite ? 'rgba(75,110,239' : 'rgba(52, 252, 255'
          let bcolor = isWhite ? 'rgba(0,0,0,0.15)' : '#34fcff'
          if (ec1) {
            let obj = chartSrv.mergeAttrs('line')
            let abnormalAssetTrend = []
            if (
              this.mergedConfig &&
              this.mergedConfig.srcdata &&
              this.mergedConfig.srcdata.length > 0
            ) {
              abnormalAssetTrend =
                this.mergedConfig.srcdata[0].abnormalAssetTrend || []
            }

            let xdata = []
            let data = []
            abnormalAssetTrend.forEach(item => {
              data.push(item.value)
              xdata.push(formatDate(item.time, 'YMD'))
            })

            if (ec1 && ec1.loadChart) {
              let option = {
                title: [
                  {
                    text: leftName,
                    top: '5%',
                    x: 'center',
                    textStyle: {
                      fontWeight: 'normal',
                      fontSize: 14,
                      color: color1
                    }
                  }
                ],
                tooltip: {
                  trigger: 'axis',
                  appendToBody: true,
                  position: pos => {
                    return ['30%', '80%']
                  },
                  formatter: function (params) {
                    let content = ''
                    content =
                      '<span>' +
                      params[0].name +
                      ' &nbsp;&nbsp;  数量 ' +
                      Math.round(Math.abs(params[0].data)) +
                      '</span>'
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
                  }
                ]
              }
              obj.option = option
              ec1.loadChart({
                config: obj,
                json: {}
              })
              ec1.bindEvent(abnormalAssetTrend)
            }
          }
          if (ec2) {
            let obj = chartSrv.mergeAttrs('line')
            let healthTrend = []
            if (
              this.mergedConfig &&
              this.mergedConfig.srcdata &&
              this.mergedConfig.srcdata.length > 0
            ) {
              healthTrend = this.mergedConfig.srcdata[0].healthTrend || []
            }
            let xdata = []
            let data = []
            healthTrend.forEach(item => {
              data.push(item.value)
              xdata.push(formatDate(item.time, 'YMD'))
            })

            if (ec2 && ec2.loadChart) {
              let pingImg = this.pingImg
              let option = {
                title: [
                  {
                    text: rightName,
                    top: '5%',
                    x: 'center',
                    textStyle: {
                      fontWeight: 'normal',
                      fontSize: 14,
                      color: color1
                    }
                  }
                ],
                tooltip: {
                  trigger: 'axis',
                  appendToBody: true,
                  position: (pos, param, dom, rest, size) => {
                    // let obj = { top: -10 }
                    // obj[['left', 'right'][+(pos[0] < size.viewSize[0] / 2)]] = 5
                    return ['30%', '80%']
                  },
                  formatter: params => {
                    let maxScore = 0
                    let minScore = 0
                    let avgScore = 0
                    if (
                      params &&
                      params.length > 0 &&
                      this.mergedConfig &&
                      this.mergedConfig.srcdata &&
                      this.mergedConfig.srcdata.length > 0 &&
                      this.mergedConfig.srcdata[0].trendReport
                    ) {
                      maxScore =
                        params[0].data -
                        this.mergedConfig.srcdata[0].trendReport.maxScore
                      minScore =
                        params[0].data -
                        this.mergedConfig.srcdata[0].trendReport.minScore
                      avgScore =
                        params[0].data -
                        this.mergedConfig.srcdata[0].trendReport.avgScore
                    }

                    let imageSrc1 = ''
                    if (maxScore > 0) {
                      imageSrc1 = this.upImg
                    } else if (maxScore === 0) {
                      imageSrc1 = pingImg
                    } else {
                      imageSrc1 = `${
                        window.g.vue_app_media_api
                      }/global/img/arrow_down.svg`
                    }
                    let imageSrc2 = ''
                    if (minScore > 0) {
                      imageSrc2 = this.upImg
                    } else if (minScore === 0) {
                      imageSrc2 = pingImg
                    } else {
                      imageSrc2 = `${
                        window.g.vue_app_media_api
                      }/global/img/arrow_down.svg`
                    }
                    let imageSrc3 = ''
                    if (avgScore > 0) {
                      imageSrc3 = this.upImg
                    } else if (avgScore === 0) {
                      imageSrc3 = pingImg
                    } else {
                      imageSrc3 = `${
                        window.g.vue_app_media_api
                      }/global/img/arrow_down.svg`
                    }
                    let content = ''
                    content = `<div style="line-height:24px;">${
                      params[0].name
                    }  &nbsp;&nbsp;&nbsp;&nbsp; 健康度 ${Math.round(
                      Math.abs(params[0].data)
                    )}</div>
                                <div style="line-height:24px;"><span>较最优值</span> ${
  Math.round(Math.abs(maxScore)) === 0
    ? '持平'
    : Math.round(Math.abs(maxScore))
}<img src=${imageSrc1} style="width: 14px; height: 14px;"/>
                                <span>较平均值</span> ${
  Math.round(Math.abs(avgScore)) === 0
    ? '持平'
    : Math.round(Math.abs(avgScore))
}<img src=${imageSrc3} style="width: 14px; height: 14px;"/></div>
                                <div><span>较最差值</span> ${
  Math.round(Math.abs(minScore)) === 0
    ? '持平'
    : Math.round(Math.abs(minScore))
}<img src=${imageSrc2} style="width: 14px; height: 14px;"/></div>`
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
                  }
                ]
              }
              obj.option = option
              ec2.loadChart({
                config: obj,
                json: {}
              })
              // ec2.bindEvent(healthTrend)
            }
          }
        }, 10)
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
.wgjiankangqushitu-chart {
  cursor: pointer;
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: hidden;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 1;
  overflow-y: hidden;
  .shuiweiitem {
    align-self: stretch;
  }
  .trendScore {
    background-image: linear-gradient(
      180deg,
      #151a43 0%,
      rgba(21, 26, 67, 0) 100%
    );
    width: 90px;
    border-radius: 4px;
    line-height: 32px;
    font-size: 14px;
    position: absolute;
    bottom: -35px;
    text-align: center;
    line-height: 26px;
    font-weight: 500;
    white-space: nowrap;
  }
  .outbackgroud {
    position: absolute;
    width: 70%;
    height: 70%;
  }
  .outbackgroud1blue {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 70%;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 1;
    opacity: 0.3;
    box-shadow: inset 0 0 30px 6px #74f4f8;
    border: 1px solid #74f4f8;
    animation: warn 1s ease-out;
    animation-iteration-count: infinite;
  }
  .outbackgroud2blue {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 75%;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 2;
    opacity: 0.16;
    box-shadow: inset 0 0 30px 6px #74f4f8;
    border: 1px solid #74f4f8;
    animation: warn1 1s ease-out;
    animation-iteration-count: infinite;
  }
  .outbackgroud1red {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 70%;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 1;
    opacity: 0.3;
    box-shadow: inset 0 0 30px 6px #cf3d64;
    border: 1px solid #cf3d64;
    animation: warn 1s ease-out;
    animation-iteration-count: infinite;
  }
  .outbackgroud2red {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 75%;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 2;
    opacity: 0.16;
    box-shadow: inset 0 0 30px 6px #cf3d64;
    border: 1px solid #cf3d64;
    animation: warn1 1s ease-out;
    animation-iteration-count: infinite;
  }
  .outbackgroud1yellow {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 70%;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 1;
    opacity: 0.3;
    box-shadow: inset 0 0 30px 6px #ffb542;
    border: 1px solid #ffb542;
    animation: warn 1s ease-out;
    animation-iteration-count: infinite;
  }
  .outbackgroud2yellow {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 75%;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 2;
    opacity: 0.16;
    box-shadow: inset 0 0 30px 6px #ffb542;
    border: 1px solid #ffb542;
    animation: warn1 1s ease-out;
    animation-iteration-count: infinite;
  }
}
::v-deep .echarts-chart div {
  cursor: pointer !important;
}
</style>
<style lang="scss" scoped>
.theme-white {
  .trendScore {
    background: #fbfcff;
    border: 1px solid rgba(0, 0, 0, 0.15);
    width: 90px;
    border-radius: 4px;
    line-height: 32px;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.85);
    letter-spacing: 0;
    font-weight: 400;
  }
}
.outbackgroud1blue {
  box-shadow: inset 0 0 15px 6px #4b6eef;
  border: 1px solid #4b6eef;
}
.outbackgroud2blue {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  background-size: 75%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
  opacity: 0.16;
  box-shadow: inset 0 0 15px 6px #4b6eef;
  border: 1px solid #4b6eef;
}
</style>

<template>
  <div class="statusindex-chart"
       style="position: relative;width: 100%;height: 100%;"
       :ref="ref">
     <div class="chart" ref="chart" style="position: relative;width: 100%; height:100%;"></div>
     <div class="mytitle" :title="mergedConfig!=null?mergedConfig.title:''">
         <div class="title">{{( mergedConfig!=null?mergedConfig.title:'')}}</div>
      </div>
       <pager style="position: absolute;width: 100%;height: 50px;bottom: 0;" :mergedColor="mergedColor" :totalCount="totalCount" :curpage="curpage" :pagesize="pageSize" @changepage="changepage"/>
  </div>
</template>

<script>
import { deepMerge, deepClone, numberGolbalFormat } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import Pager from '@/components/Pager/index.vue'
import $ from 'jquery'
import * as echarts from 'echarts'
import { Base64 } from 'js-base64'

export default {
  name: 'statusindexChart',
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
      mergedColor: '#2CDBE2',
      hasNext: false,
      totalCount: 16,
      srcDatas: [],
      allData: [],
      curpage: 1,
      pageSize: 10,
      parentarr: [],
      chartRect: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      ref: 'statusindexElement',
      dataParam: {},
      defaultConfig: {

      },
      mergedConfig: null
    }
  },
  computed: {},
  beforeDestroy () {
    this.dataParam = {}
  },
  watch: {},
  components: { Pager },
  created () {},
  mounted () {

  },
  methods: {
    renderImage (hasError) {
      let color = '#34FCFF'
      let imagetype = ''
      if (this.mergedConfig) {
        if (hasError) {
          color = this.mergedConfig.alarmcolor
        } else {
          color = this.mergedConfig.healthcolor
        }
        imagetype = this.mergedConfig.imagetype
      }

      if (!imagetype || imagetype === 'rect') {
        let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="82px" height="102px" viewBox="0 0 82 102" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>大屏/app-健康</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-2">
            <stop stop-color="#0B3091" offset="0%"></stop>
            <stop stop-color="#3A6CF0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-3">
            <stop stop-color="#2856CD" offset="0%"></stop>
            <stop stop-color="#3A6CF0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="健康" transform="translate(-315.000000, -300.000000)">
            <g id="编组-16" transform="translate(155.000000, 181.000000)">
                <g id="编组-13" transform="translate(78.000000, 119.000000)">
                    <g id="编组-11" transform="translate(82.000000, 0.000000)">
                        <g id="编组-16" transform="translate(5.000000, 53.000000)" fill="url(#linearGradient-1)">
                            <polygon id="多边形" points="36 10.2857143 52.7019185 19.9285714 52.7019185 39.2142857 36 48.8571429 19.2980815 39.2142857 19.2980815 19.9285714"></polygon>
                            <polygon id="多边形备份-3" opacity="0.6" points="19.2857143 0 35.9876328 9.64285714 35.9876328 28.9285714 19.2857143 38.5714286 2.58379578 28.9285714 2.58379578 9.64285714"></polygon>
                            <polygon id="多边形备份-4" opacity="0.6" points="52.7142857 0 69.4162042 9.64285714 69.4162042 28.9285714 52.7142857 38.5714286 36.0123672 28.9285714 36.0123672 9.64285714"></polygon>
                        </g>
                        <path d="M43.9624086,33.7852374 L78.9296569,53.6943425 C79.5465547,54.0455821 80.0786757,54.4900447 80.5184638,55.0003732 L82,55 L82,60 L81.9186367,60.0007067 C81.8063691,60.6818589 81.5766183,61.3551711 81.2213315,61.9914878 C80.6808132,62.959553 79.8883119,63.7598335 78.9296569,64.3056575 L43.9624086,84.2147626 C42.1235454,85.2617458 39.8764546,85.2617458 38.0375914,84.2147626 L3.07034313,64.3056575 C1.41724787,63.364444 0.37291335,61.7538209 0.0827331498,60.0001944 L0,60 L0,55 L1.48425596,54.9997448 C1.93353117,54.4788222 2.46927855,54.0365672 3.07034313,53.6943425 L38.0375914,33.7852374 C39.8764546,32.7382542 42.1235454,32.7382542 43.9624086,33.7852374 Z" id="路径" fill="#0E2666"></path>
                        <path d="M43.9624086,29.7852374 L78.9296569,49.6943425 C81.8314069,51.3464955 82.8574246,55.061254 81.2213315,57.9914878 C80.6808132,58.959553 79.8883119,59.7598335 78.9296569,60.3056575 L43.9624086,80.2147626 C42.1235454,81.2617458 39.8764546,81.2617458 38.0375914,80.2147626 L3.07034313,60.3056575 C0.16859309,58.6535045 -0.857424575,54.938746 0.778668531,52.0085122 C1.31918678,51.040447 2.11168812,50.2401665 3.07034313,49.6943425 L38.0375914,29.7852374 C39.8764546,28.7382542 42.1235454,28.7382542 43.9624086,29.7852374 Z" id="矩形备份-14" fill="url(#linearGradient-2)"></path>
                        <path d="M43.956588,35.7333826 L75.4689499,52.5245975 C76.916274,53.2957973 77.4277072,55.0292538 76.611268,56.3963809 C76.3417476,56.8476926 75.9467359,57.2208165 75.4689499,57.4754025 L43.956588,74.2666174 C42.1214523,75.2444609 39.8785477,75.2444609 38.043412,74.2666174 L6.53105013,57.4754025 C5.08372604,56.7042027 4.5722928,54.9707462 5.38873204,53.6036191 C5.65825237,53.1523074 6.05326408,52.7791835 6.53105013,52.5245975 L38.043412,35.7333826 C39.8785477,34.7555391 42.1214523,34.7555391 43.956588,35.7333826 Z" id="矩形备份-15" fill="#0D1446"></path>
                        <path d="M62,1 C66.418278,1 70,4.581722 70,9 L70,60.389 L43.956588,74.2666174 C42.1214523,75.2444609 39.8785477,75.2444609 38.043412,74.2666174 L11.9996629,60.389 L11.9996629,9 C11.9996629,4.581722 15.581722,1 20,1 L62,1 Z" id="路径" fill="#182E94"></path>
                        <circle id="椭圆形" fill="${color}" cx="41" cy="9" r="2"></circle>
                        <path d="M62,1 C66.418278,1 70,4.581722 70,9 L70,60.389 L65.9996629,62.52 L66,9 C66,6.85780461 64.3160315,5.10892112 62.1996403,5.00489531 L62,5 L20,5 C17.8578046,5 16.1089211,6.68396847 16.0048953,8.80035966 L16,9 L15.9996629,62.52 L11.9996629,60.389 L11.9996629,9 C11.9996629,4.581722 15.581722,1 20,1 L62,1 Z" id="路径" fill="url(#linearGradient-3)" fill-rule="nonzero"></path>
                        <path d="M62,5.68434189e-14 C66.8818027,5.68434189e-14 70.8557914,3.88681368 70.9961629,8.73463775 L71,9 L71,59.856 L69.9996629,60.389 L70,9 C70,4.66508574 66.5521622,1.13545713 62.2491793,1.00380682 L62,1 L20,1 C15.6650857,1 12.1354571,4.44783777 12.0038068,8.75082067 L12,9 L11.9996629,60.389 L10.9996629,59.856 L10.9996629,9 C10.9996629,4.1181973 14.8868137,0.144208577 19.7346377,0.00383710565 L20,5.68434189e-14 L62,5.68434189e-14 Z" id="路径" fill="#0D1446" fill-rule="nonzero"></path>
                        <path d="M50,20 C54.9705627,20 59,24.0294373 59,29 L59,47 C59,51.9705627 54.9705627,56 50,56 L32,56 C27.0294373,56 23,51.9705627 23,47 L23,29 C23,24.0294373 27.0294373,20 32,20 L50,20 Z M50,21 L32,21 C27.6650857,21 24.1354571,24.4478378 24.0038068,28.7508207 L24,29 L24,47 C24,51.3349143 27.4478378,54.8645429 31.7508207,54.9961932 L32,55 L50,55 C54.3349143,55 57.8645429,51.5521622 57.9961932,47.2491793 L58,47 L58,29 C58,24.6650857 54.5521622,21.1354571 50.2491793,21.0038068 L50,21 Z" id="矩形备份-24" fill="${color}" fill-rule="nonzero" opacity="0.2"></path>
                        <path d="M50,24 C52.7614237,24 55,26.2385763 55,29 L55,47 C55,49.7614237 52.7614237,52 50,52 L32,52 C29.2385763,52 27,49.7614237 27,47 L27,29 C27,26.2385763 29.2385763,24 32,24 L50,24 Z M50,25 L32,25 C29.8578046,25 28.1089211,26.6839685 28.0048953,28.8003597 L28,29 L28,47 C28,49.1421954 29.6839685,50.8910789 31.8003597,50.9951047 L32,51 L50,51 C52.1421954,51 53.8910789,49.3160315 53.9951047,47.1996403 L54,47 L54,29 C54,26.8578046 52.3160315,25.1089211 50.1996403,25.0048953 L50,25 Z" id="矩形备份-27" fill="${color}" fill-rule="nonzero" opacity="0.6"></path>
                        <rect id="矩形备份-25" fill="${color}" x="31" y="28" width="20" height="20" rx="3"></rect>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`
        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
        return bg
      } else {
        let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="81px" height="112px" viewBox="0 0 81 112" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>大屏/浏览器应用-健康</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="14.282008%" y1="16.8774699%" x2="84.5408895%" y2="85.4498651%" id="linearGradient-2">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="14.282008%" y1="16.8774699%" x2="84.5408895%" y2="85.4498651%" id="linearGradient-3">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="贵州移动" transform="translate(-1106.000000, -595.000000)">
            <g id="编组-16" transform="translate(155.000000, 181.000000)">
                <g id="编组-12" transform="translate(890.000000, 0.000000)">
                    <g id="编组-39备份" transform="translate(0.000000, 119.000000)">
                        <g id="编组-7" transform="translate(61.000000, 0.000000)">
                            <g id="编组-12备份-3" transform="translate(0.000000, 295.000000)">
                                <g id="编组" transform="translate(0.000000, -0.000000)">
                                    <g id="大屏/浏览器应用-绿备份-8" transform="translate(0.000000, -0.000000)">
                                        <polygon id="多边形" fill="url(#linearGradient-1)" points="40.0846044 73.4801061 56.7865229 83.1485411 56.7865229 102.485411 40.0846044 112.153846 23.3826859 102.485411 23.3826859 83.1485411"></polygon>
                                        <polygon id="多边形备份-3" fill="url(#linearGradient-1)" opacity="0.6" points="23.3703187 63.1671088 40.0722372 72.8355438 40.0722372 92.1724138 23.3703187 101.840849 6.66840019 92.1724138 6.66840019 72.8355438"></polygon>
                                        <polygon id="多边形备份-4" fill="url(#linearGradient-1)" opacity="0.6" points="56.7988901 63.1671088 73.5008086 72.8355438 73.5008086 92.1724138 56.7988901 101.840849 40.0969716 92.1724138 40.0969716 72.8355438"></polygon>
                                        <g id="编组-38">
                                            <polygon id="路径-25" fill="#3A4AB8" points="-2.92337583e-13 23.204244 -2.92337583e-13 69.6127321 30.0634533 52.2095491 30.0634533 40.6074271"></polygon>
                                            <polygon id="路径-26" fill="#2E3C9E" points="40.0846044 92.8169761 40.0846044 58.0106101 30.0634533 52.2095491 0 69.6127321"></polygon>
                                            <polygon id="路径-27" fill="#202D89" points="80.1692088 69.6127321 40.0846044 92.8169761 40.0846044 58.0106101 50.1057555 52.2095491"></polygon>
                                            <polygon id="路径-28" fill="#2E3C9E" points="80.1692088 23.204244 80.1692088 69.6127321 50.1057555 52.2095491 50.1057555 40.6074271"></polygon>
                                            <polygon id="路径-29" fill="#3A4AB8" points="80.1692088 23.204244 50.1057555 40.6074271 40.0846044 34.806366 40.0846044 0"></polygon>
                                            <polygon id="路径-30" fill="#5162DA" points="40.0846044 -9.17767189e-15 40.0846044 34.806366 30.0634533 40.6074271 0 23.204244"></polygon>
                                        </g>
                                        <g id="编组-38备份" transform="translate(9.000000, 11.602122)">
                                            <polygon id="路径" fill="#2E3C9E" points="1.0211511 17.403183 8.73503298 21.8687109 8.73503298 47.7427321 8.73672253 47.7427321 1.0211511 52.2095491"></polygon>
                                            <polygon id="路径" fill="#3A4AB8" points="8.73543682 47.7427321 31.0846044 60.6803873 31.0846044 69.6127321 1.0211511 52.2095491"></polygon>
                                            <polygon id="路径" fill="#5162DA" points="53.4328901 47.7427321 61.1480577 52.2095491 31.0846044 69.6127321 31.0846044 60.6803873"></polygon>
                                            <polygon id="路径" fill="#3A4AB8" points="61.1480577 17.403183 61.1480577 52.2095491 53.4328901 47.7427321 53.4320082 21.87"></polygon>
                                            <polygon id="路径" fill="#2E3C9E" points="31.0846044 0 61.1480577 17.403183 53.4328901 21.8687109 31.0846044 8.9310557"></polygon>
                                            <polygon id="路径" fill="#202D89" points="31.0846044 0 31.0846044 8.9310557 8.73503298 21.8687109 1.0211511 17.403183"></polygon>
                                        </g>
                                        <polygon id="多边形备份-2" fill="url(#linearGradient-2)" opacity="0.6" points="40.0846044 20.6259947 62.3538291 33.5172414 62.3538291 59.2997347 40.0846044 72.1909814 17.8153797 59.2997347 17.8153797 33.5172414"></polygon>
                                        <polygon id="多边形备份" fill="url(#linearGradient-3)" points="40.0846044 28.3607427 55.6730617 37.3846154 55.6730617 55.4323607 40.0846044 64.4562334 24.4961471 55.4323607 24.4961471 37.3846154"></polygon>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`
        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
        return bg
      }
    },
    changepage (page) {
      this.srcDatas = this.allData.slice((page.curpage - 1) * this.pageSize, page.curpage * this.pageSize > this.totalCount ? this.totalCount : page.curpage * this.pageSize)
      this.renderChart()
    },
    renderToooltip (el, data, ix) {
      var self = this
      let del = el._groups[0][0] // d3.select(el)
      del.html('')// = ''
      del.html(function (d, index) {
        return '<div xmlns="http://www.w3.org/1999/xhtml" class="statusindex">' + self.mergedConfig.html + '</div>' || '<foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="statusindex"></div></foreignObject>'
      })

      if (self.mergedConfig) {
        let funcObj = null
        let functionJs = self.mergedConfig.functionJs || ''
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function('dataParam', 'd3', '$', 'echarts', 'numberGolbalFormat', 'el', 'classel', 'self', 'index', functionJs)
          funcObj(data, d3, $, echarts, numberGolbalFormat, self.$el, '.statusindex', this, ix)
        } catch (ex) {
          console.error('error', functionJs, ex)
        }
      }
    },
    renderChart () {
      let self = this
      let tooltip = null
      d3.select(this.$refs['chart']).select('svg').remove()
      let svg = d3.select(this.$refs['chart'])
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .on('click', function (d, i) {
          if (tooltip) {
            tooltip.transition(200).style('display', 'none')
          }
        })

      this.chartRect = svg._groups[0][0].getBoundingClientRect()

      let w = this.chartRect.width
      let blocksize = w / 10 * 1.2 || 80
      let h = this.chartRect.height
      let one = [w / 3.8, h / 1.8 - self.mergedConfig.offsetValue]
      let two = [w / 2.25, h / 1.7 - self.mergedConfig.offsetValue]
      let three = [w / 1.6, h / 1.8 - self.mergedConfig.offsetValue]
      let four = [w / 6, h / 3.0 - self.mergedConfig.offsetValue]
      let ten = [w / 2.8, h / 3.0 - self.mergedConfig.offsetValue]
      let nine = [w / 1.85, h / 3.0 - self.mergedConfig.offsetValue]
      let seven = [w / 1.35, h / 3.0 - self.mergedConfig.offsetValue]
      let eight = [w / 3.8, h / 17 - self.mergedConfig.offsetValue]
      let six = [w / 2.25, h / 17 - self.mergedConfig.offsetValue]
      let five = [w / 1.6, h / 17 - self.mergedConfig.offsetValue]
      if (this.srcDatas.length < 10) {
        five = [w / 2.8, h / 3.0 - self.mergedConfig.offsetValue]
      }
      if (this.srcDatas.length < 9) {
        six = [w / 1.85, h / 3.0 - self.mergedConfig.offsetValue]
      }
      let pointarr = [one, two, three, four, five, six, seven, eight, nine, ten]
      svg.selectAll('.point')
        .data(self.srcDatas)
        .enter()
        .append('image')
        .attr('xlink:href', function (d, i) {
          return self.renderImage(d.hasError)
        })
        .style('animation', function (d, i) {
          let hasError = d.hasError
          if (hasError) {
            return 'opacityShine 2s'
          } else {
            return ''
          }
        })
        .style('animation-iteration-count', function (d, i) {
          return 'infinite'
        })
        .attr('x', function (d, i) { return pointarr[i][0] })
        .attr('y', function (d, i) { return pointarr[i][1] })
        .attr('width', blocksize + 'px')
        .attr('height', blocksize + 'px')
        .attr('class', 'pointimage')
        .on('mouseover', function (d, i) {
          tooltip
            .transition(200)
            .style('display', '')
          self.renderToooltip(d3.select(tooltip), self.srcDatas, i)
          let newX = parseFloat(d3.select(this).attr('x')) + blocksize / 2
          let newY = parseFloat(d3.select(this).attr('y')) + blocksize / 2
          var tooltipWidth = d3.select('.tooltip')._groups[0][0].style.width

          var currentX = 0
          var tooltipHeight = d3.select('.tooltip')._groups[0][0].style.height
          var currentY = 0
          let chartWidth = d3.select(self.$refs['chart'])._groups[0][0].clientWidth
          let chartHeight = d3.select(self.$refs['chart'])._groups[0][0].clientHeight
          tooltip
            .attr('width', tooltipWidth)
            .attr('height', tooltipHeight)
          if (this.mode === 'preview') {
            currentX = newX
            currentY = newY
            if (newX + parseInt(tooltipWidth) > chartWidth) {
              currentX = newX - parseInt(tooltipWidth)
            }
            if (newY + parseInt(tooltipHeight) > chartHeight) {
              currentY = newY - parseInt(tooltipHeight) - 30
            }
          } else {
            currentX = newX
            if (newX + parseInt(tooltipWidth) + 50 > chartWidth) {
              currentX = newX - parseInt(tooltipWidth) - 80
              if (currentX < 0) {
                currentX = 0
              }
            } else {
              currentX = currentX + 50
            }
            currentY = newY
            if (newY - parseInt(tooltipHeight) - 30 < 0) {
              currentY = newY + 30
              if (currentY < 0) {
                currentY = 0
              }
            } else {
              currentY = currentY - parseInt(tooltipHeight) - 30
            }
          }
          tooltip.attr('x', currentX)
            .attr('y', currentY)
        })
      // .on('mouseout', function () {
      //   tooltip.remove()
      // })

      let foreignObject = svg.selectAll('.name')
        .data(self.srcDatas)
        .enter()
        .append('foreignObject')
        .attr('x', function (d, i) { return pointarr[i][0] })
        .attr('y', function (d, i) { return pointarr[i][1] + blocksize * 0.8 })
        .attr('width', function (d, i) { return blocksize })
        .attr('height', function (d, i) { return blocksize / 2 })

      foreignObject
        .append('xhtml')
        .append('div')
        .attr('class', 'contentspan')
        .attr('xmlns', 'http://www.w3.org/1999/xhtml')
        .attr('style', `white-space: nowrap;transition-duration: 3s;transition-property: left;width: 100%;height: 100%;line-height: 25px;color: ${self.mergedConfig.labelcolor};position: absolute;top: ${self.mergedConfig.top}px;text-align: center;font-size: ${self.mergedConfig.labelfontSize}px;`)
        .append('p')
        .attr('title', function (d, i) {
          return d[self.mergedConfig.labelField]
        })
        .html(function (d, i) {
          return d[self.mergedConfig.labelField]
        })
      tooltip = svg
        .append('foreignObject')
        .style('display', 'none')
        .style('font-family', 'sans-serif')
        .style('font-size', '13px')
        .on('mouseover', function () {
          d3.select(this).transition(200).style('display', '')
        })
        .on('mouseout', function () {
          d3.select(this).transition(200).style('display', 'none')
        })
    },
    interaction (item, i, event) {
      let label = 'systemName'
      let value = this.parentarr[i][self.mergedConfig.labelField]
      let data = { label, value, item }
      let pos = {
        x: 0, y: 0
      }
      this.rightMenu(label, value, pos, data)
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
      this.allData = this.dataParam.srcdata || []
      if (this.allData) {
        this.totalCount = this.allData.length
        if (this.allData.length >= this.pageSize) {
          this.srcDatas = this.allData.slice(0, this.pageSize)
        } else {
          this.srcDatas = this.allData
        }
        this.renderChart()
      }
    },
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
      this.$animationTimer = setInterval(() => {
        this.autoShowDom()
      }, 10000)
    },
    autoShowDom () {
      if (this.$refs[this.ref]) {
        let arr = this.$refs[this.ref].querySelectorAll('.contentspan')
        if (arr) {
          for (let span of arr) {
            if (span.scrollWidth > span.clientWidth || span.offsetWidth > span.clientWidth) {
              // 有滚动条
              let v = span.scrollWidth - span.clientWidth
              if (v <= 0) {
                v = span.offsetWidth - span.clientWidth
              }
              v = v + 10
              v = -v
              $(span).css('left', v + 'px')
              setTimeout(() => {
                $(span).css('left', '0px')
              }, 5000)
            }
          }
        }
      }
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
.statusindex-chart{
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 10;
}
.mytitle {
  position: absolute;
  bottom: 12%;
  width: 100%;
  height: 50px;
  line-height: 50px;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
}
.title {
  width: 160px;
  margin: auto;
  background: url("../../../../assets/images/buttonnameType.png") no-repeat;
  background-size: 160px 50px
}
::v-deep .active{
  color: aqua;
}
</style>

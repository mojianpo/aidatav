<template>
  <div :class="`huankv-chart theme-${dataParam.themeId}`"
       ref="huankvElement"
       @mousemove="uimouseenter($event)">

    <div class="first-root "
         :style="firstRootStyle(firstData)">
      <div class="zhengzhuan">
        <div class="zhengzhuan1 "></div>
      </div>
      <div class="first"
           :style="firstBgStyle(firstData)">
        <div class="flex"
             @mousemove="mousemove(firstData,$event)"
             @mouseout="mouseleave(firstData,$event)"
             @click="interaction(firstData,-1,$event)">
          <span :style="valueStyle(firstData,0,1)">{{getValue(firstData)}} </span>
          <span class="percent"> {{getPercent(firstData)}} </span>
        </div>
      </div>
    </div>

    <div class="others"
         v-for="(item,index) in datas"
         :key="getLabel(item) +index"
         :style="othersStyle(item,index)"
         @mousemove="mousemove(item,$event)"
         @mouseout="mouseleave(item,$event)"
         @click="interaction(item,-1,$event)">
      <div class="left"
           :style="leftStyle(item,index)">
        <ec ref="ec" />
      </div>
      <div class="right">
        <span :style="valueStyle(item,1,0.8)">{{getValue(item)}} </span>
        <span class="percent"> {{getPercent(item)}} </span>
      </div>
    </div>

    <div class="tooltip"
         ref="tooltip"
         style="opacity: 0;">
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'
import { numberGolbalFormat } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import guangqiu from '@/assets/images/guangqiu.png'
import ec from '@/components/Echarts/index'

export default {
  name: 'huankvChart',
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
      activeIndex: -1,
      firstData: {},
      datas: [],
      dataParam: {},
      tooltip: null,
      x: 0,
      y: 0,
      ref: 'huankvElement'
    }
  },
  computed: {
    leftStyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let rh = this.dataParam.obj.otherrowheight
          style['width'] = rh + 'px'
        }

        return style
      }
    },
    othersStyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let posArr = this.dataParam.obj.posArr
          if (posArr && typeof posArr === 'string') {
            posArr = JSON.parse(posArr)
          }

          if (posArr && posArr.length > index + 1) {
            let p = posArr[index + 1]
            style = p
          } else {
            style['display'] = 'none'
          }
          let rh = this.dataParam.obj.otherrowheight
          style['height'] = rh + 'px'
        }

        return style
      }
    },

    firstRootStyle () {
      return function (item) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let posArr = this.dataParam.obj.posArr
          if (posArr && typeof posArr === 'string') {
            posArr = JSON.parse(posArr)
          }

          if (posArr && posArr.length > 0) {
            let p = posArr[0]
            style = p
          }
        }

        return style
      }
    },
    firstBgStyle () {
      return function (item) {
        let style = {}
        //           background: #FFFFFF;
        // box-shadow: inset 0 4px 25px 0 #4B6EEF;
        if (this.dataParam && this.dataParam.obj) {
          let rh = this.dataParam.obj.firstrowheight
          style['width'] = rh + 'px'
          style['height'] = rh + 'px'
          style['margin-left'] = -rh / 2 + 'px'
          style['margin-top'] = -rh / 2 + 'px'
          if (this.dataParam.themeId === 'white') {
            style['background'] = '#fff'
            style['box-shadow'] = 'inset 0 4px 25px 0 #4B6EEF'
          } else {
            style['background-image'] = 'url(' + guangqiu + ')'
          }
        }

        return style
      }
    },

    labelStyle () {
      return function (item, flag, s) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          style['font-size'] = this.dataParam.obj.fontSize * s + 'px'
          style['color'] =
            flag === 0
              ? this.dataParam.obj.color
              : this.dataParam.obj.valuecolor
        }
        return style
      }
    },
    valueStyle () {
      return function (item, flag, s) {
        let style = {}
        style['font-weight'] = 500
        let color = ''
        if (this.dataParam && this.dataParam.obj) {
          color =
            flag === 0
              ? this.dataParam.obj.valuecolor
              : this.dataParam.obj.color
        }
        if (item._color) {
          color = item._color
        }
        let shineAble = item._shineAble
        if (color) {
          style['color'] = color
        }
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        if (this.dataParam && this.dataParam.obj) {
          style['font-size'] = this.dataParam.obj.valuefontSize * s + 'px'
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.huankvElement) {
      this.$refs.huankvElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
    ec,
    DigitalFlop
  },
  created () {},
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.dataParam.obj.labelName
      let value = item[label]
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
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
    },
    getLabel (item) {
      if (!item || !this.dataParam.obj) {
        return ''
      }
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item) {
      if (!item || !this.dataParam.obj) {
        return ''
      }
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      return v + ''
    },
    mousemove (item, e) {
      var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
      var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY
      let labelname = this.dataParam.obj.labelName
      let valuename = this.dataParam.obj.valueName
      let v = item[valuename]
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      if (v === null) {
        v = ''
      }
      var labelValue = ''
      var displayName = item[labelname]
      if (displayName.length > 50) {
        for (let index = 0; index < displayName.length; index += 50) {
          labelValue += displayName.substr(index, 50) + '</br > '
        }
      } else {
        labelValue = displayName
      }
      let html =
        labelname +
        ' : ' +
        '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' +
        labelValue +
        '</div>'
      html = html + '</br>' + valuename + ' : ' + v
      var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
      var currentX = 0
      var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
      var currentY = 0
      if (this.dataParam.obj.showTooltip) {
        if (this.mode === 'preview') {
          currentX = x
          currentY = y
          if (x + tooltipWidth > document.body.clientWidth) {
            currentX = x - tooltipWidth
          }
          if (y + tooltipHeight > document.body.clientHeight) {
            currentY = y - tooltipHeight - 30
          }
          this.tooltip
            .html(html)
            .style('left', currentX + 30 + 'px')
            .style('top', currentY + 50 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
        } else {
          currentX = e.pageX
          if (e.pageX + tooltipWidth > document.body.clientWidth) {
            currentX = e.pageX - tooltipWidth
          }
          currentY = e.pageY
          if (e.pageY + tooltipHeight > document.body.clientHeight) {
            currentY = e.pageY - tooltipHeight - 30
          }

          this.tooltip
            .html(html)
            .style('left', currentX + 30 + 'px')
            .style('top', currentY + 30 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
        }
      }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    getPercent (item) {
      if (this.dataParam && this.dataParam.obj) {
        let totalValue = this.firstData[this.dataParam.obj.valueName]
        let curValue = item[this.dataParam.obj.valueName]
        let v = 0
        if (totalValue) {
          v = (curValue * 100) / totalValue
        }
        v = Math.floor(v * 100) / 100
        let fv = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
        return fv + '%'
      }
      return ''
    },
    initEc () {
      setTimeout(() => {
        let ec = this.$refs.ec || []
        let index = 0
        if (ec.length !== this.datas.length) {
          return
        }
        let bgs = []
        if (
          this.dataParam &&
          this.dataParam.obj &&
          this.dataParam.obj.bgcolors
        ) {
          bgs = this.dataParam.obj.bgcolors.split(';') || []
        }
        for (let e of ec) {
          let d = this.datas[index]
          let totalValue = this.firstData[this.dataParam.obj.valueName]
          let curValue = d[this.dataParam.obj.valueName]
          let label = d[this.dataParam.obj.labelName]
          let v = 0
          if (totalValue) {
            v = (curValue * 100) / totalValue
          }
          v = Math.floor(v * 100) / 100
          let cc = bgs[index]
          let isWhite = this.dataParam.themeId === 'white'
          let lineColor = isWhite ? '#4B6EEF66' : 'rgba(59,139,255,0.4)'
          let option = {
            backgroundColor: 'transparent',
            title: [
              {
                text: label,
                x: 'center',
                top: '35%',
                textStyle: {
                  fontSize: 14,
                  color: isWhite ? 'rgba(0,0,0,0.85)' : '#fff'
                }
              }
            ],
            polar: {
              radius: ['100%', '90%'],
              center: ['50%', '50%']
            },
            angleAxis: {
              max: 100,
              show: false
            },
            radiusAxis: {
              type: 'category',
              show: true,
              axisLabel: {
                show: false
              },
              axisLine: {
                show: false
              },
              axisTick: {
                show: false
              }
            },
            series: [
              {
                name: '',
                type: 'bar',
                roundCap: true,
                barWidth: 5,
                showBackground: true,
                backgroundStyle: {
                  color: 'transparent'
                },
                data: [v],
                coordinateSystem: 'polar',
                itemStyle: {
                  normal: {
                    color: cc
                  }
                }
              },
              {
                name: '灰色内圈', // 刻度背景
                type: 'gauge',
                z: 2,
                radius: '100%',
                startAngle: '0',
                endAngle: '-359.99',
                axisLine: {
                  // 坐标轴线
                  lineStyle: {
                    // 属性lineStyle控制线条样式
                    color: [[1, lineColor]],
                    width: 2,
                    opacity: 1 // 刻度背景宽度
                  }
                },
                splitLine: {
                  show: false
                },
                data: [
                  {
                    show: false,
                    value: '100'
                  }
                ], // 作用不清楚
                axisLabel: {
                  show: false
                },
                pointer: {
                  show: false
                },
                axisTick: {
                  show: false
                },
                detail: {
                  show: 0
                }
              }
            ]
          }
          if (e && e.loadChart) {
            e.loadChart({
              option: option,
              mode: 'preview',
              x: 0,
              y: 0
            })
          }
          index++
        }
      }, 1000)
    },
    calcData () {
      let srcdata = this.dataParam.data || []
      if (srcdata && srcdata.length > 0) {
        this.firstData = srcdata[0]
        let data = []
        for (let index = 1; index < srcdata.length && index < 7; index++) {
          data.push(srcdata[index])
        }
        this.datas = data
      } else {
        this.firstData = {}
        this.datas = []
      }

      this.$nextTick(() => {
        this.initEc()
      })
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    onResize () {}
  }
}
</script>

<style lang="scss" scoped>
.huankv-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;
  .zhengzhuan1 {
    background-size: 100%;
  }
  .first-root {
    width: 85%;
    height: 85%;
    position: absolute;
    overflow: hidden;
    z-index: 1;
    .first {
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: 4;
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      background-position: center center;
      background-size: 100%;
      background-repeat: no-repeat;
      background-position: center;
      .first-quan {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 10;
        width: 100%;
        height: 100%;
        transform: scale(0.8);
        border-radius: 50%;
      }
      .flex {
        cursor: pointer;
        position: absolute;
        top: 0;
        left: 0;
        display: flex;
        z-index: 20;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
        overflow: hidden;
        span {
          padding: 5px;
        }
      }
    }
  }

  .others {
    cursor: pointer;
    position: absolute;
    display: flex;
    flex-direction: row;
    z-index: 2;
    overflow: hidden;
    text-align: left;
    justify-content: flex-start;
    align-items: flex-start;
    width: 100%;
    .left {
      height: 100%;
    }
    .right {
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      span {
        width: 100%;
        padding: 5px;
      }
    }
  }
}

.tooltip {
  height: auto;
  width: auto;
  font-size: 12px;
  line-height: 25px;
  position: fixed;
  text-align: left;
  border-radius: 5px;
  padding: 5px 15px;
  color: #666;
  background-color: #595959;
  pointer-events: none;
  transition: 0.5s;
  z-index: 10;
}
div.blue {
  .percent {
    color: rgb(52, 252, 255);
  }
}
</style>
<style lang="scss" scoped>
div.theme-white {
  .zhengzhuan1 {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-size: 100%;
    background-image: url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMzk2cHgiIGhlaWdodD0iMzk2cHgiIHZpZXdCb3g9IjAgMCAzOTYgMzk2IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPHRpdGxlPuWFieeOr+aXi+i9rDwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjE5LjE3Nzg4ODYlIiB5MT0iMi40ODE2OTM0OCUiIHgyPSI3Ny43MjQwOTU0JSIgeTI9Ijk1Ljg1MjY3MTIlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMzNEJDRkYiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzI1NjlGRiIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLpobXpnaItMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuWFqOaZr+aAu+iniCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTguMDAwMDAwLCAtMTE2LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0i5YWJ546v5peL6L2sIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTguMDAwMDAwLCAxMTYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8Y2lyY2xlIGlkPSLmpK3lnIblvaIiIHN0cm9rZT0iIzRCNkVFRiIgb3BhY2l0eT0iMC40IiBjeD0iMTk4IiBjeT0iMTk4IiByPSIxMzIuNSI+PC9jaXJjbGU+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTk3LjUsMzExIEMyNTkuNjMyMDM0LDMxMSAzMTAsMjYwLjYzMjAzNCAzMTAsMTk4LjUgQzMxMCwxMzYuMzY3OTY2IDI1OS42MzIwMzQsODYgMTk3LjUsODYgQzEzNS4zNjc5NjYsODYgODUsMTM2LjM2Nzk2NiA4NSwxOTguNSBDODUsMjYwLjYzMjAzNCAxMzUuMzY3OTY2LDMxMSAxOTcuNSwzMTEgWiIgaWQ9IuakreWchuW9ouWkh+S7vS0yMiIgc3Ryb2tlPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIiBzdHJva2Utd2lkdGg9IjE4IiBzdHJva2UtZGFzaGFycmF5PSIxLDYiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxjaXJjbGUgaWQ9IuakreWchuW9ouWkh+S7vS03IiBzdHJva2U9IiM0QjZFRUYiIG9wYWNpdHk9IjAuMiIgY3g9IjE5OCIgY3k9IjE5OCIgcj0iMTk3LjUiPjwvY2lyY2xlPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=);
    background-repeat: no-repeat;
    background-position: center;
    animation: rotate-f 10s linear infinite;
    -webkit-animation: rotate-f 10s linear infinite;
    animation-delay: 2s;
    z-index: 3;
  }
  .percent {
    color: #4b6eef;
  }
}
</style>

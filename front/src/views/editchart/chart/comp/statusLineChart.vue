 <template>
  <div class="StatusLine-chart"
       :ref="ref">
    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="content" :style="contentStyle" @click="interaction(item,$event)">
        <div :style="nameStyle">{{item.name}}</div>
        <div class="top"
             :style="topStyle"
             style="font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px; padding: 0px 30px;">
            <div class="topleft" style="flex: 1;display: flex;
    justify-content: center;
    align-items: center;">
    <el-tooltip :content="leftrightTitle(item,0)" placement="bottom" popper-class="statuslineatooltip" >
              <div style="width: 80%;height: 80%;" :style="callStyle(item)" ></div>
    </el-tooltip>
            </div>
            <div class="topcenter" :style="centerStyle">
              <div></div>
              <div :style="fixedimg10"></div>
              <div style="align-self: end;">{{mergedConfig.scaleFields[0]}} {{item[mergedConfig.scaleFields[0]]}}{{unit}}</div>
              <div :style="fixedimg10"></div>
              <div></div>
              <div :style="fixedimg2" style="grid-column-start: span 5;"></div>
              <div></div>
              <div :style="fixedimg11"></div>
              <div style="align-self: start;">{{mergedConfig.scaleFields[1]}} {{item[mergedConfig.scaleFields[1]]}}{{unit}}</div>
              <div :style="fixedimg11"></div>
              <div></div>
            </div>
            <div class="topright" style="flex: 1;display: flex;
    justify-content: center;
    align-items: center;">
        <el-tooltip :content="leftrightTitle(item,1)" placement="bottom" popper-class="statuslineatooltip">
              <div style="width: 80%;height: 80%;" :style="restimeStyle(item)" ></div>
        </el-tooltip>
            </div>
        </div>
        <div class="bottom" :style="bottomStyle" :ref="`myChart${index}`"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
// import { numberGolbalFormat } from '@/utils/index.js'
// import colorSrc from '@/utils/colorSrc.js'
import * as echarts from 'echarts'
import { Message } from 'element-ui'

import callsuccessnor from '@/assets/images/callsuccessnor.svg'
import callsuccessabnor from '@/assets/images/callsuccessabnor.svg'
import restimelynor from '@/assets/images/restimelynor.svg'
import restimelyabnor from '@/assets/images/restimelyabnor.svg'

import decoration from '@/assets/images/decoration.svg'
import decoration2 from '@/assets/images/decoration2.svg'

export default {
  name: 'StatusLineChart',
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
      unit: '',
      width: 0,
      height: 0,
      ref: 'StatusLineChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        formatterNum: false,
        columncount: 1,
        fontSize: 12,
        shineAble: true,
        showCount: false
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100
    }
  },
  computed: {
    style () {
      let style = {}

      style['width'] = this.itemWidth + '%'
      return style
    },
    leftrightTitle () {
      return function (item, index) {
        if (this.mergedConfig && this.mergedConfig.scaleFields) {
          return this.mergedConfig.scaleFields[index] + ' ' + item[this.mergedConfig.scaleFields[index]] + this.unit
        } else {
          return ''
        }
      }
    },
    nameStyle () {
      let style = {}
      const { mergedConfig } = this
      let color = '=='
      let fontSize = '0'
      let height = 0
      let show = true

      if (mergedConfig) {
        color = mergedConfig.titleColor
        fontSize = mergedConfig.titleFontSize
        height = mergedConfig.titleHeight
        show = mergedConfig.titleAble
      }

      style['display'] = show ? 'block' : 'none'
      style['text-align'] = 'left'
      style['color'] = color
      style['font-size'] = fontSize + 'px'
      style['height'] = height + 'px'
      style['line-height'] = height + 'px'
      return style
    },
    fixedimg10 () {
      let style = {}

      style['background-image'] = 'url(' + decoration2 + ')'
      style['background-repeat'] = 'no-repeat'
      style['background-position'] = 'left bottom'
      return style
    },
    fixedimg11 () {
      let style = {}

      style['background-image'] = 'url(' + decoration2 + ')'
      style['background-repeat'] = 'no-repeat'
      style['background-position'] = 'left top'
      return style
    },
    fixedimg2 () {
      let style = {}

      style['background-image'] = 'url(' + decoration + ')'
      style['background-repeat'] = 'no-repeat'
      style['background-size'] = '100% 100%'

      return style
    },
    callStyle () {
      return function (item) {
        const { mergedConfig } = this
        let style = {}
        let vv0Op = '=='
        let vv0Value = '0'
        let vv0shineAble = true

        if (mergedConfig) {
          vv0Op = mergedConfig.vv0Op
          vv0Value = mergedConfig.vv0Value
          vv0shineAble = mergedConfig.vv0shineAble
        }
        let js = item[this.mergedConfig.scaleFields[0]] + ' ' + vv0Op + ' ' + vv0Value
        let flag = false
        if (vv0Value !== null && vv0Value !== undefined && vv0Value !== '') {
          try {
          // eslint-disable-next-line no-eval
            flag = eval('(' + js + ')')
          } catch (e) {}
        }
        style['border'] = '1px solid transparent'
        // style['border-image'] = 'url(' + callsuccessnor + ') 1 fill'
        style['background-image'] = 'url(' + callsuccessnor + ')'
        style['background-size'] = 'contain'
        style['background-repeat'] = 'no-repeat'
        style['background-position'] = 'center'
        if (flag && item.totalcount !== 0) {
          // style['border-image'] = 'url(' + callsuccessabnor + ') 1 fill'
          style['background-image'] = 'url(' + callsuccessabnor + ')'
          if (vv0shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        return style
      }
    },
    centerStyle () {
      let style = {}
      const { mergedConfig } = this
      let fontSize = 12
      let color = '#333'
      if (mergedConfig) {
        fontSize = mergedConfig.fontSize
        color = mergedConfig.color
      }
      style['font-size'] = fontSize + 'px'
      style['color'] = color
      style['flex'] = 1
      return style
    },
    restimeStyle () {
      return function (item) {
        const { mergedConfig } = this
        let style = {}

        let vv1Op = '=='
        let vv1Value = '0'
        let vv1shineAble = true
        if (mergedConfig) {
          vv1Op = mergedConfig.vv1Op
          vv1Value = mergedConfig.vv1Value
          vv1shineAble = mergedConfig.vv1shineAble
        }
        let js = item[this.mergedConfig.scaleFields[1]] + ' ' + vv1Op + ' ' + vv1Value
        let flag = false
        if (vv1Value !== null && vv1Value !== undefined && vv1Value !== '') {
          try {
          // eslint-disable-next-line no-eval
            flag = eval('(' + js + ')')
          } catch (e) {}
        }
        // style['border-image'] = 'url(' + callsuccessnor + ') 1 fill'
        style['background-image'] = 'url(' + restimelynor + ')'
        style['background-size'] = 'contain'
        style['background-repeat'] = 'no-repeat'
        style['background-position'] = 'center'
        if (flag && item.totalcount !== 0) {
          // style['border-image'] = 'url(' + callsuccessabnor + ') 1 fill'
          style['background-image'] = 'url(' + restimelyabnor + ')'
          // style['border-image'] = 'url(' + restimelynor + ') 1 fill'
          // if (flag) {
          //   style['border-image'] = 'url(' + restimelyabnor + ') 1 fill'
          if (vv1shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }

        // style['flex'] = 1
        return style
      }
    },
    contentStyle () {
      let style = {}
      const { mergedConfig } = this
      let rowheight = 90
      if (mergedConfig) {
        rowheight = mergedConfig.rowheight
      }
      style['height'] = rowheight + 'px'
      style['display'] = 'flex'
      style['flex-direction'] = 'column'
      return style
    },
    topStyle () {
      let style = {}
      // const { mergedConfig } = this
      let fontSize = 12
      let rowheight = 90
      let nameBorderColor = 'rgb(42, 174, 255)'
      let nameFontColor = '#fff'

      style['flex'] = 1
      style['border'] = 'border: 1px solid ' + nameBorderColor
      style['font-size'] = fontSize + 'px'
      style['height'] = rowheight + 'px'
      style['color'] = nameFontColor
      return style
    },
    bottomStyle () {
      let style = {}
      const { mergedConfig } = this
      let valuewidth = 50
      if (mergedConfig) {
        valuewidth = mergedConfig.valuewidth
      }
      style['flex'] = 1
      style['width'] = valuewidth + 'px'
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {

    interaction (item, event) {
      let label = this.mergedConfig.dimField
      let value = item.name
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcItemWidth () {
      const { mergedConfig } = this

      let columncount = 1
      this.itemWidth = 100
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (columncount > 0) {
        this.itemWidth = 100 / columncount
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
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
      this.unit = this.mergedConfig.unit || ''
      this.calcItemWidth()
      this.datas = this.mergedConfig.datas || []
      this.$nextTick(() => {
        setTimeout(() => {
          if (this.datas.length > 0) {
            this.datas.forEach((e, i) => {
              const el = this.$refs['myChart' + i][0]
              let hisdata = ''
              try {
                hisdata = JSON.parse(e.hisdata)
              } catch (e) {
                // console.log(e)
              }
              if (hisdata && Object.keys(hisdata).length > 0) {
                const xAxisData = hisdata.map(e => {
                  return e.key
                })
                const totalcount = []
                const successrate = []
                const resrate = []
                hisdata.forEach(e => {
                  totalcount.push(e.totalcount)
                  successrate.push(e.successrate)
                  resrate.push(e.resrate)
                })
                let scaleColor = this.mergedConfig.scaleColor
                let linealias = (this.mergedConfig.linealias || '请求总数,请求成功率,响应及时率').split(',')
                let option = {
                  color: scaleColor,
                  tooltip: {
                    trigger: 'axis'
                  },
                  legend: { icon: 'circle',
                    top: '0%',
                    right: '5%',
                    itemWidth: 6,
                    itemGap: 20,
                    textStyle: {
                      color: '#16F5FF'
                    }
                  },
                  grid: {
                    height: '90%',
                    top: '22px',
                    bottom: '0%',
                    right: '0px',
                    left: '1px',
                    containLabel: true
                  },
                  xAxis: {
                    type: 'category',
                    data: xAxisData,
                    axisTick: {
                      show: false
                    },
                    axisLine: {
                      show: true,
                      lineStyle: {
                        color: '#909CBD'
                      }
                    }
                  },
                  yAxis: [{
                    type: 'value',
                    position: 'left',
                    splitNumber: 3,
                    axisLine: {
                      show: false,
                      lineStyle: {
                        color: '#909CBD'
                      }
                    },
                    axisTick: {
                      show: false
                    },
                    splitLine: {
                      show: true,
                      lineStyle: {
                        color: '#909CBD33'
                      }
                    }
                  },
                  {
                    type: 'value',
                    position: 'right',
                    splitNumber: 3,
                    axisLine: {
                      show: false,
                      lineStyle: {
                        color: '#909CBD'
                      }
                    },
                    max: 100,
                    axisTick: {
                      show: false
                    },
                    splitLine: {
                      show: true,
                      lineStyle: {
                        color: '#909CBD33'
                      }
                    }
                  }
                  ],
                  series: [{
                    name: linealias[0],
                    data: totalcount,
                    yAxisIndex: 0,
                    type: 'line',
                    smooth: true,
                    showSymbol: false
                  },
                  {
                    name: linealias[1],
                    yAxisIndex: 1,
                    data: successrate,
                    type: 'line',
                    smooth: true,
                    showSymbol: false
                  }, {
                    name: linealias[2],
                    yAxisIndex: 1,
                    data: resrate,
                    type: 'line',
                    smooth: true,
                    showSymbol: false
                  } ]
                }
                if (this.mergedConfig.customOption) {
                  let customOption = null
                  try {
                    // eslint-disable-next-line no-new-func
                    let func = new Function('echarts', this.mergedConfig.customOption)
                    customOption = func(echarts)
                  } catch (e) { }
                  if (customOption) {
                    option = deepMerge(option, customOption || {})
                  }
                }
                // echarts图形
                if (el) {
                  let myChart = el.myChart
                  if (myChart === null || myChart === undefined || !myChart) {
                    myChart = echarts.init(el)
                  } else {
                    myChart.clear()
                    myChart.dispose()
                    myChart = echarts.init(el)
                    el.myChart = myChart
                  }
                  if (myChart) {
                    myChart.setOption(option)
                    myChart.resize()
                    el.myChart = myChart
                    let warnmsg = option.warnmsg || ''
                    if (
                      this.mode &&
                this.mode !== 'preview' &&
                warnmsg &&
                warnmsg.length > 0
                    ) {
                      Message({
                        message: warnmsg,
                        type: 'error',
                        duration: 3 * 1000
                      })
                    }
                  }
                }
              }
            })
          }
        }, 200)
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
.StatusLine-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  align-content: flex-start;
  z-index: 1;

  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    padding: 10px;
    .content {
      width: 100%;
      height: 100%;
      display: flex;
      .top {
        flex: 1;
        position: relative;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-content: center;
        overflow: hidden;
      }

      .bottom {
        display: flex;
        min-width: 50px;
        overflow: hidden;
        .text {
          overflow: hidden;
          width: 100%;
        }
        .text > div {
          height: 50%;
          box-sizing: border-box;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          cursor: default;
        }
      }
    }
  }
}
.topcenter {
  display: grid;
  grid-template-columns: 10% 10% 60% 10% 10%;
  grid-template-rows: 42.5% 15% 42.5%;
}

</style>
<style lang="scss" >

.statuslineatooltip {
  background: #1a4389 !important;
  border: 1px solid #00ffff;
  color:  #00ffff !important;
}
.statuslineatooltip .popper__arrow{
  border-bottom-color: #1ab394 !important;
  &::after {
    border-bottom-color: #1ab394 !important;
  }
}
</style>

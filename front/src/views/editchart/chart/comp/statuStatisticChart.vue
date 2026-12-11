<template>
  <div class="statuStatistic-chart"
  :style="rootStyle"
       :ref="ref"
       >
    <div v-for="(item,index) in datas"
         :key="index" class="item" :style="style">
         <div class="content" :style="contentstyle" @click="interaction(item,$event)">
           <div class="padcontent">
            <div :style="staticnamestyle">{{item.name}}</div>
            <div :style="flipdivstyle" :id="`flipstyle${index}`"><flip-number :options="getOptions(item.statisticount,index)" ref="flipnumber" /></div>
            <div  class="roll" ref="roll" :style="divstyle(item.comps)">
              <ul v-if="destroy">
                <li v-for="(unit,m) in item.comps" :key="unit+m" :style="listyle">
                  <span>{{unit}}</span>
                </li>
              </ul>
            </div>
           </div>
         </div>
    </div>
  </div>
</template>

<script>
// import * as d3 from 'd3'
import * as seamscroll from 'seamscroll'
import { deepMerge, deepClone, isMob } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import flipNumber from '@/components/FlipNumber'
import { debounce } from 'lodash'
import staticstatus from '@/assets/images/staticstatus.png'

import { numberGolbalFormat } from '@/utils/index.js'
export default {
  name: 'statuStatisticChart',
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
      destroy: true,
      seamlessarr: [],
      options: {
        number: 111,
        minlen: 3,
        color: 'rgb(0, 230, 118)',
        bgcolor: '#333435',
        fontSize: '60px'
      },
      width: 0,
      height: 0,
      ref: 'statuStatisticElement',
      itemWidth: 100,
      datas: [],
      olddatas: [],
      defaultConfig: {},
      mergedConfig: null,
      dataParam: {},
      tooltip: Object,
      x: 0,
      y: 0,
      rolltop: 0,
      singleHeight: 0,
      singleWaitTime: null,
      isHover: false,
      reqFrame: null
    }
  },
  computed: {
    getOptions () {
      return function (statisticount, index) {
        let colorarr = this.mergedConfig.numColor.split(';')
        let color = colorarr[index % this.datas.length]
        let number = 0
        if (typeof statisticount === 'number' || !isNaN(parseInt(statisticount))) {
          number = parseInt(statisticount)
        }
        // number = parseInt(number.toString().split('')[index])
        let minlen = this.mergedConfig.numminlen
        let fontSize = this.mergedConfig.numfontSize
        return { number, minlen, color, fontSize, index }
      }
    },
    flipdivstyle () {
      let style = {}
      const { mergedConfig } = this
      style['position'] = 'absolute'
      style['left'] = mergedConfig.numLeft + '%'
      style['top'] = mergedConfig.numTop + '%'
      return style
    },
    contentstyle () {
      let style = {}
      style['border-image'] = `url(${staticstatus}) 1 fill`
      return style
    },
    staticnamestyle () {
      let style = {}
      const { mergedConfig } = this
      style['position'] = 'absolute'
      style['left'] = mergedConfig.nameLeft + '%'
      style['top'] = mergedConfig.nameTop + '%'

      style['font-size'] = mergedConfig.nameSize + 'px'
      style['font-weight'] = mergedConfig.nameBold ? 'bold' : 'normal'
      style['color'] = mergedConfig.nameColor
      return style
    },
    listyle () {
      const { mergedConfig } = this
      this.$nextTick(() => {
        this.$refs.roll.forEach(e => {
          e.querySelectorAll('li').forEach(k => {
            k.style.textAlign = 'left'
            k.style.fontSize = mergedConfig.lifontSize + 'px'
            k.style.lineHeight = mergedConfig.lifontSize * 7 / 4 + 'px'
          })
        })
      })
      return null
    },
    divstyle () {
      return function (comps) {
        let style = {}
        const { mergedConfig } = this
        let divheight = comps.length * (22 / 14 * mergedConfig.lifontSize)
        style['left'] = mergedConfig.liLeft + '%'
        style['top'] = mergedConfig.liTop + '%'
        style['height'] = divheight + 'px'
        style['color'] = mergedConfig.liColor
        return style
      }
    },
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        let direct = mergedConfig.direct
        style['justify-content'] = direct
      }
      return style
    },
    style () {
      let style = {}
      style['width'] = this.itemWidth + '%'
      const { mergedConfig } = this
      if (mergedConfig) {
        let h = mergedConfig.rowheight
        style['height'] = h + 'px'
      }
      return style
    }
  },
  beforeDestroy () {
    this.clearseamless()
    this.dataParam = {}
    if (this.$refs.kpiElement) {
      this.$refs.kpiElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
    flipNumber
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

  },
  methods: {
    interaction (item, event) {
      let label = item.name
      let value = item[label]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, item)
    },

    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement,
            item
          )
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getLabel (item) {
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item) {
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

    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.destroy = false
      // if (this.$refs.roll) {
      //   this.$refs.roll.forEach(e => {
      //     e.querySelector('ul').innerHTML = '<li v-for="(unit,m) in item.comps" :key="unit+m" :style="listyle"><span>{{unit}}</span></li>'
      //   })
      // }
      // this.$forceUpdate()
      this.clearseamless()
      this.dataParam = dataParam
      this.calcData()
      this.$nextTick(() => {
        setTimeout(() => {
          if (!this.destroy) {
            this.destroy = true
            if (this.$refs.flipnumber) {
              this.$refs.flipnumber.forEach((e) => {
                e.run()
              })
            }
            this.debounceroll()()
          }
        }, 1000)
      })
    },
    clearseamless () {
      this.seamlessarr.forEach(e => {
        if (e && e._cancle) {
          e._cancle()
          window.cancelAnimationFrame(e.reqFrame || '')
          e = null
        }
      })
      this.seamlessarr = []
    },
    debounceroll () {
      return debounce(() => {
        if (this.$refs.roll) {
          this.$refs.roll.forEach((k, i) => {
            let dom = k.querySelector('ul')
            if (dom) {
              let step = 0.1
              let domlen = dom.querySelectorAll('li').length
              if (domlen <= 3) {
                step = 0
              }
              this.seamlessarr.push(seamscroll.init({
                dom: dom,
                step: step
              })
              )
            }
          })
        }
      }, 1000)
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
      this.calcItemWidth()
      this.datas = this.mergedConfig.datas || []

      // let lidatalen = []
      // let licurlen = []
      // this.datas.forEach(e => {
      //   lidatalen.push(e.comps.length)
      // })
      // this.$refs.roll.forEach(e => {
      //   licurlen.push(e.querySelectorAll('li').length)
      // })
      // if (licurlen > lidatalen * 2) {
      //   this.$refs.roll.forEach(e => {
      //      e.querySelector('ul').innerHTML =
      //   })
      // }
    },
    calcItemWidth () {
      const { mergedConfig, width } = this
      let columncount = 3
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.statuStatistic-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-content: flex-start;
  z-index: 1;

  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    padding: 5px 1px;
    height: 100%;
    cursor: pointer;
    .content {
      width: 100%;
      height: 100%;
      border: 1px solid red;
    }
    .padcontent {
      position: relative;
      overflow: hidden;
      height: 90%;
    }
  }
}
.roll {
  position: absolute;
  overflow: hidden;
}
ul {

  overflow: hidden;
  list-style: none;
  li {
    list-style: none;
  }
}
</style>

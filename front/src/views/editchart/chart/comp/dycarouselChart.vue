<template>
  <div class="ycarousel"
       ref="dycarouseltuElement">
    <el-carousel :interval="interval * 1000"
                 :key="ycarouselComp">
      <el-carousel-item v-for="(group,index) in datas"
                        :key="index">
        <div class="page"
             :style="style">

          <div class="page-item"
               v-for="(item,subindex) in group"
               :key="index + '_' + subindex"
               :style="itemStyle">
            <div class="echarts">
              <component :is="borderName"
                         :color="borderColor"
                         ref="subborderComp">
                <ec ref="echart"
                    :padding="subpadding" />
              </component>
            </div>
          </div>

        </div>
      </el-carousel-item>

    </el-carousel>

  </div>

</template>

<script>
import { isMob, numberGolbalFormat } from '@/utils/index.js'
import ec from '@/components/Echarts/index'
import * as d3 from 'd3'
import $ from 'jquery'
import * as echarts from 'echarts'
import rightmenu from '@/components/rightmenu/dyindex.js'

import borderBoxNone from '../border/borderBoxNone/index'
import borderBox0 from '../border/borderBox0/index'
import borderBox1 from '../border/borderBox1/index'
import borderBox2 from '../border/borderBox2/index'
import borderBox3 from '../border/borderBox3/index'
import borderBox4 from '../border/borderBox4/index'
import borderBox5 from '../border/borderBox5/index'
import borderBox6 from '../border/borderBox6/index'
import borderBox7 from '../border/borderBox7/index'
import borderBox8 from '../border/borderBox8/index'
import borderBox9 from '../border/borderBox9/index'
import borderBox10 from '../border/borderBox10/index'
import borderBox11 from '../border/borderBox11/index'
import borderBox12 from '../border/borderBox12/index'
import borderBox13 from '../border/borderBox13/index'
import borderBox14 from '../border/borderBox14/index'
import borderBox15 from '../border/borderBox15/index'
import borderBox16 from '../border/borderBox16/index'
import borderBox17 from '../border/borderBox17/index'
import borderBox18 from '../border/borderBox18/index'
import borderBox19 from '../border/borderBox19/index'
import borderBox20 from '../border/borderBox20/index'
import borderBox21 from '../border/borderBox21/index'
import borderBox22 from '../border/borderBox22/index'
import borderBox23 from '../border/borderBox23/index'
import borderBox24 from '../border/borderBox24/index'

import autoResize from '@/mixin/autoResize'

export default {
  name: 'dycarouselChart',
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
      ycarouselComp: 0,
      dataParam: { obj: {} },
      itemWidth: 100,
      ref: 'dycarouseltuElement',
      datas: [],
      interval: 5,
      columncount: 1,
      options: [],
      borderName: 'borderBoxNone',
      borderColor: []
    }
  },
  computed: {
    subpadding () {
      if (this.dataParam && this.dataParam.obj) {
        return this.dataParam.obj.subpadding
      } else {
        return '0px'
      }
    },
    style () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['justify-content'] = this.dataParam.obj.hdirect
        style['align-items'] = this.dataParam.obj.vdirect
        style['align-content'] = this.dataParam.obj.vdirect
      }
      return style
    },
    itemStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['width'] = 100 / this.columncount + '%'
        style['height'] = '100%'
        style['padding'] = this.dataParam.obj.paddingwidth + 'px'
      }
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.dycarouseltuElement) {
      this.$refs.dycarouseltuElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
    ec,
    borderBoxNone,
    borderBox0,
    borderBox1,
    borderBox2,
    borderBox3,
    borderBox4,
    borderBox5,
    borderBox6,
    borderBox7,
    borderBox8,
    borderBox9,
    borderBox10,
    borderBox11,
    borderBox12,
    borderBox13,
    borderBox14,
    borderBox15,
    borderBox16,
    borderBox17,
    borderBox18,
    borderBox19,
    borderBox20,
    borderBox21,
    borderBox22,
    borderBox23,
    borderBox24
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

  },
  methods: {
    interaction (item, event) {
      let label = item[this.dataParam.obj.labelName]
      let value = item[this.dataParam.obj.valueName]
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
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      this.calcData()
    },
    loadChart (dataParam) {
      this.dataParam = dataParam || {}
      this.calcData()
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    calcData () {
      let obj = this.dataParam.obj || {}
      let columncount = obj.columncount || 1
      if (isMob() || columncount < 1) {
        columncount = 1
      }
      this.columncount = columncount
      let result = []
      let srcdata = this.dataParam.data || []
      let index = 0
      let tmp = []
      for (let item of srcdata) {
        index++
        tmp.push(item)
        if (index >= columncount) {
          result.push(tmp)
          tmp = []
          index = 0
        }
      }
      if (tmp.length > 0) {
        result.push(tmp)
        tmp = null
      }
      this.datas = result
      this.interval = obj.scrollInterval
      this.borderName = obj.borderName
      this.borderColor = obj.borderColor
      this.fillOptions()
      this.initEc()
      this.ycarouselComp++
    },
    fillOptions () {
      let obj = this.dataParam.obj || {}
      let options = []
      let srcdata = this.dataParam.data || []
      let dataIndex = -1
      for (let data of srcdata) {
        dataIndex++
        let functionJs = obj.customOption || ''
        if (functionJs) {
          let func = null
          try {
            // eslint-disable-next-line no-new-func
            func = new Function('data', 'context', 'windowg', 'd3', '$', 'echarts', 'config', 'numberGolbalFormat', 'dataIndex', functionJs)
            let option = func(data, this, window.g, d3, $, echarts, obj, numberGolbalFormat, dataIndex)
            options.push(option)
          } catch (e) {
            // console.log(e)
            options.push({})
          }
        }
      }
      this.options = options
    },
    initEc () {
      let obj = this.dataParam.obj || {}
      let themeId = this.dataParam.theme || 'white'
      let json = obj.json
      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs['echart']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            for (let i = 0; i < ec.length; i++) {
              if (ec[i] && ec[i].loadChart) {
                let dp = {
                  option: this.options[i],
                  themeId: themeId,
                  mode: this.mode,
                  obj: this.dataParam.obj
                }
                ec[i].loadChart(dp)
                rightmenu(this, ec[i], json)
              }
            }
          }
        })
      }, 100)
    }
  }
}
</script>

<style lang="scss" scoped>
.ycarousel {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;

  .page {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    height: 100%;
    .page-item {
      width: 100%;
      height: 100%;
      overflow: hidden;
      .echarts {
        width: 100%;
        height: 100%;
      }
    }
  }
  ::v-deep .el-carousel {
    height: 100%;
  }
  ::v-deep .el-carousel__container {
    height: 100% !important;
  }
  ::v-deep .el-carousel__indicators {
    display: none !important;
  }
}
</style>

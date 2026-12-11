<template>
  <div class="layouts-chart"
       :ref="ref">
    <div class="layouts0"
         v-if="layout === 'layout0' && datas.length ===3">
      <div class="layouts0-0 run-widget dvi-widget"
           :style="itemStyle0(0)"
           :key="'layout3' + kk + 0">
        <chart-run-widget :dataJson="datas[0]"
                          mode="preview" />
      </div>
      <div class="layouts0-1"
           :style="itemStyle0(1)">
        <div class="layout run-widget dvi-widget"
             :style="itemStyle0Layout(0)"
             :key="'layout3' + kk + 1">
          <chart-run-widget :dataJson="datas[1]"
                            mode="preview" />
        </div>
        <div class="layout run-widget dvi-widget"
             :style="itemStyle0Layout(1)"
             :key="'layout3' + kk + 2">
          <chart-run-widget :dataJson="datas[2]"
                            mode="preview" />
        </div>
      </div>
    </div>

    <div class="layouts1"
         v-if="layout === 'layout1' && datas.length ===3">
      <div class="layouts1-0"
           :style="itemStyle1(0)">
        <div class="layout run-widget dvi-widget"
             :style="itemStyle1Layout(0)"
             :key="'layout3' + kk + 0">
          <chart-run-widget :dataJson="datas[0]"
                            mode="preview" />
        </div>
        <div class="layout run-widget dvi-widget"
             :style="itemStyle1Layout(1)"
             :key="'layout3' + kk +1">
          <chart-run-widget :dataJson="datas[1]"
                            mode="preview" />
        </div>
      </div>

      <div class="layouts1-1 run-widget dvi-widget"
           :style="itemStyle1(1)"
           :key="'layout3' + kk + 2">
        <chart-run-widget :dataJson="datas[2]"
                          mode="preview" />
      </div>

    </div>

    <div class="layouts2"
         v-if="layout === 'layout2' && datas.length ===3">

      <div class="layouts2-1"
           :style="itemStyle2(0)">
        <div class="layout run-widget dvi-widget"
             :style="itemStyle2Layout(0)"
             :key="'layout3' + kk + 0">
          <chart-run-widget :dataJson="datas[0]"
                            mode="preview" />
        </div>
        <div class="layout run-widget dvi-widget"
             :style="itemStyle2Layout(1)"
             :key="'layout3' + kk + 1">
          <chart-run-widget :dataJson="datas[1]"
                            mode="preview" />
        </div>
      </div>

      <div class="layouts2-1 run-widget dvi-widget"
           :style="itemStyle2(2)"
           :key="'layout3' + kk + 2">
        <chart-run-widget :dataJson="datas[2]"
                          mode="preview" />
      </div>
    </div>

    <div class="layouts3"
         v-if="layout === 'layout3' && datas.length ===3">

      <div class="layouts3-0 run-widget dvi-widget"
           :style="itemStyle3(0)"
           :key="'layout3' + kk + 0">
        <chart-run-widget :dataJson="datas[0]"
                          mode="preview" />
      </div>

      <div class="layouts3-1"
           :style="itemStyle3(1)">
        <div class="layout run-widget dvi-widget"
             :style="itemStyle3Layout(0)"
             :key="'layout3' + kk + 1">
          <chart-run-widget :dataJson="datas[1]"
                            mode="preview" />
        </div>
        <div class="layout run-widget dvi-widget"
             :style="itemStyle3Layout(1)"
             :key="'layout3' + kk + 3">
          <chart-run-widget :dataJson="datas[2]"
                            mode="preview" />
        </div>
      </div>

    </div>

    <div class="layouts4"
         v-if="layout === 'layout4' && datas.length ===3">

      <div class="layouts4-0 run-widget dvi-widget"
           :style="itemStyle4(0)">
        <chart-run-widget :dataJson="datas[0]"
                          mode="preview" />
      </div>

      <div class="layouts4-0 run-widget dvi-widget"
           :style="itemStyle4(1)">
        <chart-run-widget :dataJson="datas[1]"
                          mode="preview" />
      </div>

      <div class="layouts4-0 run-widget dvi-widget"
           :style="itemStyle4(2)">
        <chart-run-widget :dataJson="datas[2]"
                          mode="preview" />
      </div>

    </div>

    <div class="layouts5"
         v-if="layout === 'layout5' && datas.length ===3">

      <div class="layouts5-0 run-widget dvi-widget"
           :style="itemStyle5(0)">
        <chart-run-widget :dataJson="datas[0]"
                          mode="preview" />
      </div>

      <div class="layouts5-0 run-widget dvi-widget"
           :style="itemStyle5(1)">
        <chart-run-widget :dataJson="datas[1]"
                          mode="preview" />
      </div>

      <div class="layouts5-0 run-widget dvi-widget"
           :style="itemStyle5(2)">
        <chart-run-widget :dataJson="datas[2]"
                          mode="preview" />
      </div>

    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'

export default {
  name: 'layout3Chart',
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
      kk: new Date().getTime(),
      width: 0,
      height: 0,
      ref: 'layout3Chart',
      dataParam: {},
      defaultConfig: {
        layout: 'layout0'
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    layout () {
      let layout = 'layout0'
      const { mergedConfig } = this
      if (mergedConfig) {
        layout = mergedConfig.layout
      }
      return layout
    },
    itemStyle0 () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compWidth = mergedConfig.compWidth
          if (index === 0) {
            // 左边
            style['flex'] = '0 0 ' + compWidth
          } else {
            style['flex'] = '0 0 ' + 'calc(100% - ' + compWidth + ')'
          }
        }
        return style
      }
    },
    itemStyle0Layout () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compHeight = mergedConfig.compHeight
          if (index === 0) {
            // 上边
            style['height'] = compHeight
          } else {
            style['height'] = 'calc(100% - ' + compHeight + ')'
          }
        }
        return style
      }
    },
    itemStyle1 () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compHeight = mergedConfig.compHeight
          if (index === 0) {
            // 上边
            style['height'] = compHeight
          } else {
            style['height'] = 'calc(100% - ' + compHeight + ')'
          }
        }
        return style
      }
    },
    itemStyle1Layout () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compWidth = mergedConfig.compWidth
          if (index === 0) {
            // 左边
            style['flex'] = '0 0 ' + compWidth
          } else {
            style['flex'] = '0 0 ' + 'calc(100% - ' + compWidth + ')'
          }
        }
        return style
      }
    },
    itemStyle2 () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compWidth = mergedConfig.compWidth
          if (index === 0) {
            // 左边
            style['flex'] = '0 0 ' + compWidth
          } else {
            style['flex'] = '0 0 ' + 'calc(100% - ' + compWidth + ')'
          }
        }
        return style
      }
    },
    itemStyle2Layout () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compHeight = mergedConfig.compHeight
          if (index === 0) {
            // 上边
            style['height'] = compHeight
          } else {
            style['height'] = 'calc(100% - ' + compHeight + ')'
          }
        }
        return style
      }
    },
    itemStyle3 () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compHeight = mergedConfig.compHeight
          if (index === 0) {
            // 上边
            style['height'] = compHeight
          } else {
            style['height'] = 'calc(100% - ' + compHeight + ')'
          }
        }
        return style
      }
    },
    itemStyle3Layout () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compWidth = mergedConfig.compWidth
          if (index === 0) {
            // 左边
            style['flex'] = '0 0 ' + compWidth
          } else {
            style['flex'] = '0 0 ' + 'calc(100% - ' + compWidth + ')'
          }
        }
        return style
      }
    },
    itemStyle4 () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compWidth = mergedConfig.compWidth
          let compHeight = mergedConfig.compHeight
          if (index === 0) {
            // 上边
            style['height'] = compWidth
          } else if (index === 1) {
            // 中间
            style['height'] = compHeight
          } else {
            style['height'] = 'calc(100% - ' + (parseInt(compWidth) + parseInt(compHeight)) + '% )'
          }
        }
        return style
      }
    },
    itemStyle5 () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let compWidth = mergedConfig.compWidth
          let compHeight = mergedConfig.compHeight
          if (index === 0) {
            // 左边
            style['width'] = compWidth
          } else if (index === 1) {
            // 中间
            style['width'] = compHeight
          } else {
            style['width'] = 'calc(100% - ' + (parseInt(compWidth) + parseInt(compHeight)) + '% )'
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {
    ChartRunWidget
  },
  created () { },
  mounted () { },
  methods: {
    renderUI () {
      let result = null
      const { mergedConfig } = this
      let functionJs = mergedConfig.functionJs || ''
      if (functionJs) {
        let func = null
        try {
          // eslint-disable-next-line no-new-func
          func = new Function('self', functionJs)
          result = func(this)
        } catch (e) { }
      }
      if (!result) {
        result = [{ type: 'blank' }, { type: 'blank' }]
      }
      let newresult = []
      for (let item of result) {
        if (newresult.length < 3) {
          newresult.push(item)
        }
      }
      let index = newresult.length
      if (index < 3) {
        for (; index < 3; index++) {
          newresult.push({ type: 'blank' })
        }
      }

      for (let item of newresult) {
        if (this.dataParam && this.dataParam.srcparam) {
          let srcparam = item.srcparam || {}
          srcparam = deepMerge(srcparam, this.dataParam.srcparam || {})
          item.srcparam = srcparam
        }
        if (this.dataParam && this.dataParam.srcdata) {
          item.srcdata = this.dataParam.srcdata
        }
        if (this.dataParam && this.dataParam.themeId) {
          item.themeId = this.dataParam.themeId
        }
      }
      result = newresult
      return result
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      // const { mergedConfig, calcData } = this
      // if (!mergedConfig) return
      // calcData()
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
      this.datas = this.renderUI()
      // this.kk++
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
.layouts-chart {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  align-content: flex-start;
  justify-content: flex-start;
  z-index: 1;
  .layouts0 {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
    .layouts0-0 {
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
      position: relative;
      .layout {
        width: 100%;
        position: relative;
      }
    }
    .layouts0-1 {
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
      .layout {
        width: 100%;
        position: relative;
      }
    }
  }
  .layouts1 {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
    .layouts1-0 {
      width: 100%;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;

      .layout {
        height: 100%;
        position: relative;
      }
    }
    .layouts1-1 {
      width: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
      position: relative;
    }
  }
  .layouts2 {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
    .layouts2-1 {
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
      position: relative;
      .layout {
        width: 100%;
        position: relative;
      }
    }
    .layouts2-0 {
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
      .layout {
        width: 100%;
        position: relative;
      }
    }
  }
  .layouts3 {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
    .layouts3-0 {
      width: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
    }
    .layouts3-1 {
      width: 100%;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
      position: relative;
      .layout {
        height: 100%;
        position: relative;
      }
    }
  }
  .layouts4 {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
    .layouts4-0 {
      width: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
    }
  }
  .layouts5 {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: flex-start;
    position: relative;
    .layouts5-0 {
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: flex-start;
      justify-content: flex-start;
    }
  }
}
</style>

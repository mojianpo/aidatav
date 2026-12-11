<template>
  <div class="deviceproperty-chart" :ref="ref">
    <div class="deviceproperty" ref="devicepropertyDiv" :style="propstyle">

      <div v-for="(item, index) in datas" :key="index">
        <div v-if="!valueIsJsonArray(item)" class="content" :style="style(index)">
            <span class="name" :style="nameStyle" :title="item.nametitle" v-html="item.name" @click="interaction(0, item, index, $event)"></span>
            <span class="value" :style="valueStyle" :title="item.valuetitle" v-html="item.value" @click="interaction(1, item, index, $event)"></span>
        </div>

        <div v-else class="content" :style="jsonStyle(index)">
            <span class="name" :style="nameStyle" :title="item.nametitle" v-html="item.name" @click="interaction(0, item, index, $event)"></span>
            <span class="jsonvalue" :style="valueStyle"  @click="interaction(1, item, index, $event)">
                  <bes-table :data="jsonLst(item)" :maxHeight="200" :col-configs="jsonColConfigs(item)" :borderColor="borderColor" :width="jsonArrayWidth"></bes-table>
            </span>
        </div>

      </div>

    </div>

    <div class="upBar iconfont bes-icon-shouqi" :style="barStyle" @click="upBarClick" ref="upBarDiv"></div>
    <div class="downBar iconfont bes-leftnav-xiala" :style="barStyle" @click="downBarClick" ref="downBarDiv"></div>

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import BesTable from '@/views/editchart/data/BesTable.vue'

export default {
  name: 'devicePropertyChart',
  mixins: [autoResize],
  components: {
    BesTable
  },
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
      width: 0,
      height: 0,
      ref: 'devicepropertyChart',
      dataParam: {},
      defaultConfig: {
        datas: []
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    propstyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['justify-content'] = mergedConfig.vdirect
      }
      return style
    },
    jsonArrayWidth () {
      let width = this.width
      if (width <= 0) {
        width = 200
      }
      width = width * 0.6
      return width + 'px'
    },
    borderColor () {
      let color = '#ddd'
      const { mergedConfig } = this
      if (mergedConfig) {
        color = mergedConfig.linecolor
      }
      return color
    },
    style () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let h = mergedConfig.rowheight
          style['height'] = h + 'px'
          style['line-height'] = h + 'px'
          if (index % 2 === 0) {
            style['background-color'] = mergedConfig.oddBgColor
          } else {
            style['background-color'] = mergedConfig.evenBgColor
          }
        }

        return style
      }
    },
    jsonStyle () {
      return function (index) {
        let style = {}
        const { mergedConfig } = this
        if (mergedConfig) {
          let h = mergedConfig.rowheight
          style['min-height'] = h + 'px'
          style['line-height'] = h + 'px'
          if (index % 2 === 0) {
            style['background-color'] = mergedConfig.oddBgColor
          } else {
            style['background-color'] = mergedConfig.evenBgColor
          }
        }

        return style
      }
    },
    nameStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['color'] = mergedConfig.labelcolor
        style['font-size'] = mergedConfig.labelfontSize + 'px'
        style['border-right'] = '1px solid ' + mergedConfig.linecolor
        style['flex'] = ' 0 0 ' + mergedConfig.keyWidth + '%'
      }
      return style
    },
    barStyle (index) {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['color'] = mergedConfig.arrowcolor
        if (mergedConfig.keyWidth <= 15) {
          style['left'] = 'calc(' + mergedConfig.keyWidth + '%)'
        } else if (mergedConfig.keyWidth <= 22) {
          style['left'] = 'calc(' + mergedConfig.keyWidth + '% - 1px)'
        } else if (mergedConfig.keyWidth > 22) {
          let count = Math.ceil((mergedConfig.keyWidth - 22) / 5) + 1
          style['left'] = 'calc(' + mergedConfig.keyWidth + '% - ' + count + 'px)'
        }
      }
      if (index.$attrs.dataJson.title !== '') {
        style['padding-top'] = '10px'
      }
      return style
    },
    valueStyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['color'] = mergedConfig.valuecolor
        style['font-size'] = mergedConfig.valuefontSize + 'px'
        style['flex'] = ' 0 0 ' + (100 - mergedConfig.keyWidth) + '%'
      }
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
  created () {},
  mounted () {},
  methods: {
    jsonLst (item) {
      try {
        return JSON.parse(item.value)
      } catch (e) {
        return []
      }
    },
    jsonColConfigs (item) {
      let arr = []
      try {
        let datas = JSON.parse(item.value)
        if (datas && datas.length > 0) {
          for (let row of datas) {
            for (let name in row) {
              let index = arr.findIndex(e => {
                return e.label === name
              })

              if (index >= 0) {
                continue
              }
              let tem = {}
              tem.label = tem.prop = name
              arr.push(tem)
            }
          }
        }
      } catch (e) {
      }
      return arr
    },
    valueIsJsonArray (item) {
      if (item && item.value && typeof item.value === 'string') {
        let value = ('' + item.value).trim()
        if (value.startsWith('[') && value.endsWith(']') && value !== '[]') {
          return true
        }
      }
      return false
    },
    autoBar () {
      let dom = this.$refs.devicepropertyDiv
      let updom = this.$refs.upBarDiv
      let downdom = this.$refs.downBarDiv
      if (dom && updom && downdom) {
        let flag = dom.scrollHeight > dom.clientHeight
        if (!flag) {
          updom.style.display = 'none'
          downdom.style.display = 'none'
        } else {
          updom.style.display = ''
          downdom.style.display = ''
        }
      }
    },
    upBarClick () {
      let dom = this.$refs.devicepropertyDiv
      if (dom) {
        let st = dom.scrollTop
        st = st - 9
        if (st < 0) {
          st = 0
        }
        dom.scrollTop = st
      }
    },
    downBarClick () {
      let dom = this.$refs.devicepropertyDiv
      if (dom) {
        let st = dom.scrollTop
        st = st + 9
        if (st > dom.scrollHeight) {
          st = dom.scrollHeight
        }
        dom.scrollTop = st
      }
    },
    interaction (labelpos, item, index, event) {
      let label = this.mergedConfig.dimFields[labelpos]
      let value = item.name
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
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
      setTimeout(() => {
        this.autoBar()
      }, 500)
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(deepClone(defaultConfig, true), dataParam.config || {})
      this.datas = this.mergedConfig.datas || []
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
.deviceproperty-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
  .deviceproperty {
    position: relative;
    display: flex;
    overflow-y: auto;
    overflow-x: hidden;
    flex-direction: column;
    flex-wrap: nowrap;
    width: 100%;
    height: calc(100% - 10px);
    margin-top: 5px;
    margin-bottom: 5px;
    .content {
      width: 100%;
      display: flex;
      flex-direction: row;
      align-content: flex-start;
      cursor: pointer;
      .name {
        align-items: center;
        overflow: hidden;
        text-align: right;
        padding-right: 20px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        align-items: center;
        overflow: hidden;
        text-align: left;
        padding-left: 20px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .jsonvalue{
        align-items: center;
        overflow: hidden;
        text-align: left;
        display: block;
        margin-left: 20px;
        margin-bottom: 20px;
        ::v-deep .bestable thead {
         background: transparent;
        }
      }
    }
  }
  .deviceproperty::-webkit-scrollbar{
    display: none;
  }

  .upBar{
    font-size: 14px;
    cursor: pointer;
    position: absolute;
    top: 30px;
    width: 100%;
  }
  .downBar{
    font-size: 14px;
    cursor: pointer;
    position: absolute;
    bottom: 30px;
    width: 100%;
  }

}
</style>

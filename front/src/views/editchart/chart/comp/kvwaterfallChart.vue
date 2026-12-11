<template>
  <div class="root"
       ref="datashuxingtuElement">
    <eno-auto-scroll :isStart="isStart"
                     ref="autoScroll"
                     style="height: 100%;">
      <ul class="datashuxing-chart"
          ref="datashuxing"
          :style="ulStyle"
          :key="componentkey">
        <li class="note"
            v-for="(item,index) in dataParam.data"
            :key="index"
            :style="listyle(item)">
          <div class="item"
               :style="itemstyle(item)">
            <div class="top"
                 :style="leftstyle">
              <div class="label">
                <div :style="labelstyle(item,index)"
                     class="amitor"
                     @click="interaction(item,$event)"
                     :title="getLabel(item)">{{getLabel(item)}}</div>
                <div style="height:5px"></div>
                <div :style="valuestyle(item,index)">{{getValue(item) }}<i :style="unitstyle(item,index)">{{getUnit(item)}}</i></div>
              </div>
            </div>
            <div class="bottom">
              <ec ref="ec"
                  @rightmenuevent="rightMenu"
                  :itemdata="item" />
            </div>
          </div>
        </li>
      </ul>
    </eno-auto-scroll>
  </div>
</template>

<script>
import { numberGolbalFormat, isMob } from '@/utils/index.js'
import EnoAutoScroll from '@/components/AutoScroll/index.vue'
import tu from '@/assets/images/kvwaterfallborder.png'
import ec from '@/components/Echarts/index'
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'KvwaterfallChart',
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
      componentkey: 0,
      $sc: null,
      dataParam: {},
      itemWidth: 100,
      rowheight: 100,
      ref: 'datashuxingtuElement',
      defaultConfig: {
        options: [],
        columncount: 3,
        color: '#4B6EEF'
      },
      isStart: true,
      mergedConfig: null
    }
  },
  computed: {
    ulStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['justify-content'] = this.dataParam.obj.hdirect
        style['align-items'] = this.dataParam.obj.vdirect
        style['height'] = '100%'
      }
      return style
    },
    leftstyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['flex'] = '0 0 22%'
      }
      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        style['width'] = this.itemWidth + '%'
        style['height'] = this.rowheight + 'px'
        if (this.dataParam && this.dataParam.obj) {
          style['justify-content'] = this.dataParam.obj.hdirect
          style['align-content'] = this.dataParam.obj.vdirect
        }
        return style
      }
    },
    itemstyle () {
      return function (item) {
        let style = {}
        let bc = ''
        let shineAble = false
        if (this.dataParam && this.dataParam.obj) {
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulaset = []
          if (this.dataParam.obj.formulaset) {
            try {
              formulaset = JSON.parse(this.dataParam.obj.formulaset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of formulaset) {
            let color = f.color
            let sa = f.shineAble
            let js = f.value || ''
            if (js.indexOf('return ') === -1) {
              js = 'return ' + js
            }
            let func = null
            try {
              // eslint-disable-next-line no-new-func
              func = new Function('name', 'value', js)
              let v = func(name, value)
              if (v) {
                bc = color
                shineAble = sa
              }
            } catch (e) {
              // console.log(e)
            }
          }
        }
        if (JSON.stringify(item) !== '{}') {
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
          if (bc) {
            style['color'] = bc
          }
        }
        if (this.dataParam.themeId === 'white') {
          style.border = '1px solid rgba(0,0,0,0.08)'
          style.borderRadius = '4px'
        } else {
          style['border-image'] = 'url(' + tu + ') 1 fill'
        }

        return style
      }
    },
    iconStyle () {
      return function (item) {
        let style = {}
        let icon = item.icon
        if (icon) {
          style['background-image'] = 'url(' + icon + ')'
          style['height'] = '100%'
        }
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let labelfontSize = this.dataParam.obj.labelfontSize || 12
          let labelcolor =
            this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulaset = []
          if (this.dataParam.obj.formulaset) {
            try {
              formulaset = JSON.parse(this.dataParam.obj.formulaset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of formulaset) {
            let color = f.color
            let js = f.value || ''
            if (js.indexOf('return ') === -1) {
              js = 'return ' + js
            }
            let func = null
            try {
              // eslint-disable-next-line no-new-func
              func = new Function('name', 'value', js)
              let v = func(name, value)
              if (v) {
                labelcolor = color
              }
            } catch (e) {
              // console.log(e)
            }
          }
          style['font-size'] = labelfontSize + 'px'
          // style['line-height'] = labelfontSize * 1.5 + 'px'
          style['color'] = labelcolor
        }

        style['text-align'] = 'left'
        style['width'] = '100%'

        return style
      }
    },
    unitstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let unitfontSize = this.dataParam.obj.unitfontSize || 12
          let unitcolor = this.dataParam.obj.unitcolor || '#ff0000'
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulaset = []
          if (this.dataParam.obj.formulaset) {
            try {
              formulaset = JSON.parse(this.dataParam.obj.formulaset)
            } catch (e) {
              console.log(e)
            }
          }

          for (let f of formulaset) {
            let color = f.color
            let js = f.value || ''
            if (js.indexOf('return ') === -1) {
              js = 'return ' + js
            }
            let func = null
            try {
              // eslint-disable-next-line no-new-func
              func = new Function('name', 'value', js)
              let v = func(name, value)
              if (v) {
                unitcolor = color
              }
            } catch (e) {
              console.log(e)
            }
          }
          style['color'] = unitcolor
          style['font-size'] = unitfontSize + 'px'
        }
        return style
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let valuefontSize = this.dataParam.obj.valuefontSize || 12
          let valueColor = this.dataParam.obj.valuecolor || '#ff0000'
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulaset = []
          if (this.dataParam.obj.formulaset) {
            try {
              formulaset = JSON.parse(this.dataParam.obj.formulaset)
            } catch (e) {
              console.log(e)
            }
          }

          for (let f of formulaset) {
            let color = f.color
            let js = f.value || ''
            if (js.indexOf('return ') === -1) {
              js = 'return ' + js
            }
            let func = null
            try {
              // eslint-disable-next-line no-new-func
              func = new Function('name', 'value', js)
              let v = func(name, value)
              if (v) {
                valueColor = color
              }
            } catch (e) {
              console.log(e)
            }
          }
          style['color'] = valueColor
          style['font-size'] = valuefontSize + 'px'
        }

        style['text-align'] = 'center'
        style['width'] = '40%'

        return style
      }
    },
    substyle () {
      return function (item) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let subitems = item[this.dataParam.obj.datafield] || []
          let v = 100

          if (subitems && subitems.length > 0) {
            v = 100 / subitems.length
          }
          style['width'] = v + '%'
        }
        return style
      }
    },
    sublabelstyle () {
      return function (subitem) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let datafontSize = this.dataParam.obj.datafontSize
          let dataupcolor = this.dataParam.obj.dataupcolor
          style['color'] = dataupcolor
          style['font-size'] = datafontSize + 'px'
        }
        return style
      }
    },
    subvaluestyle () {
      return function (subitem) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let datafontSize = this.dataParam.obj.datafontSize
          let datadowncolor = this.dataParam.obj.datadowncolor
          style['color'] = datadowncolor
          style['font-size'] = datafontSize + 'px'
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.datashuxingtuElement) {
      this.$refs.datashuxingtuElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {
    dataParam: {
      handler: function (newObj, oldObj) {
        // if (newObj.obj && oldObj.obj) {
        // if (newObj.obj !== oldObj.obj) {
        this.$nextTick(() => {
          if (this.dataParam.obj) {
            if (this.dataParam.obj.autoScroll) {
              this.isStart = true
              this.$refs.autoScroll.startScroll()
            } else {
              this.isStart = false
              this.$refs.autoScroll.stopScroll()
              this.$refs.autoScroll.$_removeMouseListener()
            }
          }
        })

        // }
        // }
      },
      deep: true,
      immediate: true
    }
  },
  components: { ec, EnoAutoScroll },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {},
  methods: {
    interaction (item, event) {
      let label = item[this.dataParam.obj.labelName]
      let value = item[this.dataParam.obj.valueName]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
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
    calcItemWidth () {
      let columncount = 3
      let rowheight = 100
      if (this.dataParam && this.dataParam.obj) {
        columncount = this.dataParam.obj.columncount
        rowheight = this.dataParam.obj.rowheight + 20 || 100
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (columncount > 0) {
        this.itemWidth = 100 / columncount
      }

      this.rowheight = rowheight
    },
    getLabel (item) {
      let name = this.dataParam.obj.labelName
      return item[name] || ''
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
    getUnit (item) {
      let unit = this.dataParam.obj.unit || ''
      if (this.dataParam.obj.unitfield) {
        let tmp = item[this.dataParam.obj.unitfield]
        if (tmp) {
          unit = tmp
        }
      }

      return unit
    },
    getSublabel (subitem) {
      return subitem['name'] || ''
    },
    getSubvalue (subitem) {
      return subitem['value'] || ''
    },
    getSubunit (subitem) {
      return subitem['unit'] || ''
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      this.loadChart(this.dataParam)
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcItemWidth()
      this.componentkey++
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.options = this.mergedConfig.options
      let themeId = dataParam.themeId || 'white'
      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs['ec']
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            for (let i = 0; i < ec.length; i++) {
              if (ec[i] && ec[i].loadChart) {
                ec[i].loadChart({
                  option: this.options[i],
                  themeId: themeId,
                  mode: this.mode,
                  type: dataParam.type,
                  x: this.x,
                  y: this.y
                })
              }
            }
          }
        })
      }, 10)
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
.root {
  width: 100%;
  height: 100%;
  position: relative;
}
.datashuxing-chart {
  position: relative;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .note {
    padding: 10px;
    list-style: none;
    .item {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-direction: column;
      cursor: pointer;
      .top {
        height: 100%;
        min-width: 100px;
        overflow: hidden;
        text-align: left;
        padding-top: 5px;
        padding-bottom: 5px;
        padding-right: 10px;
        padding-left: 20px;
        .label {
          margin: 0;
          align-self: center;
          text-align: left;
          white-space: nowrap;
          overflow: hidden;
          display: flex;
          align-items: center;
          flex-direction: row;
          justify-content: center;
          height: 100%;
          width: 100%;
          .amitor {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            line-height: 1.5;
          }
        }
      }
      .bottom {
        flex: 1;
        padding-top: 5px;
        padding-bottom: 5px;
        padding-right: 10px;
        padding-left: 10px;
        height: 100%;
        overflow: hidden;
        text-align: left;
        display: flex;
        align-items: center;
        flex-direction: row;
        justify-content: flex-start;
        flex-direction: row;
        .label {
          margin: 0;
          align-self: center;
          text-align: left;
          white-space: nowrap;
          overflow: hidden;
          display: flex;
          align-items: center;
          flex-direction: column;
          justify-content: center;
          height: 100%;
          width: 100%;
        }
      }
    }
  }
}
.datashuxing-chart::-webkit-scrollbar {
  display: none;
}
</style>

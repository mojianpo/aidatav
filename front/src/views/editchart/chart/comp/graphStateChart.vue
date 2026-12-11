<template>
  <div class="graphstate-chart"
       ref="graphstateElement"
       :style="rootStyle"
       >
      <div class="note"  v-for="(item,index) in dataParam.data"
          :key="index"
          :style="listyle(item)">

                  <div class="item" :style="itemstyle(item)"  @click="interaction(item,$event)">
                         <div class="left" :style="leftstyle">
                         </div>
                          <div class="right">
                               <div class="label">
                                <div :style="labelstyle(item,index)">{{getLabel(item)}}</div>
                                <div :style="valuestyle(item,index)">{{getValue(item) }}<i :style="unitstyle(item,index)">{{getUnit(item)}}</i></div>
                              </div>
                          </div>
                  </div>
           </div>
  </div>
</template>

<script>
import { numberGolbalFormat, isMob } from '@/utils/index.js'
import tu from '@/assets/images/state/tu.svg'
import tu0 from '@/assets/images/state/tu_0.svg'
import tu1 from '@/assets/images/state/tu_1.svg'
import tu2 from '@/assets/images/state/tu_2.svg'
import tu3 from '@/assets/images/state/tu_3.svg'
import tu4 from '@/assets/images/state/tu_4.svg'
import tu5 from '@/assets/images/state/tu_5.svg'

export default {
  name: 'graphStateChart',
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
      dataParam: {},
      itemWidth: 100,
      rowheight: 100,
      ref: 'graphstateElement'
    }
  },
  computed: {

    rootStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['justify-content'] = this.dataParam.obj.hdirect
        style['align-items'] = this.dataParam.obj.vdirect
      }
      return style
    },
    leftstyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['flex'] = '0 0 ' + this.dataParam.obj.leftwidth + '%'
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

        let bi = ''
        let bc = ''
        let shineAble = false
        if (this.dataParam && this.dataParam.obj) {
          let name = item[this.dataParam.obj.labelName]
          let value = item[this.dataParam.obj.valueName]
          let tustateset = []
          if (this.dataParam.obj.tustateset) {
            try {
              tustateset = JSON.parse(this.dataParam.obj.tustateset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of tustateset) {
            let borderimage = f.bgimage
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
                bi = borderimage
                bc = color
                shineAble = sa
              }
            } catch (e) { console.log(e) }
          }
        }
        if (bi === '0') {
          style['border-image'] = 'url(' + tu0 + ') 1 fill'
        } else if (bi === '1') {
          style['border-image'] = 'url(' + tu1 + ') 1 fill'
        } else if (bi === '2') {
          style['border-image'] = 'url(' + tu2 + ') 1 fill'
        } else if (bi === '3') {
          style['border-image'] = 'url(' + tu3 + ') 1 fill'
        } else if (bi === '4') {
          style['border-image'] = 'url(' + tu4 + ') 1 fill'
        } else if (bi === '5') {
          style['border-image'] = 'url(' + tu5 + ') 1 fill'
        } else {
          style['border-image'] = 'url(' + tu + ') 1 fill'
        }
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        if (bc) {
          style['color'] = bc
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
          let labelcolor = this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'
          let name = item[this.dataParam.obj.labelName]
          let value = item[this.dataParam.obj.valueName]
          let tustateset = []
          if (this.dataParam.obj.tustateset) {
            try {
              tustateset = JSON.parse(this.dataParam.obj.tustateset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of tustateset) {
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
            } catch (e) { console.log(e) }
          }
          style['font-size'] = labelfontSize + 'px'
          // style['line-height'] = labelfontSize * 1.5 + 'px'
          style['color'] = labelcolor
        }

        style['text-align'] = 'center'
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
          let name = item[this.dataParam.obj.labelName]
          let value = item[this.dataParam.obj.valueName]
          let tustateset = []
          if (this.dataParam.obj.tustateset) {
            try {
              tustateset = JSON.parse(this.dataParam.obj.tustateset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of tustateset) {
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
            } catch (e) { console.log(e) }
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
          let name = item[this.dataParam.obj.labelName]
          let value = item[this.dataParam.obj.valueName]
          let tustateset = []
          if (this.dataParam.obj.tustateset) {
            try {
              tustateset = JSON.parse(this.dataParam.obj.tustateset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of tustateset) {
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
            } catch (e) { console.log(e) }
          }
          style['color'] = valueColor
          style['font-size'] = valuefontSize + 'px'
        }

        style['text-align'] = 'center'
        style['width'] = '100%'

        return style
      }
    }

  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.graphstateElement) {
      this.$refs.graphstateElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

  },
  methods: {
    interaction (item, event) {
      let label = this.dataParam.obj.labelName
      let value = item[this.dataParam.obj.labelName]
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
    mouseleave () {
      this.tooltip.style('opacity', 0)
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
      this.dataParam = dataParam
      this.calcItemWidth()
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(this.$refs.commonElement, this.mode, dataParam.themeId)
        }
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
.graphstate-chart {
  position: relative;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .note{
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
        flex-direction: row;
        cursor: pointer;
        .left{

        }
         .right{
          flex: 1;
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
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            height: 100%;
            width: 100%;
            div{
              flex: 1;
            }
          }

        }

    }
  }
}
.graphstate-chart::-webkit-scrollbar {
  display: none;
}
</style>

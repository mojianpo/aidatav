<template>
  <div class="root"
      ref="datashuxingtuElement"
      >
      <div :style="rootStyle" ref="datashuxingtuRoot">
      <ul class="datashuxing-chart" ref="datashuxing" :style="ulStyle">
        <li class="note" v-for="(item,index) in dataParam.data"
          :key="index"
          :style="listyle(item)"
          :data-key="JSON.stringify(item)"
          :data-name="item.name">
            <div class="item" :style="itemstyle(item)"  @click="interaction(item,$event)">
              <div class="left" :style="leftstyle">
                <div class="label">
                  <marquee v-if="getLabel(item).length>=5" :style="labelstyle(item,index)" class="amitor" :title="getLabel(item)">{{getLabel(item)}}</marquee>
                  <div v-else :style="labelstyle(item,index)" class="amitor" :title="getLabel(item)">{{getLabel(item)}}</div>
                  <div style="height:5px"></div>
                  <div :style="valuestyle(item,index)">{{getValue(item) }}<i :style="unitstyle(item,index)">{{getUnit(item)}}</i></div>
                </div>
              </div>
              <div class="right">
                    <div class="label" v-for="(subitem,subindex) in item[dataParam.obj.datafield]" :key="subitem.toString() + subindex" :style="substyle(item)">
                      <div :style="sublabelstyle(subitem,subindex)">{{getSublabel(subitem)}}</div>
                      <div style="height:10px"></div>
                      <div :style="subvaluestyle(subitem,subindex)">{{getSubvalue(subitem) }}{{getSubunit(subitem)}}</div>
                    </div>
              </div>
            </div>
        </li>
      </ul>
  </div>
  </div>
</template>

<script>
import { numberGolbalFormat, isMob } from '@/utils/index.js'
import * as seamscroll from 'seamscroll'
import tu from '@/assets/images/state/yy.svg'
import tu0 from '@/assets/images/state/yy_0.svg'
import tu1 from '@/assets/images/state/yy_1.svg'
import tu2 from '@/assets/images/state/yy_2.svg'
import tu3 from '@/assets/images/state/yy_3.svg'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'shuxingChart',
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
      ref: 'datashuxingtuElement'
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj && this.dataParam.obj.scrool) {
        style['height'] = '95%'
        style['top'] = '7.5%'
        style['overflow'] = 'hidden'
      } else {
        style['height'] = '100%'
      }
      return style
    },
    ulStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['justify-content'] = this.dataParam.obj.hdirect
        style['align-items'] = this.dataParam.obj.vdirect
        if (!this.dataParam.obj.scrool) {
          style['height'] = '100%'
        }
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
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulabgset = []
          if (this.dataParam.obj.formulabgset) {
            try {
              formulabgset = JSON.parse(this.dataParam.obj.formulabgset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of formulabgset) {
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
        if (JSON.stringify(item) !== '{}') {
          if (bi === '0') {
            style['border-image'] = 'url(' + tu0 + ') 1 fill'
          } else if (bi === '1') {
            style['border-image'] = 'url(' + tu1 + ') 1 fill'
          } else if (bi === '2') {
            style['border-image'] = 'url(' + tu2 + ') 1 fill'
          } else if (bi === '3') {
            style['border-image'] = 'url(' + tu3 + ') 1 fill'
          } else {
            style['border-image'] = 'url(' + tu + ') 1 fill'
          }
          if (item.name !== '其他' && item.details && item.details.find(e => e.value)) {
            style['cursor'] = 'pointer'
          }
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
          if (bc) {
            style['color'] = bc
          }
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
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulabgset = []
          if (this.dataParam.obj.formulabgset) {
            try {
              formulabgset = JSON.parse(this.dataParam.obj.formulabgset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of formulabgset) {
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
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulabgset = []
          if (this.dataParam.obj.formulabgset) {
            try {
              formulabgset = JSON.parse(this.dataParam.obj.formulabgset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of formulabgset) {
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
          let value = item[this.dataParam.obj.valueName]
          let name = item[this.dataParam.obj.labelName]
          let formulabgset = []
          if (this.dataParam.obj.formulabgset) {
            try {
              formulabgset = JSON.parse(this.dataParam.obj.formulabgset)
            } catch (e) {
              // console.log(e)
            }
          }

          for (let f of formulabgset) {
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
    this.clearScroll()
    this.dataParam = {}
    if (this.$refs.datashuxingtuElement) {
      this.$refs.datashuxingtuElement.innerHTML = ''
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
    this.$el.addEventListener('click', (val) => {
      const data = val.path
      const item = JSON.parse(data.find(e => e.className === 'note' && e.localName === 'li').dataset.key)
      if (item.name !== '其他' && item.details.find(e => e.value)) {
        this.interaction(item, val)
      }
    })
  },
  methods: {
    clearScroll () {
      if (this.$sc && this.$sc._cancle) {
        this.$sc._cancle()
        window.cancelAnimationFrame(this.$sc.reqFrame || '')
        this.$sc = null
      }
    },
    scroolCard () {
      this.clearScroll()
      let step = 0.2
      let dom = this.$refs.datashuxing
      let dheight = this.$refs.datashuxingtuRoot.clientHeight
      let childdom = dom.getElementsByClassName('note')
      let cango = false
      for (let i = 0; i < childdom.length; i++) {
        let t = childdom[i].offsetTop
        if (t + childdom[i].clientHeight > dheight) {
          cango = true
        }
      }
      if (cango) {
        this.$sc = seamscroll.init({
          dom: dom,
          step: step
        })
      }
    },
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
      if (subitem['value'] === 0) {
        return subitem['value']
      } else {
        return subitem['value'] || ''
      }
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
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcItemWidth()
      this.componentkey++
      setTimeout(() => {
        if (this.dataParam && this.dataParam.obj && this.dataParam.obj.scrool) {
          this.scroolCard()
        } else {
          this.clearScroll()
        }
      }, 200)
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
        .left{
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
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
            height: 100%;
            width: 100%;
          }
        }
         .right{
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

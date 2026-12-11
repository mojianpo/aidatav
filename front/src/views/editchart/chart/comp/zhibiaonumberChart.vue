<template>
  <div class="zhibiaonumber-chart"
       :ref="ref" >
    <ul class="zhibiaonumber-ul">
      <li class="li"
          v-for="(item,index) in dataParam.data"
          :key="index"
          :style="listyle(item)">
        <div class="item"
             :style="itemstyle"  @click="interaction(item,index,$event)">
          <div class="label" :style="labelstyle(item,index)">
            <span class="status" v-if="quanEnable(item,index)">
                <div class="bigquan" :style="quanStyle(item,index)"></div>
                <div class="smallquan" :style="quanStyle(item,index)"></div>
            </span>
            {{getLabel(item,index)}}
          </div>
          <div class="value" :style="valuestyle(item,index)">
            <digital-flop :themeId="dataParam.themeId"
                          :fontSize="dataParam.obj.valuefontSize"
                          :color="valuecolor(item,index)"
                          :weimincount="dataParam.obj.weimincount"
                          :value="getValue(item,index)"
                          :ledAble="dataParam.obj.ledAble"
                          :height="dataParam.obj.rowheight/ 2">
            </digital-flop>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
/*eslint-disable*/
import { formatBg, numberGolbalFormat, urlImageToBase64 } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import { deepMerge, deepClone } from '@/utils/index'

export default {
  name: 'zhibiaonumberChart',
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
      defaultConfig: {

      },
      dataParam: {},
      ref: 'zhibiaonumberElement'
    }
  },
  computed: {
    quanStyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj && this.dataParam.obj.statusQuanColorJs) {
          let name = this.dataParam.obj.labelNames[index]
          let value = item
          let js = this.dataParam.obj.statusQuanColorJs
          if (js.indexOf('return ') === -1) {
            js = 'return ' + js
          }
          let func = null
          try {
          // eslint-disable-next-line no-new-func
            func = new Function('name', 'value', 'index', js)
            let v = func(name, value, index)
            if (v) {
              style['background-color'] = v
            }
          } catch (e) { 
            // console.log(e) 
          }
        }
        return style
      }
    },
    itemstyle () {
      let style = {}
      if (this.dataParam.obj.kvdirect === 'zy') {
        style['flex-direction'] = 'row'
      } else {
        style['flex-direction'] = 'column'
      }

      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        let cc = this.dataParam.obj.columncount || 3
        let h = this.dataParam.obj.rowheight || 100
        style['width'] = 100 / cc + '%'
        style['height'] = h + 'px'
        style['display'] = 'flex'

        let bgicon = ''
        if (this.dataParam.obj) {
          bgicon = this.dataParam.obj.bgicon || ''
        }

        if (bgicon) {
          bgicon = formatBg(bgicon)
          if (bgicon.startsWith('linear')) {
            style['background-image'] = bgicon
          } else {
            if (bgicon.indexOf('http:') === 0) {
              bgicon = urlImageToBase64(bgicon)
            }
            style['border'] = '1px solid transparent'
            style['border-image'] = 'url(' + bgicon + ') 1 fill'
          }
        }

        style['cursor'] = this.clickable ? 'pointer' : 'auto'
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        let labelfontSize = this.dataParam.obj.labelfontSize || 12
        let labelcolor = this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'
        style['font-size'] = labelfontSize + 'px'
        style['line-height'] = labelfontSize * 1.5 + 'px'
        style['color'] = labelcolor
        if (this.dataParam.obj.kvdirect === 'zy') {
          style['text-align'] = 'right'
          style['width'] = this.dataParam.obj.labelprecent + '%'
        } else {
          style['text-align'] = 'center'
          style['width'] = '100%'
        }

        return style
      }
    },
    valuecolor () {
      return function (item, index) {
        let color = this.dataParam.obj.valuecolor || '#ff0000'

        return color
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        let valuefontSize = this.dataParam.obj.valuefontSize || 12
        let labelcolor = this.dataParam.obj.valuecolor || '#666'
        style['font-size'] = valuefontSize + 'px'
        if (this.dataParam.obj.ledAble) {
        } else {
          style['line-height'] = valuefontSize * 1.5 + 'px'
        }
        style['color'] = labelcolor
        let valuePadding = this.dataParam.obj.valuePadding || 12
        style['letter-spacing'] = valuePadding + 'px'
        if (this.dataParam.obj.kvdirect === 'zy') {
          style['text-align'] = 'left'
          style['width'] = 100 - this.dataParam.obj.labelprecent + '%'
        } else {
          style['text-align'] = 'center'
          style['width'] = '100%'
        }

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.zhibiaonumberElement) {
      this.$refs.zhibiaonumberElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
    DigitalFlop
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

  },
  methods: {
    quanEnable (item, index) {
      let name = this.dataParam.obj.labelNames[index]
      let value = item
      let result = false
      let js = this.dataParam.obj.statusQuanEnableJs
      if (js) {
        if (js.indexOf('return ') === -1) {
          js = 'return ' + js
        }
        let func = null
        try {
        // eslint-disable-next-line no-new-func
          func = new Function('name', 'value', 'index', js)
          let v = func(name, value, index, item)
          if (v) {
            result = true
          }
        } catch (e) {}
      }
      return result
    },
    interaction (item, index, event) {
      let label = this.dataParam.obj.labelNames[index]
      let value = item
      let data = { label: value, srcdata: this.dataParam.srcdata }
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, data)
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
    getLabel (item, index) {
      return this.dataParam.obj.labelNames[index]
    },
    getValue (item, index) {
      let v = item
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v,null,this.dataParam.obj.lang)
      }
      let unit = this.dataParam.obj.unit || ''
      if (unit && unit.indexOf(',') >= 0) {
        let arr = unit.split(',')
        if (arr.length > index) {
          unit = arr[index]
        }
      }
      return v + unit
    },
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        let { defaultConfig } = this
        this.mergedConfig = deepMerge(
          deepClone(defaultConfig, true),
          this.dataParam.obj || {}
        )
        if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
          this.clickable = true
        }
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.zhibiaonumber-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: auto;
  z-index: 1;
}
.zhibiaonumber-ul {
  width: 100%;
  height: 100%;

  .li {
    float: left;
    padding: 5px;
    list-style: none;
    .item {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: stretch;
      justify-content: center;
      .label {
        margin: 0;
        padding: 5px;
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
         .status{
            margin-right: 5px;
            position: relative;
            width: 18px;
            height: 18px;
            display: inline-flex;
            flex-direction: column;
            flex-wrap: nowrap;
            justify-content:center;
             align-items: center;
             vertical-align: middle;
            .bigquan{
              border-radius: 50%;
              position: absolute;
              width: 100%;
              height: 100%;
              opacity: 0.3;
            }
            .smallquan{
              border-radius: 50%;
              position: absolute;
              width: 100%;
              height: 100%;
              transform: scale(0.5);
            }
          }
      }
      .value {
        margin: 0;
        padding: 5px;
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }
}
</style>

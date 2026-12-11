<template>
  <div class="btnpopwindowfilter-chart" >
    <div ref="tablehide" :style="`visibility: hidden;position: fixed;display: flex;flex-direction: column;align-items: center;width: 100%;background-image: linear-gradient(90deg, #141f3c 0%, #263c5d 100%);border-style: solid;border-width: 1px;border-image-source: linear-gradient(0deg, #93a5cf 0%, #bac8e0 100%);border-image-slice: 1;${tablestyle}`">
        <div class="hidescroll" style="width: 85%;height: 100%;overflow-y: scroll; overflow-x: hidden;">
        <div style="height: 5%;"></div>
        <table style="width: 100%;height: 95%;color: #97c6ff;" rules="rows">
           <thead style="font-size: 16px;">
               <tr style="height: 36px;line-height: 36px;">
                   <th style="text-align: left;">
                       <input type="checkbox" class="checkall" ref="checkall" @click="checkall" /><span>全选</span>
                   </th>
                   <th></th>
                   <th></th>
               </tr>
           </thead>
           <tbody class="tb" ref="tb" >
               <tr v-for="(item,i) in tableData" :key="item" @click="checkone(i)" ref="tablerow" class="singlerow" style="cursor: pointer;border-top: 1px solid #7ba4d8;height: 36px;line-height: 36px;">
                 <td style="text-align: left;">
                   <input type="checkbox" ref="singleitem"  @click="checkone(i)"/>
                 </td>
                   <td style="font-size: 14px;" :rowid="item.id">{{item.name}}</td>
                   <td style="font-size: 16px;">{{item.value}}</td>
               </tr>
            </tbody>
        </table>
        </div>
        <div style="width: 100%;height: 36px;position: relative;cursor: pointer;transition: height .25s;" class="tabledown" @click="hidebar"></div>
    </div>
    <div class="btnpopwindowfilter"  :ref="ref"  @mouseover="mouseOver()"  @mouseout="mouseOut()">
       <ul class="ulTab" ref="tabWrapper" :style="style">
                <li
                v-for="(item,index) in datas"
                :key="index"
                :style="normalStyle(item,index)" ref="tabitem" :title="item.name" @click="interaction(item,index,$event)" >
                  <div class="tab_text" :title="item.name">
                    {{item.name}}
                  </div>
                </li>
       </ul>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import bus from '@/utils/bus.js'
// import BScroll from 'better-scroll'

export default {
  name: 'btnpopwindowfilterChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  // eaf3884376894cef9241121cecbff47b
  data () {
    return {
      tableData: [{ name: '', value: '' }, { name: '', value: '' }, { name: '', value: '' }],
      filtervalue: [],
      mouseInAble: false,
      width: 0,
      height: 0,
      ref: 'btnpopwindowfilterChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        fontSize: 12,
        borderRadius: 5
      },
      mergedConfig: null,
      datas: [],
      activeIndex: -1,
      $timer: null
    }
  },
  computed: {
    tablestyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style = mergedConfig.tablestyle
      }
      return style
    },
    style () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        // let h = mergedConfig.rowheight
        let w = mergedConfig.width
        let leftTransSize = mergedConfig.leftTransSize
        let len = 0
        if (this.datas) {
          len = this.datas.length
        }
        let ww = w * len + leftTransSize * len
        if (ww <= 0) {
          ww = w
        }
        // style['width'] = ww + 'px'
        // style['height'] = h + 'px'
      }
      return style
    },

    normalStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let fontSize = mergedConfig.fontSize
        let color = mergedConfig.color
        let borderRadius = mergedConfig.borderRadius
        let bgColor = mergedConfig.bgColor
        let bgImage = mergedConfig.bgImage
        // let h = mergedConfig.rowheight
        if (index === this.activeIndex) {
          color = mergedConfig.activeColor
          bgColor = mergedConfig.bgActiveColor
          bgImage = mergedConfig.activeBgImage
        }
        // let w = mergedConfig.width
        if (index === 0) {
          style['margin-left'] = '0px'
        } else {
          style['margin-left'] = mergedConfig.leftTransSize + 'px'
        }
        // style['width'] = w + 'px'
        style['border-radius'] = borderRadius + '%'
        style['background-color'] = bgColor
        style['font-size'] = fontSize + 'px'
        style['color'] = color
        // style['line-height'] = h + 'px'
        if (bgImage) {
          try {
            let bg = formatBg(bgImage)
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
            if (bg.startsWith('linear')) {
              style['background-image'] = bg
            } else {
              style['background-image'] = 'url(' + bg + ')'
            }
          } catch (e) {
            console.warn(e)
          }
        }

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.scroll) {
      this.scroll.destroy()
      this.scroll = null
    }
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: {},
  created () {

  },
  mounted () {

  },
  methods: {
    hidebar () {
      // this.$refs['tablehide'].style.height = 0
      this.$refs['tablehide'].style.visibility = 'hidden'
    },
    checkone (i) {
      this.$refs['singleitem'].forEach((e, index) => {
        if (i === index) {
          e.checked = !e.checked
        }
      })
      this.broadData()
    },
    checkall () {
      let status = this.$refs['checkall'].checked
      this.$refs['singleitem'].forEach(e => {
        e.checked = status
      })
      this.broadData()
    },
    broadData () {
      if (this.$refs['tablerow'].length > 0) {
        let value = this.$refs['tablerow'].map(e => {
          let status = e.cells[0].childNodes[0].checked
          if (status) {
            let id = e.cells[1].attributes.rowid.value
            return id
          } else {
            return null
          }
        }).filter(e => e !== null).join(',')
        let tablekey = this.mergedConfig.tablekey
        this.addVGFSData(tablekey, tablekey, value)
        // this.busBroadcast({ ignoreself: true })
        let dataJson = this.dataParam.json || {}
        bus.$emit('changecomponentsfilter', { ignoreself: true, dashboardId: dataJson.dashboardId })
      }
    },
    mouseOver () {
      this.mouseInAble = true
    },
    mouseOut () {
      this.mouseInAble = false
    },
    interaction (item, index, event) {
      let option = { 'dataid': this.mergedConfig.busidataid }
      deepMerge(option)
      this.dataFilter(option).then((res, rej) => {
        this.tableData = res.data.items || []
        this.$refs['tablehide'].style.visibility = 'visible'
      })

      this.activeIndex = index
      let label = this.mergedConfig.dimField || ''
      let value = item.name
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
      let varkey = this.mergedConfig.varkey
      this.addVGFSData(varkey, varkey, value)
      let interactionJs = this.mergedConfig.interactionJs

      if (interactionJs) {
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('intance', 'data', 'varkey', 'name', 'value', interactionJs)
          func(this, item, varkey, label, value)
        } catch (e) { console.log(e) }
      }
      this.rightMenu(label, value, pos, item)
      // this.busBroadcast({ ignoreself: true, pos: pos, label: label, value: value, data: item })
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
      // let self = this
      const { mergeConfig } = this
      mergeConfig()
      // this.$nextTick(() => {
      //   let option = { 'dataid': this.mergedConfig.busidataid }
      //   this.dataFilter(option).then((res, rej) => {
      //     this.tableData = res.data.items || []
      //   })
      // })
    },
    mergeConfig () {
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      self.datas = dataParam.data || []
      let varkey = self.mergedConfig.varkey

      if (self.datas[0] && self.datas[0].name) {
        this.activeIndex = 0
        this.addVGFSData(varkey, varkey, self.datas[0].name)
        this.rightMenu(self.mergedConfig.dimField || '', self.datas[0].name, { x: 0, y: 0 }, self.datas[0])
      }

      let vv = self.getVGFSData(varkey, varkey)
      if (vv) {
        for (let i = 0; i < self.datas.length; i++) {
          let item = self.datas[i]
          if (item.name === vv) {
            self.activeIndex = i
            break
          }
        }
      }

      if (self.$timer) {
        clearInterval(self.$timer)
        self.$timer = null
      }
      if (self.mergedConfig.autoClickEnable && self.datas.length > 0) {
        self.$nextTick(() => {
          setTimeout(() => {
            self.interaction(self.datas[0], 0, null)
          }, 100)
        })

        if (self.mergedConfig.autoLoop || !self.mergedConfig.firstok) {
          self.$timer = setInterval(() => {
            if (self.mouseInAble) {
              return
            }
            let nowindex = self.activeIndex + 1
            if (nowindex >= self.datas.length) {
              nowindex = 0
              if (!self.mergedConfig.autoLoop) {
                clearInterval(self.$timer)
                self.$timer = null
                return
              }
            }
            self.interaction(self.datas[nowindex], nowindex, null)
          }, self.mergedConfig.autointerval * 1000)
        }
      }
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
.btnpopwindowfilter-chart {
  display: flex;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  justify-content: center;
  align-items: center;
  z-index: 1;
  padding: 0 2px;
  flex-direction: column;
  .btnpopwindowfilter {
    align-self: center;
    justify-self: center;
    overflow: hidden;
    min-width: 100%;
    height: 100%;
    // min-height: 100%;
        display: flex;
    justify-content: center;
    align-items: center;
    .ulTab {
        width: 30%;
        height: 100%;
        overflow: hidden;
        display: flex;
        li {
            background-repeat: no-repeat;
            background-size: 100%;
            // background-attachment: fixed;
            width: 45%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            flex: none;
            list-style: none;
            background-repeat: no-repeat;
            background-size: 100% 100%;
            background-position: center center;
            text-align: center;
            .tab_text{
              width: 100%;
              height: 100%;
              padding: 0 15px;
              box-sizing: border-box;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              display: flex;
              justify-content: center;
              align-items: center;
            }
        }
        li:first-child {
          margin-right: 0%;
        }
    }
  }
}
.tabledown:hover {
  background: #095cda22;
}
.tabledown::after {
  content: '';
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #fff;
  position: absolute;
  top: 50%;
  left: 50%;
}
.singlerow:hover {
  background: #095cda22;
}
.hidescroll::-webkit-scrollbar {
  width: 0 !important;
}
.hidescroll {
  -ms-overflow-style: none;
  overflow: -moz-scrollbars-none;
}
</style>

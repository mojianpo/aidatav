<template>
  <div :ref="ref"
       class="unifykvroot"
       :style="rootstyle">
    <div class="unifykv-chart"
         :style="unichartstyle"
         v-for="(chunk,index) in data"
         @click="interaction(chunk,$event)"
         :key="index">
      <div :style="chunk.chunkdata.style">{{chunk.chunkdata.name}}</div>
      <div v-for="(item,inx) in chunk.value"
           :key="inx"
           :style="chunkchildstyle">
        <container :data="item"
                   :containerstyle="containerstyle" />
      </div>
    </div>
  </div>
</template>

<script>
import { deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { container } from '@/components/unifyKV/index.js'
import bus from '@/utils/bus'
// import { toHex } from '@/utils/color/index'

export default {
  name: 'unifyKVChart',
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
      ref: 'unifykvchart',
      data: [

      ],
      containerstyle: {
        height: '0px',
        position: 'absolute',
        left: '',
        top: ''
      },
      mergedConfig: null,
      temname: '',
      keyname: '',
      sourcedata: [],
      statusImage: [],
      containerBg: []
    }
  },
  computed: {
    chunkchildstyle () {
      let chunkchildstyle = {}
      chunkchildstyle['height'] = '100%'
      chunkchildstyle['position'] = 'relative'
      // if (this.mergedConfig && this.mergedConfig.childalign) {
      //   chunkchildstyle['align-self'] = this.mergedConfig.childalign
      // }
      chunkchildstyle['align-self'] = 'center'
      return chunkchildstyle
    },
    rootstyle () {
      let rootstyle = {}
      rootstyle['display'] = 'grid'
      if (this.mergedConfig && this.mergedConfig.rootColumn) {
        rootstyle['grid-template-columns'] =
          this.mergedConfig.rootColumn.replace(/,/g, '% ') + '%'
      }
      if (this.mergedConfig && this.mergedConfig.rootRow) {
        rootstyle['grid-template-rows'] =
          this.mergedConfig.rootRow.replace(/,/g, '% ') + '%'
      }
      if (this.mergedConfig && this.mergedConfig.rootjuscon) {
        rootstyle['justify-content'] = this.mergedConfig.rootjuscon
      }
      if (this.mergedConfig && this.mergedConfig.rootGap) {
        rootstyle['grid-gap'] =
          this.mergedConfig.rootGap.replace(/,/g, 'px ') + 'px'
      }

      return rootstyle
    },
    unichartstyle () {
      let unichartstyle = {}
      unichartstyle['display'] = 'grid'
      if (this.mergedConfig && this.mergedConfig.containerColumn) {
        unichartstyle['grid-template-columns'] =
          this.mergedConfig.containerColumn.replace(/,/g, '% ') + '%'
      }
      if (this.mergedConfig && this.mergedConfig.containerRow) {
        unichartstyle['grid-template-rows'] =
          this.mergedConfig.containerRow.replace(/,/g, '% ') + '%'
      }
      if (this.mergedConfig && this.mergedConfig.containerjuscon) {
        unichartstyle['justify-content'] = this.mergedConfig.containerjuscon
      }
      if (this.mergedConfig && this.mergedConfig.containerGap) {
        unichartstyle['grid-gap'] =
          this.mergedConfig.containerGap.replace(/,/g, 'px ') + 'px'
      }
      if (this.mergedConfig && this.mergedConfig.chunkBg) {
        try {
          // let bg = require('@assets/images/' + this.mergedConfig.chunkBg)
          let bg = formatBg(this.mergedConfig.chunkBg)

          if (bg.indexOf('http:') === 0) {
            bg = urlImageToBase64(bg)
          }
          unichartstyle['border-image'] = 'url(' + bg + ') 1 fill'
        } catch (e) {
          console.warn(e)
        }
      }
      if (this.mergedConfig && this.mergedConfig.rootH) {
        unichartstyle['height'] =
          this.mergedConfig.rootH + '%'
      }
      return unichartstyle
    }
  },
  beforeDestroy () {
    this.dataParam = {}
  },
  watch: {},
  components: {
    container
  },
  created () {},
  mounted () {},
  methods: {
    calcCollect () {
      if (this.mergedConfig) {
        let functionJs = this.mergedConfig.functionJs || ''
        if (functionJs) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('self', 'dataParam', functionJs)
            func(this, this.dataParam)
          } catch (e) {}
        }
      }
    },
    interactionClickEvent (emitKey, data) {
      if (emitKey) {
        let param = { data: data, emitKey: emitKey }
        if (this.dataParam && this.dataParam.json) {
          param.type = this.dataParam.json.type
          param.id = this.dataParam.json.id
          param.dashboardId = this.dataParam.json.dashboardId
        }
        bus.$emit('interactionClickEvent', param)
      }
    },
    interaction (title, event) {
      let label = ''
      let value = title
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, { value: value })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },

    loadChart (dataParam) {
      this.activeIndex = -1
      this.dataParam = dataParam
      this.calcData()
      this.calcCollect()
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
      let { dataParam } = this

      this.sourcedata = dataParam.data || []
      this.data = []

      this.mergedConfig = deepClone(dataParam.config || {}, true)
      // this.dimlen = this.mergedConfig.dimlen
      // this.chunkname = this.mergedConfig.chunkname
      // this.itemname = this.mergedConfig.itemname
      this.keyname = this.mergedConfig.keyname
      this.valuename = this.mergedConfig.valueName

      this.containerstyle.height = this.mergedConfig.containerH + '%'
      this.containerstyle.top = this.mergedConfig.containerpost + '%'
      this.containerstyle.left = this.mergedConfig.containerposl + '%'
      let kcolor = this.mergedConfig.kcolor

      kcolor = this.mergedConfig.kcolor.split(';')

      let vcolor = this.mergedConfig.vcolor.split(';')
      let indexColumn = 0
      if (this.mergedConfig.indexColumn) {
        indexColumn = this.mergedConfig.indexColumn.replace(/,/g, '% ') + '%'
      } else {
        indexColumn = 0
      }
      let indexRow = 0
      if (this.mergedConfig.indexRow) {
        indexRow = this.mergedConfig.indexRow.replace(/,/g, '% ') + '%'
      } else {
        indexRow = 0
      }
      let singleColumn = 0
      if (this.mergedConfig.singleColumn) {
        singleColumn = this.mergedConfig.singleColumn.replace(/,/g, '% ') + '%'
      } else {
        singleColumn = 0
      }
      let singleRow = 0
      if (this.mergedConfig.singleRow) {
        singleRow = this.mergedConfig.singleRow.replace(/,/g, '% ') + '%'
      } else {
        singleRow = 0
      }

      let itemobj = {
        chunkImage: '',
        chunkdata: {
          name: 'title', // 数据
          style: {
            position: 'absolute',
            left: this.mergedConfig.roottitleposl + '%',
            top: this.mergedConfig.roottitlepost + '%',
            'font-size': this.mergedConfig.roottitlefont + 'px',
            color: this.mergedConfig.roottitlecolor
          }
        },
        value: [
          {
            backgroundImage: '',
            kvdata: [
              {
                k: 'key', // 数据
                v: 'value', // 数据
                kvsinglestyle: {
                  display: 'grid',
                  'grid-template-columns': singleColumn,
                  'grid-template-rows': singleRow
                },
                kstyle: {
                  'font-size': this.mergedConfig.kfontSize + 'px',
                  color: ''
                },
                vstyle: {
                  'font-size': this.mergedConfig.vfontSize + 'px',
                  color: ''
                }
              }
            ],
            kvstyle: {
              width: '100%',
              height: '100%',
              position: 'absolute',
              left: this.mergedConfig.kvposl + '%',
              top: this.mergedConfig.kvpost + '%',
              display: 'grid',
              'grid-template-columns': indexColumn,
              'grid-template-rows': indexRow
            },
            titledata: {
              name: 'title', // 数据
              style: {
                position: 'absolute',
                left: this.mergedConfig.titleposl + '%',
                top: this.mergedConfig.titlepost + '%',
                'font-size': this.mergedConfig.titlefontSize + 'px',
                color: this.mergedConfig.titlecolor
              }
            }
          }
        ]
      }
      if (this.mergedConfig.chunkBg) {
        itemobj.chunkImage = this.mergedConfig.chunkBg
      }
      if (this.mergedConfig.containerBg) {
        // itemobj.value[0].backgroundImage = this.mergedConfig.containerBg

        this.containerBg = this.mergedConfig.containerBg.split(',')
      }
      if (this.mergedConfig.statusImage) {
        this.statusImage = this.mergedConfig.statusImage.split(',')
      }
      let realdom = []
      if (this.sourcedata.length > 0) {
        for (let k = 0; k < this.sourcedata.length; k++) {
          realdom.push(JSON.parse(JSON.stringify(itemobj)))
          for (let i = 0; i < this.sourcedata[k].value.length; i++) {
            if (i !== 0) {
              realdom[k].value.push(
                JSON.parse(JSON.stringify(itemobj.value[0]))
              )
            }
            for (let j = 0; j < this.sourcedata[k].value[i].value.length; j++) {
              if (j !== 0) {
                realdom[k].value[i].kvdata.push(
                  JSON.parse(JSON.stringify(itemobj.value[0].kvdata[0]))
                )
              }
            }
          }
        }
        realdom.forEach((e, i) => {
          e.chunkdata.name = this.sourcedata[i].name
          e.value.forEach((m, j) => {
            m.titledata.name = this.sourcedata[i].value[j].name
            m.backgroundImage = this.containerBg[j] || this.containerBg[0] || ''
            m.kvdata.forEach((n, ki) => {
              n.k = this.sourcedata[i].value[j].value[ki][this.keyname] || ''
              n.v = this.sourcedata[i].value[j].value[ki][this.valuename]// || 0
              n.kstyle.color = kcolor[ki] || kcolor[0] || '#000'
              n.vstyle.color = vcolor[ki] || vcolor[0] || '#000'
              let statusres = this.handleformset(n.k, n.v)
              if (statusres) {
                n.kstyle.color = statusres.color || '#000'
                n.vstyle.color = statusres.color || '#000'

                if (statusres.bg === '0') {
                  m.backgroundImage = this.statusImage[0] || ''
                } else if (statusres.bg === '1') {
                  m.backgroundImage = this.statusImage[1] || ''
                } else if (statusres.bg === '2') {
                  m.backgroundImage = this.statusImage[2] || ''
                } else if (statusres.bg === '3') {
                  m.backgroundImage = this.statusImage[3] || ''
                }
                m.shineAble = statusres.shineAble
              }
            })
          })
        })
      }
      /// /////

      this.data = realdom
    },
    // name==='xxx'&&value>60 键名必填
    handleformset (name, value) {
      let bi = ''
      let bc = ''
      let shineAble = false
      let formulabgset = []
      if (this.mergedConfig && this.mergedConfig.formulabgset) {
        try {
          formulabgset = JSON.parse(this.mergedConfig.formulabgset)
        } catch (e) {
          console.warn(e)
        }
      }
      for (let f of formulabgset.entries()) {
        let borderimage = f[1].bgimage
        let color = f[1].color
        let sa = f[1].shineAble
        let js = f[1].value || ''
        if (js.indexOf('name') < 0) {
          this.$message({
            message: this.$t('charts.attrs.namemust'),
            duration: 2 * 1000,
            center: true,
            type: 'warning'
          })
          break
        }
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
            return {
              bg: bi,
              color: bc,
              shineAble: shineAble
            }
          } else {

          }
        } catch (e) {
          //  console.log(e) 
        }
      }
    },
    _autoClick (doms, nowindex) {
      this.activeIndex = nowindex
      if (doms && doms.length > nowindex) {
        let dom = doms[nowindex]
        if (dom) {
          let p = dom.parentNode
          if (p && p.click) {
            p.click()
          }
        }
      }
      // this.interaction(this.datas[nowindex], nowindex, null)
    },

    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.unifykvroot {
  height: 100%;
  width: 100%;
}
.unifykv-chart {
  border: 1px solid transparent;
  position: relative;
}
</style>

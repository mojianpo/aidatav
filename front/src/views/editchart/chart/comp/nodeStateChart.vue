<template>
  <div class="nodestate-chart"
       :ref="ref">

    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style"
         @click="interaction(item,$event)">
      <div class="content">

        <img class="image"
             :src="imgSrc(item)"
             :style="imgStyle(item)" />

        <span class="nodename"
              :style="nodeStyle(item)"
              v-html="item.name"
              :title="item.name"></span>

      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { Base64 } from 'js-base64'

export default {
  name: 'nodestateChart',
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
      width: 0,
      height: 0,
      ref: 'nodestateChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        columncount: 3,
        fontSize: 12,
        nodeset: ''
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100
    }
  },
  computed: {
    imgSrc () {
      return function (item) {
        let v = ''
        let color = '#ff0000'
        let value = item.value
        let name = item.name
        let dd = []
        const { mergedConfig } = this
        if (!mergedConfig) {
          return ''
        }
        let nodeset = mergedConfig.nodeset
        try {
          if (nodeset) {
            dd = JSON.parse(nodeset)
          }
        } catch (e) { }
        if (dd) {
          for (let d of dd) {
            let dv = d.value
            let cc = d.color
            if (dv === name || dv === value || parseInt(dv) === value) {
              color = cc
              break
            }
          }
        }

        if (mergedConfig.nodeStyle === '1') {
          v = `<svg t="1587184276149" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3708" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><defs><style type="text/css"></style></defs><path d="M593.691 914.24L511.451 1024l-82.56-110.08a460.16 460.16 0 1 1 164.8 0z" fill="${color}" p-id="3709"></path></svg>`
        } else if (mergedConfig.nodeStyle === '2') {
          v = `<svg t="1587184376406" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12135" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><defs><style type="text/css"></style></defs><path d="M0 934.172C0 983.782 229.23 1024 512 1024s512-40.217 512-89.828c0-49.61-229.23-89.828-512-89.828S0 884.561 0 934.172z" fill="#BEDBE9" p-id="12136"></path><path d="M503.04 0c198.457 0 359.282 164.892 359.282 368.213 0 96.171-35.982 180.338-94.862 245.874L535.24 916.395c-9.216 11.833-21.333 17.778-33.451 17.778-12.089 0-24.178-5.916-33.308-17.778L235.265 614.087c-56.718-65.601-91.343-151.673-91.563-245.827v-0.047C143.73 164.892 304.527 0 503.041 0z" fill="${color}" p-id="12137"></path></svg>`
        } else {
          v = `<svg t="1587390128591" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6749" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><defs><style type="text/css"></style></defs><path d="M505.1 470.3m-391.7 0a391.7 391.7 0 1 0 783.4 0 391.7 391.7 0 1 0-783.4 0Z" fill="${color}" p-id="6750"></path><path d="M505.1 890C273.7 890 85.4 701.7 85.4 470.3S273.7 50.6 505.1 50.6s419.7 188.3 419.7 419.7S736.5 890 505.1 890z m0-783.4c-200.6 0-363.7 163.2-363.7 363.7S304.5 834 505.1 834s363.7-163.2 363.7-363.7-163.1-363.7-363.7-363.7z" fill="${color}" p-id="6751"></path></svg>`
        }

        v = 'data:image/svg+xml;base64,' + Base64.encode(v)
        return v
      }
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
    },
    imgStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let rowheight = mergedConfig.rowheight
        style['width'] = rowheight / 2.5 + 'px'
        style['height'] = rowheight / 2.5 + 'px'
        let shineAble = false
        let value = item.value
        let name = item.name
        let dd = []
        let nodeset = mergedConfig.nodeset
        try {
          if (nodeset) {
            dd = JSON.parse(nodeset)
          }
        } catch (e) { }
        if (dd) {
          for (let d of dd) {
            let dv = d.value
            let dshineAble = d.shineAble
            if (dv === value || parseInt(dv) === value) {
              shineAble = dshineAble
              break
            }
            if (dv === name) {
              shineAble = dshineAble
              break
            }
          }
        }
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        return style
      }
    },
    nodeStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }
        let fontSize = mergedConfig.fontSize

        let color = '#666'
        let value = item.value
        let dd = []
        let nodeset = mergedConfig.nodeset
        try {
          if (nodeset) {
            dd = JSON.parse(nodeset)
          }
        } catch (e) { }
        if (dd) {
          for (let d of dd) {
            let dv = d.value
            let cc = d.color
            if (dv === value || parseInt(dv) === value) {
              color = cc
              break
            }
          }
        }
        style['font-size'] = fontSize + 'px'
        style['color'] = color
        let rowheight = mergedConfig.rowheight / 2

        style['line-height'] = rowheight + 'px'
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
  components: {},
  created () { },
  mounted () { },
  methods: {
    interaction (item, event) {
      let label = item.name
      let value = item.value
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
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
      const { mergedConfig, width } = this
      let columncount = 1
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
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
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.calcItemWidth()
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
.nodestate-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  align-content: flex-start;
  z-index: 1;

  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    .content {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: row;
      justify-content: left;
      align-content: center;
      align-items: center;
      .image {
        text-align: center;
        align-self: center;
      }
      .nodename {
        padding-left: 5px;
        text-align: center;
        align-self: center;
      }
    }
  }
}
</style>

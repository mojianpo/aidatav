<template>
  <div class="logoqiang-chart"
       :style="rootStyle"
       :ref="ref">

    <div class="item"
         v-for="(item,index) in datas"
         :key="index"
         :style="style">
      <div class="content">
        <div class="left"
             style=" box-shadow: rgba(42, 174, 255, 0.3) 0px 0px 16px inset, rgba(255, 255, 255, 0) 0px 0px 0px;   font-weight: normal; text-shadow: rgba(255, 255, 255, 0) 0px 0px 0px; padding: 0px 0px;"
             :style="normalStyle(item)">

          <div class="logo"
               :style="logoStyle(item)"
               @click="interaction(item,index,$event)"></div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
import { deepMerge, deepClone, isMob, getUrlParam } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import themeFacade from '@/utils/themeFacade'
import Storage from '@/utils/storage'

export default {
  name: 'logoqiangChart',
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
      ref: 'logoqiangChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        logoWidth: 80,
        columncount: 3,
        logoHeight: 45,
        borderRadius: 5
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100,
      activeIndex: -1
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      const { mergedConfig } = this
      style['justify-content'] = 'flex-start'
      if (!mergedConfig) {
        return style
      }
      style['justify-content'] = mergedConfig.hdirect

      return style
    },
    style () {
      let style = {}
      const { mergedConfig } = this
      style['width'] = this.itemWidth + '%'
      if (!mergedConfig) {
        return style
      }
      style['height'] = mergedConfig.height + 'px'

      return style
    },
    normalStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }
        let borderRadius = 5
        if (mergedConfig) {
          borderRadius = mergedConfig.borderRadius
        }
        let theme = this.dataParam.theme || 'white'
        let bg = themeFacade[theme].state.normalBgColor

        style['border'] = '1px solid ' + bg
        style['border-radius'] = borderRadius + 'px'
        style['background-color'] = bg
        style['color'] = themeFacade[theme].state.color

        return style
      }
    },
    logoStyle () {
      return function (item) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }
        let logo = item.logo || ''

        if (logo.startsWith('/')) {
          let tenantid = getUrlParam('t') || ''
          if (!tenantid && Storage.getItemObj(Storage.CUR_PO)) {
            tenantid = Storage.getItemObj(Storage.CUR_PO).tenantId || ''
          }

          if (tenantid === '') {
            tenantid = 'bes'
          }
          if (logo.startsWith('/pm/image/')) {
            logo = window.g.vue_app_media_api + '/' + tenantid + logo
          } else if (logo.startsWith('/' + tenantid + '/pm/image/')) {
            logo = window.g.vue_app_media_api + logo
          } else {
            logo = window.g.vue_app_media_api + '/' + tenantid + '/pm/image/' + logo
          }
        } else if (logo.startsWith('data:image/')) {

        }

        style['width'] = mergedConfig.logoWidth + '%'
        style['height'] = mergedConfig.logoHeight + '%'

        style['border'] = '1px solid'
        style['border-image'] = 'url(' + logo + ') 1 fill'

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
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.dimField
      let value = item.logo
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcItemWidth () {
      const { mergedConfig, width } = this
      let columncount = 3
      if (mergedConfig) {
        columncount = mergedConfig.columncount
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (!isNaN(width) && columncount > 0) {
        this.itemWidth = 100 / columncount
      }
    },

    loadChart (dataParam) {
      this.activeIndex = -1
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
.logoqiang-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-content: flex-start;
  z-index: 1;

  .item {
    align-self: stretch;
    display: inline-block;
    vertical-align: top;
    box-sizing: border-box;
    text-align: center;
    padding: 10px;
    min-height: 50px;
    .content {
      width: 100%;
      height: 100%;
      display: flex;
      &:hover {
        box-shadow: 0 0 10px #fff;
        transform: scale(1.05);
        transition: 0.1s;
      }
      .left {
        flex: 1;
        position: relative;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-content: center;
        overflow: hidden;
        .logo {
          text-align: center;
          align-self: center;
          background-position: center center;
          background-repeat: no-repeat;
          background-size: contain;
        }
      }
    }
  }
}
</style>

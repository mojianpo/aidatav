 <template>
  <div class="chanpinxian-chart"
       :ref="ref"
       :style="rootStyle">
    <div class="row-item"
         v-for="(item, i) in datas"
         :key="'chanpinxian_' + i+ new Date().getTime()"
         :style="rowstyle">
      <div class="info-labelGroup"
           :style="labelGroupStyle"
           :title="item[mergedConfig.labelGroup]">
        <span>{{item[mergedConfig.labelGroup]}}</span>
      </div>

      <div class="info-label"
           :style="rowLabeStyle">
        <div class="inside"
             :style="labeStyle"
             v-for="(labelobj, ix) in getlabel(item[mergedConfig.label])"
             @click="interaction(labelobj,item,ix,$event)"
             :key="'chanpinxiansub_' + ix+ new Date().getTime()">
          <template v-if="mergedConfig.labelname&&mergedConfig.labelname.length>0">
            <span :title="labelobj[mergedConfig.labelname]">{{labelobj[mergedConfig.labelname]}}</span>
          </template>
          <template v-else><span :title="labelobj">{{labelobj}}</span></template>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import $ from 'jquery'
// import { numberGolbalFormat } from '@/utils/index.js'

export default {
  name: 'chanpinxianChart',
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
      ref: 'chanpinxianElement',
      $animationTimer: null,
      dataParam: {},
      defaultConfig: {
        labelGroup: '',
        label: ''
      },
      mergedConfig: null,
      datas: []
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      return style
    },
    rowstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = 'auto'
        // 设置rowHeight 会让数据样式异常。故而设为auto;
        // style['height'] = this.mergedConfig.rowheight + 'px'
        style['width'] = '100%'
        style['line-height'] = this.mergedConfig.rowheight + 'px'
      }
      return style
    },
    labeStyle () {
      let style = {}
      if (this.mergedConfig) {
        style['border'] =
          this.mergedConfig.borderwidth +
          'px ' +
          this.mergedConfig.bordercolor +
          ' solid'
        style['background-color'] = this.mergedConfig.bgcolor
        style['border-radius'] = this.mergedConfig.borderRadius + 'px'
      }
      return style
    },
    rowLabeStyle () {
      let style = {}
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.labelFontSize + 'px'
        style['color'] = this.mergedConfig.labelColor
        style['padding-left'] = this.mergedConfig.labelPaddingLeft + 'px'
      }
      return style
    },
    labelGroupStyle () {
      let style = {}
      style['font-weight'] = 'bold'
      style['white-space'] = 'nowrap'
      style['overflow'] = 'hidden'
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.labelGroupFontSize + 'px'
        style['color'] = this.mergedConfig.labelGroupColor
        style['flex-basis'] = this.mergedConfig.labelGroupWidth + 'px'
      }
      return style
    },
    getlabel () {
      return function (labels) {
        if (typeof labels === 'string') {
          labels = JSON.parse(labels)
        }
        return labels
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$animationTimer) {
      clearInterval(this.$animationTimer)
      this.$animationTimer = null
    }
    if (this.$refs.chanpinxianElement) {
      this.$refs.chanpinxianElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    interaction (item, parentItem, i, event) {
      // console.log(parentItem)
      let label = this.mergedConfig.labelGroup
      let value = parentItem[this.mergedConfig.labelGroup]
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
      this.rightMenu(label, value, pos, { item, parentItem })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize () {},
    calcData () {
      this.initMergeConfig()
      if (this.$animationTimer) {
        clearInterval(this.$animationTimer)
        this.$animationTimer = null
      }
      let v = 6
      if (this.mergedConfig && this.mergedConfig.loopInterval) {
        v = this.mergedConfig.loopInterval
      }
      this.$animationTimer = setInterval(() => {
        this.autoShowDom(v)
      }, v * 1000)
    },
    autoShowDom (v) {
      if (
        this.mergedConfig &&
        this.mergedConfig.labelLoop &&
        this.$refs[this.ref]
      ) {
        let arr = this.$refs[this.ref].querySelectorAll('.inside span')
        if (arr) {
          for (let span of arr) {
            let ww = span.scrollWidth
            if (span.offsetWidth > ww) {
              ww = span.offsetWidth
            }
            if (ww > span.clientWidth) {
              // 有滚动条
              let vv = ww - span.clientWidth
              if (vv > 0) {
                vv = -vv + 5
                $(span).css('transition-duration', v / 2 - 1 + 's')
                $(span).css('left', vv + 'px')
                setTimeout(() => {
                  $(span).css('left', '0px')
                }, (v / 2 - 1) * 1000)
              }
            }
          }
        }
      }
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )

      let data = this.dataParam.data || []
      this.datas = data
    },
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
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
.chanpinxian-chart {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  .row-item {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
  .info-label {
    display: flex;
    justify-content: flex-start;
    flex: 1;
    overflow: hidden;
    flex-wrap: wrap;
  }
  .inside {
    padding: 5px 15px;
    margin: 5px 10px;
    line-height: 100%;
    overflow: hidden;
    white-space: nowrap;
    position: relative;
    cursor: pointer;
    span {
      position: relative !important;
      transition-duration: 3s;
      transition-property: left;
      transition-delay: 0s;
    }
  }
}
</style>

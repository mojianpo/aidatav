<template>
  <div class="metricshow-chart"
       :ref="ref">
    <div style="overflow:auto;height: 100%;"
         class="tree">
      <metric-tree :metricdatas="datas" :mergedConfig = "mergedConfig" @sendData="sendData"></metric-tree>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import themeFacade from '@/utils/themeFacade'
import metricTree from '../widget/metricTree'

export default {
  name: 'metricshowChart',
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
      ref: 'metricshowChart',
      dataParam: {},
      defaultConfig: {
        datas: [],
        _colors: []
      },
      mergedConfig: null,
      datas: [],
      itemWidth: 100,
      activeIndex: -1,
      $timer: null
    }
  },
  computed: {
    accordion () {
      let expandAccordion = false
      if (this.mergedConfig && this.mergedConfig.expandAccordion) {
        expandAccordion = this.mergedConfig.expandAccordion
      }
      return expandAccordion === true
    },
    expandKeys () {
      let arr = []
      let v = 0
      if (this.mergedConfig && this.mergedConfig.expandLevel) {
        v = this.mergedConfig.expandLevel
      }
      for (let i = 1; i <= v; i++) {
        arr.push(i)
      }
      return arr
    },
    style () {
      let style = {}
      let theme = this.dataParam.theme || 'white'
      let color = themeFacade[theme].label.color
      let fontSize = themeFacade[theme].label.font
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        fontSize = this.mergedConfig.fontSize
      }
      style['color'] = color
      style['font-size'] = fontSize + 'px'

      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: { metricTree },
  created () {},
  mounted () {},
  methods: {
    sendData (item) {
      this.nodeClick(item, null)
    },
    renderContent (h, { node, data, store }) {
      let style = ''
      if (this.mergedConfig && this.mergedConfig.dyLevelFontSizeAble) {
        let dyLevelFontSize = this.mergedConfig.dyLevelFontSize || 1
        let theme = this.dataParam.theme || 'white'
        let fontSize = themeFacade[theme].label.font
        if (this.mergedConfig && this.mergedConfig.fontSize) {
          fontSize = this.mergedConfig.fontSize
        }
        let fs = fontSize - dyLevelFontSize * node.level
        if (fs <= 0) {
          fs = 8
        }
        style = 'font-size:' + fs + 'px'
      }

      let level = node.level + ''
      return h(
        'p',
        {
          class: 'besTreeItem',
          attrs: {
            level: level,
            style: style
          }
        },
        node.label
      )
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
    highlineRow (curDom) {
      this.$nextTick(() => {
        let dom = this.$refs[this.ref]
        if (dom) {
          let domArr = dom.querySelectorAll('.el-tree-node__content')
          if (domArr) {
            domArr.forEach((e, index) => {
              if (!e.style) {
                e.style = {}
              }
              if (e !== curDom) {
                e.style['background-color'] = 'transparent'
              } else {
                if (this.mergedConfig && this.mergedConfig.selectBgColor) {
                  // e.style.color = 'blue'
                  e.style['background-color'] = this.mergedConfig.selectBgColor
                } else {
                  e.style['background-color'] = 'transparent'
                }
              }
            })
          }
        }
      })
    },
    nodeClick (data, comp) {
      let event = null
      try {
        // eslint-disable-next-line no-caller
        event = window.event || arguments.callee.caller.arguments[0]
      } catch (e) {}
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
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
      let children = data.children || []
      const { mergedConfig } = this
      if (children.length === 0) {
        //  ok
        let name = mergedConfig.name || ''
        let value = data['label'] || ''

        if (name === '' && value === '') {
          return
        }
        this.rightMenu(name, value, pos, data)
        if (comp) {
          let curDom = comp.$el.querySelector('.el-tree-node__content')
          this.highlineRow(curDom)
        }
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
      this.datas = this.mergedConfig.datas || []
      let colors = this.mergedConfig._colors || []

      setTimeout(() => {
        if (this.$timer) {
          clearInterval(this.$timer)
          this.$timer = null
        }
        let dom = this.$refs[this.ref]
        if (dom) {
          let domArr = dom.querySelectorAll('.el-tree-node__label')
          if (domArr && domArr.length === colors.length) {
            domArr.forEach((e, index) => {
              if (!e.style) {
                e.style = {}
              }
              e.style['color'] = colors[index]
            })
          }

          if (this.mergedConfig.autoClickEnable && this.datas.length > 0) {
            let doms = dom.querySelectorAll('.is-leaf') || []
            this._autoClick(doms, 0, null)
            if (this.mergedConfig.firstok) {
              // 首次特殊处理下
              this._firstSelect()
            }

            if (this.mergedConfig.autoLoop || !this.mergedConfig.firstok) {
              this.$timer = setInterval(() => {
                let doms = dom.querySelectorAll('.is-leaf') || []
                let nowindex = this.activeIndex + 1
                if (nowindex >= doms.length) {
                  nowindex = 0
                  if (!this.mergedConfig.autoLoop) {
                    clearInterval(this.$timer)
                    this.$timer = null
                    return
                  }
                }
                this._autoClick(doms, nowindex)
              }, this.mergedConfig.autointerval * 1000)
            }
          }
        }
      }, 100)
    },
    _firstSelect () {
      let leaf = null
      let findLeaf = function (datas) {
        if (datas) {
          for (let item of datas) {
            let children = item.children || []
            if (children.length === 0) {
              return item
            } else {
              let v = findLeaf(children)
              if (v) {
                return v
              }
            }
          }
        }
        return null
      }
      leaf = findLeaf(this.datas)
      if (leaf) {
        this.nodeClick(leaf, null)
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
.metricshow-chart {
  z-index: 1;
}
::v-deep .el-tree {
  background: transparent;
}
::v-deep .el-tree-node__label {
  font-size: inherit;
}
::v-deep .el-tree-node.is-current {
  background-color: transparent;
}
::v-deep .el-tree-node__content {
  background: transparent;
}
::v-deep .el-tree-node__content:hover {
  background-color: rgba(128, 128, 128, 0.5);
}
::v-deep .el-tree-node:focus > .el-tree-node__content {
  background-color: transparent;
}

.tree::-webkit-scrollbar {
  display: none;
}
</style>

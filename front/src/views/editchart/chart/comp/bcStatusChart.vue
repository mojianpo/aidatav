<template>
  <div class="bc-chart" :ref="ref" @scroll="upp">
    <ul
      class="bc-ul"
      ref="ul-container"
      :style="{ height: boxHeight + 'px', top: topOffset + 'px' }"
    >
      <li
        class="li"
        v-for="(item, index) in sliceData"
        :key="index"
        :style="listyle(item, index)"
      >
        <div class="item" :style="itemstyle" @click="interaction(item, $event)">
          <!-- {{ JSON.stringify(item) }} -->
          <!-- title -->
          <div class="title-container">
            <h2 :style="{ fontSize: attrConfig.topTitlefontSize + 'px' }">
              {{ item[attrConfig.nameField] }}
            </h2>
            <span v-html="formatStatusHtml(item)">
              <div
                style="
                  width: 70px;
                  height: 25px;
                  line-height: 25px;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  color: #36af7d;
                  background-color: rgba(54, 175, 125, 0.2);
                  border: 1px solid #36af7d;
                  border-radius: 5px;
                "
              >
                响应正常
              </div>
            </span>
          </div>

          <!-- content -->
          <div
            class="content"
            :style="{ borderBottom: `1px solid ${attrConfig.bottomLineColor}` }"
          >
            <div class="percent">
              <div class="bg-img" :style="blockBgStyle(item)">
                <p
                  :style="{
                    fontSize: attrConfig.percentFontSize + 'px',
                    fontWeight: attrConfig.percentFontWeight,
                    transform: `translate(${attrConfig.percentOffsetX}px,${attrConfig.percentOffsetY}px)`,
                  }"
                >
                  {{ item[attrConfig.percentField] }}
                </p>
                <p v-html="formatPercentTitle(item)"></p>
              </div>
            </div>
            <div class="bar">
              <ul>
                <li>
                  <div
                    class="bar-title"
                    :style="{ fontSize: attrConfig.barFontSize + 'px' }"
                  >
                    <span :style="{ color: attrConfig.keyColor }">{{
                      attrConfig.bcCount
                    }}</span>
                    <span :style="{ color: attrConfig.valueColor }">{{
                      item[attrConfig.bcCount]
                    }}</span>
                  </div>
                </li>
                <li>
                  <div
                    class="bar-title"
                    :style="{ fontSize: attrConfig.barFontSize + 'px' }"
                  >
                    <span :style="{ color: attrConfig.keyColor }">{{
                      attrConfig.bcFailed
                    }}</span>
                    <span :style="{ color: attrConfig.valueColor }">{{
                      item[attrConfig.bcFailed]
                    }}</span>
                  </div>
                  <div class="percent-bar">
                    <div
                      :style="{
                        backgroundColor: attrConfig.barBgColor,
                        height: attrConfig.barHeight + 'px',
                      }"
                    ></div>
                    <div
                      :style="barStyle('fail', item)"
                      style="width: 20%; background-color: #c44d54"
                    ></div>
                  </div>
                </li>
                <li>
                  <div
                    class="bar-title"
                    :style="{ fontSize: attrConfig.barFontSize + 'px' }"
                  >
                    <span>{{ attrConfig.bcSuccess }}</span>
                    <span>{{ item[attrConfig.bcSuccess] }}</span>
                  </div>
                  <div class="percent-bar">
                    <div
                      :style="{
                        backgroundColor: attrConfig.barBgColor,
                        height: attrConfig.barHeight + 'px',
                      }"
                    ></div>
                    <div
                      :style="barStyle('success', item)"
                      style="width: 20%; background-color: #c44d54"
                    ></div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <!--  bottom- -->
          <div
            class="bottom-content"
            :style="{ fontSize: attrConfig.bottomFontSize + 'px' }"
          >
            <span :style="{ color: attrConfig.keyColor }">{{
              attrConfig.bcTime
            }}</span>
            <span :style="{ color: attrConfig.valueColor }">{{
              item[attrConfig.bcTime]
            }}</span>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
/*eslint-disable */
import { formatBg, numberGolbalFormat } from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import { conflictColor } from '@/utils/commonDataConverter'
import autoResize from '@/mixin/autoResize'
import { deepMerge, deepClone } from '@/utils/index'

export default {
  name: 'bcStatus',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      radKey: 0,
      defaultConfig: {},
      dataParam: {},
      tooltip: null,
      x: 0,
      y: 0,
      ref: 'bcElement',
      rowHeight: 70,
      offset: 0,
      offsetIndex: 0,
      sliceData: [],
      offsetW: '',
      offsetH: '',
      boxHeight: '',
      autoScroll: false,
      seI: null,
    }
  },
  computed: {
    topOffset() {
      let num = 0
      if (this.dataParam && this.dataParam.obj) {
        num = this.dataParam.obj.topOffset
      }
      return num
    },
    attrConfig() {
      return this.dataParam.obj
    },
    blockBgStyle() {
      return (item) => {
        let style = {}
        // console.log(item)
        let blockBg = this.attrConfig.blockBg || ''
        if (blockBg) {
          if (blockBg.indexOf('return ') === -1) {
            blockBg = 'return ' + blockBg
          }
          let fun = null

          try {
            fun = new Function('data', blockBg)
            let url = formatBg(fun(item))
            style['background-image'] = `url(${url}) `
          } catch (error) {
            // console.log(error)
          }
        }
        style['background-size'] = '100%'
        style['background-position'] = 'center center'
        return style
      }
    },
    barStyle() {
      return (type, item) => {
        let obj = {}
        if (this.attrConfig) {
          let sum = item[this.attrConfig.bcCount]
          let successCount = item[this.attrConfig.bcSuccess]
          let failCount = item[this.attrConfig.bcFailed]
          obj['height'] = this.attrConfig.barHeight + 'px'
          switch (type) {
            case 'count':
              obj['background-color'] = '#486AE7'
              obj['width'] = '100%'
              break
            case 'success':
              if (sum && parseFloat(sum) > 0) {
                obj['background-color'] = this.attrConfig.successColor
                obj['width'] = (successCount / sum) * 100 + '%'
              }
              break

            case 'fail':
              if (sum && parseFloat(sum) > 0) {
                obj['background-color'] = this.attrConfig.failColor
                obj['width'] = (failCount / sum) * 100 + '%'
              }
              break
            default:
              break
          }
          // obj['width'] = '100%'
        }

        return obj
      }
    },
    itemstyle() {
      let style = {}
      if (!this.dataParam || !this.dataParam.obj) {
        return style
      }
      let borderwidth = this.dataParam.obj.borderwidth
      let bordercolor =
        this.dataParam.obj.bordercolor || 'rgba(241, 244, 245, 1)'
      style['border'] = borderwidth + 'px solid ' + bordercolor

      style['padding'] = '20px'

      let bgicon = ''
      if (this.dataParam.obj) {
        bgicon = this.dataParam.obj.bgicon || ''
      }
      style['color'] = this.attrConfig.fontColor
      style['background-color'] = this.attrConfig.bgColor || '#fff'

      if (bgicon && this.dataParam.obj.bgpos === '1') {
        bgicon = formatBg(bgicon)
        if (bgicon.startsWith('linear')) {
          style['background-image'] = bgicon
        } else {
          style['background-image'] = 'url(' + bgicon + ')'
        }
        style['background-size'] = '100% 100%'
        style['background-repeat'] = 'no-repeat'
        style['background-position'] = 'center center'
      }

      let diyStyle = this.dataParam.obj.diyStyle || ''
      if (diyStyle) {
        let ss = JSON.parse(diyStyle)
        Object.assign(style, ss)
      }

      return style
    },
    listyle() {
      return function (item, index) {
        let style = {}
        if (!this.dataParam || !this.dataParam.obj) {
          return style
        }
        let cc = this.dataParam.obj.columncount || 3
        let h = this.dataParam.obj.rowheight || 100
        style['width'] = 100 / cc + '%'
        style['height'] = h + 'px'
        style['display'] = 'flex'
        // 给每个li设置设置top值并保持每行的top值一致
        style['top'] = Math.floor((index + this.offsetIndex) / cc) * h + 'px'
        // 每行第一个不设置其left值，第二个至第columncount-1个设置其对应left的值
        if (index % cc === 0) {
        } else {
          style['left'] =
            (index % cc) * (this.$refs[this.ref].offsetWidth / cc) + 'px'
        }
        style['cursor'] = this.clickable ? 'pointer' : 'auto'
        let bgicon = ''
        if (this.dataParam.obj) {
          bgicon = this.dataParam.obj.bgicon || ''
        }

        if (
          bgicon &&
          (!this.dataParam.obj.bgpos || this.dataParam.obj.bgpos === '0')
        ) {
          bgicon = formatBg(bgicon)
          if (bgicon.startsWith('linear')) {
            style['background-image'] = bgicon
          } else {
            style['background-image'] = 'url(' + bgicon + ')'
          }
          style['background-size'] = '100% 100%'
          style['background-repeat'] = 'no-repeat'
          style['background-position'] = 'center center'
        }

        return style
      }
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.bcElement) {
      this.$refs.bcElement.innerHTML = ''
    }
    if (this.seI) {
      window.clearInterval(this.seI)
      this.seI = null
    }
    window.removeEventListener('resize', this.resizeWin, false)
    this.$refs[this.ref].removeEventListener(
      'mouseover',
      this.mouseoverEventFun,
      false
    )
    this.$refs[this.ref].removeEventListener(
      'mouseleave',
      this.mouseleaveEventFun,
      false
    )
  },
  watch: {},
  components: {
    DigitalFlop,
  },
  created() {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted() {},
  methods: {
    formatStatusHtml(item) {
      let statusHtmlJs = this.attrConfig.statusHtmlJs || ''
      let html = ''
      if (statusHtmlJs) {
        if (statusHtmlJs.indexOf('return ') === -1) {
          statusHtmlJs = 'return ' + statusHtmlJs
        }
        let fun = null

        try {
          fun = new Function('data', statusHtmlJs)
          html = fun(item)
        } catch (error) {
          // console.log(error)
        }
      }
      return html
    },
    formatPercentTitle(item) {
      let percentTitleJs = this.attrConfig.percentTitleJs || ''
      let html = ''
      if (percentTitleJs) {
        if (percentTitleJs.indexOf('return ') === -1) {
          percentTitleJs = 'return ' + percentTitleJs
        }
        let fun = null

        try {
          fun = new Function('data', percentTitleJs)
          html = fun(item)
        } catch (error) {
          // console.log(error)
        }
      }
      return html
    },
    interaction(item, event) {
      let label = this.dataParam.obj.labelName
      let value = item[label]
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
      }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
        // 改变组件大小时重新计算显示li的数量
        this.upp()
      }
    },
    loadChart(dataParam) {
      // console.log('dataParam', dataParam)
      this.radKey++
      this.dataParam = dataParam
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(
            this.$refs.commonElement,
            this.mode,
            dataParam.themeId
          )
        }
        let { defaultConfig } = this
        this.mergedConfig = deepMerge(
          deepClone(defaultConfig, true),
          this.dataParam.obj || {}
        )
        if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
          this.clickable = true
        }
      }
      this.autoScroll = this.mergedConfig.autoScroll
      this.calcData()
      if (this.autoScroll) {
        this.$nextTick(() => {
          this.autoScrollY()
          this.$refs[this.ref].removeEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs[this.ref].removeEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
          this.$refs[this.ref].addEventListener(
            'mouseover',
            this.mouseoverEventFun,
            false
          )
          this.$refs[this.ref].addEventListener(
            'mouseleave',
            this.mouseleaveEventFun,
            false
          )
        })
      } else {
        if (this.seI) {
          window.clearInterval(this.seI)
          this.seI = null
        }
      }
    },
    mouseoverEventFun() {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
    },
    mouseleaveEventFun() {
      if (this.autoScroll) {
        this.autoScrollY()
      }
    },
    autoScrollY() {
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
      this.seI = setInterval(() => {
        let refContainer = this.$refs[this.ref] || null
        if (refContainer) {
          if (
            refContainer &&
            refContainer.scrollHeight -
              (refContainer.scrollTop + refContainer.clientHeight) <
              1
          ) {
            refContainer.scrollTop = 0
          }
          refContainer.scrollTop += 1
        }
      }, 100)
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    upp() {
      if (this.$refs[this.ref]) {
        this.offset = this.$refs[this.ref].scrollTop || 0
        // 每次滚动时重新计算
        this.calcData()
      }
    },
    calcData() {
      // 获取arrayList数据
      let data = this.dataParam.data || []
      this.rowHeight = this.mergedConfig.rowheight || 70
      // 获取当前组件内容宽度并赋值
      this.offsetW = this.$refs['bcElement'].offsetWidth
      // 获取当前组件内容高度并赋值
      this.offsetH = this.$refs['bcElement'].offsetHeight
      // 计算当前高度能放几个li
      let count =
        Math.ceil(this.offsetH / this.rowHeight) * this.mergedConfig.columncount
      // 计算滚动后当前可是区域内第一个li的索引
      let index =
        Math.floor(this.offset / this.rowHeight) * this.mergedConfig.columncount
      // 将box的索引赋值给offsetIndex
      this.offsetIndex = index
      // 计算大容器（ul）的实际高度
      this.boxHeight =
        (data.length * this.rowHeight) / this.mergedConfig.columncount
      // 将处理过的数组赋值
      this.sliceData = data.slice(index, count * 2 + index)
    },
  },
}
</script>

<style lang="scss" scoped>
.bc-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  z-index: 1;
  // margin-top: 37px;
}

.bc-ul {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  .li {
    float: left;
    padding: 5px;
    list-style: none;
    position: absolute;
    .item {
      width: 100%;
      height: 100%;
      border: 1px solid #f1f4f5;
      border-radius: 4px;
      box-sizing: border-box;

      .title-container {
        width: 100%;
        height: 20%;
        display: flex;
        align-items: center;

        h2 {
          font-size: 16px;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        span {
          margin-left: 10px;
        }
      }

      .content {
        width: 100%;
        height: 60%;
        display: flex;
        justify-content: space-between;
        border-bottom: 1px solid #1d4791;

        .percent {
          width: 30%;
          height: 100%;
          font-size: 40px;

          .bg-img {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
          }
        }

        .bar {
          width: 65%;
          height: 100%;

          ul {
            width: 100%;
            height: 100%;
            list-style: none;

            li {
              width: 100%;
              height: 30%;
              list-style: none;

              .bar-title {
                display: flex;
                justify-content: space-between;
                margin-bottom: 3px;
              }

              .percent-bar {
                width: 100%;
                position: relative;
                > div {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  height: 5px;
                }
              }
            }
          }
        }
      }

      .bottom-content {
        width: 100%;
        height: 20%;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }
  }
}
</style>

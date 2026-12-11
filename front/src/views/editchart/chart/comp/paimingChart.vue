<template>
  <div class="paiming-chart"
       :ref="ref"
       :style="chartstyle">
    <div class="paimingsub"
         v-if="isVisibility">
      <div class="row-item"
           v-for="(item, i) in rows"
           :key="item.toString() + item.scroll"
           :style="`height: ${heights[i]}px;cursor: ${clickable ? 'pointer' : 'auto'}`"
           @click="interaction(item,i,$event)">
        <div class="left"
             v-if="mergedConfig && mergedConfig.showNo && mergedConfig.xuhaodirection ==='zuoyou'">
          <div class="rank"
               :style="tiaostyle(item)">{{xuhaotitle}}{{ item.ranking }}</div>
        </div>
        <div class="right">
          <div class="right-left">
            <div class="ranking-info"
                 :style="rankingInfoStyle">
              <div class="rank"
                   :style="tiaostyle(item)"
                   v-if="mergedConfig && mergedConfig.showNo && mergedConfig.xuhaodirection ==='shangxia'">{{xuhaotitle}}{{ item.ranking }}</div>
              <div class="info-name"
                   :title="item[mergedConfig.labelName]"
                   v-text="item[mergedConfig.labelName]" />
              <div class="right-right"
                   v-if="mergedConfig.showValue"
                   :style="rightStyle">
                {{ getValue(item) }}
              </div>
            </div>

            <div class="ranking-column"
                 :style="linestyle">
              <div class="inside-column"
                   :style="tiaobgstyle(item)"
                   :title="getValue(item)">
                <div class="shine"
                     :style="shineStyle" />
              </div>
              <div class="inside-qiu"
                   v-if="mergedConfig && mergedConfig.showInsideqiu"
                   :style="qiustyle(item)"
                   :title="getValue(item)">
              </div>
              <div class="inside-column"
                   :title="getValue(item)"
                   :style="tiaobg1style(item)">

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="paimingsub"
         v-else>
      <virtualized-list :items="rows"
                        :item-height="heights[0]"
                        v-if="heights && heights.length>0">
        <template v-slot="{ item, i}">
          <div class="row-item"
               :key="item.toString() + item.scroll"
               :style="`height: ${heights[i]}px;cursor: ${clickable ? 'pointer' : 'auto'}`"
               @click="interaction(item,i,$event)">
            <div class="left"
                 v-if="mergedConfig && mergedConfig.showNo && mergedConfig.xuhaodirection ==='zuoyou'">
              <div class="rank"
                   :style="tiaostyle(item)">{{xuhaotitle}}{{ item.ranking }}</div>
            </div>
            <div class="right">
              <div class="right-left">
                <div class="ranking-info"
                     :style="rankingInfoStyle">
                  <div class="rank"
                       :style="tiaostyle(item)"
                       v-if="mergedConfig && mergedConfig.showNo && mergedConfig.xuhaodirection ==='shangxia'">{{xuhaotitle}}{{ item.ranking }}</div>
                  <div class="info-name"
                       :title="item[mergedConfig.labelName]"
                       v-text="item[mergedConfig.labelName]" />
                  <div class="right-right"
                       v-if="mergedConfig.showValue"
                       :style="rightStyle">
                    {{ getValue(item) }}
                  </div>
                </div>
                <div class="ranking-column"
                     :style="linestyle">
                  <div class="inside-column"
                       :style="tiaobgstyle(item)"
                       :title="getValue(item)">
                    <div class="shine"
                         :style="shineStyle" />
                  </div>
                  <div class="inside-qiu"
                       :style="qiustyle(item)"
                       :title="getValue(item)">
                  </div>
                  <div class="inside-column"
                       :title="getValue(item)"
                       :style="tiaobg1style(item)">

                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </virtualized-list>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import { Base64 } from 'js-base64'
import VirtualizedList from 'vue-virtualized-list'

export default {
  name: 'paimingChart',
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
      clickable: false,
      ref: 'paimingElement',
      dataParam: {},
      defaultConfig: {
        data: [],
        rowNum: 5,
        waitTime: 2000,
        showNo: false,
        loopPlay: true,
        unit: '',
        labelName: '',
        valueName: ''
      },

      mergedConfig: null,
      rowsData: [],
      rows: [],
      heights: [],
      animationIndex: 0,
      animationHandler: '',
      updater: 0
    }
  },
  computed: {
    isVisibility () {
      if (this.mergedConfig) {
        return this.mergedConfig.loopPlay
      }
      return this.defaultConfig.loopPlay
    },
    rightStyle () {
      let style = {}
      if (this.mergedConfig) {
        let rightwidth = this.mergedConfig.rightwidth
        let valuefontSize = this.mergedConfig.valuefontSize
        style['width'] = rightwidth + 'px'
        style['font-size'] = valuefontSize + 'px'
      }
      return style
    },
    shineStyle () {
      let style = {}
      if (this.mergedConfig) {
        let color = this.mergedConfig.shinecolor || 'rgba(40, 248, 255,1)'
        style['background-image'] =
          'radial-gradient(' + color + ' 5%, transparent 80%)'
      }
      return style
    },
    xuhaotitle () {
      if (this.mergedConfig) {
        return this.mergedConfig.xuhaotitle || ''
      }
      return 'No.'
    },
    rankingInfoStyle () {
      let style = {}
      if (this.mergedConfig) {
        if (this.mergedConfig.xuhaodirection === 'zuoyou') {
          style['flex-direction'] = 'row'
          style['flex-wrap'] = 'wrap'
        }
        let labelfontSize = this.mergedConfig.labelfontSize
        style['font-size'] = labelfontSize + 'px'
      }
      return style
    },
    chartstyle () {
      let style = {}
      if (this.mergedConfig && !this.mergedConfig.loopPlay) {
        style['overflow-y'] = 'auto'
      }
      return style
    },
    tiaostyle () {
      return function (item) {
        let style = { padding: '10px', 'margin-right': '10px' }
        if (this.mergedConfig) {
          if (this.mergedConfig.xuhaostyle) {
            try {
              style = JSON.parse(this.mergedConfig.xuhaostyle) || {}
            } catch (e) {}
          }

          let tiaocolor = this.mergedConfig.tiaocolor || '#409fff'
          if (item._color) {
            tiaocolor = item._color
          }
          let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="67px" height="36px" viewBox="0 0 67 36" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>top1</title>
    <defs>
        <linearGradient x1="0%" y1="39.7545856%" x2="99.0082427%" y2="39.7545856%" id="linearGradient-1">
            <stop stop-color="${tiaocolor}" offset="0%"></stop>
            <stop stop-color="${tiaocolor}" stop-opacity="0.5" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="0%" y1="39.7545856%" x2="99.0082427%" y2="39.7545856%" id="linearGradient-2">
            <stop stop-color="${tiaocolor}" offset="0%"></stop>
            <stop stop-color="${tiaocolor}" stop-opacity="0.5" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="统一展示" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="统一展示-主机维度" transform="translate(-1480.000000, -501.000000)" fill-rule="nonzero">
            <g id="编组-42备份-9" transform="translate(1460.000000, 450.000000)">
                <g id="top1" transform="translate(20.000000, 51.000000)">
                    <path d="M66.5,0.5 L0.5,0.5 L0.5,35.5 L66.5,35.5 L66.5,0.5 Z M65.5,1.5 L65.5,34.5 L1.5,34.5 L1.5,1.5 L65.5,1.5 Z" id="矩形" fill="url(#linearGradient-1)" opacity="0.37719"></path>
                    <path d="M62.5,4.5 L4.5,4.5 L4.5,31.5 L62.5,31.5 L62.5,4.5 Z M61.5,5.5 L61.5,30.5 L5.5,30.5 L5.5,5.5 L61.5,5.5 Z" id="矩形" fill="url(#linearGradient-2)"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`
          bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
          const { themeId } = this.dataParam
          themeId !== 'white' && (style['border'] = '1px solid transparent')
          themeId !== 'white' &&
            (style['border-image'] = 'url(' + bg + ') 1 fill')

          let color = this.mergedConfig.xuhaoColor || '#409fff'
          style['color'] = color
        }

        style['padding-right'] = '10px'
        return style
      }
    },
    linestyle () {
      let style = {}
      style['width'] = '100%'
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.tiaoheight + 'px'
      }
      return style
    }
  },
  beforeDestroy () {
    const { stopAnimation } = this
    stopAnimation()
    this.dataParam = {}
    if (this.$refs.paimingElement) {
      this.$refs.paimingElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
    VirtualizedList
  },
  created () {},
  mounted () {},
  methods: {
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {
        x:
          event.clientX -
          this.$refs.paimingElement.getBoundingClientRect().left +
          10,
        y:
          event.clientY - this.$refs.paimingElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    getValue (item) {
      let res =
        this.mergedConfig.preunit +
        this.formatNum(item[this.mergedConfig.valueName]) +
        this.mergedConfig.unit
      if (res === 'null') {
        return ''
      } else {
        return res
      }
    },
    qiustyle (item) {
      let style = {}
      if (this.mergedConfig) {
        let color = this.mergedConfig.tiaocolor || '#409fff'
        if (item._color) {
          color = item._color
        }
        let bgcolor = this.mergedConfig.tiaobgcolor || '#0A2556'
        if (item.percent > 1) {
          let bg = `<?xml version="1.0" encoding="UTF-8"?>
                    <svg width="26px" height="26px" viewBox="0 0 26 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <title>圆</title>
                        <g id="统一展示" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                            <g id="统一展示-主机维度" transform="translate(-1802.000000, -511.000000)">
                                <g id="编组-42备份-9" transform="translate(1460.000000, 450.000000)">
                                    <g id="编组-8" transform="translate(21.000000, 51.000000)">
                                        <g id="编组-18" transform="translate(78.000000, 10.000000)">
                                            <g id="圆" transform="translate(243.000000, 0.000000)">
                                                <path d="M13,0 C20.1797017,0 26,5.82029825 26,13 C26,20.1797017 20.1797017,26 13,26 C5.82029825,26 0,20.1797017 0,13 C0,5.82029825 5.82029825,0 13,0 Z M13,1 C6.372583,1 1,6.372583 1,13 C1,19.627417 6.372583,25 13,25 C19.627417,25 25,19.627417 25,13 C25,6.372583 19.627417,1 13,1 Z" id="椭圆形" fill-opacity="0.3" fill="${bgcolor}" fill-rule="nonzero"></path>
                                                <circle id="椭圆形" fill="${bgcolor}" opacity="0.23647926" cx="13" cy="13" r="9"></circle>
                                                <circle id="椭圆形" fill="${color}" cx="13" cy="13" r="5"></circle>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </svg>`
          bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)

          style['background-image'] = 'url(' + bg + ')'
        } else {
        }
        if (item.percent >= 100) {
          style['left'] =
            'calc(' +
            item.percent +
            '% - ' +
            this.mergedConfig.tiaoheight * 0.9 +
            'px)'
        } else if (item.percent > 95) {
          style['left'] =
            'calc(' +
            item.percent +
            '% - ' +
            this.mergedConfig.tiaoheight * 0.9 +
            'px)'
        } else {
          style['left'] =
            'calc(' +
            item.percent +
            '% - ' +
            this.mergedConfig.tiaoheight * 0.8 +
            'px)'
        }

        style['width'] = this.mergedConfig.tiaoheight * 1.5 + 'px'
        style['height'] = this.mergedConfig.tiaoheight * 1.5 + 'px'
        style['top'] = ((this.mergedConfig.tiaoheight * 1.5) / 5) * -1 + 'px'
      }
      if (item._shineAble) {
        style['animation'] = 'opacityShine 2s'
        style['animation-iteration-count'] = 'infinite'
      }
      return style
    },
    tiaobgstyle (item) {
      let style = {}
      if (this.mergedConfig) {
        let color = this.mergedConfig.tiaocolor || '#00FFFF'
        if (item._color) {
          color = item._color
        }

        let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="260px" height="26px" viewBox="0 0 260 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>进度条</title>
    <defs>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-1">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0.1" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="统一展示" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="统一展示-主机维度" transform="translate(-1559.000000, -511.000000)" fill="url(#linearGradient-1)">
            <g id="编组-42备份-9" transform="translate(1460.000000, 450.000000)">
                <g id="编组-8" transform="translate(21.000000, 51.000000)">
                    <g id="进度条" transform="translate(78.000000, 10.000000)">
                        <path d="M1.99998521,10.9923077 L257.000022,10.0115384 C258.650504,10.0051904 259.99363,11.3380241 259.999978,12.9885059 C259.999993,12.9923373 260,12.9961686 260,13 C260,14.650494 258.66201,15.9884837 257.011516,15.9884837 C257.007685,15.9884837 257.003854,15.9884764 257.000022,15.9884616 L1.99998521,15.0076923 C0.894181767,15.0034392 1.35422866e-16,14.1058116 0,13 C-1.35422866e-16,11.8941884 0.894181767,10.9965608 1.99998521,10.9923077 Z"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`
        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)

        style['border-image'] = 'url(' + bg + ') 1 fill'

        style['width'] = item.percent + '%'
        style['height'] = this.mergedConfig.tiaoheight + 'px'
        style['z-index'] = 2
      }
      return style
    },
    tiaobg1style (item) {
      let style = {}
      if (this.mergedConfig) {
        let bgcolor = this.mergedConfig.tiaobgcolor || '#0A2556'

        let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="269px" height="26px" viewBox="0 0 269 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>进度条-底色</title>
    <g id="统一展示" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="统一展示-主机维度" transform="translate(-1559.000000, -556.000000)" fill="${bgcolor}">
            <g id="编组-42备份-9" transform="translate(1460.000000, 450.000000)">
                <g id="编组-8备份" transform="translate(21.000000, 96.000000)">
                    <g id="进度条-底色" transform="translate(78.000000, 10.000000)">
                        <path d="M1.99998618,10.9925651 L266.000021,10.0111523 C267.650716,10.0050159 268.993843,11.3381941 268.999979,12.988889 C268.999993,12.9925927 269,12.9962963 269,13 C269,14.6507064 267.661838,15.9888683 266.011132,15.9888683 C266.007428,15.9888683 266.003724,15.9888614 266.000021,15.9888477 L1.99998618,15.0074349 C0.894223689,15.0033243 1.35417785e-16,14.1057701 0,13 C-1.35417785e-16,11.8942299 0.894223689,10.9966757 1.99998618,10.9925651 Z"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`
        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)

        style['border-image'] = 'url(' + bg + ') 1 fill'
        style['width'] = 100 - item.percent + '%'
        style['height'] = this.mergedConfig.tiaoheight + 'px'
        style['z-index'] = 0
      }
      return style
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {
      this.calcHeights()
    },
    calcData () {
      this.stopAnimation()
      this.initMergeConfig()
      this.calcRowsData()
      this.calcHeights()

      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        this.animation(true)
      }
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
        this.clickable = true
      }
    },
    calcRowsData () {
      let { data, rowNum, valueName, reverseAble } = this.mergedConfig
      const value = data.map((e) => e[valueName])

      if (reverseAble) {
        let rate = 100
        let min = Math.min(...value) || 0
        if (min === 0) {
          let tem = [...value]
          tem.sort(function (a, b) {
            return a - b
          })
          min = tem[1] || 1
          rate = 80
        }
        data = data.map((row, i) => {
          let percent = row[valueName] > 0 ? (min / row[valueName]) * rate : 100
          return {
            ...row,
            ranking: i + 1,
            percent: percent
          }
        })
      } else {
        const max = Math.max(...value) || 0

        data = data.map((row, i) => {
          let percent = max > 0 ? (row[valueName] / max) * 100 : 0

          return {
            ...row,
            ranking: i + 1,
            percent: percent
          }
        })
      }

      const rowLength = data.length
      if (rowLength > rowNum && rowLength < 2 * rowNum) {
        // data = [...data, ...data]
      }
      data = data.map((d, i) => ({ ...d, scroll: i }))
      this.rowsData = data
      this.rows = data
    },
    calcHeights () {
      if (this.mergedConfig) {
        const { mergedConfig } = this
        let height = this.$refs.paimingElement.children[0].clientHeight
        let { rowNum, data } = mergedConfig
        if (data.length < rowNum) {
          // rowNum = data.length
        }
        const avgHeight = height / rowNum
        this.avgHeight = avgHeight
        this.heights = new Array(data.length).fill(avgHeight)
      }
    },
    async animation (start = false) {
      let {
        avgHeight,
        animationIndex,
        mergedConfig,
        rowsData,
        animation,
        updater
      } = this

      const { waitTime, rowNum } = mergedConfig

      const rowLength = rowsData.length

      if (rowNum >= rowLength) return

      if (start) {
        await new Promise((resolve) => setTimeout(resolve, waitTime))
        if (updater !== this.updater) return
      }

      const animationNum = 1

      let rows = rowsData.slice(animationIndex)
      rows.push(...rowsData.slice(0, animationIndex))

      this.rows = rows
      this.heights = new Array(rowLength).fill(avgHeight)

      await new Promise((resolve) => setTimeout(resolve, 300))
      if (updater !== this.updater) return
      this.heights.splice(0, animationNum, ...new Array(animationNum).fill(0))
      animationIndex += animationNum

      const back = animationIndex - rowLength
      if (back >= 0) animationIndex = back

      this.animationIndex = animationIndex
      this.animationHandler = setTimeout(animation, waitTime - 300)
    },
    stopAnimation () {
      const { animationHandler, updater } = this
      this.updater = (updater + 1) % 999999
      if (!animationHandler) return
      clearTimeout(animationHandler)
    },
    disposeDom () {
      this.stopAnimation()
    },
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
.paiming-chart {
  width: 100%;
  height: 100%;
  padding-bottom: 5px;
  padding-right: 5px;
  position: relative;
  overflow: hidden;
  z-index: 1;
  .paimingsub {
    overflow: hidden;
    height: inherit;
    width: 100%;
  }
  .row-item {
    transition: all 0.3s;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    overflow: hidden;
    .rank {
    }
    .left {
    }
    .right {
      flex: 1;
      overflow: hidden;
      height: 100%;
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: flex-start;
      .right-left {
        flex: 1;
        height: 100%;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        padding-right: 15px;
      }
      .right-right {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        overflow: hidden;
        height: 100%;
        padding-right: 15px;
      }
    }
  }

  .ranking-info {
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: center;
    .info-name {
      padding-bottom: 4px;
      box-sizing: border-box;
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: left;
    }
  }

  .ranking-column {
    position: relative;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    .inside-qiu {
      position: absolute;
      background-repeat: no-repeat;
      background-size: contain;
      z-index: 1;
    }
    .inside-column {
      position: relative;
      height: 6px;
      margin-bottom: 2px;
      overflow: hidden;
      display: inline-block;
      background-repeat: no-repeat;
      background-position: right;
    }
    .shine {
      position: absolute;
      left: 0%;
      top: 44%;
      height: 2px;
      width: 50px;
      transform: translateX(-100%);
      animation: shine 5s ease-in-out infinite alternate;
    }
  }
}

@keyframes shine {
  30% {
    left: 0%;
    transform: translateX(-100%);
  }

  100% {
    left: 100%;
    transform: translateX(0%);
  }
}
</style>

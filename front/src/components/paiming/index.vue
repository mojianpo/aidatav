<template>
  <div class="paiming"
       :ref="ref"
       :style="chartStyle">
    <div :style="leftimgStyle">
      <div :style="leftnameStyle">
        <span>{{data[mergedConfig.labelName]}}</span>
      </div>
      <div :style="lefttypeStyle">
        <span>{{mergedConfig.topName}}</span>
      </div>
    </div>
    <div :style="rightbarStyle">
      <div :style="righteachbarStyle"
           v-for="(it,ix) in items"
           @click.stop="interaction(it,ix,$event)"
           :key="ix+new Date()">
        <div :style="righteachbartitleStyle">
          <div style="white-space: nowrap;position: relative;text-align: left; font-size: 14px;
font-weight: 400; display:flex;"
               :title="it.type +'  '+it[mergedConfig.valuefield]">
            <div class="label">{{it.type}}</div>
            <div :style="righteachTextStyle(it)"
                 :title="it.type +'  '+it[mergedConfig.valuefield]"
                 v-if="mergedConfig.rightNumShow">
              {{ it[mergedConfig.valuefield] }}
            </div>
          </div>
        </div>
        <div :style="rightBgBarStyle">
          <div :style="righteachbarlineStyle(it)"
               :title="it.type +'  '+it[mergedConfig.valuefield]"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
import topbg from '@/assets/images/topbg.svg'

export default {
  name: 'paiming',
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
      ref: 'paimingElement',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: {},
      data: {},
      items: []
    }
  },
  computed: {
    chartStyle () {
      let style = {}
      style['width'] = '90%'
      style['height'] = '100%'
      style['display'] = 'flex'
      style['margin-right'] = '20%'
      return style
    },

    leftimgStyle () {
      let style = {}
      style['width'] = '20%'
      style['height'] = '100%'
      style['border'] = '1px solid transparent'
      if (this.dataParam.themeId === 'white') {
        style['border-image'] =
          'url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDJweCIgaGVpZ2h0PSIxNzRweCIgdmlld0JveD0iMCAwIDQyIDE3NCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDx0aXRsZT7mjpLooYzmoIfpopjog4zmma88L3RpdGxlPgogICAgPGcgaWQ9Iumhtemdoi0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0i5YWo5pmv5oC76KeIIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNTM4LjAwMDAwMCwgLTg2My4wMDAwMDApIiBmaWxsPSIjNEI2RUVGIiBmaWxsLXJ1bGU9Im5vbnplcm8iPgogICAgICAgICAgICA8ZyBpZD0i57yW57uELTQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUyMC4wMDAwMDAsIDgwNC4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSLmjpLooYzmoIfpopjog4zmma8iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE4LjAwMDAwMCwgNTkuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTM4LjQxNTMxNzUsMTY0LjQ0MjU4NiBMNDIsMTY3LjU3OTUyOCBMNDEuMzMwNjI5NCwxNjguMzI3MzMgTDM3LjUxMDQ3NzIsMTY0Ljk4Mjg4NyBMMzguNDE1MzE3NSwxNjQuNDQyNTg2IFogTTMuNjQ2NjI3NTQsMTY0LjM4NjY1OCBMNC41OTM4ODIyMSwxNjQuODkwMDA3IEwwLjY2OTM3MDYxOSwxNjguMzI3MzMgTDAsMTY3LjU3OTUyOCBMMy42NDY2Mjc1NCwxNjQuMzg2NjU4IFogTTQxLjMzMDYyOTQsNS4yMzEzODkwNCBMNDIsNS45NzkxOTA4NSBMMzguNDQ4NjQzMSw5LjA4NzQwMTAxIEwzNy42MTk1NDI4LDguNDc5MTg3NzggTDQxLjMzMDYyOTQsNS4yMzEzODkwNCBaIE0wLjY2OTM3MDYxOSw1LjIzMTM4OTA0IEw0LjM2NTY1MjQxLDguNDY3MjAzMjggTDMuNDQ2NjczOTksOC45OTU1MTk4NiBMMCw1Ljk3OTE5MDg1IEwwLjY2OTM3MDYxOSw1LjIzMTM4OTA0IFoiIGlkPSLlvaLnirYiPjwvcGF0aD4KICAgICAgICAgICAgICAgICAgICA8cG9seWdvbiBpZD0i6Lev5b6EIiBmaWxsLW9wYWNpdHk9IjAuMiIgcG9pbnRzPSIyMS4yMDcxOTQyIDAuNjExNzQ5NDUyIDM4LjM3NDkyMjkgMTIuNjI2OTM0MSAzOC4zNzQ5MjI5IDE2MS4zNzMwNjYgMjEuMjA3MTk0MiAxNzMuMzg4MjUxIDQuMDM5NDY1NTcgMTYxLjM3MzA2NiA0LjAzOTQ2NTU3IDEyLjYyNjkzNDEiPjwvcG9seWdvbj4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMzguODc5ODU2MSwxMi4zNjg1NzI0IEwyMS4yMDcxOTQyLDAgTDMuNTM0NTMyMzcsMTIuMzY4NTcyNCBMMy41MzQ1MzIzNywxNjEuNjMxNDI4IEwyMS4yMDcxOTQyLDE3NCBMMzguODc5ODU2MSwxNjEuNjMxNDI4IEwzOC44Nzk4NTYxLDEyLjM2ODU3MjQgWiBNMjEuMjA3MTk0MiwxLjIyMjk1ODgxIEwzNy44Njk5ODk3LDEyLjg4NDg3MzMgTDM3Ljg2OTk4OTcsMTYxLjExNDEyOCBMMjEuMjA2MTg0NCwxNzIuNzc2MDQyIEw0LjU0NDM5ODc2LDE2MS4xMTUxMjcgTDQuNTQ0Mzk4NzYsMTIuODgzODc0NiBMMjEuMjA3MTk0MiwxLjIyMjk1ODgxIFoiIGlkPSLot6/lvoTlpIfku70iPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+) 1 fill'
      } else {
        style['border-image'] = `url(${topbg}) 1 fill`
      }
      style['display'] = 'flex'
      style['margin-right'] = '0%'
      style['flex-direction'] = 'column'
      style['justify-content'] = 'space-between'
      style['align-items'] = 'center'
      return style
    },

    leftnameStyle () {
      let style = {}
      style['width'] = '100%'
      style['color'] = this.mergedConfig.leftNameColor || '#fff'
      style['font-size'] = (this.mergedConfig.leftNameSize || 14) + 'px'
      style['margin-top'] = '60%'
      style['display'] = 'flex'
      style['writing-mode'] = 'vertical-lr'
      style['text-orientation'] = 'upright'
      style['margin-left'] = (this.mergedConfig.leftNameMargin || 20) + '%'
      return style
    },

    lefttypeStyle () {
      let style = {}
      style['width'] = '100%'
      style['color'] = this.mergedConfig.leftTypeColor || '#fff'
      style['font-size'] = (this.mergedConfig.leftTypeSize || 14) + 'px'
      style['display'] = 'flex'
      style['justify-content'] = 'center'
      style['margin-bottom'] = '60%'
      return style
    },

    rightbarStyle () {
      let style = {}
      style['width'] = '80%'
      style['height'] = '100%'
      style['display'] = 'flex'
      style['flex-direction'] = 'column'
      style['justify-content'] = 'flex-start'
      return style
    },

    righteachbarStyle () {
      let style = {}
      style['width'] = '100%'
      style['padding-left'] = '5px'
      style['height'] = (this.mergedConfig.righteachbarHeight || 10) + '%'
      style['align-items'] = 'center'
      return style
    },

    righteachbartitleStyle () {
      let style = {}
      style['width'] = '100%'
      style['overflow'] = 'visible'
      style['line-height'] = '24px'
      style['color'] = this.mergedConfig.rightTitleColor || '#fff'
      style['font-size'] = (this.mergedConfig.rightTitleSize || 14) + 'px'
      return style
    },
    rightBgBarStyle () {
      let color =
        this.dataParam.themeId === 'white'
          ? '#4b6eef22'
          : 'rgba(52,252,255,0.1)'
      let css = ` width: 100%;
  background: ${color};`
      return css
    },

    righteachbarlineStyle () {
      return function (item) {
        let style = {}
        style['height'] = (this.mergedConfig.rightBarSize || 14) + 'px'

        style['width'] = item.percent + '%'
        if (this.dataParam.themeId === 'white') {
          style['background-image'] =
            'linear-gradient(243deg, #4B6EEF 0%, #4B6EEF00 100%)'
        } else {
          style['background-image'] =
            'linear-gradient(243deg, #34FCFF 0%, rgba(52,252,255,0.00) 95%)'
        }
        return style
      }
    },
    righteachTextStyle () {
      return function (item) {
        let style = {}
        style['vertical-align'] = 'middle'
        style['width'] = '40px'
        style['color'] = this.mergedConfig.rightNumColor || '#fff'
        style['font-size'] = (this.mergedConfig.rightNumSize || 14) + 'px'
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.paimingElement) {
      this.$refs.paimingElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {},
  methods: {
    interaction (item, i, event) {
      let label = 'type'
      let value = item[label]
      let pos = {
        x:
          event.clientX -
          this.$refs.paimingElement.getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs.paimingElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, this.data)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightMenu', label, value, pos, data)
    },
    getValue (item) {
      let res =
        this.formatNum(item[this.mergedConfig.valueName]) +
        this.mergedConfig.unit
      if (res === 'null') {
        return ''
      } else {
        return res
      }
    },
    tiaobgstyle (item) {
      let style = {}
      let color = this.mergedConfig.tiaocolor || '#409fff'

      if (this.mergedConfig.linejianbiancolor) {
        let bg = formatBg(this.mergedConfig.linejianbiancolor)
        if (bg.startsWith('linear')) {
          style['background-image'] = bg
        } else {
          if (bg.indexOf('http:') === 0) {
            bg = urlImageToBase64(bg)
          }
          style['background-image'] = 'url(' + bg + ')'
        }
      } else {
        style['background-color'] = color
      }
      style['width'] = item.percent + '%'
      style['height'] = this.mergedConfig.tiaoheight + 'px'
      return style
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    onResize () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      let data = this.dataParam.data || {}
      this.mergedConfig = dataParam.obj || {}
      if (this.mergedConfig.datafield) {
        const value = data[this.mergedConfig.datafield].map(
          e => e[this.mergedConfig.valuefield]
        )
        const max = Math.max(...value) || 0
        let items = []
        items = data[this.mergedConfig.datafield].map((row, i) => ({
          ...row,
          percent:
            max > 0
              ? parseFloat(
                (row[this.mergedConfig.valuefield] / max).toFixed(5)
              ) * 100
              : 0
        }))
        items.sort((a, b) => {
          return b.percent - a.percent
        })
        this.data = data
        this.items = items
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
    .left {
    }
    .right {
      flex: 1;
    }
  }

  .ranking-info {
    display: flex;
    width: 100%;
    font-size: 13px;
    justify-content: center;
    align-items: center;
    .info-name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .ranking-column {
    margin-top: 5px;

    .inside-column {
      position: relative;
      height: 6px;
      margin-bottom: 2px;
      border-radius: 1px;
      overflow: hidden;
    }

    .shine {
      position: absolute;
      left: 0%;
      top: 2px;
      height: 2px;
      width: 50px;
      transform: translateX(-100%);
      background: radial-gradient(rgb(40, 248, 255) 5%, transparent 80%);
      animation: shine 3s ease-in-out infinite alternate;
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
.label {
  flex: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}
</style>

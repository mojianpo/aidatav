<template>
  <div class="jianshuxing-chart"
       ref="jianshuxingtuElement"
       :style="rootStyle">
    <div class="note"
         v-for="(item,index) in dataParam.data"
         :key="index"
         :style="listyle(item)">
      <div class="item"
           :style="itemstyle"
           @click="interaction(item,$event)">
        <div class="label"
             :style="labelstyle(item,index)">{{getLabel(item)}}</div>
        <div class="value"
             :style="valuestyle(item,index)">
          {{getValue(item) }}
          <span :style="unitstyle(item,index)">{{getUnit(item)}}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat, isMob, formatBg, urlImageToBase64 } from '@/utils/index.js'

export default {
  name: 'shuxingChart',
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
      dataParam: {},
      itemWidth: 100,
      rowheight: 100,
      ref: 'jianshuxingtuElement'
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.obj) {
        style['justify-content'] = this.dataParam.obj.hdirect
        style['align-content'] = this.dataParam.obj.vdirect
      }
      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        style['width'] = this.itemWidth + '%'
        style['height'] = this.rowheight + 'px'
        if (this.dataParam && this.dataParam.obj) {
          style['justify-content'] = this.dataParam.obj.hdirect
          style['align-content'] = this.dataParam.obj.vdirect
        }
        return style
      }
    },
    itemstyle () {
      let style = {}
      let itembg = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTcycHgiIGhlaWdodD0iNDJweCIgdmlld0JveD0iMCAwIDE3MiA0MiIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNjMgKDkyNDQ1KSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT7ovrnmoYYyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSIwJSIgeTE9IjUwJSIgeDI9IjEwMCUiIHkyPSI1MCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwNzFCOSIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA3NUJCIiBvZmZzZXQ9IjE2JSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA4MkMxIiBvZmZzZXQ9IjMzJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA5NkNCIiBvZmZzZXQ9IjUwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBCM0RBIiBvZmZzZXQ9IjY4JSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBEOEVDIiBvZmZzZXQ9Ijg1JSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iMCUiIHkxPSI1MCUiIHgyPSIxMDAlIiB5Mj0iNTAlIiBpZD0ibGluZWFyR3JhZGllbnQtMiI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDcxQjkiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwNzVCQiIgb2Zmc2V0PSIxNiUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwODJDMSIgb2Zmc2V0PSIzMyUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwOTZDQiIgb2Zmc2V0PSI1MCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwQjNEQSIgb2Zmc2V0PSI2OCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRDhFQyIgb2Zmc2V0PSI4NSUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjAlIiB5MT0iNTAlIiB4Mj0iMTAwJSIgeTI9IjUwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTMiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA3MUI5IiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDc1QkIiIG9mZnNldD0iMTYlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDgyQzEiIG9mZnNldD0iMzMlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDk2Q0IiIG9mZnNldD0iNTAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMEIzREEiIG9mZnNldD0iNjglIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMEQ4RUMiIG9mZnNldD0iODUlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMEZGRkYiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0i5YiH5Zu+IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNTEuMDAwMDAwLCAtMzY1LjAwMDAwMCkiIGZpbGwtcnVsZT0ibm9uemVybyIgaWQ9Iui+ueahhjIiPgogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MS4wMDAwMDAsIDM2NS4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSLnvJbnu4QtMTciPgogICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGlkPSLot6/lvoQiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiIHBvaW50cz0iMTcwLjY5IDI3Ljk5IDE3MC42NyAyOC4wMiAxNzAuNjcgMzEuOSAxNzAuNjcgMzIuODUgMTcwLjY3IDM2LjMzIDg1LjIyIDM2LjMzIDgzLjc1IDM2LjM0IDgyLjYxIDM2LjM0IDgwLjI1IDMyLjg1IDc5LjYxIDMxLjkgNzguNDQgMzEuOSAxLjU4IDMxLjkgMS41OCAxOS42OCAwLjYxIDE5LjY4IDAuNjEgMzIuODUgNzkuMDggMzIuODUgODIuMDIgMzcuMTggODIuMSAzNy4zIDgzLjI2IDM3LjMgMTcwLjY3IDM3LjI4IDE3MS42MyAzNy4yOCAxNzEuNjMgMzYuMzMgMTcxLjYzIDMyLjg1IDE3MS42NSAzMi44NSAxNzEuNjUgMTkuNjggMTcwLjY5IDE5LjY4Ij48L3BvbHlnb24+CiAgICAgICAgICAgICAgICAgICAgPHBvbHlnb24gaWQ9Iui3r+W+hCIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0yKSIgcG9pbnRzPSIxNzAuNjkgNi40OSAxNjMuMjIgMC45NSAxNjEuNzggLTEuNzc2MzU2ODRlLTE0IDE2MC4wNSAtMS43NzYzNTY4NGUtMTQgMC42MSAtMS43NzYzNTY4NGUtMTQgMC42MSAxMy4wNCAxLjU4IDEzLjA0IDEuNTggMC45NSAxNjEuNDkgMC45NSAxNzAuNjkgNy42NCAxNzAuNjkgMTMuMDQgMTcxLjY1IDEzLjA0IDE3MS42NSA4LjI4IDE3MS42NSA3LjEzIj48L3BvbHlnb24+CiAgICAgICAgICAgICAgICAgICAgPHBvbHlnb24gaWQ9Iui3r+W+hCIgZmlsbD0iIzAwNzFCOSIgb3BhY2l0eT0iMC42IiBwb2ludHM9IjM0LjcxIDQwLjk4IDM2LjkzIDM5LjI2IDM0LjcxIDM1LjI4IC04LjE3MTI0MTQ2ZS0xNCAzNS4zNiAtOC4xNzEyNDE0NmUtMTQgNDEuMDUiPjwvcG9seWdvbj4KICAgICAgICAgICAgICAgICAgICA8cG9seWdvbiBpZD0i6Lev5b6EIiBmaWxsPSIjMDA3MUI5IiBvcGFjaXR5PSIwLjYiIHBvaW50cz0iNzUuMTMgNDAuOTUgNzcuOTEgMzcuMzMgNzUuMTggMzUuMjEgMzkuMTYgMzUuMjEgMzYuNzcgMzYuODIgMzkuMTUgNDAuOTIiPjwvcG9seWdvbj4KICAgICAgICAgICAgICAgICAgICA8cG9seWdvbiBpZD0i6Lev5b6EIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTMpIiBwb2ludHM9IjcyLjAyIDMuMDIgNzIuMDIgMy40NCAxNTYuMDIgMy40NCAxNTYuMDIgMi4zNCAxNTYuNzYgMi4zNCAxNTYuNzYgNC43OCAxNTYuMDIgNC43OCAxNTYuMDIgMy44NSA3Mi4wMiAzLjg1IDcyLjAyIDQuNDYgMy40IDQuNDYgMy40IDMuMDIiPjwvcG9seWdvbj4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+'

      if (this.dataParam && this.dataParam.obj) {
        style['padding-left'] = this.dataParam.obj.contentpadding + 'px'
        style['padding-right'] = this.dataParam.obj.contentpadding + 'px'
        if (this.dataParam.obj.itembg) {
          itembg = formatBg(this.dataParam.obj.itembg)
        }
      }
      style['border'] = '1px solid transparent'
      style[' border-image-slice'] = 1

      if (itembg.startsWith('linear')) {
        style['background-image'] = itembg
      } else if (itembg.startsWith('rgb')) {
        style['background-color'] = itembg
      } else {
        if (itembg.indexOf('http:') === 0) {
          itembg = urlImageToBase64(itembg)
        }
        style['border-image'] = 'url(' + itembg + ') 1 fill'
      }

      return style
    },
    iconStyle () {
      return function (item) {
        let style = {}
        let icon = item.icon
        if (icon) {
          style['background-image'] = 'url(' + icon + ')'
          style['height'] = '100%'
        }
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let labelfontSize = this.dataParam.obj.labelfontSize || 12
          let labelcolor = this.dataParam.obj.labelcolor || 'rgba(102, 102, 102, 1)'
          style['font-size'] = labelfontSize + 'px'
          // style['line-height'] = labelfontSize * 1.5 + 'px'
          style['color'] = labelcolor
        }

        // style['text-align'] = 'center'
        style['flex'] = '1'

        return style
      }
    },
    unitstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let unitfontSize = this.dataParam.obj.unitfontSize || 12
          let unitcolor = this.dataParam.obj.unitcolor || '#ff0000'
          style['color'] = unitcolor
          style['font-size'] = unitfontSize + 'px'
        }

        // style['text-align'] = 'center'
        style['width'] = '100%'

        return style
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        let border = 0
        let valueColor = ''
        if (this.dataParam && this.dataParam.obj) {
          let valuefontSize = this.dataParam.obj.valuefontSize || 12
          valueColor = this.dataParam.obj.valuecolor || '#ff0000'
          border = this.dataParam.obj.valueborder
          style['color'] = valueColor
          style['font-size'] = valuefontSize + 'px'
        }
        let shineAble = item._shineAble
        let _color = item._color
        if (shineAble) {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        if (_color) {
          style['color'] = _color
        }
        if (border) {
          if (_color) {
            style['border'] = border + 'px solid ' + _color
          } else {
            style['border'] = border + 'px solid ' + valueColor
          }
        }

        style['text-align'] = 'center'
        style['width'] = 'auto'
        style['min-width'] = '50px'
        style['padding'] = '5px 10px 5px 10px'
        style['border-radius'] = '4px'

        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.jianshuxingtuElement) {
      this.$refs.jianshuxingtuElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {

  },
  methods: {
    interaction (item, event) {
      let label = item[this.dataParam.obj.labelName]
      let value = item[this.dataParam.obj.valueName]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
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
      let columncount = 3
      let rowheight = 100
      if (this.dataParam && this.dataParam.obj) {
        columncount = this.dataParam.obj.columncount
        rowheight = this.dataParam.obj.rowheight + 20 || 100
      }
      if (isMob()) {
        if (columncount > 2) {
          columncount = 2
        }
      }
      if (columncount > 0) {
        this.itemWidth = 100 / columncount
      }

      this.rowheight = rowheight
    },
    getLabel (item) {
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item) {
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      if (item._str) {
        v = item._str
      }
      return v + ''
    },
    getUnit (item) {
      let unit = this.dataParam.obj.unit || ''
      if (this.dataParam.obj.unitfield) {
        let tmp = item[this.dataParam.obj.unitfield]
        if (tmp) {
          unit = tmp
        }
      }

      return unit
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcItemWidth()
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(this.$refs.commonElement, this.mode, dataParam.themeId)
        }
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.jianshuxing-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .note {
    padding: 10px;
    .item {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-direction: row;
      cursor: pointer;
      .left {
        flex: 0 0 50%;
        height: 100%;
        padding: 20px;
        overflow: hidden;
        text-align: left;
        .icon {
          background-repeat: no-repeat;
          background-size: 80% 80%;
          margin-right: 30%;
          background-position: center center;
        }
      }
      .right {
        flex: 0 0 50%;
        padding-left: 10%;
        height: 100%;
        overflow: hidden;
        text-align: right;
      }
      .label {
        margin: 0;
        align-self: center;
        text-align: left;
        padding-left: 5px;
        white-space: nowrap;
        overflow: hidden;
      }
      .value {
        margin: 0;
        align-self: center;
        white-space: nowrap;
        text-align: right;
        padding-right: 10px;
        overflow: hidden;
      }
    }
  }
}
.jianshuxing-chart::-webkit-scrollbar {
  display: none;
}
</style>

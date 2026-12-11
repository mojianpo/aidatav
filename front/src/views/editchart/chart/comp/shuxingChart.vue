<template>
  <div class="shuxing-chart"
       ref="shuxingElement"
       :style="rootStyle">
    <div class="note"
         v-for="(item,index) in datas"
         :key="index"
         :style="listyle(item)">
      <div class="item"
           :style="itemstyle"
           @click="interaction(item,$event)">
        <div class="left">
          <div class="icon"
               :style="iconStyle(item)"></div>
        </div>
        <div class="right">
          <div class="label"
               :style="labelstyle(item,index)"
               :title="getLabel(item)">{{getLabel(item)}}</div>
          <div class="value"
               :style="valuestyle(item,index)">
            {{getValue(item)}}<i :style="unitstyle(item,index)">{{getUnit(item)}}</i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { numberGolbalFormat, isMob, formatBg } from '@/utils/index.js'
import autoResize from '@/mixin/autoResize'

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
      datas: [],
      itemWidth: 100,
      rowheight: 100,
      itembg: '',
      ref: 'shuxingElement'
    }
  },
  computed: {
    rootStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        style['justify-content'] = this.dataParam.config.hdirect
        style['align-content'] = this.dataParam.config.vdirect
      }
      return style
    },
    listyle () {
      return function (item) {
        let style = {}
        style['width'] = this.itemWidth + '%'
        style['height'] = this.rowheight + 'px'
        if (this.dataParam && this.dataParam.config) {
          style['justify-content'] = this.dataParam.config.hdirect
          style['align-content'] = this.dataParam.config.vdirect
        }
        return style
      }
    },
    itemstyle () {
      let style = {}
      if (this.itembg) {
        style['border-image'] = 'url(' + this.itembg + ') 1 fill'
      }
      return style
    },
    iconStyle () {
      return function (item) {
        let style = {}
        let icon = item['icon']
        if (icon) {
          icon = formatBg(icon)
          style['background-image'] = 'url(' + icon + ')'
          style['height'] = '100%'
        }
        return style
      }
    },
    labelstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let labelfontSize = this.dataParam.config.labelfontSize || 12
          let labelcolor =
            this.dataParam.config.labelcolor || 'rgba(102, 102, 102, 1)'
          style['font-size'] = labelfontSize + 'px'
          // style['line-height'] = labelfontSize * 1.5 + 'px'
          style['color'] = labelcolor
          style['padding-top'] = this.rowheight * 0.2 + 'px'
        }

        // style['text-align'] = 'center'
        style['width'] = '100%'

        return style
      }
    },
    valuecolor () {
      return function (item, index) {
        let color = '#ff0000'
        if (this.dataParam && this.dataParam.config) {
        }

        return color
      }
    },
    valuestyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let valuefontSize = this.dataParam.config.valuefontSize || 12
          let valueColor = this.dataParam.config.valuecolor || '#ff0000'
          style['color'] = valueColor
          style['font-size'] = valuefontSize + 'px'
        }

        // style['text-align'] = 'center'
        style['width'] = '100%'

        return style
      }
    },
    unitstyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let unitfontSize = this.dataParam.config.unitfontSize || 12
          let unitcolor = this.dataParam.config.unitcolor || '#ff0000'
          style['color'] = unitcolor
          style['font-size'] = unitfontSize + 'px'
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.shuxingElement) {
      this.$refs.shuxingElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {
    this.itembg =
      'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjM5cHgiIGhlaWdodD0iODZweCIgdmlld0JveD0iMCAwIDIzOSA4NiIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNjMgKDkyNDQ1KSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT7ovrnmoYYzPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSIzMS42NjEyODA1JSIgeTE9IjQxLjYwMDQ4MjIlIiB4Mj0iNjcuNTE0NDAyMSUiIHkyPSI1OC42MTI1MDQ4JSIgaWQ9ImxpbmVhckdyYWRpZW50LTEiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjk3IiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iLTAuNjY2NjI3OTY2JSIgeTE9IjUwLjAwMDEzMzglIiB4Mj0iMTAwLjYxNTI5MiUiIHkyPSI1MC4wMDAxMzM4JSIgaWQ9ImxpbmVhckdyYWRpZW50LTIiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjk3IiBvZmZzZXQ9IjU1JSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSItMC4wMDQwNDIxNDA4NCUiIHkxPSI1MC4wMDA2MTQxJSIgeDI9Ijk5Ljk5MTMzMTYlIiB5Mj0iNTAuMDAwNjE0MSUiIGlkPSJsaW5lYXJHcmFkaWVudC0zIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjQiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjEiIG9mZnNldD0iOTclIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9Ii0wLjIzMzEzNTY3NSUiIHkxPSI0OS45NDEyNDU2JSIgeDI9IjEwMC4yNTM0MDglIiB5Mj0iNDkuOTQxMjQ1NiUiIGlkPSJsaW5lYXJHcmFkaWVudC00Ij4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjUiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjk3IiBvZmZzZXQ9IjU1JSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBzdG9wLW9wYWNpdHk9IjAuNSIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9Ii00LjQ5ODcxNDY1JSIgeTE9IjUwJSIgeDI9IjEwNC42MjcyNDklIiB5Mj0iNTAlIiBpZD0ibGluZWFyR3JhZGllbnQtNSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMEZGRkYiIHN0b3Atb3BhY2l0eT0iMCIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBzdG9wLW9wYWNpdHk9IjAuOTciIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSItNC42MjcyNDkzNiUiIHkxPSI1MCUiIHgyPSIxMDQuNDk4NzE1JSIgeTI9IjUwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTYiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwLjk3IiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iLTQuNDk4NzE0NjUlIiB5MT0iNTAlIiB4Mj0iMTA0LjQ5ODcxNSUiIHkyPSI1MCUiIGlkPSJsaW5lYXJHcmFkaWVudC03Ij4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwRkZGRiIgc3RvcC1vcGFjaXR5PSIwIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMEZGRkYiIHN0b3Atb3BhY2l0eT0iMC45NyIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9Ii0yLjc0OTc5ODczJSIgeTE9IjQwLjI0Nzg4NjclIiB4Mj0iOTUuNjIzMDgxMSUiIHkyPSI1OC4zNDM3ODgyJSIgaWQ9ImxpbmVhckdyYWRpZW50LTgiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDBGRkZGIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMEZGRkYiIHN0b3Atb3BhY2l0eT0iMC40IiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuWIh+WbviIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTI0MS4wMDAwMDAsIC0xNDEuMDAwMDAwKSIgaWQ9Iui+ueahhjMiPgogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMzguMDAwMDAwLCAxMzguMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iaW1hZ2UtbGluayIgb3BhY2l0eT0iMC43NSIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBzY3JlZW47Ij4KICAgICAgICAgICAgICAgICAgICA8aW1hZ2UgaWQ9ImltYWdlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjQ1IiBoZWlnaHQ9IjkyIiB4bGluazpocmVmPSJkYXRhOmltYWdlL3BuZztiYXNlNjQsaVZCT1J3MEtHZ29BQUFBTlNVaEVVZ0FBQVBVQUFBQmNDQVlBQUFDMm92TkRBQUFBQkdkQlRVRUFBTEdPZlB0Umt3QUFBRVJsV0VsbVRVMEFLZ0FBQUFnQUFZZHBBQVFBQUFBQkFBQUFHZ0FBQUFBQUE2QUJBQU1BQUFBQkFBRUFBS0FDQUFRQUFBQUJBQUFBOWFBREFBUUFBQUFCQUFBQVhBQUFBQUNVa2JUUUFBQVBpa2xFUVZSNEFlMmRpM2JqT0E1RXUzZjMvejk1c2l3NTExT0dRSXArSkxZazZLeGNBQWlDUUJGb3B6TnpadjkrZlgzOXFhY1lLQWFPdzhCL2psTktWVklNRkFOaW9JYTYrcUFZT0JnRC8zdFhQWC8vL0duL3E2Y1lPQ1lEN1MrMWIvdDc3Y3VIdW9iMW1FMWFWZDNId013Yy9OVGd2MlNvWndwb2xOUTM4MzE5VWQ3SFlTRDkxdmE1ZWVXQS8zM210OStlMURmL284RWRyUjNuK3FxU1lpQm5JQjNzNW5wamY4VndQL1JOUFJqbWJIQXpHMldQMXZBcExBYjJ4c0ROb0g0bnIxN1A3RjdiVjNOYVp1S1o0Yjc3bTVwRExWR0pTeUlKZnJzdGdJL2JTaTRHenNCQU5zellJb3FQeGRZK1dMdUxvN3VHMmdhYUFYVjBXVW1nazFEVXNaOEZ0K3AvNkFMUFF0N082NHgzaSs3b3NzcEZsM0NWWjNpWS92RzdkU1JONlNoNXBKTURQdWhud0ZmVWZOZGxub0hVSGRmb2Q0a3MxS3RlUWZZU0Y3KzIrTGNKaSt5TFBYbHFxQlgwTzRDajVOR3JMZmgvYno4MGpHb2RyVGtwbzRzYnJYbU1raitYQWU3UVVUSjZsdmxvTGZQL3N6blVyUnRwU0VmSmV2VnZwQ0ZuNklkcS9XeFByRG5xemtlOHZLaTdiOG43WVNEZUk3cHc5SHFGeXkvUW1qTjdmVzBsRDRlNmRTQk42Q2paaHhrWjFEcitPdEJsNldkNXZHNlhWYi9yOGFKY2Qva3N2QjJ0em5pSDZNTDQvak1vZm5xd2gwTWREbEFqK3NzUVI4UkgyNzE1Q1VkUjZFZERyeGtaVkswdVU3dHpnaXpFRnh2K2hmdGhnRHNrWSs1U0dGLzV5TVp3NHl1NzRyZ3VXL3AwaDdwRklCbWh2d3l4YkpKNTNVZHk3OUhhVkhLOUFCOXM5N3FSSXlwOWJKTEZCVHF5bzN5MGZsVE9WTitaSHI5cjNTbXZCbG16Sk1RSGJLYkwvVGZENWkvTnVrT3RLT0hSQWJ3TXNpTnJJTnU5R1pIbGMrU0grclpRSE1nSFhxUkx4Z2JLVGl6SjlleWZBZTVXOTgzOU05aXF6b2ViZGZZTXEwK0h1dTJrZ1lTOENvUU1NdFRTSlF2MWdONmdsNVYvUDBuMFg4ditwVmkzVjhRYUdOZmdRK3ZJN2lPNVo0OStwWDhHQS9HdVhkZGR1cTc1MGNNd2E0MTFjTG4vcGd5L3JkT2hYa0xmZm5BQTZNTXNHd010dWZmUWtLRDhYTzd0MjZOZFBGQmJKa2VlOEZXdGt0RmRaazFZeitjekVPODlaaHg3UU91eXhWYzk0TEhrTjN4bWhwckRPY3dIR0p1akRxUXBrV2xPN09Bd3VSMHVxaTV4RVZHMjBRTWZ3dmhxSCt1akdMWDJXUXh3Wjk0UFpPajlFR1hwOFZVczl5TTI4VzV3Tk5RRTFnWmtBcVA3Z0JPWUE0VzgrcEVpMnZFL0drYU9WRGQ4Z2RoVWUrUkZPbTljbDE3UGZoalFmZnRkZStiMFNiVFJJeEhwazhXL0xYWi9CRjhOdFp6OWxDREhnN1NNUHlnYlRja3dTNWVzaDdXTGR0R1I5NHBldTJxQUo1ZXg0UXZLQjA0aStwcGtIdm5WODVrTStMMGlDLzBsYzE5M0c3N1loTEpOM2Z0cXFEM0t0OHdCTVFIc2JPRkFHcE9CamloLzkyWC9FYkRIRVZ5QnFoVmZ5WENXSWV0Q1BYQjMwZXJ6RXhud3UrWE9RZjEwNjQvN3VsMHllNFRUOXo0ejFINFFDWUMrSmprMnBRWTZEalhKZ1RIRzNuVzRFZlplMVlpZlpMZ1F3cGRrdDd1ZjVIbyttd0h1MTN0QUE2MzdqWVB0bGJnL01WaVhUazlnVytIV1VIdFFaREFHb3dtRkRET0lEUi90bFh6RUIzNkVvemZXRHpkQ0gyeHhoQzhvV3oyZnpVRHNBeDlvN2hHZlVTWGVROXJISG1LczlvNkdtczBFWFcwMmd4OGdPYjQwcVZDUCsxOHN4L2xVYmVJTWhEK2hMdGJ0VFYwZTJiYmViOWVDblREQVBaT3VlcC83MTVvZVVMM2hEejNqdG1tNU45VHhFQUwyN0Zydk5hVVBORDc0RS9kSUtJNVVaOGFWdU1ET2hWSTczSUQrQnlDK0lIc0tQNWNCN3dQSkREUTk0T3U5S3VpVjNucHE3dzExNnR3eDBtZzA0d3dxRlBzNllVOWg1bUxoSStPT05jZFRrSE93SW5XM0d1ai90cGQ3OXZ2dkRiRGIzVi9mRHVrLzFucDJxSldjSDBxeWpzM2xXZ1IyYk1JalBUZWtKNFg1dXN2dzRzaDJiSzRqRis2SEFkMGpkODZkWWxNVmt2WGdjOUV1bjdKbGR2ZTV5dnFSNEJVUFNYb3NiR0JjYy8wb01oZlRxOGZYNFFWa0Q3cWoxdER4Sy94c0JuUmYvbkIvSUd2UkQ3dUcrS0huNXB1NlJYa2trQ2RGd200anNadTFwbVErK080T2pUdlZKUjY5dnNnclBsNm5iTDRucmkxNmMrajV1SC9KYjJUQWVrRlpjRjlaRDJndDJqM3owWnI3M2NoYjM5UVBCYlVUbERSRm1mbDRZaXR5Vk9lamF6ZEViWnh4NDF2Syt4aXdleHJkdXljWS9YenVYTmFlcUh1Y1JkNGE2dFVHTXlnUmtuRVpGOWJRejR5YkZ4SElnYy9pTUJDemM1VjcvZEV5bmhucUgwM3N4TUZya0k5LytmZmU4VjFmQ3ZjTzlXd3lzMzVIdmo1ZEJPOHpkUzVjdG8vaTlCa1c5N0YzTkx6ZVN5NnZLcnQzcUZjQnl2QlNCbXB3WDByblJ3V0xkeHYxbU94d2NLT3o2elhVenNiN1pGM3cxaVcvTDdzNitXNEcybVcrN1Q1cnFPKytycGRzR1AyWTlaSURLc2g1R2FpaGZ1L2R2KzFQOC9lV1hhZS9pb0gyN2JENmdxaWhmaFc3NHpqOC9XaDFBZU50dFhwd0J2U0grdFlmN0xGbm9yNmlxSVo2UmNsamhzWTBaSU1FaWpyMnduTXc0SVByY2xiOTFvQm5lMWEyR3VvVkpTOHhhSkI1SHduNGtzdDk1T0RhOHlzTTNIdS9kMzB4MUZEL3loM2VITEoxUVZ3NGVMTzVsR0pnaTRFYTZpMkdKdGJibERLb1lOelZzMGUvT01pTDNqNmlQZTRyL2ZNWmlIY1lkYThnNnhmWk1ydnZXK1FhNmhVbFR4dWNlTDhJdC9zaHVseGV0NWQ4SGdaNkE5N3JtU0V6TmRSRGVyWVhHK3NRRDJxVFpOZXpRTDJMekh6TGRrd0dabnBncTQ5V3pOUlFyeWlaTnpTMkkrRlJudzkyOGF4djdIc1oyNzkvYjdBZjdxVjdoM3Iyb0ZtLy9WL0pwUUt2VjNKOHZVNGZYR1FRdjk1RnMxNjRYd2JpWFZQSjZNNjl2K1FmZFdJc2VPOVEzMncrczlKWWhWaEg1QmxxUnBlby9jdDYrOWp5bXptcmZFN0V3RDFESFJ0V09qYVhEMDlmSzliclZyM295RnQ4TUtqQzdGV2NlbzdOQUQwd1c2WDMySERQUFVNOURIU1d4Y1pzSkJkZGlKelI0Y09yOWFqN25uc3YzUGVXdkc4R1JqM2tQZWJ5VGNXUERIVU0xa3VpWjc5SllFOUtLOGhyR3Ntc2dWNW1Oc3laVFZOZncrM01IVS9ldWwvMVQ5WkRReVptaDVyQW9JTDZnZGpCNGFGN1hHeUZlVzNJd2t6dWxjZ2xPa3BHMXo2WGUzSEt2azhHZnVWdWIvNFR3UjJlYU5yTzh0VXNQeVU5NjMvZCtPbENLOGhyUWhiMlpFcktMbEUyN0QxWkR2Z1FxM0JuRE9nT1c0UFFJNytXL2V3M3RSSWlPU0d5MnlYM250MDJhQ3MwcTlVNWNMbFh2K3ppZ05kMVpPSHlxQm1RQzR1QkxRWkNqdzcvZjNLeldMSEJYYy84VTl0ZW1qYVFSYTNDVEZhdDJHUGRES21qeS9KZjlQYUJQY1lvdlJpQWdWNmZMZXV6MzlReHlKYk80YnZGVnFEWGlDek1aTldKM1d2V2dES2tqaTdMZjlIYkIzYVBVZkt4R2RDZGI5MTcxbHRkVmtaL3A0NkIwQjJSdDVMcUp2Q0pDNjBvNmxKNnlNSk1kaC9KUE02Slh4ejJHMndLT3ZzTGo4TUFkNnYra1l5ZVZUaGF5L3hYdHBsdmFocDV0VGtZWnYzQ3RzOVNXeEZlQjdJd2s1VThkaS9FTDhZdkVmc05OZ1hkWTVSOGJBYnV2Zk9zejFLR1J0L1UyaEFEUlQwTnVrZGpLOHhyUTg0dzJtSzVmbG1TMFZOc1J1d3hUdW5Gd0VNTTlMNnBhZHhlMEszMTNyNlB0TGRpdkI3a0RLTXQxdU1ES2htOWgzRi82Y1VBRE5CcjZOT1lEWFVXTExOTkh4SWRXN0NYeG92eFozWGxFWEloTDBmSnZBck4ydWdZaGxnK3lPQm9YNjBkaUlIV0tQUUsrR3gxaXJNWmErdkg3MmVUNk81dm1XMG0xOTM4K2dWeXlURGFkRG8yeWIxaDdkbTE1L3EwUUI3cmFpL2hjQXo4MmoyL2VxaEozRkV5dXQvVVZOUDdoaGZMTVNmUGs3WE1GdE9RajlmaWN2UkZqM3V3Rng2TEFmcklxNktuc2pYM1E4WWZmUk5mUGRSK29DY3RtV1pIOW5YZjk1c3lPV1NZMldKdTFPUjI3WnV4RTkvM2xudzhCcmhuSWZLUFZqazcxTEZKcGZjUzlPU2ovS1BGM0JtYy9EUE1iREU4SEdRb1g4VmdMZTR0L1R3TWVDOUo3cjB3UXQrZ0M5VkgwMDgyMUk4MFlwYTQveEx1bjVhUmRNVitKUDUwUVhjNnhyeTEzVzJ1ejRUZXFvM1lNN0hLNTFnTTZPNTdyeXBsRFZtOXBBZThhQk9mMlZBVEtHdkE3QUQ1WVNleGlEN1ErSUlUYWI3VXhldENKbDhkNURLNkp6REtXM3Q5UGVvZXArUnpNS0FlMEVOZlJXUnRjWHJGUjIrb2lhMEdwVWxCMWh4SlhEYi9oc2FIT0tEc28zanNlelY2bnNpT0x1dHNkUEpRenJKbGlBL3I2TytvazdNTDM4OEFQZVNvR1pFZVg4ODI5bzEwZjkzM1JoNE50UUtRaUI5QTRKdEE1aXU3OXZsd3N3ZVVqeDZQZTdIODNDZTE2QVJrUjVmSkFoczYrVHBLbHAvYmZCOTJZaFNlaXdGNndWR3lEM1praEo0UjhrYWZxOTRjOEY5c282Rytidm9XQ0U0QW9TZnEva3FZdjBmTFJ6TDc1VWNNeVhxaWZyRSsvMGwrSGdsYmh0ams3N0owNnMyUWRVZkpQRDlWSC9FTFA1TUI3eUZrWWZiR0NtTFBTSSsydUdmUnQ0YWFRQVRMa0dRVjBHVU50dndaYnQrTHJEMi8vWkNqbzh2a2cwMjY4a1dYak41RDdhbW5HSEFHNkI5aEp1TkxmMGxIRnZJZ2c5aXZlRFBVeld2MG4xOVJrUGdxT1lKN290Y0Rtc0J3czlmM3VOOXZ5T1Nvc3lTalI0eTVhSjA2dFlidUtMdjdTSytuR0hBR1lwK2g0MFAvTUNzWnl0ZjkySHZGbTZHK1d2L2RKRk1XV0RaOUE1TVVLSCtlYUpOT0xOWklqajAvaVp5cE01QjcrR2dlaXZlYk5UMmFaKzM3ZlFib05aM3NNcG5RTjh4SWh2TEZqMzByN0EyMU84YmdETFBzL0dpTkxVc1dtL3lSUGY1dnlYNDJja1RsZ28yOElGRjJhb2pvdm5FL2E0WEZRSzgzMUUvMG1XWkpNc2hheElYTlpwVDk1bGtOdFp6YXlmSHdHRkFIK3FNZnNYdlA2bEJ6ak9mWTBvK0pXMmNxWC9uRXZOSEJMTUd0Mk5tZXNwMlRBZThqeWY0eTBFSmsxbUhMOTJOYmNEWFV0aG8zRVZRWWgxcmIxTkEwTlNpN3grbko4dnZwaDV5VVE1UTlML0tJTnRkZGxuL1VpVkZZRFBRWW9HY2NmWUJkZGg5a05kMVY5a1BTb1paejYzb2FIMzhGWUpqNVIxYStKaHQ3UU5hRk1ZR291KzlQeXpxYkhNa0RYV2RqaS9LTUxwOTZpb0VlQTFsdnljYnJ3K3h5dGk4OUl4MXE4L1JBbUdYVFlUN1lHZ2paaFF3SDJFelhKNHQzWGZ4aHdjOG1Yejh5eTFmcnZnLy96TVphWVRFUUdZajlndTRvbVRjT00zWlFqcExUcHp2VTJ0UzZQR3QrSGNnQXNCNi9wVmxQRC8wUTR5TTVkb244a0pvcWpjOWtJUFlOdXFQa3JYZXF1dTVRSjd0SmdDV0dtOEVXTWlnUjJaTmhqSnY1UEdNamw2MFltZDlzYnJOK1d6blUrdkVaOEY2UmpJN3NLRGJRa1dXUXJmdjgvZm9hcm10S2FYYkhLRXQzbXc1RTd4Nyt4b1ZuY2hzVDlzYWk2dWlQWjhCN0J6bEQyZHlPdkRuUVltRHptN3BGNi8wWURvTTZNQnRxclQ4elBNVC9UZlI4cjBUK1pnSjExbUVaaVAza09yTFFaWkdCUGpYUTJyQTUxTjlSR2V4dlZiQjZPTndIdytYVmhqSVVBeWRpZ1Bud2t0MkdETXJ2S2pmaEtudUFUTjc4OFR0dWFsUHFnOXFUdGMzWFlwaVo5V3hQMllxQnZUQXdHc0s0MXRYYlFsemJyUC91b1NaaUdHNlpzeUhPYklRb0xBYk94c0JvUUcvV0hobG15SHg0cUs4QjhtRm1XVmlEN1d5VWZGWUdib2EyUjhJencwek1wNGVhUU1MazI5dVhTeTRHaW9IQXdDdUdPSVNjKzBWWjNOVFRaeE9zNGU4eFdQWWpNVEE3RDYrdWVlcTMzNjgrOUYzRnZycU9pbGNNZkNJRCt0Yzc2eWtHaW9FRE1WQkRmYURMckZLS0FUSHdmeXc2SUR3OUZQZkNBQUFBQUVsRlRrU3VRbUNDIj48L2ltYWdlPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTIyMi44Nyw3NS4wMiBMMjIuMzQsNzUuMDIgQzE4Ljc1NDcwNzUsNzUuMDA5MDE4OSAxNS44NTA5ODExLDcyLjEwNTI5MjUgMTUuODQsNjguNTIgTDE2LjkyLDIzLjAyIEMxNi45MzY0NjIyLDE5LjQzODYxMzMgMTkuODM4NTkyMiwxNi41NDA5NDgxIDIzLjQyLDE2LjUzIEwyMjAuMTUsMTYuNTMgQzIyMy43Mjk3NywxNi41NDA5ODEgMjI2LjYyOTAxOSwxOS40NDAyMzAzIDIyNi42NCwyMy4wMiBMMjI5LjM1LDY4LjUyIEMyMjkuMzM5MDkzLDcyLjA5NzUzMDIgMjI2LjQ0NzQ4LDc0Ljk5ODA2ODUgMjIyLjg3LDc1LjAyIFoiIGlkPSLot6/lvoQiIHN0cm9rZT0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTkzLjY5LDQ3LjMgTDk1Ljc2LDIzLjYyIEM5NS45NTc4MDc5LDIxLjc3NDg0NzggOTUuMzU1MDUwNCwxOS45MzM0MzE4IDk0LjEwNDQ3MjMsMTguNTYyMzg1MSBDOTIuODUzODk0MSwxNy4xOTEzMzg0IDkxLjA3NTUxNzMsMTYuNDIyMjQ0NyA4OS4yMiwxNi40NSBMMjQuODcsMTYuNDUgQzIwLjgzMzE4MywxNi41MjkyMzE2IDE3LjQ4ODEyMywxOS42MDQxMTM4IDE3LjA3LDIzLjYyIEwxNS43LDY4LjQgQzE1LjUwNTUxMzgsNzAuMjQ0NDI3NiAxNi4xMDk0Miw3Mi4wODM5NDEyIDE3LjM1OTI3NTksNzMuNDU0MTk2IEMxOC42MDkxMzE4LDc0LjgyNDQ1MDkgMjAuMzg1NTA4OSw3NS41OTQ1MTQgMjIuMjQsNzUuNTcwNTY3OSBMNjQuODcsNzUuNTcwNTY3OSBMOTMuNjksNDcuMyBaIiBpZD0i6Lev5b6EIiBzdHJva2U9InVybCgjbGluZWFyR3JhZGllbnQtMikiIG9wYWNpdHk9IjAuNSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTkzLjYsNDIuMzQgTDk1LjY3LDE4LjY2IEM5NS44Njc4MDc5LDE2LjgxNDg0NzggOTUuMjY1MDUwNCwxNC45NzM0MzE4IDk0LjAxNDQ3MjMsMTMuNjAyMzg1MSBDOTIuNzYzODk0MSwxMi4yMzEzMzg0IDkwLjk4NTUxNzMsMTEuNDYyMjQ0NyA4OS4xMywxMS40OSBMMjQuNzMsMTEuNDkgQzIwLjY5MzE4MywxMS41NjkyMzE2IDE3LjM0ODEyMywxNC42NDQxMTM4IDE2LjkzLDE4LjY2IEwxNS41Niw1OS4wNyBDMTUuMjIsNjMuMDEgMTguMTYsNzAuNjEgMjIuMSw3MC42MSBMNjQuODEsNzAuNjEgTDkzLjYsNDIuMzQgWiIgaWQ9Iui3r+W+hCIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0zKSIgZmlsbC1ydWxlPSJub256ZXJvIiBvcGFjaXR5PSIwLjM1Ij48L3BhdGg+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMjE0LjIsODEuMDIgTDI5Ljg3LDgxLjAyIEMyNi4yOTAyMzAzLDgxLjAwOTAxOSAyMy4zOTA5ODEsNzguMTA5NzY5NyAyMy4zOCw3NC41MyBMMjQuNDYsMjcuOTUgQzI0LjQ2NTQ4OCwyNC4zNjYzMjU3IDI3LjM2NjMzODQsMjEuNDYxMDA1NiAzMC45NSwyMS40NSBMMjEzLjY1LDIxLjQ1IEMyMTcuMjM3NTY3LDIxLjQ1NTUwNjYgMjIwLjE0NDQ5MywyNC4zNjI0MzI1IDIyMC4xNSwyNy45NSBMMjIwLjY5LDc0LjUzIEMyMjAuNjc5MDE5LDc4LjEwOTc2OTcgMjE3Ljc3OTc3LDgxLjAwOTAxOSAyMTQuMiw4MS4wMiBaIiBpZD0i6Lev5b6EIiBzdHJva2U9InVybCgjbGluZWFyR3JhZGllbnQtNCkiIG9wYWNpdHk9IjAuMyI+PC9wYXRoPgogICAgICAgICAgICAgICAgPGxpbmUgeDE9IjEyNC4zNiIgeTE9IjM1LjMyIiB4Mj0iMTMyLjE0IiB5Mj0iMjcuNTQiIGlkPSLot6/lvoQiIHN0cm9rZT0idXJsKCNsaW5lYXJHcmFkaWVudC01KSI+PC9saW5lPgogICAgICAgICAgICAgICAgPGxpbmUgeDE9IjEyOC41NiIgeTE9IjM1LjMyIiB4Mj0iMTM2LjM0IiB5Mj0iMjcuNTQiIGlkPSLot6/lvoQiIHN0cm9rZT0idXJsKCNsaW5lYXJHcmFkaWVudC02KSI+PC9saW5lPgogICAgICAgICAgICAgICAgPGxpbmUgeDE9IjEzMi43NSIgeTE9IjM1LjMyIiB4Mj0iMTQwLjUzIiB5Mj0iMjcuNTQiIGlkPSLot6/lvoQiIHN0cm9rZT0idXJsKCNsaW5lYXJHcmFkaWVudC03KSI+PC9saW5lPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTkzLjY5LDQyLjA3IEw5NS43NiwxOC4zOSBDOTUuOTU3ODA3OSwxNi41NDQ4NDc4IDk1LjM1NTA1MDQsMTQuNzAzNDMxOCA5NC4xMDQ0NzIzLDEzLjMzMjM4NTEgQzkyLjg1Mzg5NDEsMTEuOTYxMzM4NCA5MS4wNzU1MTczLDExLjE5MjI0NDcgODkuMjIsMTEuMjIgTDI0Ljg3LDExLjIyIEMyMC44MzMxODMsMTEuMjk5MjMxNiAxNy40ODgxMjMsMTQuMzc0MTEzOCAxNy4wNywxOC4zOSBMMTUuNyw1OC44IEMxNS4zNiw2Mi43NCAxOC4zLDcwLjM0IDIyLjI0LDcwLjM0IEw2NC44Nyw3MC4zNCBMOTMuNjksNDIuMDcgWiIgaWQ9Iui3r+W+hCIgc3Ryb2tlPSJ1cmwoI2xpbmVhckdyYWRpZW50LTgpIj48L3BhdGg+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg=='
  },
  methods: {
    getUnit (item) {
      let unit = ''
      if (this.dataParam && this.dataParam.config) {
        unit = this.dataParam.config.unit || ''
      }
      if (this.dataParam.config.unitfield) {
        let tmp = item[this.dataParam.config.unitfield]
        if (tmp) {
          unit = tmp
        }
      }

      return unit
    },
    interaction (item, event) {
      let label = item.name
      let value = item[label]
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
      this.rightMenu(label, value, pos, item)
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
    calcItemWidth () {
      let columncount = 3
      let rowheight = 100
      if (this.dataParam && this.dataParam.config) {
        columncount = this.dataParam.config.columncount
        rowheight = this.dataParam.config.rowheight || 100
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
      return item.name
    },
    getValue (item) {
      let varr = item.value
      if (varr === null || varr === undefined || varr === 'undefined') {
        varr = []
      }
      let tmp = []
      if (varr.length > 0) {
        if (this.dataParam.config.formatterNum) {
          // v = d3.format(',')(v)
          varr.forEach(v => {
            v = numberGolbalFormat(this.dataParam.config.formatterNum, v)
            tmp.push(v)
          })
        } else {
          tmp = varr
        }
      }
      if (tmp.length === 1) {
        let v = tmp[0]
        if (v === null || v === undefined) {
          v = '  '
        }
        return v + ''
      } else {
        let value = ''
        tmp.forEach((v, index) => {
          if (v === null || v === undefined) {
            v = '  '
          }
          if (index === 0) {
            value += v
          } else {
            value += this.dataParam.config.splitcha + v
          }
        })
        return value
      }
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
      if (dataParam.config) {
        this.datas = dataParam.config.datas || []
      } else {
        this.datas = []
      }
      if (this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(
            this.$refs.commonElement,
            this.mode,
            dataParam.themeId
          )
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
.shuxing-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  .note {
    .item {
      width: 100%;
      height: 100%;
      border: 1px solid transparent;
      border-radius: 4px;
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
        padding-right: 10%;
        white-space: nowrap;
        text-overflow: ellipsis;
        height: 100%;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
      }
      .label {
        margin: 0;
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
      }
      .value {
        margin: 0;
        align-self: center;
        white-space: nowrap;
        overflow: hidden;
        padding-bottom: 10px;
      }
    }
  }
}
</style>

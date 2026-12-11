<template>
  <div :class="`yunkv-chart ${'theme-'+dataParam.themeId}`"
       ref="yunkvElement"
       @mousemove="uimouseenter($event)">
    <div class="line">
      <div class="line-text-c"
           :class="autoMove"
           v-for="(item,index) in curdatas"
           :key="'bg_' + index"
           :style="bgStyle(item,index)">
      </div>
      <div class="line-text-c"
           :class="autoMove"
           v-for="(item,index) in curdatas"
           :key="getLabel(item) + index + runAnimate"
           :style="subLineStyle(item,index)"
           @click="interaction(item,index,$event)">
        <div class="flex"
             :style="flexStyle(item,index)"
             @mouseout="mouseleave(item,$event)"
             @mousemove="mousemove(item,$event)">
          <span> {{getLabel(item)}} </span>
          <span :style="valueStyle(item,0)">{{getValue(item)}} </span>
        </div>
      </div>
    </div>
    <pager style="position: absolute;width: 100%;height: 50px;bottom: 0;left:0"
           class="pager"
           :mergedColor="mergedColor"
           :totalCount="totalCount"
           :pageClass="pageClass"
           :disabledClass="disabledClass"
           :activeClass="activeClass"
           :nextLinkClass="nextLinkClass"
           :prevLinkClass="prevLinkClass"
           :curpage="curpage"
           :pagesize="pagesize"
           @changepage="changepage" />
    <div class="tooltip"
         ref="tooltip"
         style="opacity: 0;">
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'
import {
  formatBg,
  numberGolbalFormat,
  urlImageToBase64
} from '@/utils/index.js'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import yun from '@/assets/images/yunedge.png'
import Pager from '@/components/Pager/index.vue'

export default {
  name: 'YunedgekvChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      totalCount: 0,
      mergedColor: null,
      runAnimate: false,
      activeIndex: -1,
      datas: [],
      curdatas: [],
      curpage: -1,
      dataParam: {},
      tooltip: null,
      pagesize: 7,
      $timerplayer: null,
      x: 0,
      y: 0,
      ref: 'yunkvElement',
      pageClass: null,
      disabledClass: null,
      activeClass: null,
      prevLinkClass: null,
      nextLinkClass: null,
      posArr: [
        { top: '25%', left: '25%' },
        { top: '38%', left: '45%' },
        { top: '25%', left: '65%' },
        { top: '58%', left: '25%' },
        { top: '63%', left: '45%' },
        { top: '13%', left: '45%' },
        { top: '57%', left: '65%' }
      ]
    }
  },
  computed: {
    curstart () {
      if (this.curpage < 0) {
        return 0
      } else {
        return this.curpage * 7
      }
    },
    autoMove () {
      if (this.dataParam && this.dataParam.obj) {
        return this.dataParam.obj.autoMove ? 'automove' : ''
      } else {
        return ''
      }
    },
    flexStyle () {
      return function (item, index) {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          style['bottom'] = this.dataParam.obj.yunedgebottom + 'px'
        }
        if (this.runAnimate) {
          style['animation-name'] = 'toscale4'
          style['animation-duration'] = '3s'
          style['animation-timing-function'] = 'linear'
          style['animation-iteration-count'] = 'infinite'
        }
        return style
      }
    },
    valueStyle () {
      return function (item, index) {
        let style = {}
        if (item) {
          let color = item._color || ''
          let shineAble = item._shineAble
          if (color) {
            style['color'] = color
          }
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        if (this.dataParam && this.dataParam.obj) {
          style['font-size'] = this.dataParam.obj.vfontSize + 'px'
        }
        return style
      }
    },
    bgStyle () {
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        style['border'] = '1px solid'
        let bg = yun
        // if (this.dataParam.themeId === 'white') {
        //   bg = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTMycHgiIGhlaWdodD0iMTMycHgiIHZpZXdCb3g9IjAgMCAxMzIgMTMyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPHRpdGxlPuWFqOaZr+aAu+iniOS4reW/g+S9jTwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjMuNDE3ODc3OTIlIiB5MT0iMTQuODgyODkzJSIgeDI9IjY4LjMxNTg0MzglIiB5Mj0iNzEuNzY5NjE4OCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0VFRUVFRSIgc3RvcC1vcGFjaXR5PSIwLjIxNjU5MjAwMiIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRDhEOEQ4IiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxyZWN0IGlkPSJwYXRoLTIiIHg9IjAiIHk9IjAiIHdpZHRoPSIxMzIiIGhlaWdodD0iMTMyIj48L3JlY3Q+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIxMi42MDEwNDc4JSIgeDI9IjM1LjY5MTkyMyUiIHkyPSI4Ni40MTM3MDkxJSIgaWQ9ImxpbmVhckdyYWRpZW50LTQiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjQURCRUZGIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiM0RTcyRkMiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC01Ij4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzUyRTlGMiIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjNkM5QUZGIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iNTMuMTc1NzYwMyUiIHkxPSIyMy45MjE5ODE4JSIgeDI9IjY4LjIxODg3MDQlIiB5Mj0iODYuODQ3NjI4NiUiIGlkPSJsaW5lYXJHcmFkaWVudC02Ij4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0I5QzhGRiIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMjA0OEREIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iMi44Nzg2MTIxNCUiIHkxPSI1MCUiIHgyPSI4OC45MTU0MDgxJSIgeTI9IjQ4LjA4Mzg5NDQlIiBpZD0ibGluZWFyR3JhZGllbnQtNyI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiM5NEU5RkYiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0FBQjVGRiIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLpobXpnaItMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuWFqOaZr+aAu+iniCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTY4OS4wMDAwMDAsIC0yMDcuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSLnvJbnu4QtMzkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU5NS4wMDAwMDAsIDE5Mi4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSLlhajmma/mgLvop4jkuK3lv4PkvY0iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDk0LjAwMDAwMCwgMTUuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPG1hc2sgaWQ9Im1hc2stMyIgZmlsbD0id2hpdGUiPgogICAgICAgICAgICAgICAgICAgICAgICA8dXNlIHhsaW5rOmhyZWY9IiNwYXRoLTIiPjwvdXNlPgogICAgICAgICAgICAgICAgICAgIDwvbWFzaz4KICAgICAgICAgICAgICAgICAgICA8dXNlIGlkPSLokpnniYgiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiIHhsaW5rOmhyZWY9IiNwYXRoLTIiPjwvdXNlPgogICAgICAgICAgICAgICAgICAgIDxnIGlkPSLnvJbnu4QtNDciIG1hc2s9InVybCgjbWFzay0zKSI+CiAgICAgICAgICAgICAgICAgICAgICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUuMDAwMDAwLCAxMS4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGlkPSLot6/lvoQtMjIiIHN0cm9rZT0ibm9uZSIgZmlsbD0iIzE5NTlEMCIgcG9pbnRzPSItNy4xMzY5Nzg3OGUtMTUgMjMuNzgwMjU5NCA1Ny45NDYzMTIxIDEwOS43OTMyMTIgNjUuNjE1MDgyOCAtMy4wNDczNzM3OWUtMTUiPjwvcG9seWdvbj4KICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGlkPSLot6/lvoQtMjMiIHN0cm9rZT0idXJsKCNsaW5lYXJHcmFkaWVudC01KSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTQpIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBwb2ludHM9IjEyMi4zMDUxNTEgMjAuNTAzOTI0MyA1Ny45NDYzMTIxIDEwOS43OTMyMTIgNTEuMTA0NTE2MiA1MS43MzgzMTk3Ij48L3BvbHlnb24+CiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cG9seWdvbiBpZD0i6Lev5b6ELTIxIiBzdHJva2U9IiM0QjZFRUYiIHN0cm9rZS13aWR0aD0iMSIgZmlsbC1vcGFjaXR5PSIwLjgiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtNikiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHBvaW50cz0iMCAyMy43ODAyNTk0IDU3Ljk0NjMxMjEgMTA5Ljc5MzIxMiA1MS4xMDQ1MTYyIDUxLjczODMxOTciPjwvcG9seWdvbj4KICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGlkPSLot6/lvoQtMTkiIHN0cm9rZT0iIzRCNkVFRiIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTcpIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBwb2ludHM9IjAgMjMuNzgwMjU5NCA1MS4xMDQ1MTYyIDUxLjczODMxOTcgMTIyLjMwNTE1MSAyMC41MDM5MjQzIDY1LjYxNTA4MjggMCI+PC9wb2x5Z29uPgogICAgICAgICAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4='
        // }
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.obj) {
          if (this.dataParam.obj.icon) {
            bg = formatBg(this.dataParam.obj.icon)
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
          }
          let rh = this.dataParam.obj.rowheight * 0.7
          style['width'] = rh + 'px'
          style['height'] = rh * 1 + 'px'
          if (this.dataParam.obj.animate) {
            style['animation-name'] = 'rotate-f'
            style['animation-duration'] = '10s'
            style['animation-timing-function'] = 'linear'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        if (bg.startsWith('linear')) {
          style['border-image'] = bg
        } else {
          style['border-image'] = 'url(' + bg + ') 1 fill'
        }
        return style
      }
    },
    subLineStyle () {
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        style['z-index'] = 1
        style['cursor'] = 'pointer'
        if (this.dataParam && this.dataParam.obj) {
          let rh = this.dataParam.obj.rowheight * 0.7
          style['width'] = rh + 'px'
          style['height'] = rh * 1.2 + 'px'
          style['font-size'] = this.dataParam.obj.fontSize * 0.8 + 'px'
          style['color'] = this.dataParam.obj.color
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.yunkvElement) {
      this.$refs.yunkvElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
    DigitalFlop,
    Pager
  },
  created () {},
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    changepage (page) {
      this.addVGFSData('pageNum', 'pageNum', page.curpage)
      this.addVGFSData('totalCount', 'totalCount', this.totalCount)
      this.curpage = page.curpage
      this.exec()
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.dataParam.obj.labelName
      let value = item[label]
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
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
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    getLabel (item) {
      if (!item || !this.dataParam.obj) {
        return ''
      }
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item) {
      if (!item || !this.dataParam.obj) {
        return ''
      }
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      return v + ''
    },
    mousemove (item, e) {
      var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
      var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY
      let content = item.srcitem[this.dataParam.obj.tooltip] || '{}'
      if (typeof content === 'string') {
        content = JSON.parse(content) || {}
      }
      let str = ''
      for (let it in content) {
        let key = it
        let value = content[it]
        str = str + key + ' : ' + value + '<br/>'
      }
      let html = str
      var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
      var currentX = 0
      var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
      var currentY = 0
      if (this.mode === 'preview') {
        currentX = x
        currentY = y
        if (x + tooltipWidth > document.body.clientWidth) {
          currentX = x - tooltipWidth
        }
        if (y + tooltipHeight > document.body.clientHeight) {
          currentY = y - tooltipHeight - 30
        }
        let border = '2px solid #e6e6e6'
        let background = '#08124A'
        let fcolor = this.dataParam.obj.tooltipColor
        if (this.dataParam.themeId === 'blue') {
          border = '2px solid #34FCFF'
          background = '#08124A'
          fcolor = this.dataParam.obj.tooltipColor
        } else {
          border = '1px solid rgba(0,0,0,0.12)'
          background = '#fff'
        }
        this.tooltip
          .html(html)
          .style('left', currentX + 30 + 'px')
          .style('top', currentY + 50 + 'px')
          .style('opacity', 1)
          .style('color', fcolor)
          .style('border', border)
          .style('background', background)
      } else {
        currentX = e.pageX
        if (e.pageX + tooltipWidth > document.body.clientWidth) {
          currentX = e.pageX - tooltipWidth
        }
        currentY = e.pageY
        if (e.pageY + tooltipHeight > document.body.clientHeight) {
          currentY = e.pageY - tooltipHeight - 30
        }
        let border = '2px solid #e6e6e6'
        let background = '#08124A'
        let fcolor = this.dataParam.obj.tooltipColor
        if (this.dataParam.themeId === 'blue') {
          border = '2px solid #34FCFF'
          background = '#08124A'
          fcolor = this.dataParam.obj.tooltipColor
        }
        this.tooltip
          .html(html)
          .style('left', currentX + 30 + 'px')
          .style('top', currentY + 30 + 'px')
          .style('opacity', 1)
          .style('color', fcolor)
          .style('border', border)
          .style('background', background)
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
    calcData () {
      let srcdata = this.dataParam.data || []
      if (srcdata && srcdata.length > 0) {
        let data = []
        for (let index = 0; index < srcdata.length; index++) {
          data.push(srcdata[index])
        }

        this.datas = data.sort((a, b) => {
          return b.number - a.number
        })
      } else {
        this.datas = []
      }
      // this.curpage = -1
      // this.addVGFSData('totalCount', 'totalCount', -1)
      this.calcCurdatas()
    },
    calcCurdatas () {
      // let lunboInterval = 10
      // if (this.dataParam && this.dataParam.obj) {
      //   lunboInterval = this.dataParam.obj.lunboInterval || 10
      // }
      // 数据分页组

      this.totalCount = this.datas.length
      this.exec()
      // if (this.$timerplayer) {
      //   window.clearInterval(this.$timerplayer)
      //   this.$timerplayer = null
      // }

      // this.$timerplayer = setInterval(() => {
      //   if (pagesize > 1) {
      //     exec()
      //   }
      // }, lunboInterval * 1000)
      // exec()
    },
    exec () {
      const size = this.pagesize
      const pagesize = parseInt((this.datas.length + size - 1) / size)
      let ds = []
      // this.curpage++
      if (this.curpage > pagesize) {
        this.curpage = 0
      }
      let start = (this.curpage - 1) * size
      // start
      if (start >= this.datas.length) {
        start = 0
        this.curpage = 0
      }
      for (
        let index = 0;
        index < size && index + start < this.datas.length;
        index++
      ) {
        ds.push(this.datas[start + index])
      }
      // self.runAnimate = true
      this.curdatas = ds
      // setTimeout(() => {
      //   self.runAnimate = false
      // }, 2000)
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      let tem = this.getVGFSData('pageNum', 'pageNum')
      if (!tem) {
        this.curpage = 1
      } else {
        this.curpage = parseInt(tem)
      }
      this.calcData()
      if (this.dataParam.themeId === 'white') {
        Object.assign(this, {
          pageClass: 'pageClass',
          disabledClass: 'disabledClass',
          activeClass: 'activeClass',
          prevLinkClass: 'prevLinkClass',
          nextLinkClass: 'nextLinkClass'
        })
      }
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
    onResize () {}
  }
}
</script>

<style lang="scss" scoped>
.yunkv-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;

  .text {
    position: absolute;
    bottom: 30px;
    left: 50%;
    z-index: 2;
  }
  .line {
    position: absolute;
    width: 100%;
    height: 100%;
    text-align: center;
    top: 0;
    left: 0;
    z-index: 1;
  }
  .line-text-c {
    position: absolute;
    display: inline-block;
    white-space: nowrap;
    text-align: left;
  }
  .flex {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    overflow: visible;
    position: relative;
    span {
      padding: 5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 120%;
      text-align: center;
    }
  }
}
::v-deep .pager {
  background: #0a173a35;
}
.theme-white ::v-deep .pager {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
}

.tooltip {
  height: auto;
  width: auto;
  font-size: 12px;
  line-height: 25px;
  position: fixed;
  text-align: left;
  border-radius: 5px;
  padding: 5px 15px;
  color: #666;
  background-color: #595959;
  pointer-events: none;
  transition: 0.5s;
  z-index: 10;
}
.automove {
  animation: rt 4s linear infinite;
}
@keyframes rt {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-4px);
  }
  100% {
    transform: translateY(0px);
  }
}
::v-deep .active {
  color: #34fcff;
}
::v-deep .pageClass,
::v-deep .prevLinkClass,
::v-deep .nextLinkClass {
  border: 1px solid rgba(0, 0, 0, 0.15) !important;
  border-radius: 4px;
  color: rgba(0, 0, 0, 0.85) !important;
}
::v-deep .disabledClass {
  border: 1px solid rgba(0, 0, 0, 0.05) !important;
  color: rgba(0, 0, 0, 0.35) !important;
  cursor: not-allowed;
}
::v-deep .activeClass {
  border: 1px solid #4b6eef44 !important;
  color: #4b6eef !important;
}
</style>

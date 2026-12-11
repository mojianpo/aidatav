<template>
  <div class="dateEvents-chart"
       :ref="ref">
    <div class="dateEvents-container"
         @mouseenter="dateMouseEnter"
         @mouseleave="dateMouseLeave">
      <div class="cal"
           style="border-right:1px solid #193f8a">
        <Calendar is-expanded
                  :is-dark="isDark"
                  :style="calendarStyle"
                  :from-page="fromPage"
                  :attributes="attrs"
                  @update:to-page="toPage"
                  @dayclick="dayclick" />
        <el-button class="revert"
                   v-show="!btnDisable"
                   icon="el-icon-back"
                   circle
                   type="primary"
                   size="mini"
                   @click="revert"></el-button>
      </div>
      <div class="events"
           ref="evtref"
           :style="evrtrefStyle">
        <ul class="events-list"
            ref="animated"
            style="top:0;transition:all .3s"
            v-if="events.length>0">
          <li class="ev-lis"
              v-for="(item,index) in events"
              :style="lisStyle"
              :key="index"
              @click="emitClick(item,index,$event)">
            <div :style="spanStyle(item)">{{formatDates(item.t_t)}}</div>
            <el-tooltip placement="right"
                        :disabled="toolTipDisable(item)">
              <div slot="content"
                   style="max-width:400px;line-height:20px">{{item.event}}</div>
              <!-- <div class="evts-content"
                   :style="conStyle">{{item.event}}</div> -->
              <p class="evts-content"
                 :style="conStyle">{{item.event}}</p>
            </el-tooltip>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { formatBg, urlImageToBase64, fittingString } from '@/utils/index'
import { formatDate } from '@/utils/commonDate'
import autoResize from '@/mixin/autoResize'
import { Calendar } from 'v-calendar'
// import { numberGolbalFormat } from '@/utils/index.js'
// import { Base64 } from 'js-base64'
// import $ from 'jquery'
/* eslint-disable*/
export default {
  name: 'dateEventsChart',
  props: {
    mode: {
      type: String,
      default: function() {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data() {
    return {
      ref: 'dateEventsElement',
      defaultConfig: {
        fontSize: 12,
        loopPlay: false,
        rowHeight: 40,
        contentPos: 0,
        rowNum: 5,
        waitTime: 2000,
        headerColor: '#fff',
        headerBGC: '#fff',
        liColor: '#fff',
        dateField: '',
        eventsField: '',
        isDark: false,
        nodataAble: false
      },
      dataParam: {},
      mergedConfig: {},
      events: [],
      allEvents: [],
      attrs: [],
      fromPage: {},
      dayIndex: {},
      animationTimer: null,
      btnDisable: true,
      clickable: false
    }
  },
  components: { Calendar },
  computed: {
    toolTipDisable() {
      return function({ event }) {
        if (event) {
          if (typeof event !== 'string') {
            event = event.toString()
          }
          if (this.mergedConfig) {
            if (this.$refs[this.ref]) {
              let len = this.$refs[this.ref].offsetWidth / 2 - 40
              let obj = fittingString(event, len, this.mergedConfig.fontSize)
              return !obj.fitted
            }
          }
        }
        return true
      }
    },
    calendarStyle() {
      let style = {}
      style['background-color'] = 'transparent'
      style['border-color'] = 'transparent'
      if (this.mergedConfig) {
        style['color'] = this.mergedConfig.calendarColor
      }

      return style
    },
    spanStyle() {
      return function(item) {
        let style = {}
        if (item.color) {
          style['background-color'] = `${item.color.bgColor}`
          style['border'] = `1px solid ${item.color.borderColor}`
        } else {
          style['background-color'] = 'rgba(0,0,0,0)'
          style['border'] = '1px solid rgb(1,166,180)'
        }
        style['display'] = 'inline-block'
        style['padding'] = '3px'
        style['color'] = this.mergedConfig.evtColor
        return style
      }
    },
    evrtrefStyle() {
      let style = {}
      if (!this.mergedConfig) {
        return
      }
      if (this.mergedConfig.loopPlay) {
        style['overflow'] = 'hidden'
      } else {
        style['overflow'] = 'auto'
      }
      return style
    },
    lisStyle() {
      let style = {}
      if (!this.mergedConfig) {
        return
      }
      style['font-size'] = this.mergedConfig.fontSize + 'px'
      style['height'] = this.mergedConfig.rowHeight + 'px'
      if (this.mergedConfig.liBgImage) {
        style['background-repeat'] = 'no-repeat'
        // style['background-position'] = 'center center'
        style['background-size'] = (this.mergedConfig.bgImageSize || 65) + '%'
        let borderImage = formatBg(this.mergedConfig.liBgImage)
        if (borderImage.indexOf('http:') === 0) {
          borderImage = urlImageToBase64(borderImage)
        }
        style['background-image'] = 'url(' + borderImage + ')'
      }
      style['cursor'] = this.clickable ? 'pointer' : 'auto'
      return style
    },
    conStyle() {
      let style = {}
      if (!this.mergedConfig) {
        return
      }
      style['position'] = 'relative'
      style['top'] = this.mergedConfig.contentPos + 'px'
      style['color'] = this.mergedConfig.evtColor

      return style
    }
  },
  watch: {},
  created() {},
  mounted() {},
  methods: {
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.isDark = dataParam.theme === 'blue' ? true : false
      this.initData()
      if (this.mergedConfig) {
        if (this.mergedConfig.emitKey && this.mergedConfig.emitKey.length > 0) {
          this.clickable = true
        } else {
          this.clickable = false
        }
      }
    },
    initData() {
      if (this.dataParam && this.dataParam.events) {
        const { events, mergedConfig } = this.dataParam
        this.mergedConfig = mergedConfig
        this.allEvents = JSON.parse(JSON.stringify(events))

        if (events) {
          this.fromPage = null
          if (!this.mergedConfig.isShowNowMonth) {
            this.dayIndex = {
              year: new Date(events[0].t_t).getFullYear(),
              month: new Date(events[0].t_t).getMonth()
            }
            let date = new Date(events[0].t_t)
            let y = date.getFullYear()
            let m = date.getMonth() + 1
            this.fromPage = {
              month: m,
              year: y
            }
          } else {
            this.dayIndex = {
              year: new Date().getFullYear(),
              month: new Date().getMonth()
            }
            this.fromPage = {
              month: new Date().getMonth() + 1,
              year: new Date().getFullYear()
            }
          }
          this.calcData()
        }
      }
    },
    calcData() {
      this.events = this.allEvents.filter(item => {
        let date = new Date(item.t_t)
        return (
          date.getFullYear() === this.dayIndex.year &&
          date.getMonth() === this.dayIndex.month
        )
      })
      this.transDatas()
    },
    transDatas() {
      let attrs = []
      let obj, style
      if (this.events && this.events.length > 0) {
        let evts = JSON.parse(JSON.stringify(this.events))
        evts.forEach((e, i) => {
          obj = {}
          if (e.t_t) {
            // console.log(e)
            style = {}
            // 此处设置背景颜色
            if (e.color) {
              style.background = e.color.bgColor
              style.border = `1px solid ${e.color.borderColor}`
              evts[i].bgColor = style.background
            } else {
              style.background = 'rgba(0,0,0,0)'
              style.border = `1px solid rgb(1,166,180)`
            }
            obj.dates = e.t_t
            obj.key = i + 'index'
            obj.highlight = {}
            obj.highlight.style = style
            attrs.push(obj)
          }
        })
        this.attrs = attrs
        this.animation()
      }
    },
    formatDates(time) {
      return formatDate(time, 'YMD')
    },
    dayclick(day) {
      if (this.btnDisable) {
        this.btnDisable = false
      }
      if (this.$refs['animated']) {
        this.$refs['animated'].style.transition = 'none'
        this.$refs['animated'].style.top = 0
      }
      this.events = this.allEvents.filter(item => {
        let date = new Date(item.t_t)
        return (
          date.getFullYear() === this.dayIndex.year &&
          date.getMonth() === this.dayIndex.month &&
          date.getDate() === day.day
        )
      })
      // this.transDatas()
    },
    toPage(e) {
      // console.log(e)
      this.dayIndex = { year: e.year, month: e.month - 1 }
      this.calcData()
    },
    revert() {
      this.events = this.allEvents.filter(item => {
        let date = new Date(item.t_t)
        return (
          date.getFullYear() === this.dayIndex.year &&
          date.getMonth() === this.dayIndex.month
        )
      })
      this.btnDisable = true
    },
    dateMouseEnter() {
      if (this.animationTimer) {
        clearInterval(this.animationTimer)
      }
    },
    dateMouseLeave() {
      this.animation()
    },
    animation() {
      if (this.animationTimer) {
        clearInterval(this.animationTimer)
      }
      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        let rowHeight = this.mergedConfig.rowHeight
        let { mergedConfig, events } = this
        let rowNum = Math.floor(this.$refs['evtref'].offsetHeight / rowHeight)
        if (this.$refs['animated']) {
          let animated = this.$refs['animated']
          const { waitTime } = mergedConfig
          const rowLength = events.length
          if (rowNum >= rowLength) {
            if (animated) {
              clearInterval(this.animationTimer)
              animated.style.transition = 'none'
              animated.style.top = 0
            }
            return
          } else {
            animated.style.transition = 'top .3s'
            if (animated) {
              this.events.push(...this.events)
              clearInterval(this.animationTimer)
              this.animationTimer = setInterval(() => {
                if (
                  parseInt(animated.style.top) * -1 ===
                  rowHeight * (this.events.length / 2)
                ) {
                  // console.log(animated)
                  animated.style.transition = 'none'
                  animated.style.top = 0
                  let a = animated.offsetHeight // 告诉浏览器此处需要重绘
                  animated.style.transition = 'top .3s'
                }
                animated.style.top =
                  parseInt(animated.style.top) - rowHeight + 'px'
              }, waitTime)
            }
          }
        }
      }
    },
    emitClick(item, index, event) {
      let label = item.t_t
      let value = item.event
      let data = {
        label: label,
        value: value,
        row: item
      }
      try {
        if (!event) {
          event = window.event
        }
      } catch (e) {}
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }

      this.rightMenu(label, value, pos, data)
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize() {
      if (this.animationTimer) {
        clearInterval(this.animationTimer)
        this.initData()
      }
    },
    resizeWin() {
      if (this.animationTimer) {
        clearInterval(this.animationTimer)
        this.initData()
      }
    }
  },
  beforeDestroy() {
    if (this.animationTimer) {
      clearInterval(this.animationTimer)
    }
    this.dataParam = {}
  }
}
</script>

<style lang="scss" scoped>
::v-deep .vc-day-content {
  font-weight: normal !important;
}
::v-deep .vc-title {
  font-weight: normal !important;
}

.revert {
  position: absolute;
  right: 7%;
  top: 200px;
  z-index: 99999;
}
.dateEvents-chart {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  .dateEvents-container {
    width: 100%;
    height: 100%;
    display: flex;
    // align-items: center;
    justify-content: space-between;
    .cal {
      position: relative;
      width: 50%;
      min-width: 272px;
      min-height: 270px;
      // box-sizing: border-box;
      padding: 0 10px;
      margin-top: 10px;
      // display: flex;
      // align-items: center;
    }
    .events::-webkit-scrollbar {
      display: none;
    }
    .events {
      width: 50%;
      height: 100%;
      overflow: auto;
      position: relative;
      .events-list {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        box-sizing: border-box;
        padding: 20px;
        list-style: none;
        // transition: all 0.3s; // height: 40px;
        .ev-lis {
          width: 100%;
          list-style: none;
          // display: flex;
          // flex-direction: column;
          .evts-content {
            // display: inline-block;
            width: 100%;
            // height: 15px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
  }
}
</style>

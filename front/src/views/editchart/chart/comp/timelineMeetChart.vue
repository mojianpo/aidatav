<template>
  <div class="timelineMeet-chart"
       :ref="ref"
       @mouseenter="mouseenter"
       @mouseleave="mouseleave">
    <div class="options-container">
      <div class="active-left"
           @click="prevMeet">
        <i class="el-icon-arrow-left"></i>
      </div>
      <div class="scroll-tabs">
        <ul class="opt-ul"
            ref="autoChangeDom"
            style="left:0">
          <li v-for="(i,index) in meetingList"
              :key="i"
              :style="meetlistStyle(i)"
              v-text="i"
              @click="changeMeet(i,index)"></li>
        </ul>
      </div>
      <div class="active-right"
           @click="nextMeet">
        <i class="el-icon-arrow-right"></i>
      </div>
    </div>
    <div class="week-container">
      <div :class="checkActive(index)"
           v-for="(w,index) in week"
           :key="w"
           :style="weekStyle(index)"
           v-text="w"
           @click="weekCheck(index)"></div>
    </div>
    <div class="timeline-container"
         :ref="refdom">
      <div class="bg-container">
        <ul>
          <li class="timeline-li"
              :style="timelineStyle"
              v-for="(item, index) in timelines"
              :key="index">
            <div>{{ item }}</div>
            <span class="line"
                  :style="lineStyle"></span>
          </li>
        </ul>
      </div>
      <div class="events">
        <div class="evts"
             v-for="(t,index) in evts"
             :key="index"
             :style="evtsStyle(t)">
          {{t.startTime}}-{{t.endTime}}
        </div>
      </div>
    </div>
  </div>

</template>

<script>
// import { formatVars } from '@/utils/index'
// import { formatDate } from '@/utils/commonDate'
import autoResize from '@/mixin/autoResize'
import { setInterval, clearInterval } from 'timers'
// import Calendar from 'v-calendar/lib/components/calendar.umd'
/* eslint-disable*/
export default {
  name: 'timelineMeetChart',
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
      ref: 'timelineMeet',
      refdom: 'timeline',
      dataParam: {},
      mergedConfig: {},
      checkMeet: '',
      activeIndex: 0,
      timelineDom: null,
      animatedTimer: null,
      autoChangeIndex: 0,
      meetingList: [],
      data: [],
      timelines: [
        '8:00',
        '9:00',
        '10:00',
        '11:00',
        '12:00',
        '13:00',
        '14:00',
        '15:00',
        '16:00',
        '17:00',
        '18:00',
        '19:00',
        '20:00',
        '21:00',
        '22:00',
        '23:00'
      ],
      week: [
        '星期一',
        '星期二',
        '星期三',
        '星期四',
        '星期五',
        '星期六',
        '星期日'
      ],
      evts: []
    }
  },
  computed: {
    timelineStyle() {
      let style = {}
      if (this.timelineDom) {
        style['height'] =
          (this.timelineDom.offsetHeight - 30) / this.timelines.length + 'px'
      }
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.leftTimefontSize + 'px'
        style['color'] = this.mergedConfig.leftTimeColor
      }
      return style
    },
    lineStyle() {
      let style = {}
      if (this.mergedConfig) {
        style['background-color'] = this.mergedConfig.timelineColor
      }
      return style
    },
    checkActive() {
      return function(index) {
        let clas = {}
        if (this.mergedConfig && this.mergedConfig.activeStyle === '') {
          if (index === this.activeIndex) {
            clas['active'] = true
          } else {
            clas['active'] = false
          }
        }
        return clas
      }
    },
    weekStyle() {
      return function(index) {
        let style = {}
        if (this.mergedConfig) {
          style['background-color'] = this.mergedConfig.weekBgColor
          style['color'] = this.mergedConfig.weekColor
          if (this.$refs[this.refdom]) {
            style['width'] = this.$refs[this.refdom].offsetWidth / 7 - 5 + 'px'
          }
          if (
            this.mergedConfig.activeStyle &&
            this.mergedConfig.activeStyle !== ''
          ) {
            try {
              let obj = JSON.parse(this.mergedConfig.activeStyle)
              if (typeof obj === 'object') {
                if (index === this.activeIndex) {
                  Object.assign(style, obj)
                }
              }
            } catch (e) {}
          }
        }
        return style
      }
    },
    evtsStyle() {
      return function(time) {
        let style = {}
        let { startTime, endTime } = time
        // startsTime
        let initHours = 8
        let initMins = 0
        let start = startTime.split(':')
        let sumMin =
          parseInt(start[0] - initHours) * 60 + parseInt(start[1] - initMins)
        let end = endTime.split(':')
        let sumEnd =
          parseInt(end[0] - start[0]) * 60 + parseInt(end[1] - start[1])
        //
        let offsetPos = sumMin / 960
        let endHeight = sumEnd / 960
        if (this.timelineDom) {
          let top = (this.timelineDom.offsetHeight - 30) * offsetPos
          let height = (this.timelineDom.offsetHeight - 30) * endHeight
          style['top'] = top + 'px'
          style['height'] = height + 'px'
        }
        let defaultColors = {
          bgColor: 'rgba(103,90,44,0.6)',
          brcolor: 'rgb(217,178,43)'
        }
        style['border'] = `1px solid ${defaultColors.brcolor}`
        style['background-color'] = defaultColors.bgColor
        if (this.mergedConfig) {
          style['width'] = this.mergedConfig.blockWidth
          style['border-radius'] = this.mergedConfig.blockRadius + 'px'
          style['font-size'] = this.mergedConfig.fontSize + 'px'
          style['color'] = this.mergedConfig.fontColor
          style['justify-content'] = this.mergedConfig.textPos
          if (this.mergedConfig.keyset && this.mergedConfig.keyset !== '') {
            if (time.color) {
              let color = time.color
              style['border'] = `1px solid ${color.borderColor}`
              style['background-color'] = color.bgColor
            }
          }
        }
        return style
      }
    },
    meetlistStyle() {
      return function(i) {
        let style = {}
        let ref = this.$refs[this.refdom]
        let uldom = this.$refs['autoChangeDom']
        if (!this.mergedConfig) return
        if (ref) {
          if (this.mergedConfig.meetMaxNum) {
            style['width'] =
              uldom.offsetWidth / this.mergedConfig.meetMaxNum - 10 + 'px'
          } else {
            style['width'] = uldom.offsetWidth / 4 - 10 + 'px'
          }
          style['height'] = 30 + 'px'
          style['line-height'] = 30 + 'px'
          style['cursor'] = 'pointer'
          style['text-align'] = 'center'
          if (
            this.mergedConfig.meetActiveStyle &&
            this.mergedConfig.meetActiveStyle !== ''
          ) {
            try {
              let obj = JSON.parse(this.mergedConfig.meetActiveStyle)
              if (typeof obj == 'object') {
                if (this.checkMeet === i) {
                  Object.assign(style, obj)
                }
              }
            } catch (error) {}
          }
          if (
            this.mergedConfig.meetStyle &&
            this.mergedConfig.meetStyle !== ''
          ) {
            try {
              let obj = JSON.parse(this.mergedConfig.meetStyle)
              if (typeof obj == 'object') {
                Object.assign(style, obj)
              }
            } catch (e) {}
          }
        }
        return style
      }
    }
  },
  watch: {
    checkMeet: {
      handler(newval) {
        this.filterTimeline()
      }
    }
  },
  created() {},
  mounted() {
    if (this.$refs[this.refdom]) {
      this.timelineDom = this.$refs[this.refdom]
    }
  },
  methods: {
    changeMeet(i, index) {
      this.checkMeet = i
      this.autoChangeIndex = index
    },
    weekCheck(i) {
      this.activeIndex = i
      this.filterTimeline()
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.initData()
      this.autoChangeIndex = 0
      this.autoChange()
      if (this.$refs['autoChangeDom']) {
        this.$refs['autoChangeDom'].style.left = 0
      }
    },
    autoChange() {
      clearInterval(this.animatedTimer)
      if (this.mergedConfig.loopPlay) {
        let autochangeDom = this.$refs['autoChangeDom']
        let liref = this.$refs[this.refdom]
        this.animatedTimer = setInterval(() => {
          if (this.meetingList) {
            this.nextMeet()
            this.checkMeet = this.meetingList[this.autoChangeIndex]
          }
        }, 4000)
      } else {
        if (this.animatedTimer) {
          clearInterval(this.animatedTimer)
        }
      }
    },
    initData() {
      if (this.dataParam) {
        const { mergedConfig, meetHeaders, datass } = this.dataParam
        this.mergedConfig = mergedConfig
        if (mergedConfig && mergedConfig.keyset) {
          let ragulars = JSON.parse(mergedConfig.keyset)
          if (ragulars && ragulars.length > 0 && datass && datass.length > 0) {
            for (let i = 0; i < datass.length; i++) {
              let js = ''
              let keys = []
              let values = []
              let fun = null
              for (let k in datass[i]) {
                keys.push(k + '')
                values.push(datass[i][k])
              }
              ragulars.forEach(c => {
                js = `return ${c.value}`
                try {
                  fun = new Function(...keys, js)
                  let flag = fun(...values)
                  if (flag) {
                    datass[i].color = {
                      borderColor: c.borderColor,
                      bgColor: c.bgColor
                    }
                  }
                } catch (e) {
                  // console.log(e)
                }
              })
            }
          }
        }
        if (meetHeaders) {
          this.meetingList = meetHeaders
          if (datass.length > 0) {
            this.data = [...datass]
            if (
              this.data &&
              this.data.length > 0 &&
              this.data[0] !== undefined
            ) {
              this.checkMeet = this.data[0]._mName
              this.filterTimeline()
            }
          }
        }
      }
    },
    filterTimeline() {
      let filtertime = this.data.filter(
        item =>
          item._mName === this.checkMeet && item._wk - 1 === this.activeIndex
      )
      let evts = []
      filtertime.forEach(t => {
        if (t.color) {
          t._timeDis.forEach((i, index, arr) => {
            arr[index].color = { ...t.color }
          })
        }
        evts.push(...t._timeDis)
      })
      this.evts = evts
    },
    mouseenter() {
      if (this.animatedTimer) {
        clearInterval(this.animatedTimer)
      }
    },
    mouseleave() {
      if (this.mergedConfig && this.mergedConfig.loopPlay) {
        this.autoChange()
      }
    },
    prevMeet() {
      let autochangeDom = this.$refs['autoChangeDom']
      let liref = this.$refs[this.refdom]
      this.autoChangeIndex--
      if (
        this.autoChangeIndex >= this.mergedConfig.meetMaxNum - 1 &&
        this.mergedConfig.meetMaxNum < this.meetingList.length
      ) {
        if (autochangeDom && liref) {
          let left = parseFloat(autochangeDom.style.left)
          let width = liref.offsetWidth / this.mergedConfig.meetMaxNum - 10
          autochangeDom.style.left = left + width + 'px'
        }
      }
      if (this.autoChangeIndex <= 0) {
        this.autoChangeIndex = 0
        if (autochangeDom && liref) {
          autochangeDom.style.left = 0
        }
      }
      this.checkMeet = this.meetingList[this.autoChangeIndex]
    },
    nextMeet() {
      let autochangeDom = this.$refs['autoChangeDom']
      let liref = this.$refs[this.refdom]
      this.autoChangeIndex++
      if (
        this.autoChangeIndex >= this.mergedConfig.meetMaxNum &&
        this.mergedConfig.meetMaxNum < this.meetingList.length
      ) {
        if (autochangeDom && liref) {
          let left = parseFloat(autochangeDom.style.left)
          let width = liref.offsetWidth / this.mergedConfig.meetMaxNum - 10
          autochangeDom.style.left = left - width + 'px'
        }
      }
      if (this.autoChangeIndex > this.meetingList.length - 1) {
        this.autoChangeIndex = 0
        if (autochangeDom && liref) {
          autochangeDom.style.left = 0
        }
      }
      this.checkMeet = this.meetingList[this.autoChangeIndex]
    }
  },

  beforeDestroy() {
    if (this.animatedTimer) {
      clearInterval(this.animatedTimer)
    }
  }
}
</script>

<style lang="scss" scoped>
.timelineMeet-chart {
  width: 100%;
  height: 100%;
  position: relative;

  .options-container {
    width: 96%;
    height: 30px;
    position: absolute;
    bottom: 13px;
    z-index: 99999;
    overflow: hidden;
    display: flex;
    justify-content: space-between;
    .active-left {
      width: 5%;
      line-height: 30px;
      font-size: 20px;
      text-align: center;
      cursor: pointer;
    }
    .active-right {
      width: 5%;
      line-height: 30px;
      font-size: 20px;
      text-align: center;
      cursor: pointer;
    }
    .scroll-tabs {
      width: 90%;
      overflow: hidden;
      .opt-ul {
        display: flex;
        flex-wrap: nowrap;
        // justify-content: space-between;
        position: relative;
        transition: left 0.3s;

        > li {
          background-color: #102659;
          flex-shrink: 0;
          margin-right: 10px;
          border: 1px solid transparent;
          box-sizing: border-box;
          transition: all 0.3s;
        }
      }
    }
  }

  .bg-container {
    width: 100%;
    height: 100%;
  }
  .timeline-container {
    width: 100%;
    height: 100%;
    position: relative;
  }
  ul,
  li {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .timeline-li {
    position: relative;
    display: flex;
    /* align-items: center; */
  }
  .line {
    width: 100%;
    height: 2px;
    background-color: #1f2647;
    margin-left: 10px;
  }
  .events {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
  }
  .evts {
    position: absolute;
    width: 100px;
    height: 200px;
    /* background-color: blue; */
    border: 1px solid blue;
    left: 41px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    padding: 0 10px;
    /* top: 20px; */
  }
  .week-container {
    width: 100%;
    height: 30px;
    line-height: 30px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    > div {
      width: 70px;
      background-color: #0b1a47;
      text-align: center;
      font-size: 14px;
      color: #8ea5cd;
      transition: 0.3s;
      border: 2px solid transparent;
      cursor: pointer;
    }
  }
}

.active {
  color: #fff !important;
  border-bottom-color: #00d5da !important;
}
</style>

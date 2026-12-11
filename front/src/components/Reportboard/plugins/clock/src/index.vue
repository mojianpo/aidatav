<!--test.vue-->
<template>
  <div ref="ChartRef" />
</template>

<script>
/*eslint-disable */
import $ from 'jquery'
export default {
  name: 'QkClock', // 这个名字很重要，它就是未来的标签名
  props: {
    clock: {
      type: Object,
      default: () => {
        return {
          fontsize: 18,
          color: 'rgba(0, 0, 0, 1)',
          clockformat: 'YYYY/MM/DD HH:mm:ss',
          showWeek: false,
          weekpos: '0',
          showicon: false,
          iconfontsize: 18,
          iconfontcolor: 'rgba(0, 0, 0, 1)',
          hdirect: 'center',
          icontop: 0
        }
      }
    }
  },
  data() {
    return {}
  },
  watch: {
    clock: {
      handler(newVal, oldVal) {
        this.intervalTime()
      },
      deep: true,
      immediate: true
    }
  },
  computed: {},
  created() {},
  mounted() {
    window.setInterval(() => {
      this.intervalTime()
    }, 1000)
    if (this.intervalTime()) {
      window.clearInterval(this.intervalTime())
    }
  },
  methods: {
    intervalTime() {
      let date = new Date()
      let vWeek = [
        '星期天',
        '星期一',
        '星期二',
        '星期三',
        '星期四',
        '星期五',
        '星期六'
      ]
      let vw = date.getDay()
      let year = date.getFullYear()
      let month = date.getMonth() + 1
      let day = date.getDate()
      let hours = date.getHours()
      let minutes = date.getMinutes()
      let seconds = date.getSeconds()
      if (month < 10) {
        month = `0${month}`
      }
      if (day < 10) {
        day = `0${day}`
      }
      if (hours < 10) {
        hours = `0${hours}`
      }
      if (minutes < 10) {
        minutes = `0${minutes}`
      }
      if (seconds < 10) {
        seconds = `0${seconds}`
      }
      let w = vWeek[vw]
      let html = ''
      if (this.clock.showicon) {
        let fs = this.clock.iconfontsize
        let color = this.clock.iconfontcolor
        let tp = this.clock.icontop
        html += ` <?xml version="1.0" encoding="UTF-8"?>
<svg style="width: ${fs}px;height: ${fs}px;color: ${color};transform:translateY(${tp}px)" viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>shijian</title>
    <g id="控件" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="xinjian" transform="translate(-240.000000, -150.000000)">
            <g id="shijian" transform="translate(240.000000, 150.000000)">
                <rect id="矩形" x="0" y="0" width="20" height="20"></rect>
                <path  style="fill: ${color};" d="M10,0 C15.5228475,0 20,4.4771525 20,10 C20,15.5228475 15.5228475,20 10,20 C4.4771525,20 0,15.5228475 0,10 C0,4.4771525 4.4771525,0 10,0 Z M10,2 C5.581722,2 2,5.581722 2,10 C2,14.418278 5.581722,18 10,18 C14.418278,18 18,14.418278 18,10 C18,5.581722 14.418278,2 10,2 Z M10,6 C10.5522847,6 11,6.44771525 11,7 L11,10 L14,10 C14.5522847,10 15,10.4477153 15,11 C15,11.5522847 14.5522847,12 14,12 L10,12 C9.44771525,12 9,11.5522847 9,11 L9,7 C9,6.44771525 9.44771525,6 10,6 Z" id="形状结合" ></path>
            </g>
        </g>
    </g>
</svg>  &nbsp;`
      }
      if (this.clock.clockformat === 'YYYY-MM-DD HH:mm:ss') {
        html += `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
      } else if (this.clock.clockformat === 'YYYY-MM-DD') {
        html += `${year}-${month}-${day}`
      } else if (this.clock.clockformat === 'YYYY-MM') {
        html += `${year}-${month}`
      } else if (this.clock.clockformat === 'MM-DD') {
        html += `${month}-${day}`
      } else if (this.clock.clockformat === 'HH:mm:ss') {
        html += `${hours}:${minutes}:${seconds}`
      } else if (this.clock.clockformat === 'HH:mm') {
        html += `${hours}:${minutes}`
      } else if (this.clock.clockformat === 'YYYY/MM/DD HH:mm:ss') {
        html += `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`
      }
      if (this.clock.showWeek) {
        if (this.clock.weekpos === '1') {
          if (html === '') {
            html = w
          } else {
            html = `${html}<br/>${w}`
          }
        } else {
          if (html === '') {
            html = w
          } else {
            html = `${html} &nbsp;${w}`
          }
        }
      }
      $(this.$refs['ChartRef']).html(html)
    }
  }
}
</script>

<style lang="scss" scoped>
.qk-clock {
  word-break: break-all;
}
</style>

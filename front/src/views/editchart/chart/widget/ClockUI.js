import * as d3 from 'd3'

function ClockUI (obj) {
  this.obj = obj
  this.$timer = null
}

ClockUI.prototype.init = function () {
  var self = this
  let del = d3.select(self.obj.el)
  del.selectAll('div').remove()

  let clock = del
    .append('div')
    .style('height', '100%')
    .style('width', '100%')
    .style('display', 'flex')
    .style('flex-direction', 'row')
    .style('align-items', 'center')
    .style('justify-content', self.obj.hdirect || 'center')
    .style('font-size', self.obj.fontsize + 'px')
    .style('color', self.obj.color)
    .style('margin', '0 auto')
    .style('text-align', 'center')
    .style('overflow', 'auto')
    .style('overflow-y', 'hidden')
    .style('white-space', 'nowrap')

  let intervalTime = () => {
    let date = new Date()
    let vWeek = ['星期天', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
    let vw = date.getDay()
    let year = date.getFullYear()
    let month = date.getMonth() + 1
    let day = date.getDate()
    let hours = date.getHours()
    let minutes = date.getMinutes()
    let seconds = date.getSeconds()
    if (month < 10) {
      month = '0' + month
    }
    if (day < 10) {
      day = '0' + day
    }
    if (hours < 10) {
      hours = '0' + hours
    }
    if (minutes < 10) {
      minutes = '0' + minutes
    }
    if (seconds < 10) {
      seconds = '0' + seconds
    }
    let w = vWeek[vw]
    let html = ''
    if (self.obj.showicon) {
      let fs = self.obj.iconfontsize
      let color = self.obj.iconfontcolor
      html += `<i class="el-icon-date" style="font-size: ${fs}px;color: ${color};"></i> &nbsp;`
    }
    if (self.obj.clockformat === 'YYYY-MM-DD HH:mm:ss') {
      html += year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds
    } else if (self.obj.clockformat === 'YYYY-MM-DD') {
      html += year + '-' + month + '-' + day
    } else if (self.obj.clockformat === 'HH:mm:ss') {
      html += hours + ':' + minutes + ':' + seconds
    } else if (self.obj.clockformat === '') {
    }
    if (self.obj.showWeek) {
      if (self.obj.weekpos === '1') {
        if (html === '') {
          html = w
        } else {
          html = html + '<br/><br/>' + w
        }
      } else {
        if (html === '') {
          html = w
        } else {
          html = html + ' &nbsp;' + w
        }
      }
    }
    clock.html(function (d, index) {
      return html
    })
  }

  self.$timer = setInterval(intervalTime, 1000)
}

ClockUI.prototype.dispose = function () {
  var self = this
  if (self.$timer) {
    clearInterval(self.$timer)
    self.$timer = null
  }
  let del = d3.select(self.obj.el)
  del.selectAll('div').remove()
}
export { ClockUI }

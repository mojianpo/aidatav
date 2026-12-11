import * as d3 from 'd3'
import Storage from '@/utils/storage'
import defaultIcon from '../widget/timelinenode.png'
import { getUrlParam } from '@/utils/index'

function TimelineUI (obj, instance) {
  this.obj = obj
  this.$timer = null
  this.instance = instance
}
TimelineUI.prototype.init = function () {
  let self = this
  if (this.$timer) {
    clearInterval(this.$timer)
  }
  this.$timer = null
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove()

  let data = JSON.parse(JSON.stringify(self.obj.datas))
  let datalen = data.length
  let dl = datalen - 1
  if (dl <= 0) {
    dl = 1
  }

  let linelegth = (self.obj.width - 2 * self.obj.sideMargin - self.obj.nodeSize * 2) / dl

  let top = self.obj.height / 2 - 20
  let left = self.obj.width / 2 + 10
  let vAble = self.obj.verhor !== 'horizontal'

  var imgbase64 = function (d) {
    if (!d) {
      return defaultIcon
    }
    let tenantid = getUrlParam('t') || ''
    if (!tenantid && Storage.getItemObj(Storage.CUR_PO)) {
      tenantid = Storage.getItemObj(Storage.CUR_PO).tenantId || ''
    }
    if (tenantid === '') {
      tenantid = 'bes'
    }

    // let url = window.g.vue_app_media_api + '/' + tenantid + '/pm/image/' + d.type + self.obj.iconType
    let base64 = ''
    let body = JSON.stringify({ url: d, type: '' })
    let rurl = window.g.vue_app_base_api + '/api/v1/image/convertToBase64?synckey=' + window.g.synckey
    let request = new XMLHttpRequest()
    request.open('post', rurl, false)
    request.setRequestHeader('Content-Type', 'application/json')

    request.onreadystatechange = function () {
      let data = JSON.parse(request.responseText)
      base64 = data.data
    }
    request.send(body)
    if (base64 === '') {
      return defaultIcon
    }
    return base64
  }
  let svg = d3
    .select(self.obj.el)
    .append('svg')
    .attr('width', self.obj.width)
    .attr('height', self.obj.height)
    .append('g')
    .attr('transform', 'translate(' + self.obj.sideMargin + ',' + top + ')')

  if (vAble) {
    linelegth = (self.obj.height - 2 * self.obj.sideMargin - self.obj.nodeSize * 4) / dl
    svg.attr('transform', 'translate(' + left + ',' + self.obj.sideMargin + ')rotate(90)')
  }

  let firstData = []
  if (data.length > 0) {
    firstData.push(data[0])
    data.splice(0, 1)

    let firstNode = svg.selectAll('g.first').data(firstData)
    let firstNodeEnter = firstNode
      .enter()
      .append('g')
      .attr('class', 'first')
    if (this.obj.nodetype === 'default') {
      firstNodeEnter
        .attr('width', self.obj.nodeSize)
        .attr('height', self.obj.nodeSize)
        .append('circle')
        .attr('cx', 0)
        .attr('cy', 0)
        .attr('r', self.obj.nodeSize)
        .attr('stroke', self.obj.selectStrokeColor)
        .attr('stroke-width', '2px')
        .style('fill', self.obj.selectFillColor)
        .transition()
        .duration(0)
        .delay(1000 + self.obj.interval + 1000)
        .style('fill', self.obj.fsillColor)
        .attr('stroke', self.obj.strokeColor)
    } else {
      firstNodeEnter
        .append('image')
        .attr('transform', 'translate(' + -self.obj.nodeSize * 2 + ',' + -self.obj.nodeSize * 2 + ')')
        .attr('xlink:href', imgbase64(this.obj.picture))
        .attr('width', self.obj.nodeSize * 4)
        .attr('height', self.obj.nodeSize * 4)
        .append('circle')
        .attr('cx', 0)
        .attr('cy', 0)
        .attr('r', self.obj.nodeSize)
        .attr('stroke', self.obj.selectStrokeColor)
        .attr('stroke-width', '2px')
        .style('fill', self.obj.selectFillColor)
        .transition()
        .duration(0)
        .delay(1000 + self.obj.interval + 1000)
        .style('fill', self.obj.fsillColor)
        .attr('stroke', self.obj.strokeColor)
    }

    firstNodeEnter
      .append('text')
      .attr('class', 'firstUpText')
      .attr('x', function (d, index) {
        return index * linelegth
      })
      .attr('y', 0)
      .attr('dy', -self.obj.upshifting)
      .text(function (d) {
        try {
          let cc = d[self.obj.labels0] || ''
          if (cc instanceof Array) {
            return cc[0]
          }
          return cc
        } catch (e) {}
      })
      .attr('text-anchor', 'middle')
      .style('fill', self.obj.upfontcolor)
      .style('font-size', self.obj.upfontSize)
      .on('click', () => {
        let label = self.obj.labels0
        let value = ''
        value = firstData[0][label]
        let data = self.obj.datas[0]
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, data)
      })

    firstNodeEnter
      .append('text')
      .attr('x', function (d, index) {
        return index * linelegth
      })
      .attr('class', 'firstDownText')
      .attr('y', self.obj.downfontSize / 2)
      .attr('dy', self.obj.downshifting)
      .text(function (d) {
        let cc = d[self.obj.labels1] || ''
        if (cc instanceof Array) {
          return cc[0]
        }
        return cc
      })
      .attr('text-anchor', 'middle')
      .style('fill', self.obj.downfontcolor)
      .style('font-size', self.obj.downfontSize)
      .on('click', () => {
        let label = self.obj.labels1
        let value = ''
        value = firstData[0][label][0]
        let data = self.obj.datas[0]
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, data)
      })

    var otherNode = svg.selectAll('g.other').data(data)
    var otherNodeEnter = otherNode
      .enter()
      .append('g')
      .attr('class', 'other')
    if (this.obj.nodetype === 'default') {
      otherNodeEnter
        .append('circle')
        .attr('cx', function (d, index) {
          return (index + 1) * linelegth
        })
        .attr('cy', 0)
        .attr('r', self.obj.nodeSize)
        .attr('stroke-width', '2px')
        .attr('stroke', self.obj.strokeColor)
        .style('fill', self.obj.fillColor)
      otherNodeEnter
        .append('line')
        .attr('x1', function (d, index) {
          return index * linelegth + self.obj.nodeSize
        })
        .attr('y1', 0)
        .attr('x2', function (d, index) {
          return (index + 1) * linelegth - self.obj.nodeSize
        })
        .attr('y2', 0)
        .attr('stroke', self.obj.linecolor)
        .attr('stroke-width', self.obj.thickness)
    } else {
      otherNodeEnter
        .append('image')
        .attr('transform', function (d, index) {
          return 'translate(' + ((index + 1) * linelegth - (self.obj.nodeSize * 2)) + ',' + -self.obj.nodeSize * 2 + ')'
        })
        .attr('xlink:href', imgbase64(this.obj.picture))
        .attr('width', self.obj.nodeSize * 4)
        .attr('height', self.obj.nodeSize * 4)
      otherNodeEnter
        .append('line')
        .attr('x1', function (d, index) {
          return index * linelegth + self.obj.nodeSize * 2
        })
        .attr('y1', 0)
        .attr('x2', function (d, index) {
          return (index + 1) * linelegth - self.obj.nodeSize * 2
        })
        .attr('y2', 0)
        .attr('stroke', self.obj.linecolor)
        .attr('stroke-width', self.obj.thickness)
    }

    otherNodeEnter
      .append('text')
      .attr('class', 'uptext')
      .attr('x', function (d, index) {
        return (index + 1) * linelegth
      })
      .attr('y', 0)
      .attr('dy', -self.obj.upshifting)
      .text(function (d, i) {
        if (self.obj.intervalspace === 0 || i === data.length - 1 || (i + 1) % self.obj.intervalspace === 0) {
          let cc = d[self.obj.labels0] || ''
          if (cc instanceof Array) {
            return cc[0]
          }
          return cc
        }
      })
      .attr('text-anchor', 'middle')
      .style('fill', self.obj.upfontcolor)
      .style('font-size', self.obj.upfontSize)
      .on('click', (d) => {
        let label = self.obj.labels0
        let value = ''
        value = d[label]
        let data = self.obj.datas[0]
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, data)
      })
    // .style("fill-opacity", 1);
    otherNodeEnter
      .append('text')
      .attr('class', 'downtext')
      .attr('x', function (d, index) {
        return (index + 1) * linelegth
      })
      .attr('y', self.obj.downfontSize / 2)
      .attr('dy', self.obj.downshifting)
      .text(function (d, i) {
        try {
          if (self.obj.intervalspace === 0 || i === data.length - 1 || (i + 1) % self.obj.intervalspace === 0) {
            let cc = d[self.obj.labels1] || ''
            if (cc instanceof Array) {
              return cc[0]
            }
            return cc
          }
        } catch (e) {}
      })
      .attr('text-anchor', 'middle')
      .style('fill', self.obj.downfontcolor)
      .style('font-size', function () {
        return self.obj.downfontSize
      })
      .on('click', (d) => {
        let label = self.obj.labels1
        let value = ''
        value = d[label][0]
        let data = self.obj.datas[0]
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, data)
      })

    let dynamicLine = svg.append('g').attr('class', 'dynamicLine')

    let animation = function () {
      // 动态线
      let i = 0
      for (i; i < data.length; i++) {
        if (self.obj.nodetype === 'default') {
          dynamicLine
            .append('line')
            .attr('x1', i * linelegth + self.obj.nodeSize)
            .attr('y1', 0)
            .attr('x2', i * linelegth + self.obj.nodeSize)
            .attr('y2', 0)
            .attr('stroke', self.obj.selectStrokeColor)
            .attr('stroke-width', self.obj.thickness)
            .transition()
            .duration(self.obj.interval)
            .delay(1000 + i * (self.obj.interval + 1000))
            .attr('x2', (i + 1) * linelegth - self.obj.nodeSize)
            .transition()
            .duration(0)
            .delay(1000 + (data.length - i - 1) * (self.obj.interval + 1000))
            .attr('x2', i * linelegth + self.obj.nodeSize)
        } else {
          dynamicLine
            .append('line')
            .attr('x1', i * linelegth + self.obj.nodeSize * 2)
            .attr('y1', 0)
            .attr('x2', i * linelegth + self.obj.nodeSize * 2)
            .attr('y2', 0)
            .attr('stroke', self.obj.selectStrokeColor)
            .attr('stroke-width', self.obj.thickness)
            .transition()
            .duration(self.obj.interval)
            .delay(1000 + i * (self.obj.interval + 1000))
            .attr('x2', (i + 1) * linelegth - self.obj.nodeSize * 2)
            .transition()
            .duration(0)
            .delay(1000 + (data.length - i - 1) * (self.obj.interval + 1000))
            .attr('x2', i * linelegth + self.obj.nodeSize * 2)
        }
      }

      otherNodeEnter
        .select('circle')
        .transition()
        .duration(self.obj.interval)
        .delay(function (d, index) {
          return self.obj.interval + 1000 + index * (self.obj.interval + 1000)
        })
        .style('fill', self.obj.selectFillColor)
        .attr('stroke', self.obj.selectStrokeColor)
        .transition()
        .duration(0)
        .delay(1000 + (data.length - i) * (self.obj.interval + 1000))
        .style('fill', self.obj.fsillColor)
        .attr('stroke', self.obj.strokeColor)
    }
    animation()
    self.$timer = setInterval(animation, 1000 + (self.obj.interval + 1000) * data.length)
  }
}
TimelineUI.prototype.disposeDom = function () {
  if (this.$timer) {
    clearInterval(this.$timer)
  }
  this.$timer = null
}

export { TimelineUI }

import * as d3 from 'd3'

import { conflictColor } from '@/utils/commonDataConverter'

function ReelUI (obj, instance) {
  this.obj = obj
  this.instance = instance
}

ReelUI.prototype.init = function () {
  var self = this
  function keysetcolor (color, name, value) {
    let dd = []
    let keyset = self.obj.keyset
    try {
      if (keyset) {
        dd = JSON.parse(keyset)
      }
    } catch (e) { }
    if (dd) {
      for (let d of dd) {
        let dv = d.value
        let cc = d.color
        if (dv === name || (dv === value || parseInt(dv) === value)) {
          color = cc
          break
        }
      }
    }
    return color
  }
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove() // 清空作图区域
  // 重新绘制
  var innerScale = parseFloat(self.obj.innerScale)
  var countScale = parseFloat(self.obj.countScale)
  if (this.$timer) {
    this.$timer.stop()
    this.$timer = null
  }
  self.obj.svgWidth = self.obj.el.offsetWidth
  self.obj.svgHeight = self.obj.el.offsetHeight
  let min = 0
  if (self.obj.svgWidth > self.obj.svgHeight) {
    min = self.obj.svgHeight - 2 * self.obj.sideLength
  } else {
    min = self.obj.svgWidth - 2 * self.obj.sideLength
  }

  let svg = d3
    .select(self.obj.el)
    .append('svg')
    .attr('width', self.obj.svgWidth)
    .attr('height', self.obj.svgHeight)
    .style('background', self.obj.background)
    .append('g')
    .attr('transform', 'translate(' + self.obj.svgWidth / 2 + ',' + self.obj.svgHeight / 2 + ')')
  let gOuter = svg.append('g')
  gOuter
    .append('image')
    .attr('transform', 'translate(' + -min / 2 + ',' + -min / 2 + ')')
    .attr('xlink:href', function () {
      return self.obj.outerImage
    })
    .attr('width', min)
    .attr('height', min)
  gOuter
    .append('animateTransform')
    .attr('attributeName', 'transform')
    .attr('type', 'rotate')
    .attr('values', '0;360')
    .attr('dur', '40s')
    .attr('repeatCount', 'indefinite')
    .attr('additive', 'sum')
  let gInner = svg.append('g')
  gInner
    .append('image')
    .attr('transform', 'translate(' + -(innerScale * min) / 2 + ',' + -(innerScale * min) / 2 + ')')
    .attr('xlink:href', function () {
      return self.obj.innerImage
    })
    .attr('width', innerScale * min)
    .attr('height', innerScale * min)
  gInner
    .append('animateTransform')
    .attr('attributeName', 'transform')
    .attr('type', 'rotate')
    .attr('values', '360;0')
    .attr('dur', '20s')
    .attr('repeatCount', 'indefinite')
    .attr('additive', 'sum')
  let gCircle = svg.append('g')
  gCircle
    .append('image')
    .attr('transform', 'translate(' + -((countScale * min) / 2) + ',' + -((countScale * min) / 2) + ')')
    .attr('xlink:href', function () {
      return self.obj.circleImage
    })
    .attr('width', countScale * min)
    .attr('height', countScale * min)
  let gCount = svg.append('g')

  let i = 0

  let appendText = function () {
    gCount.selectAll('text').remove()
    gCount
      .append('text')
      .attr('x', 0)
      .attr('y', 0)
      .text(function () {
        if (self.obj.data.length > 0) {
          return self.obj.data[i][self.obj.labelName]
        } else {
          return ''
        }
      })
      .attr('dy', self.obj.upText.shifting)
      .attr('font-size', self.obj.upText.size)
      .attr('text-anchor', 'middle')
      .style('fill', function () {
        let color = self.obj.upText.color
        color = keysetcolor(self.obj.upText.color, self.obj.data[i][self.obj.labelName], self.obj.data[i][self.obj.valueName])
        let cc = conflictColor(self.obj.valueName, self.obj.data[i][self.obj.valueName], i, self.obj.cfarr, self.obj.json)// self.obj.scaleColor[i]
        if (cc) {
          color = cc
        }
        return color
      })
      .on('click', () => {
        let label = self.obj.labelName
        let value = ''
        if (self.obj.data.length > 0) {
          value = self.obj.data[i][self.obj.labelName]
        }
        let data = self.obj.data[i]
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, data)
      })
      .transition()
      .duration(100)
      .delay(self.obj.interval - 600)
      .style('fill-opacity', 1e-6)
      .attr('dy', -100)

    gCount
      .append('text')
      .attr('x', 0)
      .attr('y', 0)
      .text(function () {
        if (self.obj.data.length > 0) {
          return self.obj.data[i][self.obj.valueName]
        } else {
          return ''
        }
      })
      .attr('dy', self.obj.downText.shifting)
      .attr('font-size', self.obj.downText.size)
      .attr('text-anchor', 'middle')
      .style('fill', function () {
        let color = self.obj.downText.color
        color = keysetcolor(self.obj.downText.color, self.obj.data[i][self.obj.labelName], self.obj.data[i][self.obj.valueName])
        let cc = conflictColor(self.obj.valueName, self.obj.data[i][self.obj.valueName], i, self.obj.cfarr, self.obj.json)// self.obj.scaleColor[i]
        if (cc) {
          color = cc
        }
        return color
      })
      .on('click', () => {
        let label = self.obj.valueName
        let value = ''
        if (self.obj.data.length > 0) {
          value = self.obj.data[i][self.obj.valueName]
        }
        let data = self.obj.data[i]
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, data)
      })
      .transition()
      .duration(100)
      .delay(self.obj.interval - 600)
      .style('fill-opacity', 1e-6)
      .attr('dy', 100)

    if (self.obj.showItemListener) {
      self.obj.showItemListener(i)
    }
    i++
    if (i >= self.obj.data.length) {
      i = 0
    }
  }
  appendText()
  this.$timer = d3.interval(appendText, self.obj.interval)
}
ReelUI.prototype.clearTime = function () {
  if (this.$timer) {
    this.$timer.stop()
    this.$timer = null
  }
}
export { ReelUI }

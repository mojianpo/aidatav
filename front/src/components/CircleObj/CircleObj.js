import * as d3 from 'd3'
import innerouter from './Imagecolor.js'
function CircleObj (obj, instance) {
  this.obj = obj
  this.instance = instance
}

CircleObj.prototype.init = function () {
  var self = this
  let name = self.obj.name
  let value = self.obj.value
  let namecolor = self.obj.namecolor
  let valuecolor = self.obj.valuecolor
  let namesize = self.obj.namesize
  let valuesize = self.obj.valuesize
  let imagecolor = ''
  let dd = []
  let rybset = self.obj.config.rybset || ''
  try {
    if (rybset && rybset !== '') {
      dd = JSON.parse(rybset)
    }
  } catch (e) { }
  if (dd) {
    for (let d of dd) {
      let dv = d.value
      let cc = d.imagecolor
      if (dv === name || (dv === value || parseInt(dv) === value)) {
        imagecolor = cc
        break
      }
    }
  }
  if (!imagecolor) {
    imagecolor = 'rgba(0, 79, 231, 0.6)'
  }
  let imagearr = innerouter(imagecolor)
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove() // 清空作图区域
  // 重新绘制
  var innerScale = parseFloat(0.8)

  self.obj.svgWidth = self.obj.el.offsetWidth
  self.obj.svgHeight = self.obj.el.offsetHeight

  let min = 0
  if (self.obj.svgWidth > self.obj.svgHeight) {
    min = self.obj.svgHeight - 40 // - 2 * self.obj.sideLength
  } else {
    min = self.obj.svgWidth - 40// - 2 * self.obj.sideLength
  }
  if (min < 0) {
    min = 0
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
      return imagearr[1]
    })
    .attr('width', min)
    .attr('height', min)
  gOuter
    .append('animateTransform')
    .attr('attributeName', 'transform')
    .attr('type', 'rotate')
    .attr('values', '0;360')
    .attr('dur', '20s')
    .attr('repeatCount', 'indefinite')
    .attr('additive', 'sum')
  let gInner = svg.append('g')
  gInner
    .append('image')
    .attr('transform', 'translate(' + -(innerScale * min) / 2 + ',' + -(innerScale * min) / 2 + ')')
    .attr('xlink:href', function () {
      return imagearr[0]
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

  let gCount = svg.append('g')

  let appendText = function () {
    gCount.selectAll('text').remove()
    gCount
      .append('text')
      .attr('x', 0)
      .attr('y', self.obj.config.rowheight / 28)
      .text(function () {
        return value
      })
      .attr('font-size', valuesize)
      .attr('text-anchor', 'middle')
      .style('fill', function () {
        return valuecolor
      })
      .on('click', () => {
        // let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        // self.instance.rightMenu(name, value, pos, { name, value })
      })
      .transition()
      .duration(100)
      .delay(self.obj.interval - 600)
      .style('fill-opacity', 1e-6)
      .attr('dy', -100)
    gCount
      .append('text')
      .attr('x', 0)
      .attr('y', self.obj.config.rowheight / 2.05)
      .text(function () {
        return name
      })
      .attr('font-size', namesize)
      .attr('text-anchor', 'middle')
      .style('fill', function () {
        return namecolor
      })
      .on('click', () => {
        // let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        // self.instance.rightMenu(name, value, pos, { name, value })
      })
      .transition()
      .duration(100)
      .delay(self.obj.interval - 600)
      .style('fill-opacity', 1e-6)
      .attr('dy', 100)
  }
  appendText()
}
export { CircleObj }

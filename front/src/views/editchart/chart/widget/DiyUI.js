import * as d3 from 'd3'
import { Base64 } from 'js-base64'

/* eslint-disable */
function DiyUI(obj, instance) {
  this.obj = obj
  this.instance = instance
}

DiyUI.prototype.init = function () {
  let self = this
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove()

  if (self.obj.mode !== 'preview') {
    if (self.obj.extra) {
      let code = self.obj.extra.code || ''
      if (code) {
        self.obj.el.innerHTML = code
      }
    }
    let domsvg = self.obj.el.querySelector('svg')
    let svg = null

    if (!domsvg) {
      svg = d3
        .select(self.obj.el).append('svg')
        .attr('width', self.obj.width)
        .attr('height', self.obj.height)

      svg
        .append('rect')
        .attr('class', 'node')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('fill', self.obj.hbColor)
    } else {
      svg = d3
        .select(self.obj.el).select('svg')

      svg.attr('width', self.obj.width)
      svg.attr('height', self.obj.height)
      svg.select('rect').attr('fill', self.obj.hbColor)
    }
    svg.style('border-radius', self.obj.borderRadius + '%')

    svg.attr('transform', 'scale(' + self.obj.scale + ')')
    if (self.obj.mode !== 'preview') {
      let color = self.obj.brushColor
      let sw = self.obj.brushSize

      var line = d3.line().curve(d3.curveBasis)

      svg.call(d3.drag()
        .container(function () {
          return this
        })
        .subject(function () {
          var p = [d3.event.x, d3.event.y]
          return [p, p]
        })
        .on('start', dragstarted))

      function dragstarted() {
        var d = d3.event.subject
        var active = svg.append('path').datum(d).attr("fill","rgba(0,0,0,0)")
        var x0 = d3.event.x
        var y0 = d3.event.y

        d3.event.on('drag', function () {
          var x1 = d3.event.x
          var y1 = d3.event.y
          var dx = x1 - x0
          var dy = y1 - y0

          if (dx * dx + dy * dy > 36) d.push([x0 = x1, y0 = y1])
          else d[d.length - 1] = [x1, y1]
          active.attr('d', line)
            .style('stroke-width', sw)
            .style('stroke', color)
        })
      }
    }
  } else {
    let code = ""
    if (self.obj.extra) {
      code = self.obj.extra.code || ''
    }
    let image = d3
      .select(self.obj.el).append('img')
      .attr('width', self.obj.width)
      .attr('height', self.obj.height)
      .attr('preserveAspectRatio', 'none meet')
    if (code) {
      code = 'data:image/svg+xml;base64,' + Base64.encode(code)
      image.attr('src', code)
    }
    image.style('border-radius', self.obj.borderRadius + '%')

  }

}

DiyUI.prototype.reset = function () {
  let self = this
  let svg = d3.select(self.obj.el).select('svg')
  svg.selectAll('*').remove()
  svg
    .append('rect')
    .attr('class', 'node')
    .attr('width', '100%')
    .attr('height', '100%')
    .attr('fill', self.obj.hbColor)
}

DiyUI.prototype.redo = function () {
  let self = this
  let len = self.obj.el.querySelector('svg').querySelectorAll('path').length;
  if (len > 0) {
    let svg = d3.select(self.obj.el).select('svg')
    if (len === 1) {
      svg.selectAll('path').remove()
    } else {
      let data = new Array(len - 1)
      data.fill(0)
      let node = svg.selectAll('path').data(data).attr("fill","rgba(0,0,0,0)")
      node.exit().remove()
    }

  }


}

export { DiyUI }

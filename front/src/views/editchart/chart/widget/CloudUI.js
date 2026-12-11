import * as d3 from 'd3'
import cloud from 'd3-cloud'
import { numberGolbalFormat } from '@/utils/index.js'

function CloudUI (obj, instance) {
  this.obj = obj
  this.instance = instance
  this.tooltip = null
}

CloudUI.prototype.init = function () {
  var self = this
  for (let index = 0; index < self.obj.data.length; index++) {
    const item = self.obj.data[index]
    if (item[self.obj.valueName] == null || item[self.obj.valueName] === 0) {
      self.obj.data.splice(index, 1)
      index--
    }
  }

  d3.select(self.obj.el)
    .selectAll('.tooltip')
    .remove()
  this.tooltip = d3
    .select(self.obj.el)
    .append('div')
    .attr('class', 'tooltip')
    .style('opacity', 0)
    .style('width', 'auto')
    .style('font-size', '12px')
    .style('line-height', '25px')
    .style('position', 'absolute')
    .style('text-align', 'left')
    .style('border-radius', '5px')
    .style('padding', '5px 15px')
    .style('color', '#666')
    .style('background-color', '#595959')
    .style('pointer-events', 'none')
    .style('transition', '0.5s')

  var min = d3.min(self.obj.data, function (d) {
    return parseInt(d[self.obj.valueName])
  })
  var max = d3.max(self.obj.data, function (d) {
    return parseInt(d[self.obj.valueName])
  })
  var scaleLinear = d3
    .scaleLinear()
    .domain([min, max])
    .range([14, self.obj.config.fontMaxSzie])
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove() // 清空作图区域
  // 重新绘制

  let w = self.obj.el.offsetWidth - 30
  let h = self.obj.el.offsetHeight - 30
  if (w <= 0) {
    w = 0
  }
  if (h <= 0) {
    h = 0
  }
  self.obj.svgWidth = w
  self.obj.svgHeight = h

  let wsv = 2
  let hsv = 2

  var layout = cloud()
    .size([self.obj.svgWidth, self.obj.svgHeight]) // size([x,y]) 词云显示的大小
    .words(
      self.obj.data.map((d, i) => {
        if (self.obj.color) {
          for (let index = 0; index < self.obj.color.length; index++) {
            return { tooltip: d[self.obj.labelName], text: d[self.obj.labelName].length > 20 ? (d[self.obj.labelName].substring(0, 20) + '...') : d[self.obj.labelName], size: scaleLinear(d[self.obj.valueName]), value: d[self.obj.valueName], color: self.obj.color[index] }
          }
        }
        return { tooltip: d[self.obj.labelName], text: d[self.obj.labelName].length > 20 ? (d[self.obj.labelName].substring(0, 20) + '...') : d[self.obj.labelName], size: scaleLinear(d[self.obj.valueName]), value: d[self.obj.valueName] }
      })
    )
    .padding(5)
    .rotate(function () {
      return Math.random() * 100 - 45
    })
    .font('Impact')
    .fontSize(function (d) {
      return d.size
    })
    .on('end', draw)
  layout.start()
  function draw (words) {
    d3.select(self.obj.el)
      .append('svg')
      .attr('width', layout.size()[0])
      .attr('height', layout.size()[1])
      .append('g')
      .attr('transform', 'translate(' + layout.size()[0] / wsv + ',' + layout.size()[1] / hsv + ')')
      .selectAll('text')
      .data(words)
      .enter()
      .append('text')
      .style('font-size', function (d) {
        return d.size + 'px'
      })
      .style('cursor', 'pointer')
      .style('fill', function (d, i) {
        return self.obj.color[i]
      })
      .attr('text-anchor', 'middle')
      .attr('transform', function (d) {
        return 'translate(' + [d.x, d.y] + ')rotate(' + d.rotate + ')'
      })
      .text(function (d) {
        return d.text
      })
      .on('mouseenter', d => {
        let v = numberGolbalFormat(self.obj.config.formatterNum, d.value)
        var labelValue = ''
        if (d.tooltip.length > 50) {
          for (let index = 0; index < d.tooltip.length; index += 50) {
            labelValue += d.tooltip.substr(index, 50) + '</br > '
          }
        } else {
          labelValue = d.tooltip
        }
        let html = self.obj.labelName + ' : ' + '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' + labelValue + '</div>'
        html = html + '</br>' + self.obj.valueName + ' : ' + v

        if (self.obj.mode === 'preview') {
          if (d3.event.offsetX + self.tooltip.node().getBoundingClientRect().width + 30 > self.obj.width) {
            self.tooltip
              .html(html)
              .style('left', d3.event.offsetX - self.tooltip.node().getBoundingClientRect().width + 'px')
              .style('top', d3.event.offsetY + 25 + 'px')
              .style('opacity', 1)
              .style('color', '#e6e6e6')
          } else {
            self.tooltip
              .html(html)
              .style('left', d3.event.offsetX + 'px')
              .style('top', d3.event.offsetY + 25 + 'px')
              .style('opacity', 1)
              .style('color', '#e6e6e6')
          }
        } else {
          var currentX = d3.event.layerX
          var currentY = d3.event.layerY
          self.tooltip
            .html(html)
            .style('left', currentX + 'px')
            .style('top', currentY + 25 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
          if (currentX + self.tooltip.node().getBoundingClientRect().width > document.body.clientWidth) {
            currentX = d3.event.pageX - self.tooltip._groups[0][0].offsetWidth
          }
          if (currentY + self.tooltip._groups[0][0].offsetHeight + 25 > document.body.clientHeight) {
            currentY = d3.event.pageY - self.tooltip._groups[0][0].offsetHeight - 25
          }
          self.tooltip
            .html(html)
            .style('left', currentX + 'px')
            .style('top', currentY + 25 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
        }
      })
      .on('mouseleave', d => {
        self.tooltip.style('opacity', 0)
      }).on('click', d => {
        let label = self.obj.labelName
        let value = d.text
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, d)
      })
  }
}
export { CloudUI }

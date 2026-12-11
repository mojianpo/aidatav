/*eslint-disable*/
import * as d3 from 'd3'
import {
  numberGolbalFormat
} from '@/utils/index.js'
import {
  conflictColorSun
} from '@/utils/commonDataConverter'

function BubbleUI(obj, instance) {
  this.obj = obj
  this.instance = instance
}

BubbleUI.prototype.init = function () {
  var self = this
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove() // 清空作图区域

  this.tooltip = d3
    .select(self.obj.el)
    .append('div')
    .attr('class', 'tooltip')
    .style('opacity', 0)
    .style('height', 'auto')
    .style('width', 'auto')
    .style('font-size', '12px')
    .style('line-height', '25px')
    .style('position', 'absolute')
    .style('text-align', 'left')
    .style('border-radius', '5px')
    .style('padding', '5px 15px')
    .style('color', '#e6e6e6')
    .style('background-color', '#595959')
    .style('pointer-events', 'none')
  let data = self.obj.data
  if (data.children !== [] && data.children.length !== 0) {
    // 1.设置颜色
    var color = d3.scaleOrdinal(self.obj.scaleColor)
    // d3.scaleOrdinal(d3.schemeCategory10)
    // 2.布局
    let h = self.obj.height
    if (self.obj.bottomPadding) {
      h = h - self.obj.bottomPadding
    } else {
      h -= 40
    }
    if (h <= 0) {
      h = self.obj.height
    }
    var pack = d3.pack().size([self.obj.width, h])
    // 3.添加svg元素
    var svg = d3
      .select(self.obj.el)
      .append('svg')
      .attr('width', '100%')
      .attr('height', self.obj.height)
    // .style('padding-top', '20px')
    // 4.数据请求及图形绘制
    var root = d3.hierarchy(data).sum(function (d) {
      return d[self.obj.valueName]
    })

    var node = svg
      .selectAll('.node')
      .data(pack(root).leaves())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', function (d) {
        if (isNaN(d.x) || isNaN(d.y)) {
          return ''
        }
        return 'translate(' + d.x + ',' + d.y + ') scale(0.8)'
      })

    node
      .append('circle')
      .attr('id', function (d) {
        return d.data[self.obj.labelName]
      })
      .attr('r', function (d) {
        // 设置圆的半径
        if (isNaN(d.r) || d.r < 0) {
          return 0
        }
        return d.r * 1.1
      })
      .style('fill', function (d) {
        // 为圆形填充颜色

        let colorv = conflictColorSun(self.obj.valueName, d.data[self.obj.valueName], self.obj.cf)
        if (colorv === null) {
          colorv = color(d.data[self.obj.labelName])
        }
        return colorv + '88'
      }).style('cursor', function (d) {
        if (self.obj.emitKey && self.obj.emitKey.length > 0) {
          return 'pointer'
        } else {
          return 'auto'
        }
      })

    if (self.obj.fillEnable) {
      node.append('foreignObject')
        // .text(function (d) {
        //   if (isNaN(d.r) || d.r < 0) {
        //     return ''
        //   }
        //   let v = d.data[self.obj.labelName] || ''
        //   // if (v.length > 4) {
        //   //   v = v.substr(0, 4)
        //   // }
        //   return v
        // })
        .attr('width', function (d, i) {
          if (isNaN(d.r) || d.r < 0) {
            return 0
          }
          return d.r * 2
        })
        .attr('height', function (d, i) {
          if (isNaN(d.r) || d.r < 0) {
            return 0
          }
          return d.r * 2
        })
        .attr('transform', function (d) {
          if (isNaN(d.x) || isNaN(d.y)) {
            return ''
          }
          return 'translate(' + -d.r + ',' + -d.r + ')'
        })
        .append('xhtml:div')
        .attr('xmlns', 'http://www.w3.org/1999/xhtml')
        .attr(
          'style',
          'padding:10px;width:100%;height:100%;text-align:center;box-sizing: border-box;display: flex;flex-direction: column;justify-content: center;align-items: center;border-radius', '50%'
        )
        .style('border-radius', '50%')
        .style('overflow', 'hidden')
        .style('dominant-baseline', 'middle')
        .style('color', function (d) {
          return self.obj.labelColor
        }).style('line-height', function (d) {
          let fs = 8
          if (!isNaN(d.r)) {
            fs = d.r / 4
          }
          let v = fs * 1.7
          if (v < 15) {
            v = 15
          }
          return v + 'px'
        })
        .style('cursor', function (d) {
          if (self.obj.emitKey && self.obj.emitKey.length > 0) {
            return 'pointer'
          } else {
            return 'auto'
          }
        })
        .style('font-size', function (d) {
          let fs = 6
          if (!isNaN(d.r)) {
            fs = d.r / 4
          }
          if (fs < 12) {
            fs = 12
          }
          return fs + 'px'
        }).html(function (d, i) {
          if (isNaN(d.r) || d.r < 0) {
            return ''
          }
          let v = d.data[self.obj.labelName] || ''
          let val = numberGolbalFormat(self.obj.formatterNum, d.data[self.obj.valueName]) || ''
          if (v && v.length > 6) {
            v = v.substr(0, 5) + '...'
          }
          if (val) {
            v = v + '<br/><strong>' + val + '</strong>'
          }
          return v
        })
    }

    node.on('mousemove', d => {
      let v = numberGolbalFormat(self.obj.formatterNum, d.data[self.obj.valueName])
      let colorv = numberGolbalFormat(self.obj.formatterNum, d.data[self.obj.colorName])
      var labelValue = ''
      var displayName = d.data[self.obj.labelName]
      if (displayName.length > 50) {
        for (let index = 0; index < displayName.length; index += 50) {
          labelValue += displayName.substr(index, 50) + '</br > '
        }
      } else {
        labelValue = displayName
      }
      let html = self.obj.labelName + ' : ' + '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' + labelValue + '</div>'
      html = html + '</br>' + self.obj.valueName + ' : ' + v
      if (self.obj.colorName !== '' && self.obj.colorName) {
        html = html + '</br>' + self.obj.colorName + ' : ' + colorv
      }
      if (self.obj.mode === 'preview') {
        let left = d3.event.clientX - self.obj.el.parentNode.getBoundingClientRect().left + 10
        let top = d3.event.clientY - self.obj.el.parentNode.getBoundingClientRect().top + 5
        self.tooltip
          .html(html)
          .style('left', left + 'px')
          .style('top', top + 'px')
          .style('opacity', 1)
          .style('cursor', 'pointer')
      } else {
        if (d3.event.layerX + self.tooltip.node().getBoundingClientRect().width > self.obj.width) {
          self.tooltip
            .html(html)
            .style('left', self.obj.width - self.tooltip.node().getBoundingClientRect().width + 'px')
            .style('top', d3.event.layerY + 25 + 'px')
            .style('opacity', 1)
        } else {
          var currentX = d3.event.layerX

          if (currentX + self.tooltip._groups[0][0].offsetWidth > document.body.clientWidth) {
            currentX = d3.event.layerX - self.tooltip._groups[0][0].offsetWidth
          }
          var currentY = d3.event.layerY

          if (currentY + self.tooltip._groups[0][0].offsetHeight + 25 > self.obj.height) {
            currentY = d3.event.layerY - self.tooltip._groups[0][0].offsetHeight - 25
          }
          self.tooltip
            .html(html)
            .style('left', currentX + 'px')
            .style('top', currentY + 25 + 'px')
            .style('opacity', 1)
        }
      }
    })
    node.on('mouseout', d => {
      self.tooltip.style('opacity', 0)
    })
    node.on('click', d => {
      let label = self.obj.labelName
      let value = d.data[self.obj.labelName]
      let pos = {
        x: d3.event.offsetX,
        y: d3.event.offsetY
      }
      self.instance.rightMenu(label, value, pos, d.data)
    })
  }
}
export {
  BubbleUI
}
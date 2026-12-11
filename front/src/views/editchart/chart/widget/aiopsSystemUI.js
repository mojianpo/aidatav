import * as d3 from 'd3'
import sysRotate from '../widget/sysRotate.png'
import sysCircle from '../widget/sysCircle.svg'
import sysCenter from '../widget/sysCenter.png'
import sysBg from '../widget/sysBg.svg'
import sysPointer from '../widget/sysPointer.svg'

function CakeBarUI (config, el, formatterNum, instance, themeId) {
  this.config = JSON.parse(config)
  this.el = el
  this.formatterNum = formatterNum
  this.instance = instance
  this.themeId = themeId
  // this.margin = { top: 20, right: 20, bottom: 20, left: 20 }
  this.data = [{ data: {}, datanum: {} }]
  this.keys = []
  this.rates = []
  this.$multitimers = []
  this.radar = null
}

CakeBarUI.prototype.init = function () {
  let self = this
  function initData () {
    for (let item in self.config.data) {
      if (item === 'data') {
        self.data[0].data = self.config.data[item]
      }
      if (item === 'datanum') {
        self.data[0].datanum = self.config.data[item]
      }
      if (item === 'rates') {
        self.rates = self.config.data[item]
      }
    }
  }

  function update () {
    initData()
    d3.select(self.el)
      .datum(self.data)
      .call(chart)
  }

  let chart = radialBarChart(self)
    .bgColor(self.config.bgColor || '#092344')
    .barColors(self.config.scaleColor)
    .circolor(self.config.circolor || '#6bf6ff')

  update()
}
function radialBarChart (self) {
  // 可配置项  外层初始化可用
  let barColors
  let bgColor = 'rgba(9, 35, 68, 0)'
  let circolor = 'rgba(255,255,255,.6)'
  let transitionDuration = 1000

  let svgWidth = self.el.offsetWidth - 10
  let svgHeight = self.el.offsetHeight - 10
  let halflength = svgWidth > svgHeight ? (svgWidth - svgHeight) / 2 : (svgHeight - svgWidth) / 2
  let barHeight = svgHeight * 0.22
  let barOutHeight = svgHeight * 0.10

  let numBars = null
  let barScale = null
  let keys = null
  let values = null
  let labelRadius = 0

  let activeIndex = 0

  function init (d) {
    let domain = [0, Math.max(...d3.map(d[0].datanum).values()) * 1.02]
    barScale = d3.scaleLinear().domain(domain).range([0, barHeight])
    keys = d3.map(d[0].data).keys()
    values = d3.map(d[0].data).values()
    numBars = keys.length

    // Radius of the key labels
    labelRadius = barHeight * 1.15
  }

  function svgRotate (a) {
    return 'rotate(' + +a + ')'
  }

  function initChart (container, svgWidth, svgHeight) {
    d3.select(container)
    var d = new Date()
    var $hId = d.getTime()
    d3.select(container).append('style')
      .attr('id', `${$hId}`)
      .attr('type', 'text/css')
      // .text(`.radar1::after{  border-image: url(${sysPointer}) 0 100% 0 0/10px}`) // #0bb3ff
      .text(`.radar1::after{  background-image: url(${sysPointer})}`) // #0bb3ff

    let w = svgWidth > svgHeight ? svgHeight : svgWidth

    self.radar = d3.select(container)
      .append('div')
      .style('width', w + 'px')
      .style('height', w + 'px')
      .style('position', 'absolute')
      .classed('radar1', true)

    let g = d3.select(container)
      .append('svg')
      .classed('style-radial-barchart', true)

      .style('width', w + 'px')// 2 * barHeight + 2 * barOutHeight + margin.left + margin.right + 'px')
      .style('height', w + 'px')// 2 * barHeight + 2 * barOutHeight + margin.top + margin.bottom + 'px')
      .append('g')
      .classed('radial-barchart', true)
      .attr('transform', 'translate(' + w / 2 + ',' + w / 2 + ')')
      .style('cursor', function (d, i) {
        if (self.config.emitKey && self.config.emitKey.length > 0) {
          return 'pointer'
        } else {
          return 'auto'
        }
      })

    function update (n) {
      g
        .attr('transform', 'translate(' + w / 2 + ',' + w / 2 + ') rotate(' + n + ')')
    }
    if (self.config.rotateCircle) {
      let i = 0
      let timeInterval = 10
      setInterval(() => {
        i += 0.1
        if (i === 360) {
          i = 0
        }
        update(i % 360)
      }, timeInterval)
    }
  }

  function renderOverlays (container, goClick) {
    let g = d3.select(container).select('svg g.radial-barchart')

    g.append('svg:image') // 外层虚线环
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('x', '-50%')
      .attr('y', '-50%')
      .attr('xlink:href', sysBg)
    // Outer circle  外层圆环
    // g.append('circle')
    //   .attr('r', barHeight + 10)
    //   .classed('outer', true)
    //   .style('fill', `url(${sysRotate})`)
    //   .style('stroke-width', 4)
    let dashCircle = g.append('svg:image') // 外层虚线环
      .attr('width', '70%')
      .attr('height', '70%')
      .attr('x', '-34%')
      .attr('y', '-34%')
      .attr('xlink:href', sysRotate)
      .attr('transform', 'rotate(0)')
      .style('animation', 'radar-beam-bg 5s infinite')
      .style('animation-timing-function', 'linear')

    repeatCircle()
    // Spokes
    g.append('g')
      .classed('spokes', true)
      .selectAll('line')
      .data(keys)
      .enter()
      .append('line')
      .attr('y2', -barHeight - barOutHeight + 60) // 扇间线长度
      .attr('transform', function (d, i) { return svgRotate(i * 360 / numBars) })
      .style('stroke', circolor)
      .style('stroke-width', 1)
    function repeatCircle () {
      dashCircle
        .attr('stroke-dashoffset', function () {
          try {
            return this.getTotalLength()
          } catch (e) {}
        })
        .transition()
        .duration(115000)
        .ease(d3.easeLinear)
        .attr('stroke-dashoffset', 0)
        .on('end', repeatCircle)
    }

    // g.append('circle') // 中心实心环
    //   .attr('r', 10)
    //   .classed('outerdash', true)
    //   .style('fill', '#08b7ee')
    //   .style('stroke-width', 0)
    g.append('svg:image') // 外层虚线环
      .attr('width', '32%')
      .attr('height', '32%')
      .attr('x', '-16%')
      .attr('y', '-16%')
      .attr('xlink:href', sysCenter)
    g.append('svg:image') // 外层虚线环
      .attr('width', '28%')
      .attr('height', '28%')
      .attr('x', '-14%')
      .attr('y', '-14%')
      .attr('xlink:href', sysCircle)
    let labels2 = g.append('g') // 外层虚线环
      .style('transform', 'translate(-8%,0)')
      .style('width', '28%')
    labels2.append('text') // 中心实心环
      .classed('outerdash', true)
      .attr('font-size', '20px')
      .attr('title', self.instance.getVGFSData('modelName') || '')
      .style('fill', '#fff')
      .text(function (d) {
        d = self.instance.getVGFSData('modelName') || ''
        d = d.toString().length > 9 ? d.substring(0, 8) + '...' : d
        return d
      })
    // Labels
    let labels = g.append('g')
      .classed('labels', true)

    labels.append('def')
      .append('path')
      .attr('id', 'label-path')
      .attr('d', 'm0 ' + -labelRadius + ' a' + labelRadius + ' ' + labelRadius + ' 0 1,1 -0.01 0')

    // 外层标注文本
    labels.selectAll('text')
      .data(keys)
      .enter()
      .append('text')
      .style('text-anchor', 'middle')
      .attr('fill', self.config.fontColor)
      .attr('font-size', self.config.fontSize)
      .attr('dy', -20)
      .append('textPath')
      .attr('xlink:href', '#label-path')
      .attr('startOffset', function (d, i) { return i * 100 / numBars + 50 / numBars + '%' })
      .text(function (d) {
        d = d.toString().length > 9 ? d.substring(0, 8) + '...' : d
        return d
      })
      .on('click', function (ds, i) {
        let v = values[i]
        goClick(v, i)
      })

    // let labels2 = g.append('g')
    //   .classed('labels', true)
    //
    // labels2.append('def')
    //   .append('path')
    //   .attr('id', 'label-path2')
    //   .attr('d', 'm0 ' + -labelRadius + ' a' + labelRadius + ' ' + labelRadius + ' 0 1,1 -0.01 0')
    //
    //   // 外层标注文本
    // labels2.selectAll('text')
    //   .data(self.config.showValue ? values : self.rates)
    //   .enter()
    //   .append('text')
    //   .style('text-anchor', 'middle')
    //   .attr('fill', self.config.fontColor)
    //   .attr('font-size', self.config.fontSize)
    //   .style('font-weight', 500)
    //   .attr('dy', -5)
    //   .append('textPath')
    //   .attr('xlink:href', '#label-path2')
    //   .attr('startOffset', function (d, i) { return i * 100 / numBars + 50 / numBars + '%' })
    //   .text(function (d) {
    //     let flag = false
    //     if (('' + d).indexOf('%') > 0) {
    //       flag = true
    //     }
    //     let v = numberGolbalFormat(self.formatterNum, parseFloat(d).toFixed(0))
    //     if (flag) {
    //       v = v + '%'
    //     }
    //     return v
    //   })
    //   .on('click', function (ds, i) {
    //     let v = values[i]
    //     goClick(v, i)
    //   })
  }
  // 入口 函数
  function chart (selection) {
    selection.each(function (d) {
      init(d)
      let g = d3.select(this).select('svg g.radial-barchart')
      initChart(this, svgWidth, svgHeight)
      g = d3.select(this).select('svg g.radial-barchart')

      // make defs and add the linear gradient
      let lg = g.append('defs').append('linearGradient')
        .attr('id', 'mygrad')// id of the gradient
        .attr('x1', '0%')
        .attr('x2', '0%')
        .attr('y1', '0%')
        .attr('y2', '100%')// since its a vertical linear gradient

      lg.append('stop')
        .attr('offset', '0%')
        .style('stop-color', 'rgba(0,0,0,0)')// end in red
        .style('stop-opacity', 1)

      lg.append('stop')
        .attr('offset', '100%')
        .style('stop-color', 'rgba(0,0,0,0)')// start in blue
        .style('stop-opacity', 1)

      // g.append('circle')
      //   .attr('r', barHeight + barOutHeight + 20)
      //   .classed('veryout', true)
      //   .style('fill', bgColor)
      //   .style('stroke', circolor)
      //   .style('stroke-width', 1.5)

      function pielight (color, g) {
        // make defs and add the linear gradient
        d3.select(self.el).selectAll('.pielight').remove()
        let lg = g.insert('defs', ':first-child')
          .attr('class', 'pielight')
          .append('linearGradient')
          .attr('id', 'pielight')// id of the gradient
          .attr('x1', '0%')
          .attr('x2', '0%')
          .attr('y1', '0%')
          .attr('y2', '100%')// since its a vertical linear gradient

        lg.append('stop')
          .attr('offset', '0%')
          .style('stop-color', color)// end in red
          .style('stop-opacity', 1)

        lg.append('stop')
          .attr('offset', '100%')
          .style('stop-color', '#fff')// start in blue
          .style('stop-opacity', 1)
      }

      let layers = g.selectAll('g.layer').data(d).join(
        enter => enter.append('g')
          .append('g')
          .attr('class', function (d, i) {
            return 'layer-' + i
          })
          .classed('layer', true)
      )
      layers.exit().remove()
      // 每扇
      let segments = layers
        .selectAll('path')
        .data(function (d) {
          let data = self.data[0].datanum
          let m = d3.map(data)
          return m.values()
        }).join(
          enter => enter.append('path')
            .style('fill', function (d, i) {
              if (!barColors) return
              return barColors[i % barColors.length]
            })
        )
        .on('click', function (ds, i) {
          goClick(ds, i)
        })
      let goClick = (ds, i) => {
        segments.style('fill', function (ds, i) {
          if (!barColors) return
          return barColors[i % barColors.length]
        })
        lightPie(i)
        let color = barColors[i % barColors.length] || '#6bf6ff'
        pielight(color, g)
        d3.select(this).style('fill', 'url(#pielight)')

        let m = d3.map(d[0].data)
        let keys = m.keys()
        let label = ''
        let value = keys[i]
        let pos = { x: d3.event.offsetX + halflength, y: d3.event.offsetY }
        if (self.config.stopRadar && self.radar) {
          self.radar.style('display', 'none')
        }
        label = self.config.dimField
        self.instance.rightMenu(label, value, pos, d)
      }
      segments.exit().remove()

      segments
        .transition()
        .duration(transitionDuration)
        .attr('d', d3.arc().innerRadius(20).outerRadius(or).startAngle(sa).endAngle(ea)) // 内角  外角  开始角  结束角

      function lightPie (si) {
        let layerSector = [0, 0]
        let segmentsSector = [0, 0]
        for (let ii = 2; ii < 6; ii++) {
          layerSector[ii] = g.selectAll('g.layer' + ii).data(d).join(
            enter => enter.append('g')
              .attr('class', function (d, i) {
                return 'layer' + ii + '-' + i
              })
              .classed('layer' + ii, true)
          )
          layerSector[ii].exit().remove()

          segmentsSector[ii] = layerSector[ii]
            .selectAll('path')
            .data(function (d) {
              let m = d3.map([d.data[0]])
              return m.values()
            }).join(
              enter => enter.append('path')
                .style('fill', function (d, i) {
                  return ii === 2 ? 'url(#mygrad)' : 'rgba(0,0,0,0)'
                })
            )
            .style('fill', 'none')
            .style('stroke', '#6bf6ff')
            .style('stroke-width', 1)
          segmentsSector[ii].exit().remove()

          let irSector = svgHeight * 0.28 // svgHeight * 0.45
          let saSectors = ii === 5 ? antieaSector : saSector
          let eaSectors = ii === 4 ? antisaSector : eaSector
          let original = 1
          segmentsSector[ii]
            .transition()
            .duration(transitionDuration)
            .attr('d', d3.arc().innerRadius(irSector).outerRadius(orSector).startAngle(saSectors).endAngle(eaSectors)) // 内角  外角  开始角  结束角
          if (self.goCycle) {
            self.$multitimers.push(setInterval(() => {
              original = original > numBars ? 1 : original
              segmentsSector[ii]
                .transition()
                .duration(2000)
                .attr('transform', `rotate(${360 / numBars * original})`)
              original++
            }, 3000)
            )
          } else {
            segmentsSector[ii]
              .transition()
              .duration(100)
              .attr('transform', `rotate(${360 / numBars * si})`)
          }
        }
      }

      renderOverlays(this, goClick)

      if (self.config.autoClickEnable && values.length > 0) {
        if (self.config.firstok) {
          layers.select('path').dispatch('click')
        }

        if (self.config.autoLoop || !self.config.firstok) {
          self.$multitimers.push(setInterval(() => {
            activeIndex = activeIndex + 1
            if (activeIndex >= values.length) {
              activeIndex = 0
            }
            layers.select(`path:nth-child(${activeIndex + 1})`).dispatch('click')
          }, self.config.autointerval * 1000)
          )
        }
      }
    })
  }

  let or = function (d, i) {
    return barScale(d)
  }

  let sa = function (d, i) {
    return (i * 2 * Math.PI) / numBars + 2 * Math.PI / numBars * 0.2
  }
  let ea = function (d, i) {
    return ((i + 1) * 2 * Math.PI) / numBars - 2 * Math.PI / numBars * 0.2
  }

  let orSector = function (d, i) {
    return barHeight + barOutHeight + 20
  }
  let saSector = function (d, i) {
    return (i * 2 * Math.PI) / numBars + 2 * Math.PI / numBars
  }
  let eaSector = function (d, i) {
    return ((i + 1) * 2 * Math.PI) / numBars - 2 * Math.PI / numBars
  }

  let antisaSector = function (d, i) {
    return ((i + 1) * 2 * Math.PI) / numBars - 2 * Math.PI / numBars * 0.02
  }
  let antieaSector = function (d, i) {
    return (i * 2 * Math.PI) / numBars + 2 * Math.PI / numBars * 0.02
  }

  chart.barColors = function (_) {
    if (!arguments.length) return barColors
    barColors = _
    return chart
  }
  chart.bgColor = function (_) {
    if (!arguments.length) return bgColor
    bgColor = _
    return chart
  }
  chart.circolor = function (_) {
    if (!arguments.length) return circolor
    circolor = _
    return chart
  }

  return chart
}
CakeBarUI.prototype.clearTime = function () {
  if (this.$multitimers) {
    this.$multitimers.forEach(e => {
      clearInterval(e)
    })
    this.$multitimers = []
  }
}
export { CakeBarUI }

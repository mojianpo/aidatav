import * as d3 from 'd3'
import colorSrc from '@/utils/colorSrc.js'
import { numberGolbalFormat, rfc7946tod3 } from '@/utils/index.js'
import { singleKeys } from '@/utils/commonDataConverter.js'

function FlyLineMapUI (obj, instance) {
  this.obj = obj
  this.instance = instance
  this.tooltip = null
}

FlyLineMapUI.prototype.init = function () {
  var self = this
  d3.select(self.obj.el)
    .selectAll('.tooltip')
    .remove()
  d3.select(self.obj.el)
    .selectAll('svg')
    .remove()
  var maptree = self.obj.maptree.split(',')
  let jsonUrl = window.g.vue_app_base_api + '/static/mapdata/'
  let p = ''
  let c = ''
  let d = ''
  if (maptree.length >= 3) {
    p = maptree[0]
    c = maptree[1]
    d = maptree[2]
  } else if (maptree.length >= 2) {
    p = maptree[0]
    c = maptree[1]
    d = ''
  } else if (maptree.length >= 1) {
    p = maptree[0]
    c = ''
    d = ''
  }

  if (d && d.length > 0) {
    jsonUrl += d + '.json'
  } else if (c && c.length > 0) {
    jsonUrl += c + '.json'
  } else if (p && p.length > 0) {
    jsonUrl += p + '.json'
  }
  if (self.obj.mapjsonurl) {
    jsonUrl = self.obj.mapjsonurl
  }
  d3.json(jsonUrl).then(geoJson => {
    if (self.obj.dataOrderAble) {
      rfc7946tod3(geoJson)
    }
    d3.select(self.obj.el)
      .selectAll('svg')
      .remove()
    let data = []
    self.obj.data.forEach(item => {
      let fromposition = item[self.obj.fromLabelName] + ''
      let toposition = item[self.obj.toLabelName] + ''
      let value = item[self.obj.valueName]
      let tooltipValue = singleKeys(item[self.obj.tooltipName])
      if (fromposition.split(',').length > 1) {
        data.push({
          from: { log: fromposition.split(',')[0], lat: fromposition.split(',')[1] },
          to: { log: toposition.split(',')[0], lat: toposition.split(',')[1] },
          value: value,
          label: self.obj.fromLabelName,
          labelvalue: fromposition,
          valuelabel: self.obj.valueName,
          tooltipLabel: self.obj.tooltipName,
          valueTooltip: tooltipValue
        })
        return
      }
      let from = {}
      let to = {}
      for (let i = 0; i < geoJson.features.length; i++) {
        let feature = geoJson.features[i]
        if (feature.properties.name.indexOf(fromposition) !== -1) {
          from = {
            log: feature.properties.center[0],
            lat: feature.properties.center[1],
            value: value,
            label: self.obj.fromLabelName,
            labelvalue: fromposition,
            valuelabel: self.obj.valueName,
            tooltipLabel: self.obj.tooltipName,
            valueTooltip: tooltipValue
          }
          break
        }
      }
      if (toposition !== '') {
        for (let i = 0; i < geoJson.features.length; i++) {
          let feature = geoJson.features[i]
          if (feature.properties.name.indexOf(toposition) !== -1) {
            to = { log: feature.properties.center[0], lat: feature.properties.center[1] }
            break
          }
        }
      }
      if (JSON.stringify(from) !== '{}' && JSON.stringify(to) !== '{}') {
        data.push({ from: from, to: to, value: value })
      }
    })
    this.projection = d3
      .geoMercator()
      .scale(0.1)
      .fitSize([self.obj.width, self.obj.height], geoJson)
    var path = d3
      .geoPath()
      .projection(this.projection)
      .pointRadius(5)
    var svg = d3
      .select(self.obj.el)
      .append('svg')
      .attr('width', self.obj.width)
      .attr('height', self.obj.height)
      .attr('transform', 'translate(' + self.obj.transformX + ',' + self.obj.transformY + ')scale(' + self.obj.mapScale + ')')
    this.tooltip = d3
      .select(self.obj.el)
      .append('div')
      .attr('class', 'tooltip')
      .style('opacity', 0)
      .style('height', 'auto')
      .style('width', 'auto')
      .style('font-size', '12px')
      .style('line-height', '25px')
      .style('position', 'fixed')
      .style('text-align', 'left')
      .style('border-radius', '5px')
      .style('padding', '5px 15px')
      .style('color', '#666')
      .style('background-color', '#fff')
      .style('border', '2px solid #f1f4f5')
      .style('transition', '0.5s')

    let groups = svg.append('g')

    groups
      .selectAll('path')
      .data(geoJson.features)
      .enter()
      .append('path')
      .attr('d', path)
      .attr('fill', self.obj.mapcolor)
      .attr('stroke', self.obj.strokecolor)
      .attr('stroke-width', '1')

    if (self.obj.cityname) {
      let maptextconfig = {}
      try {
        maptextconfig = JSON.parse(self.obj.maptextconfig)
      } catch (e) {
        maptextconfig = {}
        // console.log(e)
      }
      svg
        .selectAll('text')
        .data(geoJson.features)
        .enter()
        .append('text')
        .attr('x', function (d, i) {
          let t = maptextconfig[d.properties.name]
          if (t === null || t === undefined || t['x'] === null || t['x'] === undefined) {
            return path.centroid(d)[0] - 20
          } else {
            return path.centroid(d)[0] - 20 + t['x']
          }
        })
        .attr('y', function (d, i) {
          let t = maptextconfig[d.properties.name]
          if (t === null || t === undefined || t['y'] === null || t['y'] === undefined) {
            return path.centroid(d)[1]
          } else {
            return path.centroid(d)[1] + t['y']
          }
        })
        .text(function (d) {
          return d.properties.name
        })
        .attr('fill', self.obj.fontColor)
        .style('font-size', self.obj.fontSize)
    }

    let radialGradient = svg
      .append('g')
      .attr('class', 'flyline')
      .append('defs')
      .append('radialGradient')
      .attr('id', 'grad')
      .attr('cx', '0.5')
      .attr('cy', '0.5')
      .attr('r', '0.5')
    radialGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#fff')
      .attr('stop-opacity', '1')
    radialGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#fff')
      .attr('stop-opacity', '0')

    if (self.obj.showBubble) {
      var mindata = d3.min(data, function (d) {
        return d.value
      })
      var maxdata = d3.max(data, function (d) {
        return d.value
      })
      var linear = d3
        .scaleLinear()
        .domain([mindata, maxdata])
        .range([2, 7])
      let circles = svg
        .selectAll('.location')
        .data(data)
        .enter()
        .append('circle')
      circles
        .attr('r', d => {
          return linear(d.value)
        })
        .attr('stroke', colorSrc.normalColor(self.obj.bubblecolor))
        .attr('stroke-width', 3)
        .attr('fill', colorSrc.normalColor(self.obj.bubblecolor))
        .attr('class', 'location')
        .style('cursor', 'pointer')
        .attr('cx', d => {
          let coor = this.projection([d.from.log, d.from.lat])
          return coor[0]
        })
        .attr('cy', d => {
          let coor = this.projection([d.from.log, d.from.lat])
          return coor[1]
        })

      circles.on('mousemove', d => {
        let v = numberGolbalFormat(self.obj.formatterNum, d.value)
        if (v === null) {
          v = ''
        }
        let html = ''
        if (d.from.tooltipLabel !== '') {
          html = d.from.valueTooltip
        } else {
          html = d.from.label + ' : ' + d.from.labelvalue + '<br/>' + d.from.valuelabel + ' : ' + v
        }

        if (html !== '' && html !== undefined) {
          let l = parseInt(d3.select(d3.event.target).attr('cx'))
          let t = parseInt(d3.select(d3.event.target).attr('cy'))
          if (self.obj.mode !== 'preview') {
            let rect = d3.select('.editchart-chart').node().getBoundingClientRect()

            l = l + rect.x
            t = t + rect.y
          }
          self.tooltip
            .html(html)
            .style('display', 'inherit')
            .style('left', l + 8 + 'px')
            .style('top', t + 30 + 'px')
            .style('opacity', 1)
            .style('background-color', 'rgb(89, 89, 89)')
            .style('color', 'rgb(230, 230, 230)')
            .style('border-color', 'rgb(89, 89, 89)')
        }
      })
      circles.on('mouseout', d => {
        self.tooltip.style('display', 'none')
      })
      circles.on('click', d => {
        let label = d.from.label
        let value = d.from.labelvalue
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, d)
      })
      if (self.obj.bubbleBling) {
        // circles
        //   .attr('transform-origin', d => {
        //     let coor = this.projection([d.from.log, d.from.lat])
        //     return coor[0] + ' ' + coor[1]
        //   })
        circles.style('transform-origin', 'center top')
          .style('transform-box', 'fill-box')
          .style('animation', 'toscale 5s')
          .style('animation-iteration-count', 'infinite')
      }
    }

    for (let i = 0; i < data.length; i++) {
      if (data[i].to.log === undefined) {
        continue
      }
      let path = svg
        .select('.flyline')
        .selectAll('#pathline' + i)
        .data([data[i]])
        .enter()
        .append('path')
        .attr('id', 'pathline' + i)
        .attr('fill', 'none')
        .attr('stroke', 'none')
        .attr('d', d => {
          let fromcoor = this.projection([d.from.log, d.from.lat])
          let tocoor = this.projection([d.to.log, d.to.lat])
          if (isNaN(fromcoor[0])) {
            fromcoor[0] = 0
          }
          if (isNaN(fromcoor[1])) {
            fromcoor[1] = 0
          }
          if (isNaN(tocoor[0])) {
            tocoor[0] = 0
          }
          if (isNaN(tocoor[1])) {
            tocoor[1] = 0
          }
          let controlPoint = getControlPointPosition(fromcoor[0], fromcoor[1], tocoor[0], tocoor[1])
          return 'M' + fromcoor[0] + ' ' + fromcoor[1] + ' ' + controlPoint + ' ' + tocoor[0] + ' ' + tocoor[1]
        })
      let pathline = path.node()
      let len = pathline.getTotalLength()
      svg
        .select('defs')
        .append('mask')
        .attr('id', 'mask' + i)
        .append('circle')
        .attr('r', '50')
        .attr('id', 'm-circle' + i)
        .attr('fill', 'url(#grad)')
      let animate = () => {
        svg.select('#flyline' + i).remove()
        svg
          .select('.flyline')
          .append('path')
          .attr('stroke', colorSrc.normalColor(self.obj.flylinecolor))
          .attr('fill', 'none')
          .attr('id', 'flyline' + i)
          .attr('stroke-width', '3px')
          .attr('mask', 'url(#mask' + i + ')')
          .transition()
          .ease(d3.easeLinear)
          .duration(2500)
          .delay(500)
          .attrTween('d', d => {
            let coord = path
              .attr('d')
              .replace(/(M|Q)/g, '')
              .match(/((\d|\.)+)/g)
            var x1 = coord[0]
            var y1 = coord[1]
            var x2 = coord[2]
            var y2 = coord[3]
            return t => {
              let p = pathline.getPointAtLength(t * len)
              let x = (1 - t) * x1 + t * x2
              let y = (1 - t) * y1 + t * y2
              svg
                .select('#m-circle' + i)
                .attr('r', len / 3)
                .attr('cx', p.x)
                .attr('cy', p.y)
              return 'M' + x1 + ', ' + y1 + ' Q' + x + ',' + y + ' ' + p.x + ', ' + p.y
            }
          })
          .transition()
          .duration(2400)
          .style('opacity', 0)
      }
      animate()
      setInterval(animate, 3200)
    }
  })
}

function getControlPointPosition (x1, y1, x2, y2) {
  let x3 = (x1 + x2) / 2 + 30 / Math.sqrt(1 + Math.pow((x2 - x1) / (y2 - y1), 2))
  let y3 = (y1 + y2) / 2 + 30 / Math.sqrt(1 + Math.pow((y2 - y1) / (x2 - x1), 2))
  return 'Q' + x3 + ' ' + y3 + ' '
}
export { FlyLineMapUI }

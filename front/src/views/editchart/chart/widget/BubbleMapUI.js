import * as d3 from 'd3'
import colorSrc from '@/utils/colorSrc.js'
import { numberGolbalFormat, rfc7946tod3 } from '@/utils/index.js'
import { Base64 } from 'js-base64'
import { singleKeys } from '@/utils/commonDataConverter.js'

function BubbleMapUI (obj, instance) {
  this.obj = obj
  this.tooltip = null
  this.instance = instance
}

BubbleMapUI.prototype.init = function () {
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
      let position = item[self.obj.labelName]
      if (position instanceof Array) {
        position = item[self.obj.labelName][0]
      }
      let value = item[self.obj.valueName]
      let tooltipValue = singleKeys(item[self.obj.tooltipName])
      position = position + ''
      if (position.split(',').length > 1) {
        data.push({
          log: position.split(',')[0],
          lat: position.split(',')[1],
          value: value,
          label: self.obj.labelName,
          labelvalue: position,
          valuelabel: self.obj.valueName,
          tooltipLabel: self.obj.tooltipName,
          valueTooltip: tooltipValue
        })
        return
      }
      for (var i = 0; i < geoJson.features.length; i++) {
        let feature = geoJson.features[i]
        if (feature.properties.name.indexOf(position) !== -1 || position.indexOf(feature.properties.name) !== -1) {
          feature.value = value
          if (!feature.properties.center) { continue }
          if (feature.properties.center[0] === undefined) {
            data.push({
              log: feature.properties.center.lng,
              lat: feature.properties.center.lat,
              value: value,
              label: self.obj.labelName,
              labelvalue: position,
              valuelabel: self.obj.valueName,
              tooltipLabel: self.obj.tooltipName,
              valueTooltip: tooltipValue
            })
          } else {
            data.push({
              log: feature.properties.center[0],
              lat: feature.properties.center[1],
              value: value,
              label: self.obj.labelName,
              labelvalue: position,
              valuelabel: self.obj.valueName,
              tooltipLabel: self.obj.tooltipName,
              valueTooltip: tooltipValue
            })
          }
          break
        }
      }
    })
    this.projection = d3
      .geoMercator()
      .fitSize([self.obj.width, self.obj.height], geoJson)
    let path = d3
      .geoPath()
      .projection(this.projection)
      .pointRadius(5)
    let svg = d3
      .select(self.obj.el)
      .append('svg')
      .attr('width', self.obj.width)
      .attr('height', self.obj.height)
    if (self.obj.transformX === undefined || self.obj.transformX === null || self.obj.transformY === undefined || self.obj.transformY === null) {
    } else {
      svg.attr('transform', 'translate(' + self.obj.transformX + ',' + self.obj.transformY + ')scale(' + self.obj.mapScale + ')')
    }

    var mindata = d3.min(data, function (d) {
      return d.value
    })
    var maxdata = d3.max(data, function (d) {
      return d.value
    })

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

    if (self.obj.shadowValue > 0) {
      let shadowgroups = svg.append('g')

      shadowgroups
        .selectAll('path')
        .data(geoJson.features)
        .enter()
        .append('path')
        .attr('d', path)
        .attr('fill', self.obj.shadowcolor)

      if (self.obj.shadowValue === undefined || self.obj.shadowValue === null || self.obj.shadowValue === 0) {
      } else {
        shadowgroups.attr('transform', 'translate(' + self.obj.shadowValue + ',' + self.obj.shadowValue + ')')
      }
    }

    let mapcolorConfig = {}
    try {
      mapcolorConfig = JSON.parse(self.obj.mapcolorconfig)
    } catch (error) {
      mapcolorConfig = {}
    }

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
      .transition()
      .duration(1000)
      .attr('fill', (d, i) => {
        let config = mapcolorConfig[d.properties.name]
        if (config !== undefined) {
          return config
        }
        return self.obj.mapcolor
      })

    if (self.obj.cityname) {
      let maptextconfig = {}
      try {
        if (self.obj.maptextconfig) {
          maptextconfig = JSON.parse(self.obj.maptextconfig)
        }
      } catch (e) {
        maptextconfig = {}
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
    let bubblecolorConfig = {}
    try {
      bubblecolorConfig = JSON.parse(self.obj.bubblecolorconfig)
    } catch (error) {
      bubblecolorConfig = {}
    }

    var linear = d3
      .scaleLinear()
      .domain([mindata, maxdata])
      .range([4, 7])

    var minColor = d3.color(colorSrc.normalColor(self.obj.bubbleStartColor))
    var maxColor = d3.color(colorSrc.normalColor(self.obj.bubbleStopColor))
    var computeColor = d3.interpolateRgb(minColor, maxColor)

    var tmpColorLinear = d3
      .scaleLinear()
      .domain([mindata, maxdata])
      .range([0, 1])
    let circles = null
    if (self.obj.bubbleStyle === '1' || self.obj.bubbleStyle === '2') {
      circles = svg
        .selectAll('.location')
        .data(data)
        .enter()
        .append('image')
        .attr('class', d => {
          let cc = 'location'
          if (self.obj.warnvalue > 0 && d.value && d.value > self.obj.warnvalue) {
            cc += ' warn'
          }
          return cc
        })

      circles
        .attr('x', d => {
          let coor = this.projection([d.log, d.lat])
          let v = 0
          if (d.value !== null) {
            v = linear(d.value)
          }

          return coor[0] - v * 1
        })
        .attr('y', d => {
          let coor = this.projection([d.log, d.lat])
          let v = 0
          if (d.value !== null) {
            v = linear(d.value)
          }
          return coor[1] - v * 1
        })
        .style('cursor', 'pointer')
        .attr('width', d => {
          if (d.value === null) {
            return 0
          }
          return linear(d.value) * 3
        })
        .attr('height', d => {
          if (d.value === null) {
            return 0
          }
          return linear(d.value) * 3
        })
        .attr('xlink:href', d => {
          let color = computeColor(tmpColorLinear(d.value))
          color = colorSrc.normalColor(color)
          let config = bubblecolorConfig[d.value]
          if (config !== undefined) {
            color = config
          }
          if (self.obj.warnvalue > 0 && d.value && d.value > self.obj.warnvalue) {
            color = self.obj.bubbleStopColor
          }
          let v = ''
          if (self.obj.bubbleStyle === '1') {
            v = `<svg width="${linear(d.value) * 3}" height="${linear(d.value) *
            3}" t="1587184276149" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3708" xmlns:xlink="http://www.w3.org/1999/xlink" ><defs><style type="text/css"></style></defs><path d="M593.691 914.24L511.451 1024l-82.56-110.08a460.16 460.16 0 1 1 164.8 0z" fill="${color}" p-id="3709"></path></svg>`
          } else {
            v = `<svg width="${linear(d.value) * 3}" height="${linear(d.value) *
            3}" t="1587184376406" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12135" xmlns:xlink="http://www.w3.org/1999/xlink" ><defs><style type="text/css"></style></defs><path d="M0 934.172C0 983.782 229.23 1024 512 1024s512-40.217 512-89.828c0-49.61-229.23-89.828-512-89.828S0 884.561 0 934.172z" fill="#BEDBE9" p-id="12136"></path><path d="M503.04 0c198.457 0 359.282 164.892 359.282 368.213 0 96.171-35.982 180.338-94.862 245.874L535.24 916.395c-9.216 11.833-21.333 17.778-33.451 17.778-12.089 0-24.178-5.916-33.308-17.778L235.265 614.087c-56.718-65.601-91.343-151.673-91.563-245.827v-0.047C143.73 164.892 304.527 0 503.041 0z" fill="${color}" p-id="12137"></path></svg>`
          }

          v = 'data:image/svg+xml;base64,' + Base64.encode(v)

          return v
        })
    } else {
      circles = svg
        .selectAll('.location')
        .data(data)
        .enter()
        .append('circle')

      circles
        .attr('r', d => {
          if (d.value === null) {
            return 0
          }
          return linear(d.value)
        })
        .attr('stroke', d => {
          let color = computeColor(tmpColorLinear(d.value))
          let config = bubblecolorConfig[d.value]
          if (config !== undefined) {
            color = config
          }
          if (self.obj.warnvalue > 0 && d.value && d.value > self.obj.warnvalue) {
            color = self.obj.bubbleStopColor
          }
          return color
        })
        .attr('stroke-width', 3)
        .attr('fill', d => {
          let color = computeColor(tmpColorLinear(d.value))
          let config = bubblecolorConfig[d.value]
          if (config !== undefined) {
            color = config
          }
          if (self.obj.warnvalue > 0 && d.value && d.value > self.obj.warnvalue) {
            color = self.obj.bubbleStopColor
          }
          return color
        })
        .attr('class', d => {
          let cc = 'location'
          if (self.obj.warnvalue > 0 && d.value && d.value > self.obj.warnvalue) {
            cc += ' warn'
          }
          return cc
        })
        .style('cursor', 'pointer')
        .attr('cx', d => {
          let coor = this.projection([d.log, d.lat])
          return coor[0]
        })
        .attr('cy', d => {
          let coor = this.projection([d.log, d.lat])
          return coor[1]
        })
    }

    circles.on('mousemove', d => {
      let v = numberGolbalFormat(self.obj.formatterNum, d.value)
      if (v === null) {
        v = ''
      }
      let html = ''
      if (d.tooltipLabel !== '') {
        html = d.valueTooltip
      } else {
        html = d.label + ' : ' + d.labelvalue + '<br/>' + d.valuelabel + ' : ' + v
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
      let label = d.label
      let value = d.labelvalue
      let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
      self.instance.rightMenu(label, value, pos, d)
    })
    if (self.obj.bubbleBling) {
      let tmpc = circles
      if (self.obj.warnvalue > 0) {
        tmpc = circles.filter('.warn')
      }

      // .attr('transform-origin', d => {
      //   let coor = this.projection([d.log, d.lat])
      //   return coor[0] + ' ' + coor[1]
      // })
      tmpc.style('transform-origin', 'center top')
        .style('transform-box', 'fill-box')
        .style('animation', 'toscale 5s')
        .style('animation-iteration-count', 'infinite')
    }
  })
}
export { BubbleMapUI }

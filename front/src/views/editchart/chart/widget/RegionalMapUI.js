import * as d3 from 'd3'
import colorSrc from '@/utils/colorSrc.js'
import { numberGolbalFormat, rfc7946tod3 } from '@/utils/index.js'
import themeFacade from '@/utils/themeFacade'
import { singleKeys } from '@/utils/commonDataConverter.js'

function RegionalMapUI (obj, instance) {
  this.obj = obj
  this.tooltip = null
  this.instance = instance
}

RegionalMapUI.prototype.init = function () {
  var self = this
  d3.select(self.obj.el)
    .selectAll('.tooltip')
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
      data.push({ value: value })
      if (position.split(',').length > 1) {
        let log = position.split(',')[0]
        let lat = position.split(',')[1]
        for (let i = 0; i < geoJson.features.length; i++) {
          let feature = geoJson.features[i]
          let tlog = '' + feature.properties.center[0]
          let tlat = '' + feature.properties.center[1]
          if (tlog.indexOf(log) === 0 && tlat.indexOf(lat) === 0) {
            feature.value = value
            feature.name = position
            feature.label = self.obj.labelName
            feature.valuelabel = self.obj.valueName
            feature.tooltipLabel = self.obj.tooltipName
            feature.valueTooltip = tooltipValue
            break
          }
        }
      } else {
        for (let i = 0; i < geoJson.features.length; i++) {
          let feature = geoJson.features[i]
          if (feature.properties.name.indexOf(position) !== -1 || position.indexOf(feature.properties.name) !== -1) {
            feature.value = value
            feature.name = position
            feature.label = self.obj.labelName
            feature.valuelabel = self.obj.valueName
            feature.tooltipLabel = self.obj.tooltipName
            feature.valueTooltip = tooltipValue
            break
          }
        }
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
      .style('position', 'absolute')
      .style('text-align', 'left')
      .style('border-radius', '5px')
      .style('padding', '5px 15px')
      .style('color', '#666')
      .style('background-color', '#fff')
      .style('border', '2px solid #f1f4f5')
      .style('pointer-events', 'none')
      .style('transition', '0.5s')

    var mindata = d3.min(data, function (d) {
      return d.value
    })
    var maxdata = d3.max(data, function (d) {
      return d.value
    })

    var minColor = d3.color(colorSrc.normalColor(self.obj.minColor))
    var maxColor = d3.color(colorSrc.normalColor(self.obj.maxColor))

    var computeColor = d3.interpolateRgb(minColor, maxColor)
    var linear = d3
      .scaleLinear()
      .domain([mindata, maxdata])
      .range([0, 1])

    var tmpLinear = d3
      .scaleLinear()
      .domain([0, 20])
      .range([0, 1])
    let height = parseInt((6 * self.obj.height) / 523)

    if (self.obj.rangevalueAble) {
      svg
        .selectAll('rect')
        .data(d3.range(20))
        .enter()
        .append('rect')
        .attr('x', 20)
        .attr('y', (d, i) => parseInt(0.85 * self.obj.height) - i * height)
        .attr('width', 0.017 * self.obj.width)
        .attr('height', height)
        .attr('fill', (d, i) => {
          return computeColor(tmpLinear(d))
        })

      svg
        .append('text')
        .attr('x', 25 + 0.017 * self.obj.width)
        .attr('y', parseInt(0.85 * self.obj.height) - height * 18)
        .text(numberGolbalFormat(self.obj.formatterNum, maxdata))
        .attr('fill', themeFacade[self.obj.theme].label.color)
        .style('font-size', self.obj.fontSize)

      svg
        .append('text')
        .attr('x', 25 + 0.017 * self.obj.width)
        .attr('y', parseInt(0.85 * self.obj.height))
        .text(numberGolbalFormat(self.obj.formatterNum, mindata))
        .attr('fill', themeFacade[self.obj.theme].label.color)
        .style('font-size', self.obj.fontSize)
    }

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

    // 画外轮廓
    let groupsw = svg.append('g')
    groupsw
      .selectAll('path')
      .data(geoJson.features)
      .enter()
      .append('path')
      .attr('d', path)
      .attr('fill', self.obj.mapcolor)
      .attr('stroke', self.obj.strokewcolor)
      .attr('stroke-width', '3')

    let groups = svg.append('g')

    groups
      .selectAll('path')
      .data(geoJson.features)
      .enter()
      .append('path')
      .attr('d', path)
      .attr('fill', d => {
        let t = d.value
        if (!t) {
          return self.obj.mapcolor
        }
        let color = computeColor(linear(t))
        return color.toString()
      })
      .attr('stroke', self.obj.strokecolor)
      .attr('stroke-width', '1')
      .on('mousemove', d => {
        let v = numberGolbalFormat(self.obj.formatterNum, d.value)
        if (v === undefined || v === 'NaN' || v === null || v === '') {
          return
        }
        let html = ''
        if (d.tooltip !== 'undefined' && d.tooltip !== undefined) {
          html = d.tooltip
        } else {
          html = self.obj.labelName + ' : ' + d.properties.name + '<br/>' + self.obj.valueName + ' : ' + v
        }
        let y = d3.event.layerY + 25
        if (d3.event.layerY > self.obj.height + 35) {
          y = self.obj.height - 40
        }
        if (html !== '' && html !== undefined) {
          if (self.obj.mode === 'preview') {
            self.tooltip
              .html(html)
              .style('left', d3.event.offsetX + 8 + 'px')
              .style('top', d3.event.offsetY + 25 + 'px')
              .style('opacity', 1)
              .style('background-color', 'rgb(89, 89, 89)')
              .style('color', 'rgb(230, 230, 230)')
              .style('border-color', 'rgb(89, 89, 89)')
          } else {
            self.tooltip
              .html(html)
              .style('left', d3.event.layerX + 8 + 'px')
              .style('top', y + 'px')
              .style('opacity', 1)
              .style('background-color', 'rgb(89, 89, 89)')
              .style('color', 'rgb(230, 230, 230)')
              .style('border-color', 'rgb(89, 89, 89)')
          }
        }
      })
      .on('mouseout', d => {
        self.tooltip
          .style('opacity', 0)
      })
      .on('click', d => {
        let label = d.label
        let value = d.name
        if (value === undefined || value === null) {
          return
        }
        let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
        self.instance.rightMenu(label, value, pos, d)
      })

    if (self.obj.cityname) {
      let maptextconfig = {}
      try {
        if (self.obj.maptextconfig) {
          if (typeof self.obj.maptextconfig === 'string') {
            maptextconfig = JSON.parse(self.obj.maptextconfig)
          } else {
            maptextconfig = self.obj.maptextconfig
          }
        }
      } catch (e) {
        maptextconfig = {}
      }
      let namegroups = svg.append('g')
      namegroups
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
        .on('mousemove', d => {
          if (d.value === undefined || d.value === null) {
            return
          }
          let v = numberGolbalFormat(self.obj.formatterNum, d.value)
          if (v === undefined || v === 'NaN' || v === null || v === '') {
            return
          }
          let html = ''
          if (d.tooltip !== 'undefined' && d.tooltip !== undefined) {
            html = d.tooltip
          } else {
            html = self.obj.labelName + ' : ' + d.properties.name + '<br/>' + self.obj.valueName + ' : ' + v
          }
          let y = d3.event.layerY + 25
          if (d3.event.layerY > self.obj.height + 35) {
            y = self.obj.height - 40
          }
          if (html !== '' && html !== undefined) {
            if (self.obj.mode === 'preview') {
              self.tooltip
                .html(html)
                .style('left', d3.event.offsetX + 8 + 'px')
                .style('top', d3.event.offsetY + 25 + 'px')
                .style('opacity', 1)
                .style('background-color', 'rgb(89, 89, 89)')
                .style('color', 'rgb(230, 230, 230)')
                .style('border-color', 'rgb(89, 89, 89)')
            } else {
              self.tooltip
                .html(html)
                .style('left', d3.event.layerX + 8 + 'px')
                .style('top', y + 'px')
                .style('opacity', 1)
                .style('background-color', 'rgb(89, 89, 89)')
                .style('color', 'rgb(230, 230, 230)')
                .style('border-color', 'rgb(89, 89, 89)')
            }
          }
        })
        .on('mouseout', d => {
          self.tooltip.style('opacity', 0)
        })
        .on('click', d => {
          let label = d.label
          let value = d.name
          if (value === undefined || value === null) {
            return
          }
          let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
          self.instance.rightMenu(label, value, pos, d)
        })
    }
  })
}
export { RegionalMapUI }

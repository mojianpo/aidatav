import * as d3 from 'd3'
import { numberGolbalFormat } from '@/utils/index.js'

function IndexcardUI (obj, instance) {
  this.obj = obj
  this.instance = instance
  this.el = obj.el
  this.mode = obj.mode
  this.width = obj.svgWidth
  this.height = obj.svgHeight
  this.defaultColor = 'rgba(0,0,0,0)'
  this.upperFontSize = obj.config.upperFontSize
  this.upperFontColor = obj.config.upperFontColor
  this.belowFontSize = obj.config.belowFontSize
  this.belowFontColor = obj.config.belowFontColor
  this.unitFontSize = obj.config.unitFontSize + 'px'
  this.unitFontColor = obj.config.unitFontColor
  this.midLineColor = obj.config.midLineColor
  this.innerRectColor = obj.config.innerRectColor
  this.outerRectColor = obj.config.outerRectColor
  this.angleColor = obj.config.angleColor
  this.datas = obj.datas || []
  this.timeOut = obj.config.timeOut * 1000 || 5000
  this.$timer = null
  if (obj.config.unitType === 'prefix') {
    this.prefix = obj.config.unit
  } else {
    this.suffix = obj.config.unit
  }
}
IndexcardUI.prototype.init = function () {
  let that = this
  that.width = that.el.offsetWidth - 30
  that.height = that.el.offsetHeight - 30
  if (that.width <= 0) {
    that.width = 0
  }
  if (that.height <= 0) {
    that.height = 0
  }

  d3.select(that.el).selectAll('svg').remove()// 清空作图区域

  let svg = d3.select(that.el)
    .append('svg')
    .attr('width', that.width)
    .attr('height', that.height)
    .style('background', that.defaultColor)

  let width = svg.attr('width')
  let height = svg.attr('height')
  let g5 = svg.append('g').attr('transform', 'translate(' + 0.1 * width + ',' + 0.15 * height + ')').attr('fill', that.defaultColor)
  g5.append('rect').attr('width', 0.8 * width).attr('height', 0.7 * height)
  let g1 = svg.append('g').attr('transform', 'translate(' + (25 / 100) * width + ',' + 0.375 * height + ')')
  let g3 = svg.append('g').attr('transform', 'translate(' + (23 / 100) * width + ',' + 0.48 * height + ')')
  let g2 = svg.append('g')
  let g4 = svg.append('g')
  let g6 = svg.append('g')
  let g7 = svg.append('g')
  let g8 = svg.append('g').attr('transform', 'translate(' + (4 / 17) * width + ',' + (8 / 20) * height + ')')
  let t = d3.transition()
    .duration(300)
  let i = 0

  let datas = that.datas || []
  let labelName = that.obj.labelName
  let valueName = that.obj.valueName
  let timeOut = that.timeOut

  let suffix = this.suffix

  let prefix = this.prefix
  let repeatFunc = function () {
    if (datas.length === 0) {
      return
    }
    if (i >= datas.length) {
      i = 0
    }
    let curItem = datas[i]
    let dataSet = curItem[labelName]
    if (dataSet === undefined || dataSet === null) {
      dataSet = ''
    }
    let dataSet2 = curItem[valueName]
    if (dataSet2 === undefined || dataSet2 === null) {
      dataSet2 = ''
    }
    if (dataSet2) {
      dataSet2 = numberGolbalFormat(that.obj.config.formatterNum, dataSet2)
    }
    dataSet2 = '' + dataSet2
    draw(that, g4, width, height, t)
    upperData(dataSet, that, g1, t)
    drawLine(dataSet2, that, g3, t)
    drawXLine(that, g8, t)
    drawRect(that, g5, height, t)
    let prelength = 0
    if (prefix) {
      let prefixData = prefix.split('')
      prelength = drawPrefixUnit(prefixData, that, t, svg, g6)
    }
    g2.attr('transform', 'translate(' + ((25 / 100) * width + prelength) + ',' + 0.6 * height + ')')
    g2.attr('class', 'g2')
    belowData(dataSet2, that, g2, t)

    let contentlength = 55
    if (dataSet2.length >= 4) {
      contentlength = 20
    }

    if (suffix) {
      suffix = suffix.replace(/^\s*/g, '')
      var suffixData = suffix.split('')
      g7 = drawSuffixUnit(suffixData, that, t, svg, dataSet2, g7, prelength + contentlength)
    }
    svg.on('click', d => {
      let label = labelName
      let value = dataSet
      let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
      that.instance.rightMenu(label, value, pos, curItem)
    })
    i++
  }
  repeatFunc()
  if (that.$timer) {
    that.$timer.stop()
    that.$timer = null
  }
  that.$timer = d3.interval(repeatFunc, timeOut)
}
function drawSuffixUnit (data, that, t, svg, dataSet2, g7, len) {
  var pattern = new RegExp('[\u4E00-\u9FA5]+')
  var pattern2 = new RegExp('^[0-9]$')
  var pattern3 = new RegExp('^[a-z]$')
  var data2Length = (1 / 3) * parseInt(that.unitFontSize)
  for (var i = 0; i < dataSet2.length; i++) {
    if (pattern.test(dataSet2[i])) {
      data2Length = data2Length + parseInt(that.belowFontSize) * 1.1
    } else if (dataSet2[i] === 'M' || dataSet2[i] === 'W') {
      data2Length = data2Length + parseInt(that.belowFontSize)
    } else if (dataSet2[i] === 'O' || dataSet2[i] === 'm' || dataSet2[i - 1] === 'w') {
      data2Length = data2Length + parseInt(that.belowFontSize) * 0.9
    } else if (pattern2.test(dataSet2[i]) || pattern3.test(dataSet2[i])) {
      data2Length = data2Length + parseInt(that.belowFontSize) * 0.65
    } else {
      data2Length = data2Length + parseInt(that.belowFontSize) * 0.8
    }
  }
  g7.selectAll('text')
    .remove()

  g7.attr('transform', 'translate(' + (len + that.width * (19 / 100)) + ',' + 0.6 * that.height + ')')

  var text = g7.selectAll('text')
  var suffixX = data2Length
  text.data(data).enter().append('text')
    .attr('class', 'enter')
    .attr('x', function (d, i) {
      return data2Length + i * 20
    })
    .attr('y', '0')
    .attr('dy', '.35em')
    .attr('fill', that.unitFontColor)
    .style('font-size', that.unitFontSize)
    .text(function (d) {
      return d
    })
    .style('fill-opacity', 1e-6)
    .transition(t)
    .delay(3200)
    .attr('x', function (d, i) {
      if (i === 0) {
        return suffixX
      } else if (pattern.test(data[i - 1])) {
        suffixX = suffixX + parseInt(that.unitFontSize) * 1.1
        return suffixX
      } else if (data[i - 1] === 'M' || data[i - 1] === 'W') {
        suffixX = suffixX + parseInt(that.unitFontSize)
        return suffixX
      } else if (data[i - 1] === 'O' || data[i - 1] === 'm' || data[i - 1] === 'w') {
        suffixX = suffixX + parseInt(that.unitFontSize) * 0.9
        return suffixX
      } else if (pattern2.test(data[i - 1]) || pattern3.test(data[i - 1])) {
        suffixX = suffixX + parseInt(that.unitFontSize) * 0.65
        return suffixX
      } else if (data[i - 1] === '/') {
        suffixX = suffixX + parseInt(that.unitFontSize) * 0.4
        return suffixX
      } else {
        suffixX = suffixX + parseInt(that.unitFontSize) * 0.8
        return suffixX
      }
    })
    .style('fill-opacity', 1)
  return g7
}

function drawPrefixUnit (data, that, t, svg, g6) {
  var pattern = new RegExp('[\u4E00-\u9FA5]+')
  var pattern2 = new RegExp('^[0-9]$')
  var pattern3 = new RegExp('^[a-z]$')
  var dataLength = (1 / 3) * parseInt(that.unitFontSize)
  for (var i = 0; i < data.length; i++) {
    if (pattern.test(data[i])) {
      dataLength = dataLength + parseInt(that.unitFontSize) * 1.1
    } else if (data[i] === 'M' || data[i] === 'W') {
      dataLength = dataLength + parseInt(that.unitFontSize)
    } else if (data[i] === 'O' || data[i] === 'm' || data[i] === 'w') {
      dataLength = dataLength + parseInt(that.unitFontSize) * 0.9
    } else if (pattern2.test(data[i]) || pattern3.test(data[i])) {
      dataLength = dataLength + parseInt(that.unitFontSize) * 0.65
    } else if (data[i] === '/') {
      dataLength = dataLength + parseInt(that.unitFontSize) * 0.4
    } else {
      dataLength = dataLength + parseInt(that.unitFontSize) * 0.8
    }
  }

  var w = (25 / 100) * that.width

  g6.selectAll('text')
    .remove()

  g6.attr('transform', 'translate(' + w + ',' + 0.6 * that.height + ')')

  var text = g6.selectAll('text')
  var prefixX = 0
  text.data(data).enter().append('text')
    .attr('class', 'enter')
    .attr('x', function (d, i) {
      return i * 20
    })
    .attr('y', '0')
    .attr('dy', '.35em')
    .attr('fill', that.unitFontColor)
    .style('font-size', that.unitFontSize)
    .text(function (d) {
      return d
    })
    .style('fill-opacity', 1e-6)
    .transition(t)
    .delay(3200)
    .attr('x', function (d, i) {
      if (i === 0) {
        return 0
      } else if (pattern.test(data[i - 1])) {
        prefixX = prefixX + parseInt(that.unitFontSize) * 1.1
        return prefixX
      } else if (data[i - 1] === 'M' || data[i - 1] === 'W') {
        prefixX = prefixX + parseInt(that.unitFontSize)
        return prefixX
      } else if (data[i - 1] === 'O' || data[i - 1] === 'm' || data[i - 1] === 'w') {
        prefixX = prefixX + parseInt(that.unitFontSize) * 0.9
        return prefixX
      } else if (pattern2.test(data[i - 1]) || pattern3.test(data[i - 1])) {
        prefixX = prefixX + parseInt(that.unitFontSize) * 0.65
        return prefixX
      } else if (data[i - 1] === '/') {
        prefixX = prefixX + parseInt(that.unitFontSize) * 0.4
        return prefixX
      } else {
        prefixX = prefixX + parseInt(that.unitFontSize) * 0.8
        return prefixX
      }
    })
    .style('fill-opacity', 1)
  return dataLength || 0
}
function upperData (dataSet, that, g1, t) {
  g1.selectAll('text')
    .remove()

  var text = g1.selectAll('text')
  if (!text || !text.enter) {
    return
  }

  text.data(dataSet).enter().append('text')
    .attr('class', 'enter')
    .attr('dx', '0')
    .attr('y', '0')
    .attr('dy', '.35em')
    .attr('fill', that.upperFontColor)
    .style('font-size', that.upperFontSize + 'px')
    .text(dataSet)
    .style('fill-opacity', 1e-6)
    .style('stroke', that.upperFontColor)
    .style('stroke-width', 1)
    .style('stroke-opacity', 1e-6)
    .transition(t)
    .delay(3200)
    .style('stroke-opacity', '0.1')
    .attr('lengthAdjust', 'spacingAndGlyphs')
    .style('fill-opacity', 0.9)
}

function drawLine (dataSet2, that, g3, t) {
  var pattern = new RegExp('[\u4E00-\u9FA5]+')
  var pattern2 = new RegExp('^[0-9]$')
  var pattern3 = new RegExp('^[a-z]$')
  var dataLength = 0
  for (var i = 0; i < dataSet2.length; i++) {
    if (pattern.test(dataSet2[i])) {
      dataLength = dataLength + parseInt(that.upperFontSize) * 1.1
    } else if (dataSet2[i] === 'M' || dataSet2[i] === 'W') {
      dataLength = dataLength + parseInt(that.upperFontSize)
    } else if (dataSet2[i] === 'O' || dataSet2[i] === 'm' || dataSet2[i] === 'w') {
      dataLength = dataLength + parseInt(that.upperFontSize) * 1
    } else if (pattern2.test(dataSet2[i]) || pattern3.test(dataSet2[i])) {
      dataLength = dataLength + parseInt(that.upperFontSize) * 1
    } else {
      dataLength = dataLength + parseInt(that.upperFontSize) * 1
    }
  }

  g3.selectAll('line')
    .remove()
  g3.append('line')
    .attr('x1', 0)
    .attr('y1', 0)
    .attr('x2', 0)
    .attr('y2', 0)
    .attr('stroke', that.midLineColor)
    .attr('stroke-width', 3)
    .transition('t')
    .delay(3200)

    .attr('x2', that.width * (1 / 2))
}
function drawXLine (that, g8, t) {
  g8.selectAll('line')
    .remove()
  g8.append('line')
    .attr('x1', 0)
    .attr('y1', 0)
    .attr('x2', 0)
    .attr('y2', 0)
    .attr('stroke', that.midLineColor)
    .transition('t')
    .attr('stroke-width', 8)
    .delay(3200)
    .attr('y2', -(that.obj.config.upperFontSize * (3 / 5)))
}

function belowData (dataSet2, that, g2, t) {
  g2.selectAll('text').remove()
  let text2 = g2.selectAll('text').data(dataSet2)
  if (!text2 || !text2.enter) {
    return 0
  }
  text2.enter().append('text')
    .attr('class', 'textww')
    .attr('fill', that.belowFontColor)
    .style('font-size', that.belowFontSize + 'px')
    .attr('x', '0')
    .attr('y', '0')
    .attr('dy', '.35em')
    .text(dataSet2)
    .style('stroke', that.belowFontColor)
    .style('stroke-width', 1)
    .style('stroke-opacity', 1e-6)
    .style('fill-opacity', 1e-6)
    .transition(t)
    .delay(3200)
    .style('stroke-opacity', 0.05)
    .attr('lengthAdjust', 'spacingAndGlyphs')
    .style('fill-opacity', 1)
}
function drawRect (that, g5, height, t) {
  g5.selectAll('rect')
    .transition()
    .duration(300)
    .attr('height', 0)
    .attr('y', 0.35 * height)
    .attr('stroke-width', 0)

  g5.selectAll('rect')
    .transition()
    .duration(0)
    .delay(3200)
    .attr('y', 0)
    .attr('height', 0.7 * height)
    .attr('stroke', that.innerRectColor)
    .attr('stroke-width', 0.75)
    .attr('opacity', 0.9)
}

function draw (that, g4, width, height, t) {
  d3.transition()
    .duration(700)
  var tclose = d3.transition()
    .duration(300)
  g4.select('.line1')
    .transition(tclose)
    .attr('y1', height / 2)
    .attr('y2', height / 2)
    .transition(t)
    .attr('x1', width / 2)
    .attr('x2', width / 2)
    .remove()
  g4.select('.line2')
    .transition(tclose)
    .attr('y1', height / 2)
    .attr('y2', height / 2)
    .transition(tclose)
    .attr('x1', width / 2)
    .attr('x2', width / 2)
    .remove()
  g4.select('.line3')
    .transition(tclose)
    .attr('y1', height / 2)
    .attr('y2', height / 2)
    .remove()
  g4.select('.line4')
    .transition(tclose)
    .attr('y1', height / 2)
    .attr('y2', height / 2)
    .remove()

  g4.selectAll('path')
    .remove()
  g4.append('line')
    .attr('class', 'line1')
    .attr('x1', width / 2)
    .attr('y1', height / 2)
    .attr('x2', width / 2)
    .attr('y2', height / 2)
    .attr('stroke', that.outerRectColor)
    .attr('stroke-width', 4)
    .transition(t)
    .delay(1800)
    .attr('x1', (2 / 15) * width)
    .attr('x2', (13 / 15) * width)
    .transition(t)
    .attr('y1', 0.125 * height)
    .attr('y2', 0.125 * height)
  g4.append('line')
    .attr('class', 'line2')
    .attr('x1', width / 2)
    .attr('y1', height / 2)
    .attr('x2', width / 2)
    .attr('y2', height / 2)
    .attr('stroke', that.outerRectColor)
    .attr('stroke-width', 4)
    .transition(t)
    .delay(1800)
    .attr('x1', (2 / 15) * width)
    .attr('x2', (13 / 15) * width)
    .transition(t)
    .attr('y1', 0.875 * height)
    .attr('y2', 0.875 * height)
  g4.append('line')
    .attr('class', 'line3')
    .attr('x1', (1 / 12) * width)
    .attr('y1', height / 2)
    .attr('x2', (1 / 12) * width)
    .attr('y2', height / 2)
    .attr('stroke', that.outerRectColor)
    .attr('stroke-width', 4)
    .transition(t)
    .delay(2500)
    .attr('y1', 0.175 * height)
    .attr('y2', 0.825 * height)
  g4.append('line')
    .attr('class', 'line4')
    .attr('x1', (11 / 12) * width)
    .attr('y1', height / 2)
    .attr('x2', (11 / 12) * width)
    .attr('y2', height / 2)
    .attr('stroke', that.outerRectColor)
    .attr('stroke-width', 4)
    .transition(t)
    .delay(2500)
    .attr('y1', 0.175 * height)
    .attr('y2', 0.825 * height)
  var lineFunction = d3.line()
    .x(function (d) {
      return d.x
    })
    .y(function (d) {
      return d.y
    })
  var lineData = [
    [{
      'x': (1 / 12) * width,
      'y': 0.1625 * height
    }, {
      'x': (1 / 12) * width,
      'y': 0.125 * height
    },
    {
      'x': 0.125 * width,
      'y': 0.125 * height
    }
    ],
    [{
      'x': 0.875 * width,
      'y': 0.125 * height
    }, {
      'x': (11 / 12) * width,
      'y': 0.125 * height
    },
    {
      'x': (11 / 12) * width,
      'y': 0.1625 * height
    }
    ],
    [{
      'x': (1 / 12) * width,
      'y': 0.8375 * height
    }, {
      'x': (1 / 12) * width,
      'y': 0.875 * height
    },
    {
      'x': 0.125 * width,
      'y': 0.875 * height
    }
    ],
    [{
      'x': 0.875 * width,
      'y': 0.875 * height
    }, {
      'x': (11 / 12) * width,
      'y': 0.875 * height
    },
    {
      'x': (11 / 12) * width,
      'y': 0.8375 * height
    }
    ]]
  for (var i = 0; i < 4; i++) {
    g4.append('path')
      .transition()
      .delay(3200)
      .attr('d', lineFunction(lineData[i]))
      .attr('stroke', that.angleColor)
      .attr('stroke-width', 8)
      .attr('fill', 'none')
      .transition()
      .duration(50)
      .attr('stroke-width', 0)
      .transition()
      .duration(50)
      .attr('stroke-width', 8)

      .transition()
      .duration(50)
      .attr('stroke-width', 0)
      .transition()
      .duration(50)
      .attr('stroke-width', 8)

      .transition()
      .duration(50)
      .attr('stroke-width', 0)
      .transition()
      .duration(50)
      .attr('stroke-width', 8)
  }
}

export { IndexcardUI }

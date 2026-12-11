import * as d3 from 'd3'
import { numberGolbalFormat } from '@/utils/index.js'
import Decimal from 'decimal.js'

function GaugeUI (config, el, formatterNum, instance) {
  this.config = JSON.parse(config)
  this.el = el
  this.formatterNum = formatterNum
  this.instance = instance
}

GaugeUI.prototype.init = function () {
  // Set defaults if not supplied
  var self = this
  var opt = self.config
  var el = self.el
  d3.select(el)
    .selectAll('svg')
    .remove() // 清空作图区域
  // 重新绘制
  opt.svgWidth = el.offsetWidth
  opt.svgHeight = el.offsetHeight
  var tmpGaugeRadius = Math.min(opt.svgWidth, opt.svgHeight) / 2
  opt.gaugeRadius = tmpGaugeRadius

  var svg = d3
    .select(el)
    .append('svg')
    .attr('width', Math.round(tmpGaugeRadius * 2) + 'px')
    .attr('height', Math.round(tmpGaugeRadius * 2) + 'px')
    .style('background', opt.background)

  if (typeof opt.gaugeRadius === 'undefined') {
    opt.gaugeRadius = 200
  }
  if (typeof opt.minVal === 'undefined' || opt.minVal === '') {
    opt.minVal = 0
  }
  if (typeof opt.maxVal === 'undefined' || opt.maxVal === '') {
    opt.maxVal = 100
  }
  if (typeof opt.tickSpaceMinVal === 'undefined' || opt.tickSpaceMinVal === '') {
    opt.tickSpaceMinVal = Decimal.div(opt.maxVal, 100).toNumber()
  }
  if (typeof opt.tickSpaceMajVal === 'undefined' || opt.tickSpaceMajVal === '') {
    opt.tickSpaceMajVal = Decimal.div(opt.maxVal, 10).toNumber()
  }
  if (typeof opt.needleVal === 'undefined') {
    if (opt.data) {
      opt.needleVal = opt.data[0]
    }
  }
  if (typeof opt.needleValText === 'undefined') {
    if (opt.data) {
      opt.needleValText = numberGolbalFormat(self.formatterNum, opt.data[0])
    }
  }
  if (typeof opt.gaugeUnits === 'undefined') {
    opt.gaugeUnits = '%'
  }

  if (typeof opt.padding === 'undefined') {
    opt.padding = 0.05
  }
  if (typeof opt.edgeWidth === 'undefined') {
    opt.edgeWidth = 0.05
  }
  if (typeof opt.tickEdgeGap === 'undefined') {
    opt.tickEdgeGap = 0.05
  }
  if (typeof opt.tickLengthMaj === 'undefined') {
    opt.tickLengthMaj = 0.15
  }
  if (typeof opt.tickLengthMin === 'undefined') {
    opt.tickLengthMin = 0.05
  }
  if (typeof opt.needleTickGap === 'undefined') {
    opt.needleTickGap = 0.05
  }
  if (typeof opt.needleLengthNeg === 'undefined') {
    opt.needleLengthNeg = 0.2
  }
  if (typeof opt.pivotRadius === 'undefined') {
    opt.pivotRadius = 0.1
  }

  if (typeof opt.ticknessGaugeBasis === 'undefined') {
    opt.ticknessGaugeBasis = 200
  }
  if (typeof opt.needleWidth === 'undefined') {
    opt.needleWidth = 5
  }
  if (typeof opt.tickWidthMaj === 'undefined') {
    opt.tickWidthMaj = 3
  }
  if (typeof opt.tickWidthMin === 'undefined') {
    opt.tickWidthMin = 1
  }
  if (typeof opt.labelFontSize === 'undefined') {
    opt.labelFontSize = 18
  }
  if (typeof opt.unitsLabelFontSize === 'undefined') {
    opt.unitsLabelFontSize = 22
  }
  if (typeof opt.zeroTickAngle === 'undefined') {
    opt.zeroTickAngle = 60
  }
  if (typeof opt.maxTickAngle === 'undefined') {
    opt.maxTickAngle = 300
  }
  if (typeof opt.zeroNeedleAngle === 'undefined') {
    opt.zeroNeedleAngle = 40
  }
  if (typeof opt.maxNeedleAngle === 'undefined') {
    opt.maxNeedleAngle = 320
  }

  if (typeof opt.tickColMaj === 'undefined') {
    opt.tickColMaj = '#0099CC'
  }
  if (typeof opt.tickColMin === 'undefined') {
    opt.tickColMin = '#000'
  }
  if (typeof opt.outerEdgeCol === 'undefined') {
    opt.outerEdgeCol = '#0099CC'
  }
  if (typeof opt.pivotCol === 'undefined') {
    opt.pivotCol = '#999'
  }
  if (typeof opt.innerCol === 'undefined') {
    opt.innerCol = '#fff'
  }
  if (typeof opt.unitsLabelCol === 'undefined') {
    opt.unitsLabelCol = '#000'
  }
  if (typeof opt.tickLabelCol === 'undefined') {
    opt.tickLabelCol = '#000'
  }
  if (typeof opt.needleCol === 'undefined') {
    opt.needleCol = '#0099CC'
  }

  if (typeof opt.valueYOffset === 'undefined') {
    opt.valueYOffset = 0
  }

  if (typeof opt.showThresholdOnGauge === 'undefined') {
    opt.showThresholdOnGauge = false
  }
  if (typeof opt.showThresholdColorOnValue === 'undefined') {
    opt.showThresholdColorOnValue = false
  }
  if (typeof opt.showLowerThresholdRange === 'undefined') {
    opt.showLowerThresholdRange = false
  }
  if (typeof opt.showMiddleThresholdRange === 'undefined') {
    opt.showMiddleThresholdRange = true
  }
  if (typeof opt.showUpperThresholdRange === 'undefined') {
    opt.showUpperThresholdRange = true
  }
  if (typeof opt.thresholdColors === 'undefined') {
    opt.thresholdColors = ['rgba(245, 54, 54, 0.9)', 'rgba(237, 129, 40, 0.89)', 'rgba(50, 172, 45, 0.97)']
  }
  if (typeof opt.animateNeedleValueTransition === 'undefined') {
    opt.animateNeedleValueTransition = true
  }
  // default transition speed 500ms
  if (typeof opt.animateNeedleValueTransitionSpeed === 'undefined') {
    opt.animateNeedleValueTransitionSpeed = 100
  }
  //
  if (typeof opt.tickMaps === 'undefined') {
    opt.tickMaps = []
  }
  // Calculate absolute values
  opt.padding = opt.padding * opt.gaugeRadius
  opt.edgeWidth = opt.edgeWidth * opt.gaugeRadius
  opt.tickEdgeGap = opt.tickEdgeGap * opt.gaugeRadius
  opt.tickLengthMaj = opt.tickLengthMaj * opt.gaugeRadius
  opt.tickLengthMin = opt.tickLengthMin * opt.gaugeRadius
  opt.needleTickGap = opt.needleTickGap * opt.gaugeRadius
  opt.needleLengthNeg = opt.needleLengthNeg * opt.gaugeRadius
  opt.pivotRadius = opt.pivotRadius * opt.gaugeRadius

  opt.needleWidth = opt.needleWidth * (opt.gaugeRadius / opt.ticknessGaugeBasis)
  opt.tickWidthMaj = opt.tickWidthMaj * (opt.gaugeRadius / opt.ticknessGaugeBasis)
  opt.tickWidthMin = opt.tickWidthMin * (opt.gaugeRadius / opt.ticknessGaugeBasis)
  opt.labelFontSize = opt.labelFontSize * (opt.gaugeRadius / opt.ticknessGaugeBasis)
  opt.unitsLabelFontSize = opt.unitsLabelFontSize * (opt.gaugeRadius / opt.ticknessGaugeBasis)

  // Calculate required values
  var needleLengthPos = opt.gaugeRadius - opt.padding - opt.edgeWidth - opt.tickEdgeGap - opt.tickLengthMaj - opt.needleTickGap
  var needlePathLength = opt.needleLengthNeg + needleLengthPos
  var needlePathStart = opt.needleLengthNeg * -1
  var tickStartMaj = opt.gaugeRadius - opt.padding - opt.edgeWidth - opt.tickEdgeGap - opt.tickLengthMaj
  var tickStartMin = opt.gaugeRadius - opt.padding - opt.edgeWidth - opt.tickEdgeGap - opt.tickLengthMin
  var labelStart = tickStartMaj - opt.labelFontSize
  var innerEdgeRadius = opt.gaugeRadius - opt.padding - opt.edgeWidth
  var outerEdgeRadius = opt.gaugeRadius - opt.padding
  var originX = opt.gaugeRadius
  var originY = opt.gaugeRadius

  if (opt.labelFontSize < 6) {
    opt.labelFontSize = 0
  }

  // Define a linear scale to convert values to needle displacement angle (degrees)
  var valueScale = d3
    .scaleLinear()
    .domain([opt.minVal, opt.maxVal])
    .range([opt.zeroTickAngle, opt.maxTickAngle])

  // Calculate tick mark angles (degrees)
  var counter = 0
  var tickAnglesMaj = []
  var tickAnglesMin = []
  var tickSpacingMajDeg = valueScale(opt.tickSpaceMajVal) - valueScale(0)
  var tickSpacingMinDeg = valueScale(opt.tickSpaceMinVal) - valueScale(0)
  if (opt.maxVal <= 0) {
    return
  }
  for (var i = opt.zeroTickAngle; i <= opt.maxTickAngle; i = i + tickSpacingMajDeg) {
    var tickAngle = opt.zeroTickAngle + tickSpacingMajDeg * counter
    // check if this is the "end" of a full circle, and skip the last tick marker
    if (tickAngle - opt.zeroTickAngle < 360) {
      tickAnglesMaj.push(opt.zeroTickAngle + tickSpacingMajDeg * counter)
    }
    counter++
  }

  counter = 0
  for (var j = opt.zeroTickAngle; j <= opt.maxTickAngle; j = j + tickSpacingMinDeg) {
    // Check for an existing major tick angle
    var exists = 0
    tickAnglesMaj.forEach(function (d) {
      if (opt.zeroTickAngle + tickSpacingMinDeg * counter === d) {
        exists = 1
      }
    })

    if (exists === 0) {
      tickAnglesMin.push(opt.zeroTickAngle + tickSpacingMinDeg * counter)
    }
    counter++
  }

  // Calculate major tick mark label text
  counter = 0
  var tickLabelText = []
  for (var k = opt.zeroTickAngle; k <= opt.maxTickAngle; k = k + tickSpacingMajDeg) {
    let tickValue = opt.minVal + opt.tickSpaceMajVal * counter
    var parts = opt.tickSpaceMajVal.toString().split('.')
    if (parts.length > 1) {
      var tickText = Number(tickValue).toFixed(parts[1].length)
    } else {
      tickText = tickValue
    }
    // check if there are tickMaps that apply
    let tickTextFloat = parseFloat(tickText)
    for (let i = 0; i < opt.tickMaps.length; i++) {
      let aTickMap = opt.tickMaps[i]
      if (parseFloat(aTickMap.value) === tickTextFloat) {
        tickText = aTickMap.text
        break
      }
    }
    tickLabelText.push(tickText)
    counter++
  }
  // Add the svg content holder to the visualisation box element in the document (vizbox)
  // eslint-disable-next-line no-unused-vars
  var svgWidth = opt.gaugeRadius * 2
  // eslint-disable-next-line no-unused-vars
  var svgHeight = opt.gaugeRadius * 2

  // Draw the circles that make up the edge of the gauge
  var circleGroup = svg.append('svg:g').attr('id', 'circles')
  // eslint-disable-next-line no-unused-vars
  var outerC = circleGroup
    .append('svg:circle')
    .attr('cx', originX)
    .attr('cy', originY)
    .attr('r', outerEdgeRadius)
    .style('fill', opt.outerEdgeCol)
    .style('stroke', 'none')
  // eslint-disable-next-line no-unused-vars
  var innerC = circleGroup
    .append('svg:circle')
    .attr('cx', originX)
    .attr('cy', originY)
    .attr('r', innerEdgeRadius)
    .style('fill', opt.innerCol)
    .style('stroke', 'none')

  // Draw the circle for the needle 'pivot'
  // eslint-disable-next-line no-unused-vars
  var pivotC = circleGroup
    .append('svg:circle')
    .attr('cx', originX)
    .attr('cy', originY)
    .attr('r', opt.pivotRadius)
    .style('fill', opt.pivotCol)
    .style('stroke', 'none')

  var valueToDegrees = function (value) {
    // degree range is from 60 to 300 (240)  maxTickAngle - zeroTickAngle
    var degreeRange = opt.maxTickAngle - opt.zeroTickAngle
    var range = opt.maxVal - opt.minVal
    var min = opt.minVal
    return (value / range) * degreeRange - ((min / range) * degreeRange + opt.zeroTickAngle)
    // return value / this.config.range * 270 - (this.config.min / this.config.range * 270 + 45);
  }

  var valueToRadians = function (value) {
    return (valueToDegrees(value) * Math.PI) / 180
  }

  var drawBand = function (start, end, color) {
    if (end - start <= 0) return
    circleGroup
      .append('svg:path')
      .style('fill', color)
      .attr(
        'd',
        d3
          .arc()
          .startAngle(valueToRadians(start))
          .endAngle(valueToRadians(end))
          .innerRadius(0.7 * opt.gaugeRadius)
          .outerRadius(0.85 * opt.gaugeRadius)
      )
      .attr('transform', function () {
        return 'translate(' + originX + ', ' + originY + ') rotate(' + opt.maxTickAngle + ')'
      })
  }
  if (opt.showThresholdOnGauge && opt.thresholds.length > 0) {
    // split the threshold values
    var boundaries = opt.thresholds.split(',')
    if (opt.showLowerThresholdRange) {
      drawBand(opt.minVal, parseFloat(boundaries[0]), opt.thresholdColors[0])
    }
    if (opt.showMiddleThresholdRange) {
      drawBand(parseFloat(boundaries[0]), parseFloat(boundaries[1]), opt.thresholdColors[1])
    }
    if (opt.showUpperThresholdRange) {
      drawBand(parseFloat(boundaries[1]), opt.maxVal, opt.thresholdColors[2])
    }
  }
  // Define two functions for calculating the coordinates of the major & minor tick mark paths
  var tickCalcMaj = function () {
    function pathCalc (d, i) {
      // Offset the tick mark angle so zero is vertically down, then convert to radians
      var tickAngle = d + 90
      var tickAngleRad = dToR(tickAngle)

      var y1 = originY + tickStartMaj * Math.sin(tickAngleRad)
      var y2 = originY + (tickStartMaj + opt.tickLengthMaj) * Math.sin(tickAngleRad)
      var x1 = originX + tickStartMaj * Math.cos(tickAngleRad)
      var x2 = originX + (tickStartMaj + opt.tickLengthMaj) * Math.cos(tickAngleRad)
      var lineData = [
        { x: x1, y: y1 },
        { x: x2, y: y2 }
      ]

      // Use a D3.JS path generator
      var lineFunc = d3
        .line()
        .x(function (d) {
          return d.x
        })
        .y(function (d) {
          return d.y
        })

      var lineSVG = lineFunc(lineData)

      return lineSVG
    }
    return pathCalc
  }

  var tickCalcMin = function () {
    function pathCalc (d, i) {
      // Offset the tick mark angle so zero is vertically down, then convert to radians
      var tickAngle = d + 90
      var tickAngleRad = dToR(tickAngle)
      var y1 = originY + tickStartMin * Math.sin(tickAngleRad)
      var y2 = originY + (tickStartMin + opt.tickLengthMin) * Math.sin(tickAngleRad)
      var x1 = originX + tickStartMin * Math.cos(tickAngleRad)
      var x2 = originX + (tickStartMin + opt.tickLengthMin) * Math.cos(tickAngleRad)
      var lineData = [
        { x: x1, y: y1 },
        { x: x2, y: y2 }
      ]

      // Use a D3.JS path generator
      var lineFunc = d3
        .line()
        .x(function (d) {
          return d.x
        })
        .y(function (d) {
          return d.y
        })

      var lineSVG = lineFunc(lineData)

      return lineSVG
    }
    return pathCalc
  }

  var pathTickMaj = tickCalcMaj()
  var pathTickMin = tickCalcMin()

  // Add a group to hold the ticks
  var ticks = svg.append('svg:g').attr('id', 'tickMarks')

  // Add a groups for major and minor ticks (minor first, so majors overlay)
  var ticksMin = ticks.append('svg:g').attr('id', 'minorTickMarks')
  var ticksMaj = ticks.append('svg:g').attr('id', 'majorTickMarks')

  // Draw the tick marks
  // eslint-disable-next-line no-unused-vars
  var tickMin = ticksMin
    .selectAll('path')
    .data(tickAnglesMin)
    .enter()
    .append('path')
    .attr('d', pathTickMin)
    .style('stroke', opt.tickColMin)
    .style('stroke-width', opt.tickWidthMin + 'px')
  // eslint-disable-next-line no-unused-vars
  var tickMaj = ticksMaj
    .selectAll('path')
    .data(tickAnglesMaj)
    .enter()
    .append('path')
    .attr('d', pathTickMaj)
    .style('stroke', opt.tickColMaj)
    .style('stroke-width', opt.tickWidthMaj + 'px')

  // Define functions to calcuate the positions of the labels for the tick marks
  function labelXcalc (d, i) {
    var tickAngle = d + 90
    var tickAngleRad = dToR(tickAngle)
    var labelW = opt.labelFontSize / (tickLabelText[i].toString().length / 2)
    var x1 = originX + (labelStart - labelW) * Math.cos(tickAngleRad)
    return x1
  }
  function labelYcalc (d, i) {
    var tickAngle = d + 90
    var tickAngleRad = dToR(tickAngle)
    var y1 = originY + labelStart * Math.sin(tickAngleRad) + opt.labelFontSize / 2
    return y1
  }

  // Add labels for major tick marks
  var tickLabels = svg.append('svg:g').attr('id', 'tickLabels')
  // eslint-disable-next-line no-unused-vars
  var tickLabel = tickLabels
    .selectAll('text')
    .data(tickAnglesMaj)
    .enter()
    .append('text')
    .attr('x', function (d, i) {
      return labelXcalc(d, i)
    })
    .attr('y', function (d, i) {
      return labelYcalc(d, i)
    })
    .attr('font-size', opt.labelFontSize)
    .attr('text-anchor', 'middle')
    .style('fill', opt.tickLabelCol)
    .style('font-weight', 'bold')
    .text(function (d, i) {
      return numberGolbalFormat(self.formatterNum, tickLabelText[i])
    })

  // Add label for units
  var unitLabels = svg.append('svg:g').attr('id', 'unitLabels')
  var unitsLabel = unitLabels
    .selectAll('text')
    .data([0])
    .enter()
    .append('text')
    .attr('x', function (d, i) {
      return labelXcalc(d, i)
    })
    .attr('y', function (d, i) {
      var y = labelYcalc(d, i)
      y = y + opt.valueYOffset
      return y
      // return labelYcalc(d,i);
    })
    .attr('font-size', opt.unitsLabelFontSize)
    .attr('text-anchor', 'middle')
    .style('fill', opt.unitsLabelCol)
    .style('font-weight', 'bold')
    .text(opt.gaugeUnits)
  // Draw needle
  var needleAngle = [opt.zeroNeedleAngle]

  // Define a function for calculating the coordinates of the needle paths (see tick mark equivalent)
  var needleCalc = function () {
    function pathCalc (d, i) {
      var nAngleRad = dToR(d + 90)

      var y1 = originY + needlePathStart * Math.sin(nAngleRad)
      var y2 = originY + (needlePathStart + needlePathLength) * Math.sin(nAngleRad)
      var x1 = originX + needlePathStart * Math.cos(nAngleRad)
      var x2 = originX + (needlePathStart + needlePathLength) * Math.cos(nAngleRad)
      var lineData = [
        { x: x1, y: y1 },
        { x: x2, y: y2 }
      ]

      var lineFunc = d3
        .line()
        .x(function (d) {
          return d.x
        })
        .y(function (d) {
          return d.y
        })

      var lineSVG = lineFunc(lineData)
      return lineSVG
    }
    return pathCalc
  }

  var pathNeedle = needleCalc()

  // Add a group to hold the needle path
  var needleGroup = svg.append('svg:g').attr('id', 'needle')

  // Draw the needle path
  var needlePath = needleGroup
    .selectAll('path')
    .data(needleAngle)
    .enter()
    .append('path')
    .attr('d', pathNeedle)
    .style('stroke', opt.needleCol)
    .style('stroke-width', opt.needleWidth + 'px')

  // Animate the transistion of the needle to its starting value
  var transitionSpeed = 0
  if (opt.animateNeedleValueTransition) {
    // easeType = "quadin";
    transitionSpeed = opt.animateNeedleValueTransitionSpeed
  }
  needlePath
    .transition()
    .duration(transitionSpeed)
    .ease(d3.easeQuadIn, 1, 0.9)
    .attrTween('transform', function (d, i, a) {
      needleAngle = valueScale(opt.needleVal)
      // Check for min/max ends of the needle
      if (needleAngle > opt.maxTickAngle) {
        needleAngle = opt.maxNeedleAngle
      }
      if (needleAngle < opt.zeroTickAngle) {
        needleAngle = opt.zeroNeedleAngle
      }
      var needleCentre = originX + ',' + originY
      var needleRot = (needleAngle === undefined ? opt.zeroNeedleAngle : needleAngle) - opt.zeroNeedleAngle
      return d3.interpolateString('rotate(0,' + needleCentre + ')', 'rotate(' + needleRot + ',' + needleCentre + ')')
    })

  unitsLabel
    .transition()
    .duration(transitionSpeed)
    .ease(d3.easeQuadIn, 1, 0.9)
    .tween('text', function (d) {
      // eslint-disable-next-line no-unused-vars
      var i = d3.interpolateString(opt.minVal, opt.needleVal)

      return function (t) {
        // this.textContent = Math.round(i(t)) + " " + opt.gaugeUnits;
        this.textContent = opt.needleValText
      }
    })
  unitsLabel.on('click', function (d) {
    let label = ''
    let value = opt.needleValText
    let data = { }
    let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
    self.instance.rightMenu(label, value, pos, data)
  })
}

function dToR (angleDeg) {
  // Turns an angle in degrees to radians
  var angleRad = angleDeg * (Math.PI / 180)
  return angleRad
}
export { GaugeUI }

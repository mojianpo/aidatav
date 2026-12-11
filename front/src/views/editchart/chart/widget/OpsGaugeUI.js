import * as d3 from 'd3'
import { numberGolbalFormat } from '@/utils/index.js'
import Decimal from 'decimal.js'
import gaugeouter from './guageouter.svg'
import whiteicon from './icon.svg'
import blueicon from './iconblue.svg'

function OpsGaugeUI (config, el, formatterNum, instance, themeId) {
  this.config = JSON.parse(config)
  this.el = el
  this.formatterNum = formatterNum
  this.instance = instance
  this.themeId = themeId
}

OpsGaugeUI.prototype.init = function () {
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

    // .style('background', '#06152a')
  if (typeof opt.gaugeRadius === 'undefined') {
    opt.gaugeRadius = 200
  }
  if (typeof opt.minVal === 'undefined' || opt.minVal === '') {
    opt.minVal = 0
  }
  if (typeof opt.maxVal === 'undefined' || opt.maxVal === '') {
    opt.maxVal = 100
  }

  if (typeof opt.needleVal === 'undefined') {
    if (opt.data) {
      opt.needleVal = opt.data[0]
      if (opt.maxVal < opt.needleVal) {
        opt.maxVal = opt.needleVal
      }
    }
  }

  if (typeof opt.tickSpaceMinVal === 'undefined' || opt.tickSpaceMinVal === '') {
    opt.tickSpaceMinVal = Decimal.div(opt.maxVal, 50).toNumber()
  }
  if (typeof opt.tickSpaceMajVal === 'undefined' || opt.tickSpaceMajVal === '') {
    opt.tickSpaceMajVal = Decimal.div(opt.maxVal, 10).toNumber()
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
    opt.tickEdgeGap = 0.15
  }
  if (typeof opt.tickLengthMaj === 'undefined') {
    opt.tickLengthMaj = 0.05
  }
  if (typeof opt.tickLengthMin === 'undefined') {
    opt.tickLengthMin = 0.02
  }
  if (typeof opt.needleTickGap === 'undefined') {
    opt.needleTickGap = 0.05
  }
  if (typeof opt.needleLengthNeg === 'undefined') {
    opt.needleLengthNeg = 0.2
  }
  if (typeof opt.pivotouterRadius === 'undefined') {
    opt.pivotouterRadius = 0.38
  }
  if (typeof opt.pivotinnerRadius === 'undefined') {
    opt.pivotinnerRadius = 0.40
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
    opt.labelFontSize = 68
  }
  if (typeof opt.unitsLabelFontSize === 'undefined') {
    opt.unitsLabelFontSize = 62
  }
  if (typeof opt.zeroTickAngle === 'undefined') {
    opt.zeroTickAngle = 60
  }
  if (typeof opt.maxTickAngle === 'undefined') {
    opt.maxTickAngle = 300
  }
  if (typeof opt.zeroNeedleAngle === 'undefined') {
    opt.zeroNeedleAngle = 60
  }
  if (typeof opt.maxNeedleAngle === 'undefined') {
    opt.maxNeedleAngle = 320
  }

  if (typeof opt.tickColMaj === 'undefined') {
    opt.tickColMaj = '#FFFFFF'
  }
  if (typeof opt.tickColMin === 'undefined') {
    opt.tickColMin = '#315272'
  }
  if (typeof opt.outerEdgeCol === 'undefined') {
    opt.outerEdgeCol = '#3e8992'
  }
  if (typeof opt.shadowCol === 'undefined') {
    opt.shadowCol = '#00FFFF'
  }
  if (typeof opt.innerCol === 'undefined') {
    opt.innerCol = '#fff'
  }
  if (typeof opt.fontColor === 'undefined') {
    opt.fontColor = '#FEFEFE'
  }
  if (typeof opt.tickLabelCol === 'undefined') {
    opt.tickLabelCol = '#000'
  }
  if (typeof opt.needleCol === 'undefined') {
    opt.needleCol = '#FEFEFE'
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
    opt.animateNeedleValueTransitionSpeed = 2000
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
  if (opt.maxVal <= 0) {
    return
  }
  if (!opt.needleVal || opt.needleVal < 0) {
    opt.needleVal = 0
  }
  let gOuter = svg.append('g')
  var outerAnimates = svg.append('svg:g').attr('id', 'outerAnimates')
  let imagewidth = Math.round(tmpGaugeRadius * 2) - 20
  if (imagewidth < 0) {
    imagewidth = 0
  }
  gOuter
    .append('image')
    .attr('xlink:href', function () {
      return gaugeouter
    })
    .attr('width', imagewidth + 'px')
    .attr('height', imagewidth + 'px')
    .attr('transform', 'translate(10,10)')
  let icon = svg.append('g')
  icon
    .append('image')
    .attr('xlink:href', function () {
      if (self.themeId === 'white') {
        return blueicon
      } else {
        return whiteicon
      }
    })
    .attr('transform', 'translate(' + (Math.round(tmpGaugeRadius * 2) / 2 - Math.round(tmpGaugeRadius) * (27 / 349)) + ',' + (Math.round(tmpGaugeRadius * 2) / 2 + opt.unitsLabelFontSize * 0.65) + ')')
    .attr('width', Math.round(tmpGaugeRadius * 2) * (27 / 349) + 'px')
    .attr('height', Math.round(tmpGaugeRadius * 2) * (27 / 349) + 'px')
  var center = Math.round(tmpGaugeRadius * 2) / 2
  var rotateValues = 360 + ' ' + center + ' ' + center + ';' +
                     0 + ' ' + center + ' ' + center + ';'

  gOuter
    .append('animateTransform')
    .attr('attributeName', 'transform')
    .attr('type', 'rotate')
    .attr('values', rotateValues)
    .attr('dur', '8s')
    .attr('repeatCount', 'indefinite')
    .attr('additive', 'sum')

  outerAnimates.append('animateTransform')
    .attr('attributeName', 'transform')
    .attr('type', 'rotate')
    .attr('values', rotateValues)
    .attr('dur', '4s')
    .attr('repeatCount', 'indefinite')
    .attr('additive', 'sum')
  var counter = 0
  var tickAnglesMaj = []
  var tickSpacingMajDeg = valueScale(opt.tickSpaceMajVal) - valueScale(0)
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

  // Draw the circle for the needle 'pivot'
  // eslint-disable-next-line no-unused-vars

  var valueToDegrees = function (value, maxval) {
    // degree range is from 60 to 300 (240)  maxTickAngle - zeroTickAngle
    var degreeRange = opt.maxTickAngle - opt.zeroTickAngle
    var range = maxval - opt.minVal
    var min = opt.minVal
    return (value / range) * degreeRange - ((min / range) * degreeRange + opt.zeroTickAngle)
    // return value / this.config.range * 270 - (this.config.min / this.config.range * 270 + 45);
  }

  var valueToRadians = function (value, maxval) {
    return (valueToDegrees(value, maxval) * Math.PI) / 180
  }

  var drawBand = function (start, end, color, inner, outer, maxval, hasAnimate) {
    if (end - start <= 0) return
    var cirelceAnimate = circleGroup
      .append('svg:path')
      .style('fill', color)
      .attr(
        'd',
        d3
          .arc()
          .startAngle(valueToRadians(start, maxval))
          .endAngle(valueToRadians(end, maxval))
          .innerRadius(inner * opt.gaugeRadius)
          .outerRadius(outer * opt.gaugeRadius)
      )
      .attr('transform', function () {
        return 'translate(' + originX + ', ' + originY + ') rotate(' + opt.maxTickAngle + ')'
      })
    if (hasAnimate) {
      cirelceAnimate
        .transition()
        .duration(opt.animateNeedleValueTransitionSpeed)
        .ease(d3.easeQuadIn, 1, 0.9)
        .attrTween('d', function (d) {
        // eslint-disable-next-line no-unused-vars
          var arc = d3.arc().innerRadius(inner * opt.gaugeRadius)
            .outerRadius(outer * opt.gaugeRadius)
          var i = d3.interpolateString(start, end)

          return function (t) {
            return arc({ startAngle: valueToRadians(start, maxval), endAngle: valueToRadians(i(t), maxval) })
          // this.textContent = opt.needleValText
          }
        })
    }
  }
  var drawjianbianBand = function (start, end, inner, outer, maxval) {
    var linearColor = d3
      .scaleLinear()
      .domain([inner, outer])
      .range([0, 0.3])
    var arc = d3.arc()
    // var computer = d3.interpolateRgb('rgba(0,255,255,0)', 'rgba(0,255,255,0.3)')
    var n = 100
    var d = d3.range(inner, outer, (outer - inner) / n)
    if (end - start <= 0) return
    var gradientGroup = circleGroup
      .append('g')
    var gradient = gradientGroup.selectAll('path')
      .data(d)
      .enter()
      .append('path')
      .attr(
        'd',
        arc
          .startAngle(valueToRadians(start, maxval))
          .endAngle(valueToRadians(end, maxval))
          .innerRadius(function (d) {
            return d * opt.gaugeRadius
          })
          .outerRadius(function (d) {
            return (d + ((outer - inner) / n)) * opt.gaugeRadius
          })
      )
      .attr('opacity', function (d) {
        return linearColor(d)
      })
      .style('fill', opt.shadowCol)
      .attr('transform', function () {
        return 'translate(' + originX + ', ' + originY + ') rotate(' + opt.maxTickAngle + ')'
      })
    gradient
      .transition()
      .duration(opt.animateNeedleValueTransitionSpeed)
      .ease(d3.easeQuadIn, 1, 0.9)
      .attrTween('d', function (d) {
        // eslint-disable-next-line no-unused-vars
        var arc = d3.arc().innerRadius(function () {
          return d * opt.gaugeRadius
        })
          .outerRadius(function () {
            return (d + ((outer - inner) / n)) * opt.gaugeRadius
          })
        var i = d3.interpolateString(start, end)

        return function (t) {
          return arc({ startAngle: valueToRadians(start, maxval), endAngle: valueToRadians(i(t), maxval) })
          // this.textContent = opt.needleValText
        }
      })
  }
  // var drawouterAnimatesBand = function (start, end, color, inner, outer, maxval) {
  //   if (end - start <= 0) return
  //   outerAnimates
  //     .append('svg:path')
  //     .style('fill', color)
  //     .attr(
  //       'd',
  //       d3
  //         .arc()
  //         .startAngle(valueToRadians(start, maxval))
  //         .endAngle(valueToRadians(end, maxval))
  //         .innerRadius(inner * opt.gaugeRadius)
  //         .outerRadius(outer * opt.gaugeRadius)
  //     )
  //     .attr('transform', function () {
  //       return 'translate(' + originX + ', ' + originY + ') rotate(' + opt.maxTickAngle + ')'
  //     })
  // }
  drawBand(0, 100, opt.tickColMin, 0.75, 0.76, 100)
  drawBand(0, parseFloat(opt.needleVal), opt.shadowCol, 0.75, 0.76, opt.maxVal, true)

  drawjianbianBand(0, parseFloat(opt.needleVal), 0.4, 0.75, opt.maxVal)

  drawBand(0, parseFloat(opt.needleVal), opt.outerEdgeCol, 0.76, 0.79, opt.maxVal, true)

  drawBand(105.5, 144.5, opt.tickColMin, 0.75, 0.76, 100)

  drawBand(106.1, 112, opt.tickColMin, 0.72, 0.745, 100)
  drawBand(112.5, 140, opt.needleCol, 0.72, 0.745, 100)
  drawBand(140.5, 143.9, opt.shadowCol, 0.72, 0.745, 100)

  drawBand(105.5, 106, opt.tickColMin, 0.72, 0.75, 100)
  drawBand(144, 144.5, opt.tickColMin, 0.72, 0.75, 100)

  drawBand(0, 150, opt.needleCol, opt.pivotinnerRadius, opt.pivotouterRadius, 100)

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
  var ticksValueMin = ticks.append('svg:g').attr('id', 'minorvalueTickMarks')
  var ticksValueMaj = ticks.append('svg:g').attr('id', 'majorvalueTickMarks')

  // Draw the tick marks
  // eslint-disable-next-line no-unused-vars
  var drawtickMin = function (el, value, tickColMin) {
    var counter = 0
    var tickAnglesMin = []
    var tickSpacingMinDeg = valueScale(opt.tickSpaceMinVal) - valueScale(0)
    for (var j = opt.zeroTickAngle; j <= value; j = j + tickSpacingMinDeg) {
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
    el
      .selectAll('path')
      .data(tickAnglesMin)
      .enter()
      .append('path')
      .attr('d', pathTickMin)
      .style('stroke', tickColMin)
      .style('stroke-width', opt.tickWidthMin + 'px')
  }
  var drawtickMaj = function (el, value, tickColMaj) {
    var counter = 0
    var tickAnglesMaj = []
    var tickSpacingMajDeg = valueScale(opt.tickSpaceMajVal) - valueScale(0)
    for (var i = opt.zeroTickAngle; i <= value; i = i + tickSpacingMajDeg) {
      var tickAngle = opt.zeroTickAngle + tickSpacingMajDeg * counter
      // check if this is the "end" of a full circle, and skip the last tick marker
      if (tickAngle - opt.zeroTickAngle < 360) {
        tickAnglesMaj.push(opt.zeroTickAngle + tickSpacingMajDeg * counter)
      }
      counter++
    }
    el
      .selectAll('path')
      .data(tickAnglesMaj)
      .enter()
      .append('path')
      .attr('d', pathTickMaj)
      .style('stroke', tickColMaj)
      .style('stroke-width', opt.tickWidthMaj + 'px')
  }
  // Calculate tick mark angles (degrees)
  drawtickMin(ticksMin, 300, opt.tickColMin)
  drawtickMin(ticksValueMin, valueScale(opt.needleVal), opt.shadowCol)
  drawtickMaj(ticksMaj, 300, opt.tickColMaj)
  drawtickMaj(ticksValueMaj, valueScale(opt.needleVal), opt.shadowCol)
  // eslint-disable-next-line no-unused-vars
  // Add labels for major tick marks
  // Add label for units
  var unitLabels = svg.append('svg:g').attr('id', 'unitLabels')
  var unitsLabel = unitLabels
    .selectAll('text')
    .data([0])
    .enter()
    .append('text')
    .attr('x', originY)
    .attr('y', originY)
    .attr('dy', opt.unitsLabelFontSize / 3)
    .attr('font-size', opt.unitsLabelFontSize)
    .attr('text-anchor', 'middle')
    .style('fill', opt.fontColor)
    .style('font-weight', 'bold')
    .text('0')
  // Draw needle
  var needleAngle = [opt.zeroNeedleAngle]

  // Define a function for calculating the coordinates of the needle paths (see tick mark equivalent)
  var needleCalc = function () {
    function pathCalc (d, i) {
      var nAngleRad = dToR(d + 90)

      var y1 = originY + opt.pivotinnerRadius * opt.gaugeRadius * Math.sin(nAngleRad)
      var y2 = originY + (needlePathStart + needlePathLength) * Math.sin(nAngleRad)
      var x1 = originX + opt.pivotinnerRadius * opt.gaugeRadius * Math.cos(nAngleRad)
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
        if (self.formatterNum) {
          this.textContent = numberGolbalFormat(self.formatterNum, i(t))
        } else {
          this.textContent = Math.round(i(t))
        }
        // this.textContent = opt.needleValText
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
export { OpsGaugeUI }

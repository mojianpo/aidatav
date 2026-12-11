import * as d3 from 'd3'
import defaultIcon from '../widget/topo.png'
import Storage from '@/utils/storage'
import { getUrlParam } from '@/utils/index'

function TopoUI (obj, instance) {
  this.obj = obj
  this.instance = instance
}

TopoUI.prototype.init = function () {
  var self = this

  d3.select(self.obj.el)
    .selectAll('svg')
    .remove() // 清空作图区域
  var svg = d3
    .select(self.obj.el)
    .append('svg')
    .attr('width', self.obj.width)
    .attr('height', self.obj.height)
    .style('pointer-events', 'all')
  var graph = svg.append('g').attr('class', 'graph')
  var groupname = svg.append('g').attr('class', 'groupnames').style('position', 'absolute').style('left', '0').style('top', '0').attr('width', self.obj.width).attr('height', self.obj.height)

  groupname
    .selectAll('g.groupname')
    .data(self.obj.groupnames || [])
    .enter()
    .append('rect')
    .attr('class', 'groupname')
    .attr('width', self.obj.width)
    .attr('y', function (d, i) {
      return i * (self.obj.height / self.obj.groupnamelen)
    })
    .attr('fill', 'transparent')
    .attr('height', self.obj.height / self.obj.groupnamelen)

  if (self.obj.groupnameShow) {
    groupname
      .selectAll('g.groupname')
      .data(self.obj.groupnames || [])
      .enter()
      .append('text')
      .attr('class', 'groupname')
      .attr('font-size', self.obj.groupfontsize)
      .attr('y', function (d, i) {
        return i * (self.obj.height / self.obj.groupnamelen) + 80
      })
      .attr('x', function (d, i) {
        return 30
      })
      .text(function (d) { return d })
      .attr('fill', self.obj.groupcolor)
  }

  var _gLines = graph
    .selectAll('line.line')
    .data(self.obj.data.lines)
    .enter()
    .append('g')
    .attr('class', 'line')

  _gLines
    .append('line')
    .style('stroke', function (d) {
      if (d.status === 0) {
        return self.obj.healthLineColor
      } else {
        return self.obj.errorLineColor
      }
    })
    .style('stroke-width', 2)
  _gLines.each(function (d, i) {
    var _this = d3.select(this)
    if (d.lineValue) {
      _this
        .append('text')
        .text(d.lineValue)
        .style('fill', self.obj.lineColor)
        .style('font-size', self.obj.linefontSize + 'px')
    }
    if (d.status === 0) {
      _this
        .append('rect')
        .attr('fill', function (d) {
          return self.obj.healthDotColor
        })
        .attr('width', function (d) {
          return 2
        })
        .attr('height', function (d) {
          return 2
        })
        .append('animate')

      _this.select('rect').append('animate')
    }
  })

  var _gNodes = graph
    .selectAll('g.node')
    .data(self.obj.data.nodes)
    .enter()
    .append('g')
    .attr('class', 'node')

  var imgbase64 = function (d) {
    if (!self.obj.dynamicIcon) {
      return defaultIcon
    }
    let tenantid = getUrlParam('t') || ''
    if (!tenantid && Storage.getItemObj(Storage.CUR_PO)) {
      tenantid = Storage.getItemObj(Storage.CUR_PO).tenantId || ''
    }
    if (tenantid === '') {
      tenantid = 'bes'
    }

    let url = window.g.vue_app_media_api + '/' + tenantid + '/pm/image/' + d.type + self.obj.iconType
    let base64 = ''
    let body = JSON.stringify({ url: url, type: d.iconType })
    let rurl = window.g.vue_app_base_api + '/api/v1/image/convertToBase64?synckey=' + window.g.synckey
    let request = new XMLHttpRequest()
    request.open('post', rurl, false)
    request.setRequestHeader('Content-Type', 'application/json')

    request.onreadystatechange = function () {
      let data = JSON.parse(request.responseText)
      base64 = data.data
    }
    request.send(body)
    if (base64 === '') {
      return defaultIcon
    }
    return base64
  }
  _gNodes
    .append('image')
    .attr('xlink:href', d => imgbase64(d))
    .style('object-fit', 'fill')
    .attr('height', self.obj.picSize + 'px')
    .attr('width', self.obj.picSize + 'px')

  _gNodes
    .append('text')
    .text(function (d) {
      return d.name
    })
    .style('font-size', self.obj.fontSize)
    .style('fill', self.obj.fontColor)

  _gNodes.each(function (d, i) {
    var selection = d3.select(this).select('svg')
    if (d.status !== 0) {
      selection.attr('fill', 'red')
    }
  })
  const forceY = d3.forceY(d => {
    let position = d.len
    return position
  })
  // const forceX = d3.forceX(800).strength(0.015)
  var force = d3
    .forceSimulation(self.obj.data.nodes)
    // .force('x', forceX)
    .force('y', forceY)
    .force(
      'link',
      d3
        .forceLink(self.obj.data.lines)
        .distance(self.obj.lineSize)
        .strength(0.7)
    )
    .force('charge', d3.forceManyBody().strength(self.obj.nodeStrength))
    .force('center', d3.forceCenter(self.obj.width / 2, self.obj.height / 2)) // self.obj.groupnamelen > 0 ? 0 :
    .force('collide', d3.forceCollide())

  force.on('tick', function () {
    _gLines
      .select('line')
      .attr('x1', function (d) {
        return d.source.x
      })
      .attr('y1', function (d) {
        return d.source.y
      })
      .attr('x2', function (d) {
        return d.target.x
      })
      .attr('y2', function (d) {
        return d.target.y
      })

    _gLines
      .select('image')
      .attr('x', function (d) {
        var x1 = d.source.x
        var x2 = d.target.x
        var x = x1 - (x1 - x2) / 2

        // 线段二分之一处
        return x - 8
      })
      .attr('y', function (d) {
        var y1 = d.source.y
        var y2 = d.target.y
        var y = y1 - (y1 - y2) / 2

        // 线段二分之一处
        return y - 15
      })
    _gLines
      .select('text')
      .attr('x', function (d) {
        var x1 = d.source.x
        var x2 = d.target.x
        var halfX = x1 - (x1 - x2) / 2
        var x3 = x1 - (x1 - halfX) / 2

        // 线段3分之-处
        return x3
        // return d.source.x-(d.source.x-d.target.x)/2;
      })
      .attr('y', function (d) {
        var y1 = d.source.y
        var y2 = d.target.y
        var halfY = y1 - (y1 - y2) / 2
        var y3 = y1 - (y1 - halfY) / 2

        // 使文本与线段之间有一定间隙
        y3 = y3 - 5

        return y3
        // return y1-(y1-y2)/2;
      })
      .attr('transform', function (d) {
        var x1 = d.source.x
        var x2 = d.target.x
        var y1 = d.source.y
        var y2 = d.target.y
        var x = x1 - (x1 - x2) / 2
        var y = y1 - (y1 - y2) / 2
        var rightAngleSide1 = Math.abs(y2 - y1)
        var rightAngleSide2 = Math.abs(x2 - x1)
        var _asin = 0
        var _rotateAngle = 0
        var x3 = x1 - (x1 - x) / 2
        var y3 = y1 - (y1 - y) / 2

        if (x1 < x2) {
          _asin =
            (y2 - y1) /
            Math.sqrt(
              Math.pow(rightAngleSide1, 2) + Math.pow(rightAngleSide2, 2)
            )
          _rotateAngle = (Math.asin(_asin) * 180) / Math.PI
        } else {
          _asin =
            (y1 - y2) /
            Math.sqrt(
              Math.pow(rightAngleSide1, 2) + Math.pow(rightAngleSide2, 2)
            )
          _rotateAngle = (Math.asin(_asin) * 180) / Math.PI
          _rotateAngle =
            _rotateAngle < 0 ? 180 + _rotateAngle : -(180 - _rotateAngle)
        }
        return 'rotate(' + _rotateAngle + ',' + x3 + ' ' + y3 + ')' // 以线段的三分之一出为旋转焦点
        // return 'rotate('+(_rotateAngle)+','+x+' '+y+')';//以线段的二分之一处为旋转焦点
      })

    _gLines
      .select('rect')
      .attr('x', function (d) {
        return d.source.x - 1
      })
      .attr('y', function (d) {
        return d.source.y - 1
      })
      .selectAll('animate')
      .each(function (d, i) {
        if (i === 0) {
          d3.select(this)
            .attr('attributeName', function (d) {
              return 'x'
            })
            .attr('from', function (d) {
              return d.source.x - 1
            })
            .attr('to', function (d) {
              return d.target.x
            })
        } else {
          d3.select(this)
            .attr('attributeName', function (d) {
              return 'y'
            })
            .attr('from', function (d) {
              return d.source.y - 1
            })
            .attr('to', function (d) {
              return d.target.y
            })
        }

        d3.select(this)
          .attr('attributeType', 'XML')
          .attr('begin', '0s')
          .attr('dur', function (d) {
            return '1.5s'
          })
          .attr('repeatCount', 'indefinite')
      })

    _gNodes.select('text').attr('dy', function (d) {
      var fontSize = parseFloat(this.style.fontSize)
      var height = self.obj.picSize
      return height + fontSize
    })

    _gNodes.each(function (d, i) {
      var selection = d3.select(this)
      selection.attr('transform', function (d) {
        var x = d.x - 20
        var y = d.y - 30
        return 'translate(' + x + ',' + y + ')'
      })
    })
    _gNodes.on('click', (d) => {
      let label = self.obj.nodeName + ',' + self.obj.nodeKey
      let value = d.name + ',' + d.id
      let pos = { x: d3.event.offsetX, y: d3.event.offsetY }
      self.instance.rightMenu(label, value, pos, d)
    })
  })
  force.on('end', function () { })
}

export { TopoUI }

/* eslint-disable no-use-before-define */
import G6 from '@antv/g6'
import defaultSvg from '@/assets/images/g6-icons/node/default.svg'
// import subtopoSvg from '@/assets/images/g6-icons/node/subtopo.svg'
// import subnetSvg from '@/assets/images/g6-icons/node/subnet.svg'
// import xunijiSvg from '@/assets/images/g6-icons/node/xuniji.png'
let chealthImg = require('@/assets/images/g6-icons/node/state_zhengchang_c.svg')
let healthImg = require('@/assets/images/g6-icons/node/state_zhengchang.png')
let seriousImg = require('@/assets/images/g6-icons/node/state_yanzhong.png')
let warnImg = require('@/assets/images/g6-icons/node/state_gaojing.png')
let cseriousImg = require('@/assets/images/g6-icons/node/state_yanzhong_c.svg')
let cwarnImg = require('@/assets/images/g6-icons/node/state_gaojing_c.svg')
const getBox = (x, y, width, height) => {
  const x1 = x + width < x ? x + width : x
  const x2 = x + width > x ? x + width : x
  const y1 = y + height < y ? y + height : y
  const y2 = y + height > y ? y + height : y
  return {
    x1,
    x2,
    y1,
    y2,
  }
}

export { getBox }

// 把后台拓扑数据格式化为G6数据
export function formatTopoDataToG6(data) {
  console.log('formatTopoDataToG6 data:', data)
  let g6data = {}
  if (!data || (data && !data.details)) {
    return g6data
  }

  let allHighLight = data.details.highLight
  let nodes = data.details.networkTopoPoints
  if (nodes) {
    // console.log('nodes',nodes)
    let g6Nodes = []
    nodes.forEach((item, index) => {
      let node = fillGraphNode(item)
      // 是否低亮显示显示通过设置lowLight
      node.lowLight = !allHighLight && !item.highLight
      // TODO
      // if (index == 0) {
      //   node.lowLight = true
      // } else if (index == 1) {
      //   node.lowLight = true
      // } else {
      //   node.lowLight = false
      // }
      g6Nodes.push(node)
    })
    g6data.nodes = g6Nodes
  }
  let edges = data.details.networkTopoEdges
  if (edges) {
    // console.log('edges',edges)
    let g6Edges = []
    edges.forEach((item, index) => {
      let edge = fillGraphEdge(item, data.id)
      // 是否低亮显示显示通过设置lowLight
      edge.lowLight = !allHighLight && !item.highLight
      g6Edges.push(edge)
    })
    fillMaxEdgeSizeAndEdgeNum(g6Edges)
    g6data.edges = g6Edges
  }
  return g6data
}

// 把后台拓扑数据格式化为G6数据
export function formatTopoDataToG6ForContainer(data) {
  // console.log('formatTopoDataToG6 data:', data)
  let g6data = {}
  let allHighLight = true
  let nodes = data.nodes
  if (nodes) {
    // console.log('nodes',nodes)
    let g6Nodes = []
    nodes.forEach((item, index) => {
      let node = fillGraphNode(item)
      // 是否低亮显示显示通过设置lowLight
      node.lowLight = !allHighLight
      // TODO
      // if (index == 0) {
      //   node.lowLight = true
      // } else if (index == 1) {
      //   node.lowLight = true
      // } else {
      //   node.lowLight = false
      // }
      g6Nodes.push(node)
    })
    g6data.nodes = g6Nodes
  }
  let edges = data.edges
  if (edges) {
    // console.log('edges',edges)
    let g6Edges = []
    edges.forEach((item, index) => {
      let edge = fillGraphEdge(item, data.id)
      // 是否低亮显示显示通过设置lowLight
      edge.lowLight = !allHighLight
      // TODO
      // if (index == 0) {
      //   edge.lowLight = true
      // } else if (index == 1) {
      //   edge.lowLight = true
      // } else {
      //   edge.lowLight = false
      // }

      // if (index == 0) {
      //   edge.lineWidth = 10
      // } else if (index == 1) {
      //   edge.lineWidth = 5
      // } else {
      //   edge.lineWidth = 5
      // }

      // if (index == 0) {
      //   edge.lineSpeed = 1
      // } else if (index == 1) {
      //   edge.lineSpeed = 2
      // } else {
      //   edge.lineSpeed = 3
      // }
      g6Edges.push(edge)
    })
    fillMaxEdgeSizeAndEdgeNum(g6Edges)
    g6data.edges = g6Edges
  }
  return g6data
}

/**
 * 根据后台返回的节点数据填充拓扑图节点数据
 */
export function fillGraphNode(item) {
  if (item.tipData) {
  } else {
    return
  }
  let node = {}
  // 状态对应的颜色通过设置color
  // node.color = getColorByHealthRatio(item.alarmLevel)
  node.srcdata = item
  if (item.deviceId) {
    node.id = item.deviceId + ''
  } else {
    node.id = item.id + ''
  }
  if (item.coordinateX) {
    node.x = Number.parseFloat(item.coordinateX)
  }
  if (item.coordinateY) {
    node.y = Number.parseFloat(item.coordinateY)
  }
  let emptyXY = false
  if (!item.coordinateX || !item.coordinateY) {
    emptyXY = true
  }
  node.comboId = item.comboId
  node.outImage = getImageByHealthRatio(item.healthRatio, item.containerApp)
  node.iconType = 'default' // 节点图标类型
  node.shape = 'customNode' // 自定义节点名称
  node.type = 'customNode' // 表示节点
  // 节点图标
  node.image = item.icon || defaultSvg
  // if (item.deviceType && (!item.icon || item.icon === '')) {
  //   if (item.deviceType === 'subtopo') { // 子拓扑
  //     node.image = subtopoSvg
  //   } else if (item.deviceType === 'subnet') { // 子网
  //     node.image = subnetSvg
  //   }
  // }
  // if (item.type) {
  //   if (item.type === '集群') { // 子拓扑
  //     node.image = xunijiSvg
  //   }
  // }
  // 接入点和接收暂时不要，采用右键菜单添加连线
  // node.inPoints = [[0.5, 0.5]]
  // node.outPoints = [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
  node.inPoints = []
  node.outPoints = []
  // node.label = item.tipData.appName
  node.label = item.label
  node.fontSize = item.fontSize
  node.fontColor = item.fontColor
  node.extraData = {
    emptyXY: emptyXY,
    name: item.name,
    topoId: item.topoId,
    nodeId: item.id,
    subTopoId: item.subTopoId,
    deviceId: item.deviceId,
    deviceName: item.deviceName,
    deviceType: item.deviceType,
    deviceModelId: item.deviceModelId,
    ip: item.ip, // Ip地址
    status: item.status, // 状态值
    statusLabel: getStatusLabel(item.status), // 状态名称
    availability: item.availability, // 可用率
    alarmData: getAlarmData(item.networkTopoAlarmVO), // 告警
    alarmCounts: item.tipData.alarmCounts,
    appId: item.tipData.appId,
    appInstanceCounts: item.tipData.appInstanceCounts,
    appName: item.tipData.appName,
    avgProcessTime: item.tipData.avgProcessTime,
    avgRespTime: item.tipData.avgRespTime,
    controllerStatus: item.tipData.controllerStatus,
    healthRatio: item.tipData.healthRatio,
    hostStatus: item.tipData.hostStatus,
    nodeStatus: item.tipData.nodeStatus,
    podStatus: item.tipData.podStatus,
    recRequestCounts: item.tipData.recRequestCounts,
    reqSuccRatio: item.tipData.reqSuccRatio,
    respSuccRatio: item.tipData.respSuccRatio,
    sendRequestCounts: item.tipData.sendRequestCounts,
  }
  return node
}

/**
 * 根据后台返回的连线数据填充拓扑图连线数据
 */
export function fillGraphEdge(item, topoId) {
  let edge = {}
  // 状态对应的颜色通过设置color
  edge.color = getColorByHealthRatio(item.alarmLevel, item)
  // 线的宽度通过设置lineWidth
  // edge.lineWidth = getLineWidthByNetSize(item.widthSize)
  edge.lineWidth = getLineWidthByNetSize(4095)
  // 线的动画速度通过设置lineSpeed ,lineSpeed值越大，表示线的流速越快，默认10个档位
  // edge.lineSpeed = getLineSpeedBySpeed(item.ratedSpeed)
  edge.lineSpeed = getLineSpeedBySpeed(4)
  edge.id = item.id
  edge.source = item.source + ''
  edge.target = item.target + ''
  edge.shape = 'customEdge' // 自定义线名称
  edge.type = 'customEdge' // 表示线
  // 额外数据信息
  edge.extraData = {
    themeId: item.themeId,
    topoId: topoId,
    edgeId: item.id,
    deviceId1: item.deviceId1,
    deviceId2: item.deviceId2,
    deviceName1: item.deviceName1,
    deviceName2: item.deviceName2,
    deviceType1: item.deviceType1,
    deviceType2: item.deviceType2,
    port1: item.portName1,
    port2: item.portName2,
    ratedSpeed: item.ratedSpeed, // 额定速率
    status: item.status, // 状态值
    statusLabel: getStatusLabel(item.status), // 状态名称
    widthRate: item.widthRate, // 带宽占比
    availability: item.availability, // 可用率
    netdelay: item.netdelay, // 网络延迟
    alarmData: getAlarmData(item.networkTopoAlarmVO), // 告警
    instanceId: item.instanceId, // 线对应的实例id
    modelId: item.modelId, // 线对应的模型id
    name: item.name, // 线的名称
  }
  return edge
}

/**
 * 如果边连接的node是一样（即两个node之间存在多条连线），通过下面参数值进行曲线的偏移量设置，防止重叠
 * maxEdgeSize 表示的两个node直接最大的连线数量
 * edgeNum 表示多线中线的序号，正负值表示凹凸的方向
 * @param {*} edges
 */
function fillMaxEdgeSizeAndEdgeNum(links) {
  // 关系分组
  let linkGroup = {}
  // 对连接线进行统计和分组，不区分连接线的方向，只要属于同两个实体，即认为是同一组
  let linkmap = {}
  for (let i = 0; i < links.length; i++) {
    let key =
      links[i].source < links[i].target
        ? links[i].source + ':' + links[i].target
        : links[i].target + ':' + links[i].source
    if (!linkmap.hasOwnProperty(key)) {
      linkmap[key] = 0
    }
    linkmap[key] += 1
    if (!linkGroup.hasOwnProperty(key)) {
      linkGroup[key] = []
    }
    linkGroup[key].push(links[i])
  }
  // 为每一条连接线分配maxEdgeSize属性，同时对每一组连接线进行编号
  for (let i = 0; i < links.length; i++) {
    let key =
      links[i].source < links[i].target
        ? links[i].source + ':' + links[i].target
        : links[i].target + ':' + links[i].source
    links[i].maxEdgeSize = linkmap[key]
    // 同一组的关系进行编号
    let group = linkGroup[key]
    let keyPair = key.split(':')
    let type = 'noself' // 标示该组关系是指向两个不同实体还是同一个实体
    links[i].isSelf = false
    if (keyPair[0] === keyPair[1]) {
      type = 'self'
      links[i].isSelf = true
    }
    // 给节点分配编号
    setEdgeNumber(group, type)
  }
}

function setEdgeNumber(group, type) {
  if (group.length === 0) return
  // 对该分组内的关系按照方向进行分类，此处根据连接的实体ASCII值大小分成两部分
  let linksA = []
  let linksB = []
  for (let i = 0; i < group.length; i++) {
    let link = group[i]
    if (link.source < link.target) {
      linksA.push(link)
    } else {
      linksB.push(link)
    }
  }
  // 确定关系最大编号。为了使得连接两个实体的关系曲线呈现对称，根据关系数量奇偶性进行平分。
  // 特殊情况：当关系都是连接到同一个实体时，不平分
  let maxLinkNumber = 0
  if (type === 'self') {
    maxLinkNumber = group.length
  } else {
    maxLinkNumber =
      group.length % 2 === 0 ? group.length / 2 : (group.length + 1) / 2
  }
  // 如果两个方向的关系数量一样多，直接分别设置编号即可
  if (linksA.length === linksB.length) {
    let startLinkNumber = 1
    for (let i = 0; i < linksA.length; i++) {
      linksA[i].edgeNum = startLinkNumber++
    }
    startLinkNumber = 1
    for (let i = 0; i < linksB.length; i++) {
      linksB[i].edgeNum = startLinkNumber++
    }
  } else {
    // 当两个方向的关系数量不对等时，先对数量少的那组关系从最大编号值进行逆序编号，然后在对另一组数量多的关系从编号1一直编号到最大编号，再对剩余关系进行负编号
    // 如果抛开负号，可以发现，最终所有关系的编号序列一定是对称的（对称是为了保证后续绘图时曲线的弯曲程度也是对称的）
    let biggerLinks, smallerLinks
    if (linksA.length > linksB.length) {
      biggerLinks = linksA
      smallerLinks = linksB
    } else {
      biggerLinks = linksB
      smallerLinks = linksA
    }

    let startLinkNumber = maxLinkNumber
    for (let i = 0; i < smallerLinks.length; i++) {
      smallerLinks[i].edgeNum = startLinkNumber--
    }
    let tmpNumber = startLinkNumber

    startLinkNumber = 1
    let p = 0
    while (startLinkNumber <= maxLinkNumber) {
      biggerLinks[p++].edgeNum = startLinkNumber++
    }
    // 开始负编号
    startLinkNumber = 0 - tmpNumber
    for (let i = p; i < biggerLinks.length; i++) {
      biggerLinks[i].edgeNum = startLinkNumber++
    }
  }
}
/**
 * 根据填充后的线属性，设置对称曲线，曲线使用弧度曲线,目前这种方式形成的线有时候不能触发事件，暂时不用
 * @param {*} d
 */
export function getCurvePath(d) {
  // 如果连接线连接的是同一个实体，则对path属性进行调整，绘制的圆弧属于长圆弧，同时对终点坐标进行微调，避免因坐标一致导致弧无法绘制
  if (d.isSelf) {
    dr = 30 / d.edgeNum
    return (
      'M' +
      d.start.x +
      ',' +
      d.start.y +
      'A' +
      dr +
      ',' +
      dr +
      ' 0 1,1 ' +
      d.end.x +
      ',' +
      (d.end.y + 1)
    )
  } else if (d.maxEdgeSize > 1 && d.maxEdgeSize % 2 !== 0 && d.edgeNum === 1) {
    // 如果两个节点之间的连接线大于1，而且数量为奇数条，则设置编号为1的连接线为直线，其他连接线会均分在两边
    return 'M ' + d.start.x + ' ' + d.start.y + ' L ' + d.end.x + ' ' + d.end.y
  } else if (d.maxEdgeSize === 1) {
    // 如果两个节点只有一条连线，则按照美工设计的方式，一条也采用曲线的方式
    d.edgeNum = 1
  }
  // 根据连接线编号值来动态确定该条椭圆弧线的长半轴和短半轴，当两者一致时绘制的是圆弧
  // 注意A属性后面的参数，前两个为长半轴和短半轴，第三个默认为0，第四个表示弧度大于180度则为1，小于则为0，这在绘制连接到相同节点的连接线时用到；第五个参数，0表示正角，1表示负角，即用来控制弧形凹凸的方向。
  // 正是结合编号的正负情况来控制该条连接线的凹凸方向，从而达到连接线对称的效果
  var curve = 1.5
  var homogeneous = 1.2
  var dx = d.end.x - d.start.x
  var dy = d.end.y - d.start.y
  var dr =
    (Math.sqrt(dx * dx + dy * dy) * (d.edgeNum + homogeneous)) /
    (curve * homogeneous)
  // 当连线编号为负数时，对弧形进行反向凹凸，达到对称效果
  if (d.edgeNum < 0) {
    dr =
      (Math.sqrt(dx * dx + dy * dy) * (-1 * d.edgeNum + homogeneous)) /
      (curve * homogeneous)
    return (
      'M' +
      d.start.x +
      ',' +
      d.start.y +
      'A' +
      dr +
      ',' +
      dr +
      ' 0 0,0 ' +
      d.end.x +
      ',' +
      d.end.y
    )
  }
  return (
    'M' +
    d.start.x +
    ',' +
    d.start.y +
    'A' +
    dr +
    ',' +
    dr +
    ' 0 0,1 ' +
    d.end.x +
    ',' +
    d.end.y
  )
}
/**
 * 采用二次贝塞尔曲线画线
 * @param {*} d
 */
export function getQuadraticPath(d) {
  let controlPoint = {} // 曲线控制点
  // 如果连接线连接的是同一个实体，则对path属性进行调整，绘制的圆弧属于长圆弧，同时对终点坐标进行微调，避免因坐标一致导致弧无法绘制
  if (d.isSelf) {
    controlPoint = getControlPoint(d.start, d.end, 30)
    return [
      ['M', d.start.x, d.start.y],
      ['Q', controlPoint.x, controlPoint.y, d.end.x, d.end.y],
    ]
  } else if (d.maxEdgeSize > 1 && d.maxEdgeSize % 2 !== 0 && d.edgeNum === 1) {
    // 如果两个节点之间的连接线大于1，而且数量为奇数条，则设置编号为1的连接线为直线，其他连接线会均分在两边
    return 'M ' + d.start.x + ' ' + d.start.y + ' L ' + d.end.x + ' ' + d.end.y
  } else if (d.maxEdgeSize === 1) {
    // 如果两个节点只有一条连线，则按照美工设计的方式，一条也采用曲线的方式
    d.edgeNum = -1
  }
  // 曲线的弯度
  let offset = d.edgeNum * 100
  // 当连线编号为负数时，对弧形进行反向凹凸，达到对称效果
  if (d.edgeNum < 0) {
    controlPoint = getControlPoint(d.start, d.end, offset)
    return [
      ['M', d.start.x, d.start.y],
      ['Q', controlPoint.x, controlPoint.y, d.end.x, d.end.y],
    ]
  }
  controlPoint = getControlPoint(d.start, d.end, offset)
  return [
    ['M', d.start.x, d.start.y],
    ['Q', controlPoint.x, controlPoint.y, d.end.x, d.end.y],
  ]
}
/**
 * 根据起始点、相对位置、偏移量计算控制点
 * @param  {IPoint} startPoint 起始点，包含 x,y
 * @param  {IPoint} endPoint  结束点, 包含 x,y
 * @param  {Number} percent   相对位置,范围 0-1，0.5表示按中轴线偏移
 * @param  {Number} offset    偏移量
 * @return {IPoint} 控制点，包含 x,y
 */
export function getControlPoint(startPoint, endPoint, offset) {
  return G6.Util.getControlPoint(startPoint, endPoint, 0.5, offset)
}
/**
 * 根据状态获取颜色
 * @param {*} status
 */
export function getColorByStatus(status) {
  let color = '#4B6EEF'
  if (!status) {
    return color
  }
  switch (status) {
    case -2: // 失效、失联
      color = '#8C92B0'
      break
    case -1: // 失效、失联
      color = '#7E8698'
      break
    case 0: // 正常
      color = '#4B6EEF'
      break
    case 1: // 提示
      color = '#14b9ff'
      break
    case 2: // 警告
      color = '#f4ad44'
      break
    case 3: // 严重
      color = '#e66800'
      break
    case 4: // 紧急
      color = '#D00000'
      break
  }
  return color
}

export function getColorByHealthRatio(healthRatio, item) {
  let color = item.themeId === 'white' ? '#46beef' : '#40b0f9'

  if (healthRatio !== 0 && !healthRatio) {
    return color
  }
  if (healthRatio > 90) {
    color = '#1EC15E'
  } else if (healthRatio < 70) {
    color = '#FFB542'
  } else {
    color = '#CF3D64'
  }
  return color
}

export function getImageByHealthRatio(healthRatio, containerApp) {
  let img = containerApp ? chealthImg : healthImg
  if (healthRatio !== 0 && !healthRatio) {
    return img
  }
  if (healthRatio > 90) {
    img = containerApp ? chealthImg : healthImg
  } else if (healthRatio < 70) {
    img = containerApp ? cseriousImg : seriousImg
  } else {
    img = containerApp ? cwarnImg : warnImg
  }
  return img
}

/**
 * 根据状态获取颜色,浅色系
 * @param {*} status
 */
export function getUndertintColorByStatus(status) {
  let color = '#4B6EEF'
  if (!status) {
    return color
  }
  switch (status) {
    case -2: // 未知
      color = '#8C92B0'
      break
    case -1: // 失效、失联
      color = '#7E8698'
      break
    case 0: // 正常
      color = '#4B6EEF'
      break
    case 1: // 提示
      color = '#d8f3ff'
      break
    case 2: // 警告
      color = '#fff5e7'
      break
    case 3: // 严重
      color = '#ffead9'
      break
    case 4: // 紧急
      color = '#fdd3d3'
      break
  }
  return color
}
/**
 * 根据状态获取图片
 * @param {*} status
 */
export function getImageByStatus(status) {
  let img = require('@/assets/images/g6-icons/node/state_zhengchang.svg')
  if (!status) {
    return img
  }
  switch (status) {
    case -2: // 未知
      img = require('@/assets/images/g6-icons/node/state_shixiao.svg')
      break
    case -1: // 失效，失联
      img = require('@/assets/images/g6-icons/node/state_shixiao.svg')
      break
    case 0: // 正常
      img = require('@/assets/images/g6-icons/node/state_zhengchang.svg')
      break
    case 1: // 提示
      img = require('@/assets/images/g6-icons/node/state_tishi.svg')
      break
    case 2: // 警告
      img = require('@/assets/images/g6-icons/node/state_gaojing.svg')
      break
    case 3: // 严重
      img = require('@/assets/images/g6-icons/node/state_yanzhong.svg')
      break
    case 4: // 紧急
      img = require('@/assets/images/g6-icons/node/state_jinji.svg')
      break
  }
  return img
}
/**
 * 获取线的速度
 * @param {*} speed
 */
export function getLineSpeedBySpeed(speed) {
  let lineSpeed = 1
  if (!speed) {
    return lineSpeed
  }
  // 对比单位为M
  if (speed > 0 && speed < 100) {
    lineSpeed = speed
  } else if (speed >= 100 && speed < 1000) {
    lineSpeed = 1
  } else if (speed >= 1000 && speed < 10000) {
    lineSpeed = 2
  } else if (speed >= 10000 && speed < 100000) {
    lineSpeed = 3
  } else if (speed >= 100000) {
    lineSpeed = 4
  }
  return lineSpeed
}
/**
 * 根据网络带宽大小获取线的宽度
 * @param {*} netSize
 */
export function getLineWidthByNetSize(netSize) {
  let lineWidth = 2
  if (!netSize) {
    return lineWidth
  }
  // 对比单位为M
  if (netSize < 1000) {
    // 千兆以下
    lineWidth = 2
  } else if (netSize >= 1000 && netSize < 10000) {
    // 千兆
    lineWidth = 4
  } else if (netSize >= 10000 && netSize < 100000) {
    // 万兆
    lineWidth = 6
  } else if (netSize >= 100000) {
    // 万兆以上
    lineWidth = 8
  }
  return lineWidth
}
/**
 * 根据状态值获取名称
 * @param {*} status
 */
export function getStatusLabel(status) {
  let label = ''
  switch (status) {
    case -2: // 未知
      label = '未知'
      break
    case -1: // 失效，失联
      label = '失联'
      break
    case 0: // 正常
      label = '正常'
      break
    case 1: // 提示
      label = '提示'
      break
    case 2: // 警告
      label = '警告'
      break
    case 3: // 严重
      label = '严重'
      break
    case 4: // 紧急
      label = '紧急'
      break
  }
  return label
}
/**
 * 获取告警数据信息
 * @param {*} vo
 */
export function getAlarmData(vo) {
  if (!vo) {
    vo = {}
  }
  let data = []

  let tips = {
    key: 1,
    value: vo.tipsName ? vo.tipsName : 0,
    label: '提示',
  }
  let warn = {
    key: 2,
    value: vo.warnName ? vo.warnName : 0,
    label: '告警',
  }
  let serious = {
    key: 3,
    value: vo.seriousName ? vo.seriousName : 0,
    label: '严重',
  }
  let urgent = {
    key: 4,
    value: vo.urgentName ? vo.urgentName : 0,
    label: '紧急',
  }
  data.push(tips)
  data.push(warn)
  data.push(serious)
  data.push(urgent)
  return data
}

/**
 * 获取当前画布的中心位置坐标
 * @param {*} graph
 */
export function getViewCenter(graph) {
  const padding = G6.Util.formatPadding(graph.get('fitViewPadding'))
  const width = graph.get('width')
  const height = graph.get('height')
  return {
    x: (width - padding[2] - padding[3]) / 2 + padding[3],
    y: (height - padding[0] - padding[2]) / 2 + padding[0],
  }
}

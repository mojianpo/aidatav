import G6 from '@antv/g6'
import { lineWidth, techColors, generateType } from './const'
import { set } from 'lodash'

const edgeSetState = (name, value, item) => {
  const group = item.getContainer()
  const [path, pointShape] = group.get('children')
  if (name === 'hover') {
    if (value) {
      path.attr({
        lineWidth: lineWidth.selected
      })
      if (pointShape) {
        pointShape.attr('r', 6)
      }
    } else {
      path.attr({
        lineWidth: lineWidth.normal
      })
      if (pointShape) {
        pointShape.attr('r', 5)
      }
    }
  }
}
const edgeAfterDraw = (cfg, group, type) => {
  const { hiddenDetail, generateSource } = cfg
  const colors = techColors
  const edgeColorMap = {
    table: colors.edgeTable,
    field: colors.edgeField
  }
  const color = edgeColorMap[type]
  const shape = group.get('children')[0]

  const option = {
    stroke: color,
    lineWidth: 1,
    cursor: hiddenDetail ? 'auto' : 'pointer',
    endArrow: {
      path: G6.Arrow.triangle(10, 10, 0),
      stroke: color,
      fill: color
    }
  }
  if (generateSource === generateType.MANUAL) {
    set(option, 'lineDash', [5, 2])
  }
  shape.attr(option)
  if (!hiddenDetail) {
    const middlePoint = shape.getPoint(0.5)
    group.addShape('circle', {
      name: 'sqlPoint',
      attrs: {
        r: 5,
        x: middlePoint.x,
        y: middlePoint.y,
        stroke: color,
        fill: colors.bgLinkPoint,
        cursor: 'pointer',
        zIndex: 10
      }
    })
  }
}
G6.registerEdge('tableEdge', {
  afterDraw(cfg, group) {
    return edgeAfterDraw(cfg, group, 'table')
  },
  setState(name, value, item) {
    edgeSetState(name, value, item, 'table')
  },
  update: undefined
}, 'cubic-horizontal')
G6.registerEdge('fieldEdge', {
  afterDraw(cfg, group) {
    return edgeAfterDraw(cfg, group, 'field')
  },
  setState(name, value, item) {
    edgeSetState(name, value, item, 'field')
  },
  update: undefined
}, 'cubic-horizontal')

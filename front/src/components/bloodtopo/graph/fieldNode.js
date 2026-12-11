// 尺寸
import G6 from '@antv/g6'
import {
  techColors,
  fontSize,
  fieldShapeSize,
  animateOption,
  lineWidth,
} from './const'
import { ellipsisText } from './utils'
import { startsWith } from 'lodash'

const colors = techColors
const fieldStateStyle = {
  normal: {
    fill: colors.bgField,
    lineWidth: 0,
    stroke: colors.borderField,
  },
  hover: {
    fill: colors.bgFieldHover,
    lineWidth: 0,
    stroke: colors.borderField,
  },
  selected: {
    fill: colors.bgFieldSelected,
    lineWidth: lineWidth.normal,
    stroke: colors.borderFieldSelected,
  },
}
const nodeName = 'fieldNode'
const fieldNodeDefinition = {
  drawShape(cfg, group) {
    const { name, dataType, id, label, role } = cfg
    const cursor = role === 'node' ? 'pointer' : 'auto'
    if (startsWith(id, 'empty_')) {
      const emptyShape = group.addShape('rect', {
        attrs: {
          ...fieldShapeSize,
        },
      })
      group.addShape('text', {
        name: 'placeholderField',
        attrs: {
          x: 120,
          y: 16,
          fontSize: fontSize.main,
          textAlign: 'center',
          textBaseline: 'middle',
          text: label,
          fill: '#dadada',
        },
      })
      return emptyShape
    }
    const keyShape = group.addShape('rect', {
      name: 'fieldRect',
      attrs: {
        ...fieldShapeSize,
        ...fieldStateStyle.normal,
        radius: 2,
        cursor,
      },
      draggable: true,
    })

    let dataTypeShape = null
    if (dataType) {
      dataTypeShape = group.addShape('text', {
        attrs: {
          x: 8,
          y: 22,
          fontSize: fontSize.main,
          text: `[${dataType}]`,
          fill: colors.textLight,
          cursor,
        },
        draggable: true,
      })
    }
    const nameOffsetY = dataTypeShape ? dataTypeShape.getBBox().width + 5 : 0
    const remainWidth = fieldShapeSize.width - nameOffsetY
    let maxLen = 17
    if (remainWidth <= 60) {
      maxLen = 13
    } else if (remainWidth <= 40) {
      maxLen = 8
    }
    const nameShape = group.addShape('text', {
      attrs: {
        x: 8 + nameOffsetY,
        y: 22,
        fontSize: fontSize.main,
        text: ellipsisText(name, maxLen),
        fill: colors.textPrimary,
        cursor,
      },
    })
    // 再次修正显示溢出问题
    if (dataTypeShape) {
      const totalWidth =
        dataTypeShape.getBBox().width + nameShape.getBBox().width
      const rectWidth = keyShape.getBBox().width
      if (totalWidth >= rectWidth) {
        nameShape.attr({
          text: ellipsisText(name, maxLen - 4),
        })
      }
    }
    return keyShape
  },
  setState(name, value, item) {
    const group = item.getContainer()
    const keyShape = group.get('children')[0]
    const model = item.getModel()

    if (model.role === 'node') {
      if (!item.hasState('selected')) {
        if (name === 'hover') {
          keyShape.animate(
            value ? fieldStateStyle.hover : fieldStateStyle.normal,
            animateOption
          )
        }
      }
      if (name === 'selected') {
        item.clearStates('hover')
        keyShape.attr(value ? fieldStateStyle.selected : fieldStateStyle.normal)
      }
    }
  },
}

G6.registerNode(nodeName, fieldNodeDefinition)

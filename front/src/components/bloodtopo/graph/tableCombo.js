import G6 from '@antv/g6'
import {
  lineWidth,
  radius,
  techColors,
  fontSize,
  tableNodeSize,
  openFieldButtonSize,
  tableRectPadding,
  directionEnums
} from './const'
import { ellipsisText } from './utils'
import { isEmpty } from 'lodash'

const { UPSTREAM, DOWNSTREAM, ALL } = directionEnums

// const checkHasScheme = (dataSourceType) => {
//   return includeSchemaList.find(({label, value}) => label === dataSourceType && value === 'true')
// }
const colors = techColors
const expandIcon = require('./icon/expand_icon_tech.svg')
const collapseIcon = require('./icon/collapse_icon_tech.svg')
// const expandIcon = ''
// const collapseIcon = ''
// 常态样式
const tableNodeNormalStyle = {
  fill: colors.bgSource, // 背景色
  stroke: colors.borderSource, // 边框颜色
  radius: [radius, radius, 0, 0], // 圆角配置
}
// 展开shape样式
const openFieldButtonStyle = {
  radius: [0, 0, radius, radius],
  stroke: colors.borderExpandButtonExpanded,
  cursor: 'pointer',
  lineWidth: lineWidth.normal
}
// 表示上级数量的样式
const tableParentShapeStyle = {
  r: 15,
  stroke: colors.borderStreamCount,
  fill: colors.bgStreamCount,
}
const streamCountTextStyle = {
  fontSize: fontSize.main,
  fill: colors.textPrimary
}
const tableComboDefinition = {
  drawShape(cfg, group) {
    let {
      isTargetTable,
      upstreamCount,
      downstreamCount,
      name,
      database,
      databaseSchema,
      direction,
      hiddenDetail
    } = cfg
    // DG-1446 如果不存在模式，将后端返回的database为default的置空
    // if (!checkHasScheme(dataSourceType)) {
    //   database = database === 'default' ? '' : database
    // }
    const tableSubName = [database, databaseSchema].filter(item => !isEmpty(item)).join('.')
    const draggable = true
    // 不点击查看详情，不需要鼠标样式
    const cursorStyle = hiddenDetail ? {} : { cursor: 'pointer' }
    const keyShape = group.addShape('rect', {
      name: 'tableCombo',
      attrs: {
        radius: 10
      }
    })
    // 如果存在当前主表，标识为元数据采集血缘，直接使用当前表和combo配置的id进行比对
    // 如果不存在当前表，标识为元数据解析任务
    // if (mainTableId) {
    //   isTargetTable = (mainTableId === dataId)
    //   mainTableId = `${mainTableId}_0`
    // }
    // 是否主节点，区分样式
    const shapeStyle = isTargetTable ? {
      ...tableNodeNormalStyle,
      stroke: colors.borderTarget,
      fill: colors.bgTarget
    } : tableNodeNormalStyle

    group.addShape('rect', {
      name: 'openButton',
      draggable,
      attrs: {
        ...openFieldButtonStyle,
        ...openFieldButtonSize,
      }
    })
    group.addShape('image', {
      name: 'openButtonText',
      draggable,
      attrs: {
        width: 240,
        height: 20,
        img: expandIcon,
        cursor: 'pointer'
      }
    })
    // 标题区域rect
    group.addShape('rect', {
      name: 'tableShape',
      draggable,
      attrs: {
        isTargetTable,
        ...tableNodeSize,
        ...shapeStyle,
        ...cursorStyle
      }
    })
    // 不存在方向标识，或者是血缘
    if (!direction || direction === UPSTREAM || (direction === ALL) || (direction === ALL && isTargetTable)) {
      // 关联数量圆圈
      group.addShape('circle', {
        name: 'upstreamCountShape',
        draggable,
        attrs: {
          ...tableParentShapeStyle,
          ...cursorStyle
        }
      })
      // 关联数量
      group.addShape('text', {
        name: 'upstreamCountText',
        draggable,
        attrs: {
          text: upstreamCount,
          ...streamCountTextStyle,
          ...cursorStyle
        }
      })
    }
    if (direction === DOWNSTREAM || (direction === ALL) || (direction === ALL && isTargetTable)) {
      // 关联数量圆圈
      group.addShape('circle', {
        name: 'downstreamCountShape',
        draggable,
        attrs: {
          ...tableParentShapeStyle,
          ...cursorStyle
        }
      })
      // 关联数量
      group.addShape('text', {
        name: 'downstreamCountText',
        draggable,
        attrs: {
          text: downstreamCount,
          ...streamCountTextStyle,
          ...cursorStyle
        }
      })
    }
    let tableNameZhEllipsisLen = 20
    if (direction === directionEnums.ALL) {
      tableNameZhEllipsisLen = 16
    }
    // 表名称中文名
    group.addShape('text', {
      name: 'tableNameZh',
      draggable,
      attrs: {
        text: ellipsisText(name, tableNameZhEllipsisLen),
        textAlign: 'left',
        textBaseline: 'middle',
        ...streamCountTextStyle,
        ...cursorStyle
      }
    })
    // 表所属数据库英文名
    group.addShape('text', {
      name: 'tableNameEn',
      draggable,
      attrs: {
        text: ellipsisText(tableSubName, 28),
        fill: colors.textLight,
        fontSize: fontSize.minor,
        ...cursorStyle
      }
    })
    return keyShape
  },

  afterUpdate(cfg, combo) {
    const { padding } = cfg
    const [paddingTop, paddingLeft] = padding
    const group = combo.get('group')
    const findShapeByName = shapeName => group.find(shape => shape.get('name') === shapeName)
    const { style, collapsed } = cfg
    // combo左上角
    const startPosition = {
      x: -style.width / 2 - paddingLeft,
      y: -style.height / 2 - paddingTop
    }
    // 上游数量位置
    const upstreamCirclePosition = {
      x: startPosition.x + tableRectPadding.left + tableParentShapeStyle.r,
      y: startPosition.y + tableRectPadding.top + tableParentShapeStyle.r
    }
    // 下游数量位置
    const downstreamCirclePosition = {
      x: startPosition.x + tableNodeSize.width - tableRectPadding.left - tableParentShapeStyle.r,
      y: startPosition.y + tableNodeSize.height - tableRectPadding.top - tableParentShapeStyle.r
    }
    // 中文名位置
    const tableNameZhPosition = {
      x: startPosition.x + tableRectPadding.left + tableParentShapeStyle.r * 2 + 10,
      y: startPosition.y + tableRectPadding.top + tableParentShapeStyle.r - 8
    }
    const collapseOffsetY = 0
    /** *******开始设置相关元素的位置**********/
    // 表基础展示shape的位置
    const tableCombo = findShapeByName('tableCombo')
    const tableShape = findShapeByName('tableShape')
    const upstreamCountShape = findShapeByName('upstreamCountShape')
    const upstreamCountTextShape = findShapeByName('upstreamCountText')
    const tableNameZhShape = findShapeByName('tableNameZh')
    const tableNameEnShape = findShapeByName('tableNameEn')
    const downstreamCountShape = findShapeByName('downstreamCountShape')
    const downstreamCountTextShape = findShapeByName('downstreamCountText')
    const openButtonShape = findShapeByName('openButton')
    const openButtonText = findShapeByName('openButtonText')
    tableCombo.attr({
      stroke: collapsed ? colors.bgExpandButtonCollapsed : colors.borderTableCombo,
      fill: collapsed ? colors.bgExpandButtonCollapsed : colors.bgTableCombo
    })
    tableShape.attr({
      x: startPosition.x,
      y: startPosition.y,
    })

    if (upstreamCountShape) {
      // 血缘数量圆圈位置
      upstreamCountShape.attr({
        x: upstreamCirclePosition.x,
        y: upstreamCirclePosition.y - collapseOffsetY
      })
      // 血缘数量圆圈位置
      upstreamCountTextShape.attr({
        x: upstreamCirclePosition.x - 4,
        y: upstreamCirclePosition.y + 8.5 - collapseOffsetY
      })
    }

    tableNameZhShape.attr({
      x: tableNameZhPosition.x,
      y: tableNameZhPosition.y - collapseOffsetY
    })

    tableNameEnShape.attr({
      x: tableNameZhPosition.x,
      y: tableNameZhPosition.y + 25 - collapseOffsetY
    })
    // 影响分析相关定位
    if (downstreamCountShape) {
      // 如果是影响分析，文字靠左
      tableNameZhShape.attr('x', startPosition.x + tableRectPadding.left)
      tableNameEnShape.attr('x', startPosition.x + tableRectPadding.left)
      // 影响数量圆圈位置
      downstreamCountShape.attr({
        x: downstreamCirclePosition.x,
        y: downstreamCirclePosition.y - collapseOffsetY
      })
      // 影响数量圆圈位置

      downstreamCountTextShape.attr({
        x: downstreamCirclePosition.x - 4,
        y: downstreamCirclePosition.y + 8.5 - collapseOffsetY
      })
    }
    // 如果是全链分析，再次修正文字位置
    if (upstreamCountShape && downstreamCountShape) {
      const { text: tableNameZh } = tableNameZhShape.attr()
      const { text: tableNameEn } = tableNameEnShape.attr()
      tableNameZhShape.attr({
        x: tableNameZhPosition.x,
        text: ellipsisText(tableNameZh, 20)
      })
      tableNameEnShape.attr({
        x: tableNameZhPosition.x,
        text: ellipsisText(tableNameEn, 24)
      })
    }

    openButtonShape.attr({
      x: startPosition.x + (collapsed ? 0 : 1),
      y: startPosition.y + tableNodeSize.height,
      width: tableNodeSize.width - (collapsed ? 0 : 2),
      stroke: collapsed ? openFieldButtonStyle.stroke : 'transparent'
    })

    openButtonText.attr({
      img: collapsed ? expandIcon : collapseIcon,
      x: startPosition.x + 5,
      y: startPosition.y + tableNodeSize.height,
    })
  },
  setState(name, value, item) {
    const group = item.get('group')
    const findShapeByName = shapeName => group.find(shape => shape.get('name') === shapeName)
    const tableShape = findShapeByName('tableShape')
    const isTargetTable = tableShape.attr('isTargetTable')
    if (name === 'selected') {
      if (value) {
        tableShape.attr({
          fill: isTargetTable ? colors.bgTargetHover : colors.bgSourceHover,
          lineWidth: lineWidth.selected
        })
      } else {
        tableShape.attr({
          fill: isTargetTable ? colors.bgTarget : colors.bgSource,
          lineWidth: lineWidth.normal
        })
      }
    }
  }
}
G6.registerCombo('tableCombo', tableComboDefinition, 'rect')

export const defaultColors = {
  textPrimary: '#262626', // 深色文字，表名
  textLight: '#595959', // 浅色文字，表所属模式库
  bgTarget: '#EDF0FD', // 目标表背景色
  bgTargetHover: '#DBE2FC', // 目标表浮动背景色
  borderTarget: '#4B6EEF', // 目标表边框色
  bgSource: '#EBF8F2', // 源表（上下游）背景色
  bgSourceHover: '#D8F2E6', // 源表（上下游）浮动背景色
  borderSource: '#3ABF81', // 目标表边框色
  bgTableCombo: '#FFFFFF', // 表combo下半部分背景色
  borderTableCombo: '#D9D9D9', // 表combo下半部分边框色
  bgField: '#FAFAFA',
  bgFieldHover: '#EDEDED',
  borderField: '#FFFFFF', // 字段常态边框色
  bgFieldSelected: 'rgba(153,77,253,0.10)',
  borderFieldSelected: '#994DFD',
  bgStreamCount: '#FFFFFF', // 上下游数量的圆圈背景色
  borderStreamCount: '#FAAD14', // 上下游数量的圆圈边框色
  bgExpandButtonCollapsed: 'transparent', // 展开字段按钮的背景色
  borderExpandButtonExpanded: '#D9D9D9', // 展开按钮，展开时的边框色
  bgLinkPoint: '#FFFFFF', // 连线中间的引导点背景色
  edgeTable: '#FAAD14',
  edgeField: '#994DFD',
}
export const techColors = {
  textPrimary: '#FFFFFF', // 深色文字，表名
  textLight: '#BFD9FF', // 浅色文字，表所属模式库
  bgTarget: '#203882', // 目标表背景色
  bgTargetHover: '#1d3273', // 目标表浮动背景色
  borderTarget: '#4B6EEF', // 目标表边框色
  bgSource: '#0A4365', // 源表（上下游）背景色     #0A4365
  bgSourceHover: '#09546D', // 源表（上下游）浮动背景色
  borderSource: '#00CBAB', // 目标表边框色
  bgTableCombo: '#0D2154', // 表combo下半部分背景色
  borderTableCombo: '#3B8BFF', // 表combo下半部分边框色
  bgField: 'rgba(59,139,255,0.10)',
  bgFieldHover: 'rgba(59,139,255,0.20)',
  borderField: '#FFFFFF', // 字段常态边框色
  bgFieldSelected: 'rgba(153,77,253,0.10)',
  borderFieldSelected: '#994DFD',
  bgStreamCount: '#0D2154', // 上下游数量的圆圈背景色
  borderStreamCount: '#FAAD14', // 上下游数量的圆圈边框色
  bgExpandButtonCollapsed: 'transparent', // 展开字段按钮的背景色
  borderExpandButtonExpanded: '#3B8BFF', // 展开按钮，展开时的边框色
  bgLinkPoint: '#112B65', // 连线中间的引导点背景色
  edgeTable: '#FAAD14',
  edgeField: '#994DFD',
}
export const fontSize = {
  main: 14,
  minor: 12
}
export const radius = 8
export const lineWidth = {
  normal: 1,
  selected: 2
}
// 自定义表节点尺寸
export const tableNodeSize = {
  width: 250,
  height: 60
}
// collapse按钮尺寸
export const openFieldButtonSize = {
  width: tableNodeSize.width,
  height: 20
}
export const fieldItemHeight = 28
export const fieldShapeSize = {
  width: tableNodeSize.width - 20,
  height: fieldItemHeight,
}
// 计算连接点数值
export const anchorPointY = (tableNodeSize.height / 2) / (tableNodeSize.height + openFieldButtonSize.height + 10)
export const tableRectPadding = {
  left: 10,
  top: 15
}
export const directionEnums = {
  UPSTREAM: 'UPSTREAM',
  DOWNSTREAM: 'DOWNSTREAM',
  ALL: 'ALL',
}
export const directionMap = {
  [directionEnums.UPSTREAM]: '血缘分析',
  [directionEnums.DOWNSTREAM]: '影响分析',
  [directionEnums.ALL]: '全链分析',
}
// 根据实际容器布局将宽度定死，导航宽度+主体部分padding+实际容器padding
export const containerOffsetWidth = {
  sideCollapsed: 106, // 收起导航时的剩余尺寸
  sideExpanded: 250, // 展开导航时的剩余尺寸
}
export const comboPadding = [tableNodeSize.height + openFieldButtonSize.height + 5, 0, 10, 0]
export const animateOption = {
  duration: 300
}

// 源表数量的圆圈半径
export const streamCircleR = 15
export const registerName = {
  NODE: 'fieldNode',
  COMBO: 'tableCombo',
  TABLE_EDGE: 'tableEdge',
  FIELD_EDGE: 'fieldEdge'
}
// 解析类型，自动解析和手动解析
export const generateType = {
  ANALYSE: 'analyse',
  MANUAL: 'manual'
}

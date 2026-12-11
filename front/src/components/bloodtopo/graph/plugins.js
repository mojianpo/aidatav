import G6 from '@antv/g6'
import {comboPadding} from './const'

const [comboPaddingTop] = comboPadding
export const comboTooltip = new G6.Tooltip({
  offsetX: 20,
  offsetY: -comboPaddingTop - 10,
  className: 'g6-tooltip',
  itemTypes: ['combo'],
  getContent(e) {
    const item = e.item
    const shapeName = e.target.get('name') || ''
    switch (shapeName) {
      case 'tableShape':
      case 'tableNameZh':
      case 'tableNameEn':
        return '点击查看表详情'
    }
    return ''
  },
  shouldBegin(e) {
    const shapeName = e.target.get('name')
    return ['tableNameEn', 'tableShape', 'tableNameZh'].includes(shapeName)
  }
})
export const miniMap = new G6.Minimap({
  size: [200, 150]
})
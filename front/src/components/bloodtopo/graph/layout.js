import G6 from '@antv/g6'
import {set} from 'lodash'
import {comboPadding, fieldItemHeight} from './const'
import {getPositionConfig} from './utils'

/**
 * 自定义布局，主要是把combo当做节点处理来布局
 */
G6.registerLayout('inject-dagre', {
  getDefaultCfg() {
    return {}
  },
  execute() {
    // 以用户配置优先，合并用户配置和默认配置，
    const defaultConfig = this.getDefaultCfg()
    Object.keys(this).forEach(key => {
      if (Object.keys(defaultConfig).includes(key)) {
        set(defaultConfig, key, this[key])
      }
    })
    const [paddingTop] = comboPadding
    // 根据记录位置，初始化combo中node的位置，基本定位combo位置
    const {nodes, combos} = this
    combos.forEach(combo => {
      const {x, y} = getPositionConfig(`${combo.name}_${combo.dataIndex}`)
      const fieldNodes = getChildrenNodeByComboId(combo.id, nodes)
      const {collapsed} = combo
      combo.x = x
      combo.y = y
      fieldNodes.forEach((node, index) => {
        node.x = x
        node.y = !collapsed ? (y + index * (fieldItemHeight + 10)) : (y + paddingTop)
      })
    })
  }
})
/**
 * 根据comboId在nodes中获取对应字段node的集合
 * @param comboId
 * @param nodes
 * @returns {*}
 */
const getChildrenNodeByComboId = (comboId, nodes) => {
  return nodes.filter(n => n.comboId === comboId)
}

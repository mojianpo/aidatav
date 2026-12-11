import {
  directionEnums,
  fieldItemHeight,
  lineWidth,
  tableNodeSize,
  animateOption,
  anchorPointY,
  techColors
} from './const'
import {
  findAllFieldEdge,
  findAllTableEdge,
  getPositionConfig,
  updateStorePosition,
  getComboByNode,
  showItem,
  hideItem
} from './utils'
import { get, isEmpty, groupBy, isString } from 'lodash'

const colors = techColors

function registerEvent (eventObj) {
  const G = window.B
  Object.keys(eventObj).forEach(key => {
    G.on(key, eventObj[key])
  })
}

/**
 * 根据事件更新tableShape的样式
 * @param targetComo
 * @param eventType
 */
const handleTableShapeStyleByEventType = (targetComo, eventType) => {
  const group = targetComo.getContainer()
  const tableShape = group.find(item => item.get('name') === 'tableShape')
  const isTargetTable = tableShape.attr('isTargetTable')
  if (!targetComo.hasState('selected')) {
    if (eventType === 'mouseenter') {
      tableShape.animate({
        fill: isTargetTable ? colors.bgTargetHover : colors.bgSourceHover,
      }, animateOption)
    } else if (eventType === 'mouseleave') {
      tableShape.animate({
        fill: isTargetTable ? colors.bgTarget : colors.bgSource,
      }, animateOption)
    }
  }
}
/**
 * 根据事件更新streamShape的样式
 * @param streamShape
 * @param eventType
 */
const handleStreamShapeStyleByEventType = (streamShape, eventType) => {
  if (eventType === 'mouseenter') {
    streamShape.attr({
      lineWidth: lineWidth.selected
    })
  } else if (eventType === 'mouseleave') {
    streamShape.attr({
      lineWidth: lineWidth.normal
    })
  }
}
/**
 * 查询当前表的关联表是否也存在字段关联，主要是为了剔除空字段的情况
 * @param tableEdge
 * @returns {boolean}
 */
const hasRelationByFields = tableEdge => {
  const dataIndex = tableEdge.getModel().dataIndex
  const allFieldEdges = findAllFieldEdge(dataIndex)
  return allFieldEdges.some(fe => {
    // 根据字段连线的所属tableId集合匹配这两个表是否有字段关系
    const {tableEdgeId} = fe.getModel()
    return tableEdge.getModel().id === tableEdgeId
  })
}
/**
 * 有打开操作时，执行一次隐藏表连线的操作
 */
const handleTableEdgeHide = (dataIndex) => {
  const G = window.B
  const allTableEdges = findAllTableEdge(dataIndex)
  // 按照table连线信息获取这两个table之间，是否有字段关系，如果两个edge连线
  allTableEdges.forEach(te => {
    const {source, target} = te.getModel()
    const {collapsed: sourceCollapsed} = G.findById(source).getModel()
    const {collapsed: targetCollapsed} = G.findById(target).getModel()
    // 根据字段连线的所属tableId集合匹配这两个表是否有字段关系
    // 并且这两个combo都是打开的状态
    if (hasRelationByFields(te) && !sourceCollapsed && !targetCollapsed) {
      // 隐藏表级连线
      hideItem(te)
    }
  })
}
/**
 * 由关闭操作时，执行一次展示表连线的操作
 */
const handleTableEdgeShow = (dataIndex) => {
  const G = window.B

  const allTableEdges = findAllTableEdge(dataIndex)
  // 按照table连线信息获取这两个table之间，是否有字段关系，如果两个edge连线
  allTableEdges.forEach(te => {
    const {source, target} = te.getModel()
    const sourceCombo = G.findById(source)
    const targetCombo = G.findById(target)
    const {collapsed: sourceCollapsed} = sourceCombo.getModel()
    const {collapsed: targetCollapsed} = targetCombo.getModel()
    if (sourceCombo.isVisible() && targetCombo.isVisible()) {
      // 根据字段连线的所属tableId集合匹配这两个表是否有字段关系
      // 并且这两个combo都是打开的状态
      if (sourceCollapsed || targetCollapsed) {
        // 显示表级连线
        showItem(te)
      }
    }
  })
}
/**
 * 展开combo时，分布node位置
 * @param combo
 */
const layoutNodeByCombo = combo => {
  const G = window.B
  const {name, dataIndex} = combo.getModel()
  const {y, x} = getPositionConfig(`${name}_${dataIndex}`)
  combo.getNodes().forEach((node, index) => {
    showItem(node, {
      visible: true,
      x,
      y: y + index * (fieldItemHeight + 10)
    })
  })
  G.updateCombo(combo)
}
/**
 * 还原combo位置
 * @param combo
 */
const rollbackComboPosition = combo => {
  const G = window.B
  const {name, dataIndex} = combo.getModel()
  const {y} = getPositionConfig(`${name}_${dataIndex}`)
  G.updateItem(combo, {
    y
  })
}

/**
 * 显示隐藏多个combo
 * @param combos
 * @param show
 */
const toggleComboVisible = (combos, show) => {
  const G = window.B
  combos.forEach(combo => {
    if (show) {
      G.hideItem(combo)
    } else {
      G.showItem(combo)
    }
    G.updateCombo(combo)
  })
}
/**
 * 操作当前combo关联combo的显示隐藏
 * @param currentCombo  当前combo
 * @param relationComboIds  关联的comboId集合
 * @param attr   combo关联开关字段名称
 */
const handleRelationCombosVisibility = (currentCombo, relationComboIds, attr) => {
  const G = window.B
  const comboModel = currentCombo.getModel()
  const comboState = get(comboModel, attr)
  // 存在显示关联节点
  toggleComboVisible(relationComboIds, comboState)
  // 将关联的combo标识更新为初始状态，防止再次点击值有误
  relationComboIds.forEach(co => {
    G.updateItem(co, {
      [attr]: true
    })
  })
  // 更新记录值
  G.updateItem(currentCombo, {
    [attr]: !comboState
  })
}
/**
 * 切换combo中展示的字段node集合
 * @param showNodes
 * @param currentCombo
 */
const showNodes = (showNodes, currentCombo) => {
  const G = window.B
  if (showNodes.length) {
    if (isString(currentCombo)) {
      currentCombo = G.findById(currentCombo)
    }
    if (currentCombo.isVisible()) {
      // 先打开对应combo
      G.expandCombo(currentCombo)
      const nodes = currentCombo.getNodes()
      const {name, dataIndex} = currentCombo.getModel()
      // 切换展示字段的时候，先判断当前combo是否是隐藏状态
      nodes.forEach(node => {
        const isShowNode = showNodes.map(n => n.id).includes(node.getModel().id)
        if (isShowNode) {
          showItem(node)
        } else {
          hideItem(node)
        }
        // 记录关联的node存在relation的资格
        G.setItemState(node, 'relation', true)
      })
      // 拿到显示的node，重新依次向下排列，防止关联自动穿插，中间隐藏的字段还存在占位的问题
      // !! 也巧妙的解决了combo在点击node展示关联字段时定位的问题 ^ ^
      const {y, x} = getPositionConfig(`${name}_${dataIndex}`)
      nodes.filter(n => n.isVisible()).forEach((n, index) => {
        G.updateItem(n, {
          x,
          y: y + index * (fieldItemHeight + 10)
        })
      })
      G.updateCombo(currentCombo)
    }
  }
}
/**
 * 根据关联的node和当前nodeid集合查询所有边，
 * 边的连接点必须都存在于关联的集合中并且必须都是显示状态才操作连线为展示
 * @param nodeIds
 */
const showRelationFieldEdges = nodeIds => {
  const G = window.B
  if (nodeIds.length) {
    const dataIndex = G.findById(nodeIds[0]).getModel().dataIndex
    findAllFieldEdge(dataIndex).forEach(edge => {
      const sourceNode = edge.getSource()
      const targetNode = edge.getTarget()
      // 必须存在relation状态，并且是显示状态，并且都在关联的node集合中
      if ([sourceNode, targetNode].every(n => {
        // 存在relation状态的node才会被连接
        return nodeIds.includes(n.getModel().id) && n.isVisible() && n.hasState('relation')
      })) {
        showItem(edge)
      } else {
        hideItem(edge)
      }
    })
  }
}
/**
 * 点击node时，在当前combo中只展示当前node
 * @param currentNode
 * @param actionType
 */
const handleFieldNodeClick = (currentNode, actionType) => {
  const G = window.B
  if (currentNode.hasState('selected')) {
    return false
  }
  const nodeModel = currentNode.getModel()
  // 清除画布中当前数据范围（dataIndex所属）node的选中状态
  G.findAll('node', node => node.getModel().dataIndex === nodeModel.dataIndex).forEach(node => G.setItemState(node, 'selected', false))
  // 查询上次自动打开的combo
  const preClickCombo = G.find('combo', combo => {
    const comboModel = combo.getModel()
    const dataIndex = get(comboModel, 'dataIndex', 0)
    const relationExpandCombos = get(comboModel, 'relationExpandCombos', [])
    return dataIndex === nodeModel.dataIndex && relationExpandCombos.length
  })
  if (preClickCombo) {
    const preExpandComboIds = preClickCombo.getModel().relationExpandCombos
    preExpandComboIds.forEach(comboId => {
      G.collapseCombo(comboId)
      G.updateCombo(comboId)
    })
    G.updateItem(preClickCombo, {relationExpandCombos: [], relationNodes: []})
  }
  // 获取当前node所属combo
  const currentCombo = getComboByNode(currentNode)
  G.expandCombo(currentCombo)
  // 操作当前combo的字段展示
  showNodes([nodeModel], currentCombo)
  G.updateCombo(currentCombo)

  // 整理所有关联字段node的id集合
  const {allSourceNode, allTargetNode, id: currentNodeId} = nodeModel
  const allNodeId = [...allSourceNode, ...allTargetNode]
  // 根据所属的comboId属性进行分组
  const nodeGroupByCombo = groupBy(allNodeId.map(nodeId => {
    return {id: nodeId, comboId: G.findById(nodeId).getModel().comboId}
  }), 'comboId')
  // 操作关联的combo
  Object.keys(nodeGroupByCombo).forEach(comboId => {
    // 操作其他关联的combo
    showNodes(nodeGroupByCombo[comboId], comboId)
  })
  // 只展示关联节点的连线
  showRelationFieldEdges([currentNodeId, ...allNodeId])
  // 隐藏表连线
  handleTableEdgeHide(nodeModel.dataIndex)
  const openAnchorPointY = ((tableNodeSize.height / 2) / currentCombo.getBBox().height).toFixed(2)
  // 将字段触发的combo记录到当前combo
  G.updateItem(currentCombo, {
    relationExpandCombos: [currentCombo.getModel().id, ...Object.keys(nodeGroupByCombo)],
    relationNodes: [currentNodeId, ...allNodeId],
    anchorPoints: [
      [0, openAnchorPointY],
      [1, openAnchorPointY],
    ],
  })
  // 设置当前node选中状态
  G.setItemState(currentNode, 'selected', true)
  G.updateCombo(currentCombo)
}

export default function () {
  const G = window.B
  if (typeof window !== 'undefined') {
    window.onresize = () => {
      if (!G || G.get('destroyed')) return
      const $container = G.getContainer()
      if (!$container || !$container.scrollWidth || !$container.scrollHeight) return
      G.changeSize($container.scrollWidth, $container.scrollHeight)
    }
  }
  let events = {
    'canvas:click': event => {
      this.drawerVisible = false
      G.getCombos().forEach(c => {
        G.clearItemStates(c, 'selected')
      })
    },
    'beforerender': event => {
      // this.$loading.show()
    },
    'afterrender': event => {
      // 如果存在正在查看的血缘字段，触发一次此字段的点击方法，保证拓扑图展示争取
      const findSelectedNode = G.findById(this.selectedNodeId)
      if (findSelectedNode && this.selectedNodeId) {
        findSelectedNode && handleFieldNodeClick(findSelectedNode)
      }
      this.afterRender()
    },
    'combo:dragend': event => {
      const {x, y, item} = event
      const {name, dataIndex} = item.getModel()
      const {width, height} = tableNodeSize
      // combo记录的时中心位置，所以要偏移
      updateStorePosition(`${name}_${dataIndex}`, {x: x - width / 2, y: y + height})
    },
    'afteritemvisibilitychange': ({item, visible}) => {
      const itemType = item.getType()
      if (itemType === 'combo') {
        const {collapsed, dataIndex} = item.getModel()
        // 如果combo是显示且打开
        if (visible && !collapsed) {
          const nodes = item.getNodes()
          nodes.forEach(node => {
            // 存在visible标识的且为显示，在让其显示一次，解决点击加载更多节点时异常的问题
            const nodeVisible = get(node.getModel(), 'visible', true)
            if (nodeVisible) {
              showItem(node)
            } else {
              hideItem(node)
            }
          })
        }
        handleTableEdgeHide(dataIndex)
      }
    },
    // 展开或者关闭combo监听
    'aftercollapseexpandcombo': ({action, item}) => {
      // 操作表连线隐藏
      const childrenNodes = item.getNodes()
      if (action === 'expand') {
        // 展开后，使用comboY的位置，更新node的相对位置，使得字段能够纵向排列
        layoutNodeByCombo(item)
        // 展开后，重新计算连接点
        const {height} = item.getBBox()
        const openAnchorPointY = ((tableNodeSize.height / 2) / height).toFixed(2)
        G.updateItem(item, {
          anchorPoints: [
            [0, openAnchorPointY],
            [1, openAnchorPointY],
          ],
        })
      } else {
        // 关闭combo还原位置，直接更新combo位置即可， issue:4082
        rollbackComboPosition(item)
        handleTableEdgeShow(item.getModel().dataIndex)
        G.updateItem(item, {
          anchorPoints: [
            [0, anchorPointY],
            [1, anchorPointY],
          ],
        })
        // 还原所有隐藏字段node并清除node状态
        childrenNodes.forEach(item => {
          G.clearItemStates(item)
        })
      }
    },
    'combo:click': event => {
      const targetShape = event.target
      const shapeName = targetShape.get('name') || ''
      const combo = event.item
      const comboModel = combo.getModel()
      const {
        collapsed,
        dataId,
        id,
        dataIndex,
      } = comboModel
      switch (shapeName) {
        case 'tableShape':
        case 'tableNameZh':
        case 'tableNameEn':
          if (!this.hiddenDetail) {
            this.drawerVisible = false
            this.detailType = 'table'
            this.detailModel = comboModel
            this.$nextTick(() => {
              this.drawerVisible = true
              this.drawerShow = true
            })
            G.getCombos().forEach(c => {
              G.clearItemStates(c, 'selected')
            })
            G.setItemState(combo, 'selected', true)
          }
          break
        case 'openButton':
        case 'openButtonText':
          // 关闭combo时，关闭与之关联查看字段关系的combo
          // 判断点击字段时是否记录relationComboIds，如果记录，关闭一次
          // 并清除当前属性，防止再次操作不是预期
          const relationExpandCombos = get(comboModel, 'relationExpandCombos', [])
          if (!collapsed && !isEmpty(relationExpandCombos)) {
            // 过滤掉记录中当前combo防止，关闭之后又被collapseExpandCombo打开
            relationExpandCombos.filter(rcId => rcId !== id).forEach(cId => {
              G.collapseCombo(cId)
              G.updateCombo(cId)
            })
            // 隐藏所有产生的表连线
            findAllFieldEdge(dataIndex).forEach(eg => hideItem(eg))
            G.updateItem(combo, {
              relationExpandCombos: [],
              relationNodes: []
            })
            this.selectedNodeId = null
          }
          // 打开时，获取一次上次关联的Node，执行showRelationFieldEdges，
          // 如果当前combo被关闭过，childrenNodes将失去relation的资格，再次打开将不在展示连线
          if (collapsed) {
            const rCombo = G.find('combo', c => get(c.getModel(), 'relationNodes', []).length)
            if (rCombo) {
              showRelationFieldEdges(rCombo.getModel().relationNodes)
            }
          }
          G.updateCombo(combo)
          G.collapseExpandCombo(combo)
          break
        case 'upstreamCountShape':
        case 'upstreamCountText':
          const {upstreamCount, allSourceId} = comboModel
          // 如果是顶点（allTargetId.length===0)，并且上游数量大于0，获取一次数据
          if (isEmpty(allSourceId) && upstreamCount > 0) {
            this.getData(dataId, directionEnums.UPSTREAM)
          } else {
            handleRelationCombosVisibility(combo, allSourceId, 'upstreamCombosShow')
          }
          break
        case 'downstreamCountShape':
        case 'downstreamCountText':
          const {downstreamCount, allTargetId} = comboModel
          // 如果是顶点（allTargetId.length===0)，并且下游数量大于0，获取一次数据
          if (isEmpty(allTargetId) && downstreamCount > 0) {
            this.getData(dataId, directionEnums.DOWNSTREAM)
          } else {
            handleRelationCombosVisibility(combo, allTargetId, 'downstreamCombosShow')
          }
      }
    },
    'node:mouseenter': event => {
      G.setItemState(event.item, 'hover', true)
    },
    'node:mouseleave': event => {
      G.setItemState(event.item, 'hover', false)
    },
    'node:click': event => {
      const currentNode = event.item
      this.selectedNodeId = currentNode.getModel().id
      // 获取所有与之关联的字段节点，如果获取中存在combo，则这个combo则是没打开的情况
      handleFieldNodeClick(currentNode, 'click')
    }
  }
  if (!this.hiddenDetail) {
    events = {
      ...events,

      'tableNameZh:mouseenter': event => {
        handleTableShapeStyleByEventType(event.item, 'mouseenter')
      },
      'tableNameEn:mouseenter': event => {
        handleTableShapeStyleByEventType(event.item, 'mouseenter')
      },
      'tableShape:mouseenter': event => {
        handleTableShapeStyleByEventType(event.item, 'mouseenter')
      },
      'tableShape:mouseleave': event => {
        handleTableShapeStyleByEventType(event.item, 'mouseleave')
      },
      'downstreamCountShape:mouseenter': event => {
        handleStreamShapeStyleByEventType(event.target, 'mouseenter')
      },
      'downstreamCountText:mouseenter': event => {
        handleStreamShapeStyleByEventType(event.fromShape, 'mouseenter')
      },
      'upstreamCountShape:mouseenter': event => {
        handleStreamShapeStyleByEventType(event.target, 'mouseenter')
      },
      'upstreamCountText:mouseenter': event => {
        handleStreamShapeStyleByEventType(event.fromShape, 'mouseenter')
      },
      'downstreamCountShape:mouseleave': event => {
        handleStreamShapeStyleByEventType(event.target, 'mouseleave')
      },
      'upstreamCountShape:mouseleave': event => {
        handleStreamShapeStyleByEventType(event.target, 'mouseleave')
      },
      'edge:click': event => {
        if (!this.hiddenDetail) {
          G.getCombos().forEach(c => {
            G.clearItemStates(c, 'selected')
          })
          this.drawerVisible = false
          this.detailType = 'field'
          const edgeItem = event.item
          const {
            sourceTableName,
            sourceColumnName,
            targetTableName,
            targetColumnName,
            sql,
            type
          } = edgeItem.getModel()
          if (type === 'tableEdge') {
            this.detailModel = {
              sourceTableName,
              targetTableName,
              sql
            }
          } else {
            this.detailModel = {
              sourceTableName,
              sourceColumnName,
              targetTableName,
              targetColumnName,
              sql,
            }
          }
          this.$nextTick(() => {
            this.drawerVisible = true
            this.drawerShow = true
          })
        }
      },
      'edge:mouseenter': event => {
        G.setItemState(event.item, 'hover', true)
      },
      'edge:mouseleave': event => {
        G.setItemState(event.item, 'hover', false)
      },
    }
  }
  return registerEvent.call(this, events)
}

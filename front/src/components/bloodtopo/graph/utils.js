import { merge, toString, get, set, has, isEmpty, uniqBy, cloneDeep } from 'lodash'
import { directionEnums, anchorPointY, techColors, defaultColors } from './const'

/**
 * 获取主题配色
 * @returns {*}
 */
export const getThemeColors = (themeType) => {
  return themeType === 'tech' ? techColors : defaultColors
}
// 在group中查询图形
export const findShapeByName = (group, shapeName) => group.find(shape => shape.get('name') === shapeName)
/**
 * 根据表生成分组
 * @param tables
 * @param relations
 * @param dataIndex
 */
export const createCombos = (tables, relations, dataIndex) => {
  if (!isEmpty(tables)) {
    // 查询是否是目标表，如果关系不存在，返回false
    // 主要为了标识解析任务中的目标表
    // 采集任务中，mainTableId配置优先于此 tableCombo.js line:67
    // const checkIsTargetTable = tableId => {
    //   if (!isEmpty(relations)) {
    //     return relations.some(({ toTableId }) => toTableId === tableId)
    //   } else {
    //     return false
    //   }
    // }
    return tables.reduce((next, current) => {
      const currentTableId = current.id
      return next.concat({
        ...current,
        id: `${currentTableId}_${dataIndex}`,
        dataId: currentTableId,
        dataIndex,
        upstreamCombosShow: true, // 标识默认的关联
        downstreamCombosShow: true, // 标识默认的关联
        collapsed: true,
        anchorPoints: [
          [0, anchorPointY],
          [1, anchorPointY]
        ]
      })
    }, [])
  } else {
    return []
  }
}
export const createTableNodes = (tables, dataIndex) => {
  return !isEmpty(tables) ? tables.reduce((next, current) => {
    return next.concat({
      id: `${current.id}_${dataIndex}`,
      dataId: current.id,
      dataIndex,
      name: current.name,
      type: 'tableNode'
    })
  }, []) : []
}
/**
 * 根据接口数据返回创建nodes，将表和字段全部识别为node
 * @param tables
 * @param relations
 * @param dataIndex
 * @returns {[]}
 */
export const createFieldNodes = (tables, relations = [], dataIndex) => {
  const nodes = []
  if (!isEmpty(tables)) {
    tables.forEach(table => {
      const hasRelationColumns = filterRelationFields(table, relations)
      hasRelationColumns.forEach((field, seq) => {
        // 查询字段是否存在血缘关系
        const fieldModel = {
          ...field,
          id: `${field.id}_${dataIndex}`,
          dataIndex,
          seq,
          anchorPoints: [
            [0, 0.5],
            [1, 0.5]
          ],
          comboId: `${table.id}_${dataIndex}`,
          type: 'fieldNode'
        }
        nodes.push(fieldModel)
      })
    })
  }
  return nodes
}
/**
 * 根据关系生成连线
 * @param relations
 * @param tables
 * @param dataIndex
 */
export const createTableEdges = (tables, relations, dataIndex) => {
  const getTableNameById = tableId => {
    return get(tables.find(table => table.id === tableId), 'name', '')
  }
  const edges = []
  if (!isEmpty(relations)) {
    relations.forEach(({ fromTableId, toTableId, sqls, generateSource }) => {
      // 表的节点关系表现为combo的连线，不直接和node连，保证combo整体代表数据表
      const sourceTableName = getTableNameById(fromTableId)
      const targetTableName = getTableNameById(toTableId)
      edges.push({
        id: `tableEdge_${fromTableId}_${toTableId}_${dataIndex}`,
        source: `${fromTableId}_${dataIndex}`,
        target: `${toTableId}_${dataIndex}`,
        dataIndex,
        generateSource,
        sourceTableName,
        targetTableName,
        sql: toString(sqls),
        type: 'tableEdge',
        sourceAnchor: 1, // 指定开始点，对应node.anchorPoints[1]
        targetAnchor: 0,
      })
    })
  }
  return edges
}
/**
 * 创建字段连线
 * @param tables
 * @param relations
 * @param dataIndex
 * @returns {[]}
 */
export const createFieldEdges = (tables, relations, dataIndex) => {
  const edges = []
  const getColumnNameById = (tableId, columnId) => {
    const columns = get(tables.find(table => table.id === tableId), 'columns', [])
    return get(columns.find(col => col.id === columnId), 'name', '')
  }
  const getTableNameById = (tableId) => {
    return get(tables.find(table => table.id === tableId), 'name', '')
  }
  if (!isEmpty(relations)) {
    relations.forEach(({fromTableId, toTableId, sqls, columnLineages, generateSource}) => {
      // 表的节点关系表现为combo的连线，不直接和node连，保证combo整体代表数据表
      if (!isEmpty(columnLineages)) {
        columnLineages.forEach(({fromColumn, toColumn}) => {
          edges.push({
            id: `fieldEdge_${fromColumn}_${toColumn}_${dataIndex}`,
            source: `${fromColumn}_${dataIndex}`,
            target: `${toColumn}_${dataIndex}`,
            dataIndex,
            generateSource,
            tableEdgeId: `tableEdge_${fromTableId}_${toTableId}_${dataIndex}`, // 标识当前所属表级的连线Id
            sourceTableName: getTableNameById(fromTableId),
            targetTableName: getTableNameById(toTableId),
            sourceColumnName: getColumnNameById(fromTableId, fromColumn),
            targetColumnName: getColumnNameById(toTableId, toColumn),
            visible: false,
            type: 'fieldEdge',
            sql: toString(sqls)
          })
        })
      }
    })
  }
  return edges
}
export const ellipsisText = (text, maxLen = 30) => {
  if (isEmpty(text)) {
    return text
  } else {
    return text.length > maxLen ? `${text.slice(0, maxLen)}...` : text
  }
}
export const getPositionConfig = tableName => {
  const storePosition = window.nodePosition
  if (!isEmpty(storePosition)) {
    return get(storePosition, tableName)
  } else {
    console.error('自定义布局出错，请查看位置记录配置')
    return { x: 0, y: 0 }
  }
}
/**
 * 更新combo位置
 * @param tableName
 * @param position
 */
export const updateStorePosition = (tableName, position) => {
  const storePosition = window.nodePosition
  if (has(position, 'x')) {
    set(storePosition, `${tableName}.x`, position.x)
  }
  if (has(position, 'y')) {
    set(storePosition, `${tableName}.y`, position.y)
  }
  window.nodePosition = storePosition
}
/**
 * 全量记录combo位置
 * @param nodes
 */
export const recordNodePosition = nodes => {
  const nodePositions = nodes.reduce((next, {name, dataIndex, x, y}) => {
    // 使用`{表名}_{dataIndex}`作为唯一key来记录位置
    // 这里使用id的话识别起来比较困难，id策略较为复杂
    return Object.assign(next, {
      [`${name}_${dataIndex}`]: { x, y }
    })
  }, {})
  window.nodePosition = cloneDeep(nodePositions)
}
export const createPlaceholderFieldNode = tableId => {
  return [
    {
      id: `empty_${tableId}_field`,
      label: '无血缘字段',
      role: 'placeholder' // 标识占位
    }
  ]
}
/**
 * 过滤字段，只展示有血缘关系的字段，如果没有血缘字段，产生一个展位字段，方便控制combo的位置
 * @param table
 * @param relations
 */
export const filterRelationFields = (table, relations) => {
  const { id: tableId, columns } = table
  // 返回一个空信息保证至少产生一个节点，保证combo的位置
  const placeholderNode = createPlaceholderFieldNode(tableId)
  // 获取与当前表有关的关系数据中所有的字段关系全集
  if (!isEmpty(relations)) {
    const allFieldLinage = relations.reduce((next, {
      fromTableId,
      toTableId,
      columnLineages
    }) => {
      if ([fromTableId, toTableId].includes(tableId) && !isEmpty(columnLineages)) {
        return next.concat(columnLineages)
      }
      return next
    }, [])
    if (isEmpty(columns)) {
      return placeholderNode
    }
    // 过滤字段，只返有血缘关系的字段
    const hasRelationsFields = columns.filter(field => allFieldLinage.some(({fromColumn, toColumn}) => [fromColumn, toColumn].includes(field.id)))
    if (hasRelationsFields.length === 0) {
      return placeholderNode
    } else {
      return hasRelationsFields.map(hrf => ({
        ...hrf,
        role: 'node'// 标识是真实需要连线的字段
      }))
    }
  } else {
    // 返回一个空信息保证至少产生一个节点，保证combo的位置
    return placeholderNode
  }
}
export const findAllTableEdge = (dataIndex) => {
  return window.B.findAll('edge', function (e) {
    const { type, dataIndex: egIndex } = e.getModel()
    return type === 'tableEdge' && egIndex === dataIndex
  })
}
export const findAllFieldEdge = (dataIndex) => {
  return window.B.findAll('edge', function (e) {
    const { type, dataIndex: egIndex } = e.getModel()
    return type === 'fieldEdge' && egIndex === dataIndex
  })
}
/**
 * 获取node所在的combo
 * @param currentNode
 */
export const getComboByNode = currentNode => {
  return window.B.findById(currentNode.getModel().comboId)
}

/**
 * 根据传入Id和方向，在连线中获取所有关联节点的id
 * @param currentId
 * @param direction
 * @param edges
 */
export const findAllRelationItem = (currentId, direction, edges = []) => {
  if (isEmpty(edges) || !currentId) {
    return []
  }
  if (direction === directionEnums.UPSTREAM) {
    const sourceIds = findSources(currentId, edges)
    if (sourceIds.length) {
      return findRelationLoop(sourceIds, edges, direction)
    }
    return sourceIds
  } else {
    const sourceIds = findTargets(currentId, edges)
    if (sourceIds.length) {
      return findRelationLoop(sourceIds, edges, direction)
    }
    return sourceIds
  }
}
/**
 * 递归查找关联项
 * @param ids
 * @param edges
 * @param direction
 * @returns {*}
 */
export const findRelationLoop = (ids, edges, direction) => {
  const array = []

  function loop (ids) {
    ids.forEach(id => {
      array.push(id)
      let relationIds = []
      if (direction === directionEnums.UPSTREAM) {
        relationIds = findSources(id, edges)
      } else {
        relationIds = findTargets(id, edges)
      }
      if (relationIds.length) {
        loop(relationIds)
      }
    })
  }

  loop(ids)
  return uniqBy(array)
}
/**
 * 查询当前节点的源
 * @param id
 * @param edges
 * @returns sources[]
 */
export const findSources = (id, edges) => {
  return edges.filter(({target}) => target === id).map(({source}) => source)
}
/**
 *
 * @param id
 * @param edges
 * @returns targets[]
 */
export const findTargets = (id, edges) => {
  return edges.filter(({ source }) => source === id).map(({target}) => target)
}
/**
 * 清除所有combo的state
 */
export const clearAllComboState = () => {
  window.B.getCombos().forEach(c => {
    window.B.clearItemStates(c, 'selected')
  })
}
export const showItem = (item, updateOption = {}) => {
  window.B.showItem(item)
  window.B.updateItem(item, merge({
    visible: true
  }, updateOption))
}
export const hideItem = (item, updateOption = {}) => {
  window.B.hideItem(item)
  window.B.updateItem(item, merge({
    visible: false
  }, updateOption))
}

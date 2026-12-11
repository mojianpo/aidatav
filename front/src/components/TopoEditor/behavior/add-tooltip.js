/* eslint-disable camelcase */
// 弹出tooltip
import createTooltip from '../components/Tooltip/index.js'
// import eventBus from '@/utils/bus'

let container = null
export default {
  getEvents () {
    return {
      'node:mouseenter': 'onNodeTooltip',
      'node:mouseleave': 'reset',
      'node:contextmenu': 'reset',
      'edge:mouseenter': 'onEdgeTooltip',
      'edge:mouseleave': 'reset',
      'edge:contextmenu': 'reset',
      click: 'reset',
      drag: 'reset',
      viewportchange: 'reset',
      mousedown: 'reset'
    }
  },
  onCanvasContextmenu (e) {
    e.preventDefault()
    e.stopPropagation()
    this.reset()
  },
  reset () {
    // // 选中的节点
    // const clickNodes = this.graph.findAllByState('node', 'selected')
    // clickNodes.forEach((cn) => {
    //   this.graph.setItemState(cn, 'selected', false)
    // })
    // // 选中的线
    // const clickEdges = this.graph.findAllByState('edge', 'selected')
    // clickEdges.forEach((cn) => {
    //   this.graph.setItemState(cn, 'selected', false)
    // })
    this.hideSelectedContainer()
  },
  onNodeTooltip (e) {
    let graphContextMenuDom = document.querySelector('.graph-page').querySelector('.graphContextMenu')
    let graphContextMenuDom_show = false
    if (graphContextMenuDom) {
      graphContextMenuDom_show = graphContextMenuDom.style.display !== 'none'
    }
    // 判断右键的菜单弹出框是否显示，如果存在，不弹出toolitp框，防止重复遮挡
    if (graphContextMenuDom_show) {
      return
    }
    this.reset()
    const nodeItem = e.item
    // this.graph.setItemState(nodeItem, 'selected', true)
    this.createNodeSelectedContainer(nodeItem)
  },
  onEdgeTooltip (e) {
    let graphContextMenuDom = document.querySelector('.graph-page').querySelector('.graphContextMenu')
    let graphContextMenuDom_show = false
    if (graphContextMenuDom) {
      graphContextMenuDom_show = graphContextMenuDom.style.display !== 'none'
    }
    // 判断右键的菜单弹出框是否显示，如果存在，不弹出toolitp框，防止重复遮挡
    if (graphContextMenuDom_show) {
      return
    }
    this.reset()
    const edgeItem = e.item
    // this.graph.setItemState(edgeItem, 'selected', true)
    this.createEdgeSelectedContainer(edgeItem, e)
  },
  // 线的Tooltip显示
  createEdgeSelectedContainer (edgeItem, e) {
    this.selectedEdgeItem = edgeItem
    const { x, y } = this.getEdgePosition(e)
    container = createTooltip(this.graph, 'edge', edgeItem)
    container.show(x, y)

    // 重新判断弹出框是否被外框遮盖了部分，如果遮盖了，重新计算计算弹出框的显示位置
    setTimeout(() => {
      let graphDom = document.querySelector('#graph-container')
      let graphDom_offsetWidth = graphDom.offsetWidth
      let graphDom_offsetHeight = graphDom.offsetHeight
      let dom = container.$el
      let width = dom.offsetWidth
      let height = dom.offsetHeight
      let top = dom.offsetTop
      let addHeight = height / 2
      let hiddenInTop = (top - addHeight) < 0// 是否隐藏在顶部
      let hiddenInRight = width + x > graphDom_offsetWidth// 是否隐藏在右边
      let hiddenInBottom = top + height > graphDom_offsetHeight// 是否隐藏在底部
      if (hiddenInTop && hiddenInRight) {
        container.show(x - width - 20, y + addHeight)
      } else if (hiddenInBottom && hiddenInRight) {
        container.show(x - width - 20, y - addHeight)
      } else if (hiddenInTop) {
        container.show(x, y + addHeight)
      } else if (hiddenInRight) {
        container.show(x - width - 20, y)
      } else if (hiddenInBottom) {
        container.show(x, y - addHeight)
      }
    })
  },
  // 节点Tooltip显示
  createNodeSelectedContainer (nodeItem, e) {
    this.selectedNodeItem = nodeItem
    const { x, y } = this.getNodePosition(e)
    container = createTooltip(this.graph, 'node', nodeItem)
    container.show(x, y)

    // 重新判断弹出框是否被外框遮盖了部分，如果遮盖了，重新计算计算弹出框的显示位置
    setTimeout(() => {
      let graphDom = document.querySelector('#graph-container')
      let graphDom_offsetWidth = graphDom.offsetWidth
      let graphDom_offsetHeight = graphDom.offsetHeight
      let dom = container.$el
      let width = dom.offsetWidth
      let height = dom.offsetHeight
      let top = dom.offsetTop
      let addHeight = height / 2
      let hiddenInTop = (top - addHeight) < 0// 是否隐藏在顶部
      let hiddenInRight = width + x > graphDom_offsetWidth// 是否隐藏在右边
      let hiddenInBottom = y + addHeight > graphDom_offsetHeight// 是否隐藏在底部
      const bbox = this.selectedNodeItem.getBBox()// 获取当前svg对象的最小矩形的坐标
      let zoom = this.graph.getZoom()// 获取当前图的缩放比例
      let realyX = x - bbox.width * zoom - width
      // console.log('canvasXY', canvasXY)
      if (hiddenInTop && hiddenInRight) {
        container.show(realyX, addHeight + 10)
      } else if (hiddenInBottom && hiddenInRight) {
        container.show(realyX, graphDom_offsetHeight - addHeight - 10)
      } else if (hiddenInTop) {
        container.show(x, addHeight + 10)
      } else if (hiddenInRight) {
        container.show(realyX, y)
      } else if (hiddenInBottom) {
        container.show(x, graphDom_offsetHeight - addHeight - 10)
      }
    })
  },

  onMousemove (e) {
    // console.log('onMousemove', e)
    // this.updatePosition()
    if (container) {
      container.hide()
    }
  },
  updatePosition () {
    if (!container || !this.selectedNodeItem) {
      return
    }
    if (!container.visible) {
      return
    }
    const { x, y } = this.getNodePosition()
    container.updatePosition(x, y)
  },
  // 获取线Tooltip位置
  getEdgePosition (e) {
    const x = e.canvasX + 20
    const y = e.canvasY
    return { x, y }
  },
  // 获取节点Tooltip的位置
  getNodePosition (e) {
    const model = this.selectedNodeItem.getModel()
    const bbox = this.selectedNodeItem.getBBox()
    const canvasXY = this.graph.getCanvasByPoint(model.x + bbox.width / 2, bbox.centerY)
    const x = canvasXY.x
    const y = canvasXY.y
    return { x, y }
  },
  hideSelectedContainer () {
    if (container) {
      container.hide()
    }
  }
}

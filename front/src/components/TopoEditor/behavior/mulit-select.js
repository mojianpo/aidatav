// import Util from '@antv/g6/src/util'
import eventBus from '@/utils/bus'
import { uniqueId } from 'lodash'
import { getBox } from '../util'
import config from '../util/editorGlobal'
export default {
  getDefaultCfg () {
    return {
    }
  },
  getEvents () {
    return {
      'node:click': 'onClick',
      'node:mouseenter': 'onNodeMouseenter',
      // 'node:mouseleave': 'onNodeMouseleave',
      'node:contextmenu': 'onNodeContextmenu',
      'canvas:mouseenter': 'onCanvasMouseenter',
      'canvas:contextmenu': 'onCanvasContextmenu',
      'canvas:mousedown': 'onCanvasMousedown',
      'canvas:mousemove': 'onCanvasMousemove',
      mousemove: 'onMousemove',
      mouseup: 'onMouseup'
    }
  },
  onClick (e) {
    const self = this
    const item = e.item
    const graph = self.graph
    const autoPaint = graph.get('autoPaint')
    graph.setAutoPaint(false)
    let originalEvent = e.originalEvent
    if (originalEvent && originalEvent.ctrlKey && originalEvent.button === 0) {
      // console.log('originalEvent ctrlkey+鼠标左键')
      // 使用ctrl+鼠标左键多选
      // eslint-disable-next-line no-useless-call
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'selected', true)
      }
      eventBus.$emit('nodeselectchange', { target: item, select: true })
    } else {
      // 其他点击事件取消选中状态
      // eslint-disable-next-line no-useless-call
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'selected', false)
      }
      eventBus.$emit('nodeselectchange', { target: item, select: false })
    }
    graph.setAutoPaint(autoPaint)
    graph.paint()
  },
  onNodeMouseenter (e) {
    const item = e.item
    const group = item.getContainer()
    group.find(g => {
      g.attr('cursor', 'default')
    })
    this.graph.paint()
  },
  // onNodeMouseleave() {
  //   const canvas = document.getElementById('graph-container').children[0]
  //   canvas.style.cursor = 'crosshair'
  // },
  onCanvasMouseenter () {
    // console.log(this.graph.get('canvas'));
    const canvas = document.getElementById('graph-container').children[0]
    canvas.style.cursor = 'crosshair'
    this.graph.paint()
  },
  onCanvasMousemove () {
    // console.log(this.graph.get('canvas'));
    const canvas = document.getElementById('graph-container').children[0]
    canvas.style.cursor = 'crosshair'
    this.graph.paint()
  },
  onCanvasMousedown (e) {
    let eventBtn = e.originalEvent.button
    if (eventBtn === 2) {
      // 需要此判断，不然onCanvasContextmenu不生效
      return
    }
    const attrs = config.delegateStyle
    const width = 0; const height = 0; const x = e.x; const y = e.y
    const parent = this.graph.get('group')
    this.shape = parent.addShape('rect', {
      attrs: {
        id: 'rect' + uniqueId(),
        width,
        height,
        x,
        y,
        ...attrs
      }
    })
  },
  onMousemove (e) {
    if (this.shape) {
      const width = e.x - this.shape.attrs.x
      const height = e.y - this.shape.attrs.y
      this.shape.attr({
        width,
        height
      })
      this.graph.paint()
    }
  },
  onMouseup (e) {
    // console.log('mulit-select onMouseup', e)
    //  const self = this
    const item = e.item
    const canvas = document.getElementById('graph-container').children[0]
    canvas.style.cursor = 'default'
    // const selected = this.graph.findAllByState('node', 'selected')
    // selected.forEach((node) => {
    //   this.graph.setItemState(node, 'selected', false)
    //   eventBus.$emit('nodeselectchange', { target: node, select: false })
    // })
    if (this.shape) {
      this.addTeam()
      this.shape.remove()
      this.shape = null
    }
    this.graph.paint()
    eventBus.$emit('muliteSelectEnd')
    if (!item) {
      // this.graph.setMode('default')
    }
  },
  onNodeContextmenu (e) {
    // 禁用全选的右键事件，如果需要，请放开
    e.preventDefault()
    e.stopPropagation()
  },
  onCanvasContextmenu (e) {
    // 禁用全选的右键事件，如果需要，请放开
    e.preventDefault()
    e.stopPropagation()
  },
  addTeam () {
    const { x, y, width, height } = this.shape.attrs
    const { x1, y1, x2, y2 } = getBox(x, y, width, height)
    this.graph.findAll('node', node => {
      const { x: nodeX, y: nodeY, width: nodeWidth, height: nodeHeight } = node.getBBox()
      const nodeBox = getBox(nodeX, nodeY, nodeWidth, nodeHeight)
      if ((x2 >= nodeBox.x1 && nodeBox.x1 >= x1) &&
        (x2 >= nodeBox.x2 && nodeBox.x2 >= x1) &&
        (y2 >= nodeBox.y1 && nodeBox.y1 >= y1) &&
        (y2 >= nodeBox.y2 && nodeBox.y2 >= y1)) {
        this.graph.setItemState(node, 'selected', true)
      }
    })
  }
}

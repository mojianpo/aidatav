
// import Util from '@antv/g6/src/util'
import eventBus from '@/utils/bus'
export default {
  getEvents () {
    return {
      'edge:mouseover': 'onMouseover',
      'edge:mouseleave': 'onMouseleave',
      'edge:click': 'onClick'
    }
  },
  onMouseover (e) {
    const self = this
    const item = e.item
    const graph = self.graph
    if (item.hasState('selected')) {
      return
    } else {
      // eslint-disable-next-line no-useless-call
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'hover', true)
      }
    }
    graph.paint()
  },
  onMouseleave (e) {
    const self = this
    const item = e.item
    const graph = self.graph
    const group = item.getContainer()
    group.find(g => {
      if (g.attrs.isInPoint || g.attrs.isOutPoint) {
        g.attr('fill', '#fff')
      }
    })
    // eslint-disable-next-line no-useless-call
    if (self.shouldUpdate.call(self, e)) {
      if (!item.hasState('selected')) { graph.setItemState(item, 'hover', false) }
    }
    graph.paint()
  },
  onClick (e) {
    const self = this
    const item = e.item
    // console.log('点击线', e)
    const graph = self.graph
    const autoPaint = graph.get('autoPaint')
    graph.setAutoPaint(false)
    const selectedNodes = graph.findAllByState('node', 'selected')
    selectedNodes.forEach((node) => {
      graph.setItemState(node, 'selected', false)
    })
    if (!self.keydown || !self.multiple) {
      const selected = graph.findAllByState('edge', 'selected')
      selected.forEach((edge) => {
        if (edge !== item) {
          graph.setItemState(edge, 'selected', false)
        }
      })
    }
    if (item.hasState('selected')) {
      // eslint-disable-next-line no-useless-call
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'selected', false)
      }
      eventBus.$emit('nodeselectchange', { target: item, select: false })
    } else {
      // eslint-disable-next-line no-useless-call
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'selected', true)
      }
      eventBus.$emit('nodeselectchange', { target: item, select: true })
    }
    graph.setAutoPaint(autoPaint)
    graph.paint()
  }

}

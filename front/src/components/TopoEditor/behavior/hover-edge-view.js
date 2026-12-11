/* eslint-disable no-useless-call */
// import Util from '@antv/g6/src/util'
import vueInstance from '@/utils/vueInstance'
// import eventBus from '@/utils/bus'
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
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'hover-view', true)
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
    if (self.shouldUpdate.call(self, e)) {
      if (!item.hasState('selected')) { graph.setItemState(item, 'hover-view', false) }
    }
    graph.paint()
  },
  onClick (e) {
    const item = e.item
    const model = item.get('model')
    if (model.extraData.instanceId && model.extraData.modelId) {
      vueInstance.vue().$router.push({
        name: 'bes-topoMonitor-linkDetail',
        query: {
          id: model.extraData.instanceId,
          modelId: model.extraData.modelId,
          name: model.extraData.name
        }
      })
    } else {
      console.warn('当前点击的线没有绑定资源实例，不能查看链路信息！')
      // vueInstance.vue().$warnNotify('当前点击的线没有绑定资源实例，不能查看链路信息！')
    }
  }

}

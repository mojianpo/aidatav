/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-call */
/* eslint-disable space-before-function-paren */
import vueInstance from '@/utils/vueInstance'
export default {
  getEvents() {
    return {
      'node:mouseover': 'onMouseover',
      'node:mouseleave': 'onMouseleave',
      'node:mousedown': 'onMousedown',
      'node:click': 'onClick'
    }
  },
  onMouseover(e) {
    const self = this
    const item = e.item
    const graph = self.graph
    const group = item.getContainer()
    // if (e.target.attrs.isOutPointOut || e.target.attrs.isOutPoint) {
    //     group.find(g => {
    //         if (g.attrs.isInPoint || g.attrs.isOutPoint) {
    //             g.attr("fill", "#fff")
    //         }
    //         if (g.attrs.isOutPoint) {
    //             if (g.attrs.id === e.target.attrs.parent) {
    //                 group.find(gr => {
    //                     if (gr.attrs.id === g.attrs.id) {
    //                         gr.attr('fill', "#1890ff")
    //                         gr.attr('opacity',1)
    //                     }
    //                 })
    //             }
    //             if (g.attrs.id === e.target.attrs.id) {
    //                 g.attr("fill", "#1890ff")
    //                 g.attr('opacity',1)
    //             }

    //         }
    //     });
    //     e.target.attr("cursor", "crosshair");
    //     this.graph.paint();
    // }
    if (item.hasState('selected')) {
      return
    } else {
      if (self.shouldUpdate.call(self, e)) {
        graph.setItemState(item, 'hover-view', true)
      }
    }
    graph.paint()
  },
  onMouseleave(e) {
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
  onMousedown(e) {
    // console.log('onMousedown e',e)
    // console.log(11111,e.originalEvent.button)
    const mouseButton = e.originalEvent.button
    if (mouseButton === 0) {
      // 左键按下
      if (e.target.attrs.isOutPoint || e.target.attrs.isOutPointOut) {
        this.graph.setMode('addEdge')
      } else {
        this.graph.setMode('moveNode')
      }
    } else if (mouseButton === 2) {
      // 右键按下
      this.graph.setMode('default')
    }
  },
  onClick(e) {
    const item = e.item
    const model = item.get('model')
    vueInstance.vue().$router.push({
      name: 'bes-topoMonitor-nodeDetail',
      query: {
        id: model.extraData.deviceId,
        modelId: model.extraData.deviceModelId,
        name: model.extraData.name
      }
    })
  }

}

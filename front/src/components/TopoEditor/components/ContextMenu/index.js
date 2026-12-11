import popMenu from './index.vue'
import Vue from 'vue'

const PopConstructor = Vue.extend(popMenu)
let instance = null

const createInstance = (graph, type, graphItem) => {
  // 清空实例以及销毁dom元素，保证每次都是新的
  instance = null
  let dom = document.querySelector('.graph-page').querySelector('.graphContextMenu')
  if (dom) {
    document.querySelector('.graph-page').removeChild(dom)
    dom = null
  }
  // 创建全新的实例和dom
  instance = new PopConstructor({
    el: document.createElement('div'),
    propsData: { graph: graph, type: type, graphItem: graphItem }// 向当前组件传参数
  })
  document.querySelector('.graph-page').appendChild(instance.$el)
  return instance
}

export default createInstance

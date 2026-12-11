import { uniqueId } from 'lodash'
import eventBus from '@/utils/bus'

export default class Editor {
  constructor () {
    this.id = uniqueId()
  }
  getGrpah () {
    return this.graph
  }
  emit (event, params) {
    if (event === 'afterAddPage') {
      this.graph = params.graph
    }
    eventBus.$emit(event, params)
  }
  on (event) {
    switch (event) {
      case 'changeNodeData':
        this.graph.refresh()
        break
    }
  }
  add (type, item) {
    // console.log('addItem',item)
    this.graph.add(type, item)
  }
  update (item, model) {
    // console.log('update')
    // console.log('item', item)
    // console.log('model', model)
    this.graph.update(item, model)
  }
  remove (item) {
    const node = this.graph.findById(item.id)
    this.graph.remove(node)
  }
}

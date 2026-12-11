// import G6 from "@antv/g6/build/g6";
import G6 from '@antv/g6'
import hoverNode from './hover-node'
import hoverNodeView from './hover-node-view'
import addLine from './add-edge'
import dragItem from './drag-item'
import selectNode from './select-node'
import hoverEdge from './hover-edge'
import hoverEdgeView from './hover-edge-view'
import keyboard from './keyboard'
import mulitSelect from './mulit-select'
import addContextmenu from './add-contextmenu'
import addContextmenuView from './add-contextmenu-view'
import addTooltip from './add-tooltip'
const behavors = {
  'hover-node': hoverNode,
  'hover-node-view': hoverNodeView,
  'add-edge': addLine,
  'drag-item': dragItem,
  'select-node': selectNode,
  'hover-edge': hoverEdge,
  'hover-edge-view': hoverEdgeView,
  'keyboard': keyboard,
  'mulit-select': mulitSelect,
  'add-contextmenu': addContextmenu,
  'add-contextmenu-view': addContextmenuView,
  'add-tooltip': addTooltip
}
// 注册自定义交互行为
export function initBehavors () {
  for (let key in behavors) {
    G6.registerBehavior(key, behavors[key])
  }
}

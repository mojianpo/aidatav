export default {
  getEvents () {
    return {
      'canvas:contextmenu': 'onCanvasContextmenu',
      'node:contextmenu': 'onCanvasContextmenu',
      'edge:contextmenu': 'onCanvasContextmenu'
    }
  },
  onCanvasContextmenu (e) {
    // 禁用右键菜单的默认事件
    e.preventDefault()
    e.stopPropagation()
  }

}

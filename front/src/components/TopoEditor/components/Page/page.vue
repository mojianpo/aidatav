<template>
  <div class="graph-page">
    <node-edit-dialog v-if="editMode"
                      :key="refreshComponentKey"
                      :graph="graph" />
    <edge-edit-dialog v-if="editMode"
                      :key="refreshComponentKey"
                      :graph="graph" />
    <merge-node-dialog v-if="editMode"
                       :key="refreshComponentKey"
                       :graph="graph" />
    <div :id="graphId"
         class="graph-container"
         style="position: relative;overflow:hidden;" />
    <div class="topToolBar">
      <!-- <toolbar /> -->
    </div>
    <div id="bottomToolBarId"
         class="bottomToolBar">
      <bottom-tool-bar ref="bottomToolBarRef" />
    </div>
  </div>
</template>

<script>
import G6 from '@antv/g6'
import { initBehavors } from '../../behavior'
import eventBus from '@/utils/bus'
import { getViewCenter } from '../../util'

export default {
  components: {
    Toolbar: () => import('../Toolbar'),
    BottomToolBar: () => import('../Toolbar/BottomToolBar'),
    NodeEditDialog: () => import('../Dialog/NodeEditDialog'),
    EdgeEditDialog: () => import('../Dialog/EdgeEditDialog'),
    MergeNodeDialog: () => import('../Dialog/MergeNodeDialog')
  },
  props: {
    // 如果内置的getCavansSize不能拿到真实的图表大小，可以使用这个自定义的方法,主要用于外围尺寸发生改变时同步调整画布的大小
    getCustomCavansSize: {
      type: Function,
      default: null
    },
    data: {
      type: Object,
      default: () => {}
    },
    dataParam: {
      type: Object,
      default: () => {}
    },
    graphId: {
      // 需要设置不同的id，不然在多个拓扑图切换的时候有时候会显示不出来，多次切换不用的拓扑图之后，生成的实例dom没有真实销毁掉
      type: String,
      default: 'graph-container'
    }
  },
  data () {
    return {
      graph: null,
      loading: true,
      topoId: this.$route.query.id,
      editor: {},
      command: null,
      editMode: false,
      refreshComponentKey: new Date().getTime(),
      showBottomToolBar: false
    }
  },
  created () {
    initBehavors()
    window.addEventListener('resize', this.changeGraphSize)
    this.initConfig()
  },
  mounted () {
    this.$nextTick(() => {
      // 使用setTimeout主要是让页面完全展示，不然可能graph显示的区域不能完全填充graph-container
      setTimeout(() => {
        this.init()
        this.initEvent() // 不放created的原因是拓扑图编辑和查看页面来回切换的时候，eventBus注册的事件有相互影响，所以这里延时注册
      }, 500)
    })
  },
  computed: {},
  watch: {
    // 监听导航侧边栏的收缩同步调整拓扑图的大小
  },
  beforeDestroy () {
    this.clearEvent()
    window.removeEventListener('resize', this.changeGraphSize)
  },

  methods: {
    initConfig () {
      const { editor, command, editMode } = this.$parent
      this.editor = editor
      this.command = command
      this.editMode = editMode
    },
    showToolBar () {
      this.showBottomToolBar = true
    },
    hideToolBar () {
      this.showBottomToolBar = false
    },
    // 清空事件
    clearEvent () {
      eventBus.$off('changeTopoEditorSize')
      eventBus.$off('saveNodeCoordinate')
      eventBus.$off('refreshPageDialog')
      eventBus.$off('updateItem')
      eventBus.$off('addItem')
    },
    // 初始化事件
    initEvent () {
      eventBus.$on('changeTopoEditorSize', () => {
        this.changeGraphSize()
      })
      eventBus.$on('saveNodeCoordinate', item => {
        setTimeout(() => {
          this.saveNodeCoordinate(item)
        }, 100)
      })
      eventBus.$on('refreshPageDialog', () => {
        this.refreshComponentKey = new Date().getTime()
      })
      eventBus.$on('updateItem', item => {
        this.command.executeCommand('update', [item])
      })
      eventBus.$on('addItem', item => {
        this.command.executeCommand('add', [item])
      })
    },
    // 刷新编辑器视图
    refresh (newData) {
      if (this.graph) {
        this.setView(newData)
      }
    },
    fillTopoNode (item) {
      let model = item.getModel()
      let extraData = model.extraData
      const { x, y } = model
      let topoNode = {}
      topoNode.id = extraData.nodeId
      topoNode.coordinateX = x
      topoNode.coordinateY = y
      return topoNode
    },
    // 获取编辑器具体可视化尺寸
    getCavansSize () {
      // 注意一定要使用this.$parent.$el，表示当前组件的父组件的dom对象
      const wrapper = this.$parent.$el.querySelector('.editor-wrapper')
      const itempannel = this.$parent.$el.querySelector('.itempannel')
      const legendpanel = this.$parent.$el.querySelector('.legendpanel')
      let width = wrapper.offsetWidth
      if (itempannel) {
        width = wrapper.offsetWidth - (itempannel.offsetWidth + 30)
      } else if (legendpanel) {
        width = wrapper.offsetWidth - legendpanel.offsetWidth
      }
      return {
        width: width,
        height: wrapper.offsetHeight
      }
    },
    // 改变画布尺寸
    changeGraphSize () {
      if (this.getCustomCavansSize) {
        this.containerSize = this.getCustomCavansSize()
      } else {
        this.containerSize = this.getCavansSize()
      }
      // console.log('拓扑图改变尺寸了', this.containerSize)
      const { nodes, edges } = this.graph.save()
      this.graph.changeSize(this.containerSize.width, this.containerSize.height)
      this.graph.clear()
      this.setView({ nodes, edges })
    },
    // 初始化默认视图状态,主要用于新建拓扑图后位置信息没有的时候，需要初始化节点的位置信息
    initDefaultView (data) {
      if (!this.graph) {
        return
      }
      this.graph.get('layout')
      // console.log('layout:', layout)
      let nodes = data.nodes
      let centerXY = getViewCenter(this.graph)
      if (nodes && nodes.length > 0) {
        let node = nodes[0]
        // console.log('node.extraData.emptyXY', node.extraData.emptyXY)
        if (node.extraData.emptyXY) {
          // 需要初始化配置
          // console.log('初始化默认布局')
          this.graph.updateLayout({
            type: 'dagre',
            rankdir: this.dataParam.obj.nodeDirection,
            nodesep: 50, // 节点间距
            ranksep: 100, // 层间距
            controlPoints: false
          })
          this.graph.get('layout')
          // console.log('layout:', layout)
          this.$nextTick(() => {
            this.graph.zoomTo(0.5, centerXY)
            this.graph.fitView(20)
            this.destroyLayout()
          })
        } else {
          // console.log('节点已经存在坐标信息')
          this.graph.get('layout')
          // console.log('layout:', layout)
          this.$nextTick(() => {
            this.graph.fitView(20)
            if (nodes.length < 3) {
              // 当节点数量比较少时，正常比例显示
              this.graph.zoomTo(1, centerXY)
            }
          })
        }
      }
    },
    destroyLayout () {
      try {
        this.graph.get('layout')
        // console.log('layout:', layout)
        this.graph.destroyLayout()
        // console.log('销毁默认布局成功')
      } catch (error) {
        // console.error('销毁默认布局失败')
        // 使用destroyLayout可能无法销毁布局，这个应该是G6的bug，这里使用临时方案，更新成一个空的布局，名称不是内置布局名称即可
        this.graph.updateLayout({
          type: 'emptyLayout'
        })
      } finally {
        this.graph.get('layout')
        // console.log('finally layout.type:', layout.type)
      }
    },
    init () {
      const { editor, command, editMode } = this.$parent
      this.containerSize = this.getCavansSize()

      // 公共的mode选项
      let publicModeOption = {
        mulitSelect: [
          {
            type: 'click-select', // 单击多选
            trigger: 'ctrl'
          },
          {
            type: 'brush-select', // 框选多选
            selectedState: 'selected',
            includeEdges: false,
            trigger: 'shift'
          },
          {
            type: 'drag-node', // 内置的拖拽行为
            enableDelegate: true,
            shouldBegin: e => {
              // 是否允许当前被操作的节点被拖动
              let item = e.item
              if (item) {
                if (!item.hasState('selected')) {
                  this.$warnNotify(
                    '在多选模式下，当前节点需要选中之后才能被拖动！'
                  )
                  return false
                }
              }
              return true
            }
          },
          'zoom-canvas',
          'drag-canvas'
        ]
      }
      if (this.dataParam.obj) {
        let tooltip = this.dataParam.obj.showTooltip ? 'add-tooltip' : ''
        let g6Modes = {
          // 支持的 behavior
          default: [
            'drag-canvas',
            'zoom-canvas',
            'hover-node',
            'select-node',
            'hover-edge',
            'keyboard',
            'customer-events',
            'add-contextmenu',
            tooltip
          ],
          // 多选模式
          ...publicModeOption,
          addEdge: ['add-edge'], // 当前添加连线采用左侧菜单添加连线的方式，这个自定义添加连线暂时不用
          moveNode: ['drag-item'] // 自定义的拖拽行为
        }
        if (editMode === false) {
          // 非编辑模式
          // console.log(this.dataParam.obj, 'this.dataParam.obj')

          g6Modes = {
            // 支持的 behavior
            default: ['select-node', 'hover-edge-view', 'add-contextmenu-view', tooltip],
            ...publicModeOption,
            moveNode: ['drag-item'] // 自定义的拖拽行为
          }
        }
        this.graph = new G6.Graph({
          container: this.graphId,
          height: this.containerSize.height,
          width: this.containerSize.width,
          layout: {
            type: 'dagre',
            rankdir: this.dataParam.obj.nodeDirection,
            nodesep: 50, // 节点间距
            ranksep: 100, // 层间距
            controlPoints: false
          },
          defaultEdge: {
            shape: 'quadratic',
            style: {
              lineAppendWidth: 10
            }
          },
          renderer: 'svg',
          fitView: true,
          minZoom: 0.01,
          maxZoom: 1.2,
          fitCenter: true,
          modes: {
            ...g6Modes
          }
        })
        editor.emit('afterAddPage', { graph: this.graph, command })
        this.readData()
      }
      this.graph.on('node:click', ev => {
        // console.log(ev.item._cfg.model)
        // const node = ev.item
        let label = ev.item._cfg.model.label
        let value = ''
        let pos = { x: ev.clientX, y: ev.clientY }
        let data = ev.item._cfg.model.srcdata
        // console.log({ label, value, pos, data }, '传递出去的数据')
        this.$emit('rightmenuevent', { label, value, pos, data })
      })
      // this.graph.on('node:mouseenter', ev => {
      //   console.log(ev, 'mouseenter')
      //   let graphContainerDom = this.$el.querySelector('.graph-container')
      //   console.log(graphContainerDom)
      //   console.log(this.$refs.G6Tooltip)
      // })

      // 鼠标移出node的事件
      this.graph.on('node:mouseleave', ev => {
        // node tooltip目前在右键节点的时候不能及时消失，这里做下特殊处理
        let graphContainerDom = this.$el.querySelector('.graph-container')
        const tooltipDoms = graphContainerDom.querySelectorAll(
          '.g6-node-tooltip'
        )
        let size = tooltipDoms.length
        tooltipDoms.forEach((item, index) => {
          if (index !== size - 1) {
            graphContainerDom.removeChild(item)
          } else {
            item.style.visibility = 'hidden'
          }
        })
      })
      let selectedItems = null
      this.graph.on('node:dragend', ev => {
        let curNode = ev.item
        if (curNode && curNode.hasState('selected')) {
          let currentMode = this.graph.getCurrentMode()
          if (currentMode && currentMode === 'mulitSelect') {
            if (selectedItems && selectedItems.nodes.length > 0) {
              selectedItems.nodes.forEach(item => {
                // 获取拖拽后的最新的节点信息，item对应的node坐标不是拖拽后的坐标
                setTimeout(() => {
                  let newNode = this.graph.findById(item.get('id'))
                  // console.log('newNode', newNode)
                  this.saveNodeCoordinate(newNode)
                }, 100)
              })
              this.selectedItems = {}
            }
          }
        }
      })

      this.graph.on('nodeselectchange', ev => {
        selectedItems = ev.selectedItems
        if (selectedItems && selectedItems.nodes.length > 0) {
          selectedItems.nodes.forEach(item => {
            eventBus.$emit('nodeselectchange', { target: item, select: true })
          })
        }
      })
    },
    readData () {
      const data = this.data
      if (data) {
        this.setView(data)
      }
    },
    setView (data) {
      const cnodes = []
      const cnodeIds = new Set()
      const cEdges = []
      let nodes = []
      // 判断是应用拓扑还是实例拓扑
      let requestParam = null
      if (
        this.dataParam &&
        this.dataParam.json &&
        this.dataParam.json.ds &&
        this.dataParam.json.ds.requestParam
      ) {
        requestParam = this.dataParam.json.ds.requestParam
      }
      if (requestParam) {
        try {
          requestParam = JSON.parse(requestParam)
        } catch (error) {
          // console.log(error)
        }
      }
      let isInstance = false
      if (requestParam != null && requestParam instanceof Object) {
        isInstance = requestParam.type === 'instance'
      }
      if (this.dataParam && this.dataParam.obj && this.dataParam.obj.scaleTo) {
        this.graph.addBehaviors(['drag-canvas'], 'default')
        // 显示缩放和固定按钮
        this.$refs.bottomToolBarRef.showBar = true
        this.$refs.bottomToolBarRef.graph = this.graph
      }

      if (data.nodes) {
        data.nodes.forEach(e => {
          if (e.comboId === 'B') {
            nodes.push(e)
          } else {
            cnodes.push(e)
            cnodeIds.add(e.id)
          }
        })
      }
      let edges = []
      if (data.edges) {
        data.edges.forEach(e => {
          if (typeof e.target !== 'string') {
            e.target = e.target.getModel().id
            e.source = e.source.getModel().id
          }
          if (cnodeIds.has(e.target) || cnodeIds.has(e.source)) {
            e.topoType = isInstance ? 'instance' : 'app'
            cEdges.push(e)
          } else {
            edges.push(e)
          }
        })
      }
      // 有两种情况，应用和实例共存。 只有实例。
      let viewData = {
        nodes: nodes.length ? nodes : cnodes,
        edges: nodes.length ? edges : cEdges
      }
      this.graph.read(viewData)
      this.initDefaultView(viewData)
      const setBottomEnd = () => {
        let maxY = 0
        let minX = 0
        this.graph.getNodes().forEach(e => {
          const node = e.getModel()
          minX = node.x < minX ? node.x : minX
          maxY = node.y > maxY ? node.y : maxY
        })
        cnodes.forEach((e, index) => {
          e.y = maxY + 260
          e.x = minX + 280 * index + 124
          this.graph.addItem('node', e)
        })
        cEdges.forEach(e => {
          this.graph.addItem('edge', e)
        })
      }
      if (nodes.length && cnodes.length) {
        setBottomEnd()
      }
      // let centerXY = getViewCenter(this.graph)
      // this.$nextTick(() => {
      //   this.graph.zoomTo(0.5, centerXY)
      //   this.graph.fitView(20)
      // })
    }
  }
}
</script>

<style  lang="scss"  scoped>
.graph-page {
  width: 100%;
  position: relative;
  overflow: hidden;
  .topToolBar {
    position: absolute;
    top: 5px;
    left: 0px;
  }
  .bottomToolBar {
    display: flex;
    justify-content: center;
    position: absolute;
    bottom: 10px;
    right: 45%;
    width: 250px;
    height: 42px;
  }
}
.graph-container {
  width: 100%;
  height: 100%;
}
</style>
<style  lang="scss" >
/*.custom-tooltip {*/
  /*display: flex;*/
  /*flex-direction: column;*/
  /*padding: 0px 15px 10px 15px;*/
  /*border: 1px solid #ccc;*/
  /*border-radius: 4px;*/
  /*background: #ffffff;*/
  /*border-top: 6px solid #38c082;*/
  /*min-width: 100px;*/
  /*color: #333333;*/
  /*.splitLine {*/
    /*height: 1px;*/
    /*width: 100%;*/
    /*display: block;*/
    /*background: #e5e5e5;*/
    /*margin: 10px 0px 0px 0px;*/
  /*}*/
  /*.item {*/
    /*margin-top: 10px;*/
  /*}*/
/*}*/
</style>

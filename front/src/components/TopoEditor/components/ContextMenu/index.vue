<template>
  <div v-show="visible" class="graphContextMenu" :style="wrapperStyle">
    <el-tooltip
      v-for="item in list"
      :key="item.event"
      class="item"
      effect="dark"
      :content="item.toolTip"
      placement="right"
    >
      <div class="graphContextMenu-item" @click="handleEvent(item.event)">
        <d2-icon-svg class-name="topoContextMenuSvg" :name="item.svgName" /><span class="barName">{{ item.toolTip }}</span>
      </div>
    </el-tooltip>
  </div>
</template>
<script>
import eventBus from '@/utils/bus'
// import { formatTopoDataToG6 } from '@/components/TopoEditor/util'
// import { getItem, delNode, delEdge, delSubtopoNode, delSubtopoNodeWithAllNode } from '@/api/containerTopo'
const edgeList = [
  {
    toolTip: '编辑连线',
    event: 'editEdge',
    svgName: 'topo_edit'
  }, {
    toolTip: '删除连线',
    event: 'deleteEdge',
    svgName: 'topo_delete'
  }
]
const nodeList = [
  {
    toolTip: '编辑节点',
    event: 'editNode',
    svgName: 'topo_edit'
  }, {
    toolTip: '添加连线',
    event: 'addEdge',
    svgName: 'topo_add'
  }, {
    toolTip: '删除节点',
    event: 'deleteNode',
    svgName: 'topo_delete'
  }
]
const subtopoNodeList = [
  {
    toolTip: '编辑子拓扑',
    event: 'editSubtopoNode',
    svgName: 'topo_edit'
  }, {
    toolTip: '删除子拓扑图元',
    event: 'deleteSubtopoNodeIcon',
    svgName: 'topo_delete'
  }, {
    toolTip: '删除子拓扑实例',
    event: 'deleteSubtopoNodeInstance',
    svgName: 'topo_delete'
  }
]

export default {
  props: {
    graph: {
      type: Object,
      default: () => {}
    },
    type: {
      type: String,
      default: ''
    },
    graphItem: {
      type: Object,
      default: null
    }
  },
  data () {
    return {
      visible: false,
      list: [],
      wrapperStyle: {
        left: 0,
        top: 0
      },
      curNodeModel: null,
      curEdgeModel: null
    }
  },
  created () {
    if (this.type === 'node') {
      // 右键对象是节点
      this.list = nodeList
      this.curNodeModel = this.graphItem.get('model')
      if (this.curNodeModel && this.curNodeModel.extraData) {
        let extraData = this.curNodeModel.extraData
        let subTopoId = extraData.subTopoId
        if (subTopoId && subTopoId !== '') {
          this.list = subtopoNodeList
        }
      }
    } else if (this.type === 'edge') {
      // 右键对象是连线
      this.list = edgeList
      this.curEdgeModel = this.graphItem.get('model')
    }
  },
  methods: {
    handleEvent (event) {
      if (event === 'deleteNode') {
        this.confirmDeleteNode()
      } else if (event === 'deleteSubtopoNodeIcon') {
        this.confirmDeleteSubtopoNode()
      } else if (event === 'deleteSubtopoNodeInstance') {
        this.confirmDeleteSubtopoNodeWithAllNode()
      } else if (event === 'deleteEdge') {
        this.confirmDeleteEdge()
      } else if (event === 'editNode') {
        eventBus.$emit('showNodeEditDialog', this.graphItem, this)
      } else if (event === 'editEdge') {
        eventBus.$emit('showEdgeEditDialog', this.graphItem, this)
      } else if (event === 'addEdge') {
        eventBus.$emit('showEdgeEditDialog', this.graphItem, this)
      }
    },
    // 确认删除节点
    confirmDeleteNode () {
      this.$warnConfirm('确认删除当前节点？', this.deleteNode)
    },
    // 确认删除子拓扑图元
    confirmDeleteSubtopoNode () {
      this.$warnConfirm('确认删除当前子拓扑图元？', this.deleteSubtopoNode)
    },
    // 确认删除子拓扑所有实例
    confirmDeleteSubtopoNodeWithAllNode () {
      this.$warnConfirm('确认删除当前子拓扑节点以及其所有实例？', this.deleteSubtopoNodeWithAllNode)
    },
    // 删除节点
    // async deleteNode () {
    //   delNode(this.curNodeModel.extraData.topoId, this.curNodeModel.extraData.nodeId).then((data) => {
    //     this.$successNotify('删除节点成功！')
    //     this.removeGraphItem()
    //   }).catch((err) => {
    //     this.$errorNotify('删除节点失败！')
    //   })
    // },
    // 删除子拓扑节点图元
    // async deleteSubtopoNode () {
    //   delSubtopoNode(this.curNodeModel.extraData.topoId, this.curNodeModel.extraData.nodeId).then(data => {
    //     this.$successNotify(this.$t('action.deleteSuccess'))
    //     this.removeGraphItem()
    //   }).catch((err) => {
    //     this.$errorNotify('删除子拓扑节点图元失败！')
    //   })
    // },
    // 删除子拓扑节点级联删除节点
    // async deleteSubtopoNodeWithAllNode () {
    //   delSubtopoNodeWithAllNode(this.curNodeModel.extraData.topoId, this.curNodeModel.extraData.nodeId).then(data => {
    //     this.$successNotify(this.$t('action.deleteSuccess'))
    //     this.removeGraphItem()
    //   }).catch((err) => {
    //     this.$errorNotify('删除子拓扑节点以及实例失败！')
    //   })
    // },
    // 确认删除连线
    confirmDeleteEdge () {
      this.$warnConfirm('确认删除当前连线？', this.deleteEdge)
    },
    // 删除连线
    // async deleteEdge () {
    //   delEdge(this.curEdgeModel.extraData.topoId, this.curEdgeModel.extraData.edgeId).then(data => {
    //     this.$successNotify('删除连线成功！')
    //     this.removeGraphItem()
    //   }).catch((err) => {
    //     this.$errorNotify('删除连线失败！')
    //   })
    // },
    removeGraphItem () {
      this.graph.removeItem(this.graphItem, false)
      this.hide()
    },
    // async refreshGraph() {
    //   let topodata = await getItem(this.topoId)
    //   console.log('重新加载拓扑数据', topodata)
    //   let g6TopoData = formatTopoDataToG6(topodata)
    //   this.graph.changeData(g6TopoData)
    //   this.graph.paint()
    //   this.graph.setAutoPaint(true)
    // },
    updatePosition (x, y) {
      this.wrapperStyle.left = x + 'px'
      this.wrapperStyle.top = y + 'px'
    },
    show (x, y) {
      if (!document.body.contains(this.$el)) {
        document.querySelector('.graph-page').appendChild(this.$el)
      }
      this.visible = true
      this.updatePosition(x, y)
    },
    hide () {
      this.visible = false
    }

  }
}
</script>
<style lang="scss" scoped>
  $baseColor:#4b6eef;
  .graphContextMenu{
    z-index: 99;
    position: absolute;
    background: #fff;
    border: 1px solid #4b6eef;
    min-width: 110px;
    transform: translateY(-50%);
    border-radius: 4px;
    &-item{
      height:30px;
      // text-align:center;
      display:flex;
      align-items:center;
      color:$baseColor;
      cursor:pointer;
      & + .graphContextMenu-item{
        // border-top:1px solid  $baseColor;
      }
      &:hover{
        background:$baseColor;
        color:#fff;
      }
      .barName{
        margin-right: 10px;
      }
    }
    .topoContextMenuSvg{
      font-size: 1.3rem;
      margin:0px 6px;
    }
  }
</style>

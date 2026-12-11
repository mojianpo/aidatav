<template>
  <div class="toolbar">
    <el-tooltip content="撤销"
                placement="top">
      <span v-if="editMode"
            class="command"
            :class="undoList.length>0?'':'disable'"
            @click="handleUndo">
        <d2-icon-svg class-name="toolSvg"
                     name="topo_shangyibu" />
      </span>
    </el-tooltip>
    <el-tooltip content="重做"
                placement="top">
      <span v-if="editMode"
            class="command"
            :class="redoList.length>0?'':'disable'"
            @click="handleRedo">
        <d2-icon-svg class-name="toolSvg"
                     name="topo_xiayibu" />
      </span>
    </el-tooltip>
    <!-- <span class="command" title="删除" :class="selectedItem?'':'disable'" @click="handleDelete">
      <d2-icon-svg class-name="toolSvg" name="topo_shanchu" />
    </span> -->
    <el-tooltip content="多选模式(支持ctrl+左键选择以及shift框选)"
                placement="top">
      <span class="command"
            :class="multiSelect?'':'disable'"
            @click="handleMuiltSelect">
        <d2-icon-svg class-name="toolSvg"
                     name="topo_xuanze" />
      </span>
    </el-tooltip>
    <el-tooltip content="取消多选模式"
                placement="top">
      <span class="command"
            :class="cancelMultiSelect?'':'disable'"
            @click="handleCancelMultiSelect">
        <d2-icon-svg class-name="toolSvg"
                     name="topo_xuanzequxiao" />
      </span>
    </el-tooltip>
    <el-tooltip content="合并成子拓扑"
                placement="top">
      <span v-if="editMode"
            class="command"
            :class="addGroup?'':'disable'"
            @click="handleMergeNode">
        <d2-icon-svg class-name="toolSvg"
                     name="topo_guanlian" />
      </span>
    </el-tooltip>
    <!-- <i class="command iconfont icon-undo" title="撤销" :class="undoList.length>0?'':'disable'" @click="handleUndo" />
    <i class="command iconfont icon-redo" title="重做" :class="redoList.length>0?'':'disable'" @click="handleRedo" /> -->
    <!-- <span class="separator" /> -->
    <!-- <i data-command="delete" class="command iconfont icon-delete-o" title="删除" :class="selectedItem?'':'disable'" @click="handleDelete" /> -->
    <!-- <span class="separator" /> -->
    <!-- <i
      data-command="multiSelect"
      class="command iconfont icon-select"
      :class="multiSelect?'':'disable'"
      title="多选(支持ctrl+左键选择)"
      @click="handleMuiltSelect"
    /> -->
    <!-- <i
      data-command="cancelMultiSelect"
      class="command iconfont icon-select"
      :class="cancelMultiSelect?'':'disable'"
      title="取消多选"
      @click="handleCancelMultiSelect"
    /> -->
    <!-- <i data-command="addGroup" class="command iconfont icon-group" title="合并成子拓扑" :class="addGroup?'':'disable'" @click="handleMergeNode" /> -->
    <div>
      <!-- <el-button type="primary" @click="consoleData">控制台输出数据</el-button> -->
    </div>
  </div>
</template>

<script>
import eventBus from '@/utils/bus'
import { Util } from '@antv/g6'
import { uniqueId } from 'lodash'
import { getBox } from '../../util'
export default {
  components: {},
  data () {
    return {
      page: {},
      graph: {},
      editMode: false,
      redoList: [],
      undoList: [],
      editor: null,
      command: null,
      selectedItem: null,
      multiSelect: true,
      cancelMultiSelect: false,
      addGroup: false
    }
  },
  watch: {
    selectedItem (val) {
      if (val && val.length > 1) {
        this.addGroup = true
      } else {
        this.addGroup = false
      }
    }
  },
  created () {
    this.init()
    this.bindEvent()
  },
  methods: {
    init () {
      const { editor, command, editMode } = this.$parent
      this.editor = editor
      this.command = command
      this.editMode = editMode
    },
    bindEvent () {
      let self = this
      eventBus.$on('afterAddPage', (page) => {
        self.page = page
        self.graph = self.page.graph
      })
      eventBus.$on('add', (data) => {
        this.redoList = data.redoList
        this.undoList = data.undoList
      })
      eventBus.$on('update', (data) => {
        this.redoList = data.redoList
        this.undoList = data.undoList
      })
      eventBus.$on('delete', (data) => {
        this.redoList = data.redoList
        this.undoList = data.undoList
      })
      eventBus.$on('nodeselectchange', () => {
        // console.log('nodeselectchange')
        if (this.graph && this.graph.findAllByState) {
          this.selectedItem = this.graph.findAllByState('node', 'selected')
        }
      })
      eventBus.$on('deleteItem', () => {
        this.handleDelete()
      })
      eventBus.$on('muliteSelectEnd', () => {
        this.multiSelect = false
        this.selectedItem = this.graph.findAllByState('node', 'selected')
      })
    },
    handleUndo () {
      if (this.undoList.length > 0) this.command.undo()
    },
    handleRedo () {
      if (this.redoList.length > 0) this.command.redo()
    },
    handleDelete () {
      // console.log('this.selectedItem', this.selectedItem)
      if (this.selectedItem.length > 0) {
        this.command.executeCommand('delete', this.selectedItem)
        this.selectedItem = null
      }
    },
    getFormatPadding () {
      return Util.formatPadding(this.graph.get('fitViewPadding'))
    },
    getViewCenter () {
      const padding = this.getFormatPadding()
      const graph = this.graph
      const width = this.graph.get('width')
      const height = graph.get('height')
      return {
        x: (width - padding[2] - padding[3]) / 2 + padding[3],
        y: (height - padding[0] - padding[2]) / 2 + padding[0]
      }
    },
    handleZoomIn () {
      const currentZoom = this.graph.getZoom()
      this.graph.zoomTo(currentZoom + 0.5, this.getViewCenter())
    },
    handleZoomOut () {
      const currentZoom = this.graph.getZoom()
      this.graph.zoomTo(currentZoom - 0.5, this.getViewCenter())
    },
    handleToBack () {
      if (this.selectedItem && this.selectedItem.length > 0) {
        this.selectedItem.forEach((item) => {
          item.toBack()
          this.graph.paint()
        })
      }
    },
    handleToFront () {
      if (this.selectedItem && this.selectedItem.length > 0) {
        this.selectedItem.forEach((item) => {
          if (item.getType() === 'edge') {
            // const nodeGroup = this.graph.get("nodeGroup");
            // const edgeGroup = item.get("group");
            // nodeGroup.toFront();
            // edgeGroup.toFront()
          } else {
            item.toFront()
          }

          this.graph.paint()
        })
      }
    },
    handleAutoZoom () {
      this.graph.fitView(20)
    },
    handleResetZoom () {
      this.graph.zoomTo(1, this.getViewCenter())
    },
    handleMuiltSelect () {
      this.multiSelect = false
      this.cancelMultiSelect = true
      this.graph.setMode('mulitSelect')
    },
    // 取消多选
    handleCancelMultiSelect () {
      this.multiSelect = true
      this.cancelMultiSelect = false
      this.graph.setMode('default')
      const canvas = document.getElementById('graph-container').children[0]
      canvas.style.cursor = 'default'
      this.graph.paint()
      if (this.selectedItem && this.selectedItem.length > 0) {
        this.selectedItem.forEach((item) => {
          this.graph.setItemState(item, 'selected', false)
        })
      }
      this.selectedItem = this.graph.findAllByState('node', 'selected')
    },
    // 合并节点（合并成子拓扑）
    handleMergeNode () {
      if (!this.selectedItem || this.multiSelect) {
        return
      }
      if (this.selectedItem && this.selectedItem.length < 2) {
        return
      }

      let position = this.getMergeNodePosition(this.selectedItem)
      eventBus.$emit('showMergeNodeDialog', {
        selectedItem: this.selectedItem,
        position: position
      })
    },
    getMergeNodePosition (items) {
      let fristItem = null
      let position = {}
      if (items && items.length > 0) {
        fristItem = items[0]
      }
      if (fristItem != null) {
        const box = fristItem.getBBox()
        position.x = box.x
        position.y = box.y
      }
      return position
    },
    handleAddGroup () {
      // TODO 这部分等阿里更新Group之后添加
      // const model = {
      //   id: 'group' + uniqueId(),
      //   title: '新建分组'
      // }
      // this.command.executeCommand('add', 'group', model)
      // this.selectedItem.forEach((item) => {
      //   // console.log(item)
      // })
      // this.getPosition(this.selectedItem)
    },

    getPosition (items) {
      const boxList = []
      items.forEach((item) => {
        const box = item.getBBox()
        boxList.push(getBox(box.x, box.y, box.width, box.height))
      })
      let minX1, minY1, MaxX2, MaxY2
      boxList.forEach((box) => {
        if (typeof minX1 === 'undefined') {
          minX1 = box.x1
        }
        if (typeof minY1 === 'undefined') {
          minY1 = box.y1
        }
        if (typeof MaxX2 === 'undefined') {
          MaxX2 = box.x2
        }
        if (typeof MaxY2 === 'undefined') {
          MaxY2 = box.y2
        }
        if (minX1 > box.x1) {
          minX1 = box.x1
        }
        if (minY1 > box.y1) {
          minY1 = box.y1
        }
        if (MaxX2 < box.x2) {
          MaxX2 = box.x2
        }
        if (MaxY2 < box.y2) {
          MaxY2 = box.y2
        }
      })
      const width = MaxX2 - minX1
      const height = MaxY2 - minY1
      const x = minX1 + width / 2
      const y = minY1 + height / 2
      const id = 'team' + uniqueId()
      const model = {
        id: id,
        width,
        height,
        x,
        y,
        shape: 'teamNode'
      }
      this.command.executeCommand('add', model)
      const item = this.graph.findById(id)
      item.get('group').toBack()
      const edgeGroup = this.graph.get('edgeGroup')
      edgeGroup.toFront()
      this.graph.paint()
    },

    consoleData () {
      this.graph.save()
      // 默认的edges里面target和source对象不是字符串，需要转换一下，这个跟G6版本有关系，在3.0版本会自动化成字符串

      // if (json.edges) {
      //   json.edges.forEach(edge => {
      //     if (edge.source) {
      //     }
      //     if (edge.target) {
      //     }
      //   })
      // }
    }
  }
}
</script>

<style lang="scss" scoped >
@import 'font_598462_3xve1872wizzolxr.css';
.toolbar {
  box-sizing: border-box;
  padding: 8px 0px;
  /* border-bottom: 1px solid #e9e9e9; */
  height: 42px;
  z-index: 3;
  /* box-shadow: 0px 8px 12px 0px rgba(0, 52, 107, 0.04); */
  display: flex;
  align-items: center;
  background: #ffffffa6;
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
  border-bottom-right-radius: 5px;
  border-bottom-left-radius: 5px;
}
.toolSvg {
  width: 1.5em;
  height: 1.5em;
}
.toolbar .command:nth-of-type(1) {
  margin-left: 0px;
}
.toolbar .command {
  box-sizing: border-box;
  width: 27px;
  height: 27px;
  margin: 0px 6px;
  border-radius: 2px;
  padding-left: 4px;
  display: flex;
  align-items: center;
  border: 1px solid rgba(2, 2, 2, 0);
}
.toolbar .command:hover {
  cursor: pointer;
  border: 1px solid #e9e9e9;
}
.toolbar .disable {
  color: rgba(0, 0, 0, 0.17);
}
.toolbar .separator {
  margin: 4px;
  border-left: 1px solid #e9e9e9;
}
</style>

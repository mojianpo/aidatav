<template>
  <div v-show="showBar"
       class="toolbar">
    <div class="item"
         title="实际尺寸"
         @click="handleResetZoom">
      <i data-command="resetZoom"
         class="command iconfont icon-actual-size-o" />
    </div>
    <div class="centerItem">
      <div class="left"
           title="放大"
           @click="handleZoomIn">
        <i data-command="zoomIn"
           class="command iconfont icon-zoom-in-o" />
      </div>
      <div class="right"
           title="缩小"
           @click="handleZoomOut">
        <i data-command="zoomOut"
           class="command iconfont icon-zoom-out-o" />
      </div>
    </div>
    <div class="item"
         title="适应画布"
         @click="handleAutoZoom">
      <i data-command="autoZoom"
         class="command iconfont icon-fit" />
    </div>
  </div>
</template>

<script>
import { Util } from '@antv/g6'
export default {
  components: {},
  data () {
    return {
      page: {},
      graph: {},
      redoList: [],
      undoList: [],
      editor: null,
      command: null,
      selectedItem: null,
      multiSelect: true,
      cancelMultiSelect: false,
      addGroup: false,
      showBar: false
    }
  },
  watch: {},
  created () {
    this.init()
  },
  methods: {
    init () {
      const { editor, command, graph } = this.$parent
      this.editor = editor
      this.command = command
      this.graph = graph
    },
    getFormatPadding () {
      return Util.formatPadding(this.graph.get('fitViewPadding'))
    },
    getViewCenter () {
      const padding = this.getFormatPadding()
      const width = this.graph.get('width')
      const height = this.graph.get('height')
      return {
        x: (width - padding[2] - padding[3]) / 2 + padding[3],
        y: (height - padding[0] - padding[2]) / 2 + padding[0]
      }
    },
    handleZoomIn () {
      const currentZoom = this.graph.getZoom()
      this.graph.zoomTo(currentZoom + 0.1, this.getViewCenter())
    },
    handleZoomOut () {
      const currentZoom = this.graph.getZoom()
      this.graph.zoomTo(currentZoom - 0.1, this.getViewCenter())
    },
    handleAutoZoom () {
      this.graph.fitView(20)
    },
    handleResetZoom () {
      this.graph.zoomTo(1, this.getViewCenter())
    }
  }
}
</script>

<style lang="scss" scoped>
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
  .item {
    padding: 10px 20px;
    border-radius: 8px;
    background: #868484;
    cursor: pointer;
  }
  .item:hover {
    background: #4d4d4d;
  }
  .centerItem {
    border-radius: 8px;
    display: flex;
    flex-direction: row;
    margin: 0px 10px;
    cursor: pointer;
    .left {
      display: flex;
      padding: 10px 20px;
      background: #868484;
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }
    .left:hover {
      background: #4d4d4d;
    }
    .right {
      display: flex;
      padding: 10px 20px;
      background: #757575;
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }
    .right:hover {
      background: #4d4d4d;
    }
  }
}
.toolbar .command {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  color: #ffffff;
  width: 16px;
  height: 16px;
}
.toolbar .command:hover {
  cursor: pointer;
  // border: 1px solid #e9e9e9;
}
.toolbar .disable {
  color: rgba(0, 0, 0, 0.25);
}
.toolbar .separator {
  margin: 4px;
  border-left: 1px solid #e9e9e9;
}
.toolSvg {
  color: #ffffff;
  width: 1.5em;
  height: 1.5em;
}
</style>

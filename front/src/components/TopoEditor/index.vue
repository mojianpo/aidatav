<template>
  <div :class="mainClass">
    <div class="editor-wrapper">
      <!-- <div v-if="editMode==true" class="top-container" /> -->
      <div class="bottom-container">
        <!--图元面板-->
        <!-- <item-panel v-if="editMode" /> -->
        <!--图例-->
        <!--        <legend-panel v-if="!editMode" ref="legendPanelRef" />-->
        <!--工具栏-->
        <!-- <toolbar v-if="editMode==true" /> -->
        <!-- <detail-panel /> -->
        <!--缩略图-->
        <!-- <minimap v-show="showMinimap" /> -->
        <!-- <el-tooltip :content="showMinimap?'关闭缩略图':'展开缩略图'" placement="left-start">
          <div class="switchMinimap" @click="switchMinimap()">
            <d2-icon-svg class-name="switchMinimapSvg" :name="switchMinimapSvgName" />
          </div>
        </el-tooltip> -->
        <!--画图区域，需要放在缩略图后面-->
        <page
          ref="editorPage"
          :data="data"
          :dataParam="dataParam"
          :get-custom-cavans-size="getCustomCavansSize"
          :graph-id="graphId"
          @rightmenuevent="rightmenuevent"
        />
      </div>
    </div>
    <flow />
  </div>
</template>

<script>
// import ItemPanel from './components/ItemPanel'
// import DetailPanel from "./components/DetailPanel";
// import Minimap from './components/Minimap'
import Page from './components/Page/page.vue'
import Flow from './components/Flow'
import Editor from './components/Base/Editor'
// import LegendPanel from './components/LegendPanel'
import Command from './command'
export default {
  name: 'TopoEditor',
  components: {
    // ItemPanel,
    // DetailPanel,
    // LegendPanel,
    // Minimap,
    Page,
    Flow
  },
  props: {
    editMode: {
      type: Boolean,
      default: false
    },
    mainClass: {
      type: String,
      default: 'editorMain'
    },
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
      type: String,
      default: 'graph-container'
    }
  },
  data () {
    return {
      editor: {},
      command: null,
      switchMinimapSvgName: 'arrow-right',
      showMinimap: true
    }
  },
  created () {
    this.init()
  },
  destroyed () {
    let dom = this.$el.querySelector('.editor-wrapper')
    // 组件销毁的时候销毁当前编辑器dom，如果不销毁，编辑器组件在不用页面切换时可能显示不出来，或者可以通过设置graphId生成不同的编辑器dom
    // 必须在destroyed中销毁dom对象，如果在beforeDestroyed中销毁dom可能会有异常
    if (dom) {
      dom.remove()
    }
  },
  methods: {
    switchMinimap () {
      if (this.showMinimap) {
        this.showMinimap = false
        this.switchMinimapSvgName = 'arrow-left'
      } else {
        this.showMinimap = true
        this.switchMinimapSvgName = 'arrow-right'
      }
    },
    init () {
      this.editor = new Editor()
      this.command = new Command(this.editor)
    },
    refreshTopo (newData) {
      this.$refs.editorPage.refresh(newData)
    },
    refreshTopoId (id) {
      this.$refs.editorPage.topoId = id
    },
    rightmenuevent ({ label, value, pos, data }) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    // 刷新图例
    refreshLegend (data) {
      if (this.$refs.legendPanelRef) {
        this.$refs.legendPanelRef.refreshData(data)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.editorMain {
  display: flex;
  height: calc(100% - 20px);
}
.editor-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  user-select: none;
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  //background: #ffffff;
  //border-radius: 5px;
}
.top-container {
  background-color: #ffffff;
  height: 42px;
  width: 100%;
}
.bottom-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  .switchMinimap {
    position: absolute;
    bottom: 152px;
    right: 0px;
    z-index: 3;
    color: #a0a0a0;
    cursor: pointer;
    .switchMinimapSvg {
      width: 16px;
      height: 16px;
    }
  }
}
</style>

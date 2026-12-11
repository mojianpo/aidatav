<template>
  <div
    class="editor-pane"
    id="screenWrapper"
    @click="handleClickCanvas"
    @keyup.esc="handleKeyup"
    ref="editorPane"
  >
    <!-- <SketchRule
      :thick="thick"
      :scale="scale"
      :width="editorPaneWidth"
      :height="editorPaneHeight"
      :startX="startX"
      :startY="startY"
      :shadow="0"
      :lines="lines"
      :key="sketchrule"
    ></SketchRule> -->
    <div
      class="editor-pane-inner"
      :style="{
        width: width * scale + 64 * 2 + 'px',
        height: height * scale + 64 * 2 + 'px',
      }"
    >
      <ruler
        :canvasConfig="{
          width: width,
          height: height,
          scale: scale,
          cankaoxian: cankaoxian,
        }"
      />
      <div
        class="editor-main"
        :style="{
          transform: `scale(${scale}) translate(0px, 0px)`,
          width: width + 'px',
          height: height + 'px',
          position: 'absolute',
          top: '30px',
          left: '30px',
          'background-position': 'center, right bottom',
          'background-repeat': 'no-repeat, no-repeat',
          'background-size': 'cover, contain',
          'box-shadow': 'rgb(0 0 0 / 50%) 0 0 30px 0',
          transition: '0.2s all ease-in-out',
          'transform-origin': '0 0',
        }"
      >
        <div
          class="page-preview-wrapper"
          ref="canvas-panel"
          id="canvas-panel"
          :style="getCommonStyle(activePage.commonStyle)"
          @drop="onDrop"
          v-drag-over.prevent
        >
          <!--页面组件列表展示-->
          <edit-shape
            v-for="item in activePage.elements"
            :key="item.uuid"
            :uuid="item.uuid"
            :defaultStyle="item.commonStyle"
            :style="
              getCommonStyle({
                width: item.commonStyle.width,
                height: item.commonStyle.height,
                left: item.commonStyle.left,
                top: item.commonStyle.top,
                position: item.commonStyle.position,
              })
            "
            @handleElementClick="handleElementClick(item.uuid)"
            @resize="handleElementResize"
            @upend="upend"
            :active="item.uuid === activeElementUUID"
          >
            <component
              :style="getCommonStyle({ ...item.commonStyle, top: 0, left: 0 })"
              :is="item.elName"
              :width="item.commonStyle.width"
              :height="item.commonStyle.height"
              class="element-on-edit-pane"
              v-bind="item.propsValue"
            />
          </edit-shape>
          <no-data-view
            v-if="activePage.elements ? activePage.elements.length === 0 : true"
            :show="
              activePage.elements ? activePage.elements.length === 0 : true
            "
            themeId="white"
          ></no-data-view>
          <!-- </dragable> -->
        </div>
        <div class="page-wrapper-mask"></div>
      </div>

      <!-- <div
        class="page-wrapper-menu-operation menu-item-on-edit-panel"
        :style="getMenuOptionsPositionStyle"
        :class="{ active: activeElementUUID }"
      >
        <el-tooltip
          v-for="(item, index) in menuOptions"
          :key="index"
          effect="dark"
          :content="item.title"
          placement="right"
        >
          <div
            class="menu-item menu-item-on-edit-panel"
            @click="handleElementCommand(item.value)"
          >
            <i class="menu-item-on-edit-panel" :class="[item.icon]"></i>
          </div>
        </el-tooltip>
      </div> -->
    </div>
  </div>
</template>

<script>
/* eslint-disable camelcase */
import dragable from 'vuedraggable'
import { camelCase } from 'lodash'
import bus from '@/utils/bus.js'
import { _qk_register_components_object } from '../../../../plugins/index'
import editShape from '../../../../edit-shape'
import editorProjectConfig from '../../DataModel'
import { mapState, mapGetters } from 'vuex'
import NoDataView from '@/components/NoDataView/index.vue'
import {
  panelWidth,
  panelHeight,
} from '@/components/Reportboard/pages/editor/ele-config.js'
// import { SketchRule } from 'vue3-sketch-ruler'
// import 'vue3-sketch-ruler/lib/style.css'
import Ruler from './ruler/index.vue'
// import html2canvas from 'html2canvas'

// todo 测试用
window._qk_register_components_object = _qk_register_components_object
export default {
  props: {
    // canvas画板缩放
    scale: {
      type: Number,
      default: 1,
    },
    cankaoxian: {
      type: Boolean,
      default: true,
    },
  },
  components: {
    // 批量注册qk组件
    ..._qk_register_components_object,
    // 画板组件
    [editShape.name]: editShape,
    NoDataView,
    dragable,
    // SketchRule,
    Ruler,
  },
  data() {
    return {
      width: 1018,
      height: 1439,
      getCommonStyle: editorProjectConfig.getCommonStyle,
      menuOptions: [
        {
          title: '复制',
          icon: 'iconfont iconfuzhi',
          value: 'copy',
        },
        {
          title: '删除',
          icon: 'iconfont iconshanchu',
          value: 'delete',
        },
        {
          title: '字体放大',
          icon: 'iconfont iconzitifangda',
          value: 'fontA+',
        },
        {
          title: '字体缩小',
          icon: 'iconfont iconzitisuoxiao',
          value: 'fontA-',
        },
        {
          title: '字体加粗',
          icon: 'iconfont iconzitijiacu',
          value: 'fontB',
        },
        {
          title: '图层上移',
          icon: 'iconfont iconziyuan1',
          value: 'layerUp',
        },
        {
          title: '图层下移',
          icon: 'iconfont iconxiayiyiceng',
          value: 'layerDown',
        },
        {
          title: '图层置顶',
          icon: 'iconfont iconcontrol-top',
          value: 'layerTop',
        },
        {
          title: '图层置底',
          icon: 'iconfont iconcontrol-bottom',
          value: 'layerBottom',
        },
      ],
      editorPaneWidth: 0,
      activePageElements: [],
      draggedItem: null,
      draggevent: {},
      thick: 20,
      startX: -20,
      startY: -20,
      lines: {
        h: [],
        v: [],
      },
      sketchrule: '',
    }
  },
  watch: {
    scale: {
      handler(val, oldVal) {
        // debugger
        // this.handleScroll()
      },
      deep: false,
      immediate: false,
    },
    'projectData.width': {
      handler(val, oldVal) {
        if (this.projectData.width) {
          this.width = this.projectData.width
        }
      },
      deep: true,
      immediate: true,
    },
    'projectData.height': {
      handler(val, oldVal) {
        if (this.projectData.height) {
          this.height = this.projectData.height
        }
      },
      deep: true,
      immediate: true,
    },
    'activePage.elements': {
      handler(val, oldVal) {
        if (val && val.length === 0) {
          // this.$store.dispatch('addHistoryCache')
        }
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
    ...mapState({
      projectData: (state) => state.editor.projectData,
      activePageUUID: (state) => state.editor.activePageUUID,
      activeElementUUID: (state) => state.editor.activeElementUUID,
    }),
    ...mapGetters([
      'currentPageIndex',
      'activeElementIndex',
      'activeElement',
      'activePage',
    ]),
    getMenuOptionsPositionStyle() {
      let both = (this.editorPaneWidth - this.width * this.scale) / 2
      let right = both < 60 ? 20 : both
      if (right <= 0) {
        right = 20
      }
      return {
        right: right + 'px',
      }
    },
  },
  directives: {
    dragOver: {
      bind(el, binding, vnode) {
        el.addEventListener('dragover', (event) => {
          event.preventDefault() // 防止默认行为以允许放置
        })
      },
    },
  },
  created() {
    bus.$on('itemDragging', (obj) => {
      this.draggedItem = obj.item
      this.draggevent = obj.event
    })
  },
  mounted() {
    this.editorPaneHeight = this.$refs.editorPane.offsetHeight
    this.editorPaneWidth = this.$refs.editorPane.offsetWidth
    this.$emit('loaded')
  },
  methods: {
    handleWheel(e) {
      // if (e.ctrlKey || e.metaKey) {
      //   e.preventDefault()
      //   const nextScale = parseFloat(
      //     Math.max(0.2, this.scales - e.deltaY / 500).toFixed(2)
      //   )
      //   this.scales = nextScale
      // }
      // this.$nextTick(() => {
      //   this.handleScroll()
      // })
    },
    handleScroll() {
      // const screensRect = document
      //   .querySelector('.editor-pane-inner')
      //   .getBoundingClientRect()
      // const canvasRect = document
      //   .querySelector('#canvas-panel')
      //   .getBoundingClientRect()
      // 标尺开始的刻度
      // const startX =
      //   (screensRect.left + this.thick - canvasRect.left - 20) / this.scale
      // const startY =
      //   (screensRect.top + this.thick - canvasRect.top - 20) / this.scale
      // const startX = -20 / this.scale
      // const startY = -20 / this.scale
      // this.startX = startX
      // this.startY = startY
      // console.log('startX', 'startY', startX, startY)
    },
    onDrop(event) {
      // 获取鼠标释放时的坐标
      const mousePosition = {
        x: event.clientX,
        y: event.clientY,
      }

      // console.log(this.draggevent, mousePosition)

      const rect = this.$refs['canvas-panel'].getBoundingClientRect()
      const elementClientX = rect.left + window.pageXOffset
      const elementClientY = rect.top + window.pageYOffset

      this.draggedItem.defaultStyle.left =
        mousePosition.x - elementClientX - panelWidth / 2
      this.draggedItem.defaultStyle.top =
        mousePosition.y - elementClientY - panelHeight / 2
      let props = this.getComponentProps(this.draggedItem.elName)
      if (this.draggedItem.isPanel) {
        props.yibiaoban = this.draggedItem.panelItem
        if (this.draggedItem.panelItem.gridpos) {
          this.draggedItem.defaultStyle.width =
            (this.draggedItem.panelItem.gridpos.w || 1) * 20
          this.draggedItem.defaultStyle.height =
            (this.draggedItem.panelItem.gridpos.h || 1) * 30
        }
      }

      this.$store.dispatch('addElement', {
        ...this.draggedItem,
        needProps: props,
      })
    },
    handlend(evt) {
      if (
        evt.oldIndex === evt.newIndex ||
        evt.to.className !== evt.from.className
      ) {
        //
      }
    },
    handleColChange(e, ee, eee) {
      let props = this.getComponentProps(e.added.element.elName)
      this.$store.dispatch('addElement', {
        ...e.added.element,
        needProps: props,
      })

      // let data = { e: e, type: 'dimention', data: this.scales }
      // this.$emit('handleColChange', data)
    },
    datadragEnd(e) {
      // let data = { e: e, type: 'dimention', data: this.scales }
      // this.$emit('updateCol', data)
    },
    getComponentProps(elName) {
      let elComponentData
      for (let key in _qk_register_components_object) {
        if (key.toLowerCase() === camelCase(elName).toLowerCase()) {
          elComponentData = _qk_register_components_object[key]
          break
        }
      }
      if (!elComponentData) return {}

      let props = {}
      for (let key in elComponentData.props) {
        props[key] = [Object, Array].includes(elComponentData.props[key].type)
          ? elComponentData.props[key].default()
          : elComponentData.props[key].default
      }
      return props
    },
    // /**
    // * 元素被点击
    // * @param uuid
    // */
    handleElementClick(uuid) {
      this.$store.dispatch('setActiveElementUUID', uuid)
    },
    // /**
    // * 移动改变元素大小定位
    // * @param pos 当pos有值表示移动中需要实时同步样式变化，pos为undefind时则表示移动结束，记一次历史纪录
    // * 鼠标移动完成时才记入历史纪录
    // */
    handleElementResize(pos) {
      if (!pos) {
        // this.$store.dispatch('addHistoryCache')
        return
      }
      this.projectData.pages[this.currentPageIndex].elements[
        this.activeElementIndex
      ].commonStyle.left = pos.left
      // 更新元素commonStyle
      this.projectData.pages[this.currentPageIndex].elements[
        this.activeElementIndex
      ].commonStyle = {
        ...pos,
      }
    },
    upend() {
      this.$store.dispatch('addHistoryCache')
    },
    handleClickCanvas(e) {
      if (
        !e.target.classList.contains('element-on-edit-pane') &&
        !e.target.classList.contains('menu-item-on-edit-panel')
      ) {
        this.$store.dispatch('setActiveElementUUID', '')
      }
    },
    // /**
    // * 对元素进行操作命令
    // */
    handleElementCommand(command) {
      this.$store.dispatch('elementCommand', command)
    },
    // /**
    // * 监听键盘事件
    // * @param e
    // */
    handleKeyup(e) {
      // console.log(1111, e)
    },
    // /**
    // * 提供截屏作为项目主图
    // */
    // screenshots () {
    //   const el = document.querySelector('#canvas-panel')
    //   html2canvas(el, {
    //     width: 375,
    //     height: 667,
    //     proxy: '/htmltocanvas/corsproxy' // 设置跨域接口
    //   }).then(canvas => {
    //     let url = canvas.toDataURL('image/jpeg')
    //     this.$store.commit('updateCoverImage', url)
    //   })
    // }
  },
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.editchart-canvas--drag {
  width: 100%;
  height: 100%;
}

.editor-pane {
  position: relative;
  height: 91%;
  width: 100%;
  border: 1px solid #f5f5f5;
  border-width: 0 1px;
  background-image: linear-gradient(
      45deg,
      #f5f5f5 25%,
      transparent 0,
      transparent 75%,
      #f5f5f5 0
    ),
    linear-gradient(
      45deg,
      #f5f5f5 25%,
      transparent 0,
      transparent 75%,
      #f5f5f5 0
    );
  background-position: 0 0, 13px 13px;
  background-size: 26px 26px;
  // display: flex;
  // justify-content: center;
  overflow: auto;
}

.editor-pane-inner {
  // text-align: center;
  // height: 100%;
  // width: 100%;
  overflow: auto;
  padding: 0px;
}

.editor-main {
  display: inline-block;
  border-radius: 3px;
  box-shadow: 0 3px 10px #dcdcdc;
  margin: 20px;
  position: relative;
  background: white;
  transform-origin: center top;
  background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZAgMAAAC5h23wAAAAAXNSR0IB2cksfwAAAAlQTFRF9fX18PDwAAAABQ8/pgAAAAN0Uk5T/yIA41y2EwAAABhJREFUeJxjYIAC0VAQcGCQWgUCDUONBgDH8Fwzu33LswAAAABJRU5ErkJggg==');
}

.page-preview-wrapper {
  height: 100%;
  position: relative;
}

.page-wrapper-mask {
  height: 100%;
  width: 100%;
  z-index: 1000;
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
  outline: rgba(236, 238, 240, 0.77) solid 10000px;
}

.element-on-edit-pane {
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.page-wrapper-menu-operation {
  position: absolute;
  right: 0;
  top: 45px;
  width: 0;
  background: white;
  color: #333;
  text-align: center;
  z-index: 1002;
  border-radius: 4px;
  display: none;
  transition: all 0.28s;
  opacity: 0;

  .menu-item {
    padding: 10px;
    cursor: pointer;

    &.i {
      font-size: 24px;
      line-height: 30px;
    }

    &:hover {
      background: rgba(37, 165, 137, 0.09);
      color: $primary;

      &.i {
        font-weight: bold;
        font-size: 26px;
      }
    }
  }

  &.active {
    display: block;
    width: 60px;
    opacity: 1;
  }
}
</style>

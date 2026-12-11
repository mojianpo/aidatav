/** 组件编辑外层拖拽，可编辑按钮，缩放改变盒子大小 */
<template>
  <div
    @click="handleTopWrapperClick"
    @mousedown="handleMouseDownOnElement"
    :class="{ active: this.active, 'components-edit-shape': this.active }"
  >
    <div
      v-if="this.active"
      :style="{
        position: 'absolute',
        width: '110px',
        height: '32px',
        backgroundColor: '#4B6EEF',
        right: 0,
        top: '-32px',
        borderTopLeftRadius: '10px',
        display: 'flex',
        zIndex: 99999,
      }"
    >
      <el-tooltip
        v-for="(item, index) in menuOptions"
        :key="index"
        effect="dark"
        :content="item.title"
        placement="top"
      >
        <div
          style="
            width: 36px;
            height: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
          "
          :class="{ 'menu-item': 'menu-item' }"
          @click="handleElementCommand(item.value)"
          @mouseover="
            item.value === 'more' ? handleElementCommand(item.value) : ''
          "
        >
          <i
            class="menu-item-on-edit-panel"
            style="color: #ffffff"
            :class="[item.icon]"
          ></i>
        </div>
      </el-tooltip>
      <ul
        :style="{
          display: ulenableShow,
          width: '90px',
          height: 'auto',
          backgroudColor: '#ffffff',
          border: '1px solid rgba(0,0,0,0.15)',
          'box-shadow':
            '0 3px 6px -4px rgba(0,0,0,0.12), 0 6px 16px 0 rgba(0,0,0,0.08), 0 9px 28px 8px rgba(0,0,0,0.05)',
          'border-radius': '4px',
          position: 'absolute',
          top: '40px',
          right: 0,
          'list-style-type': 'none',
        }"
        @click="handleliElementCommand($event.target)"
        @mouseleave="ulenableShow = 'none'"
      >
        <li
          data-value="layerTop"
          style="width: 88px; height: 32px; list-style: none"
        >
          置顶
        </li>
        <li
          data-value="layerBottom"
          style="width: 88px; height: 32px; list-style: none"
        >
          置底
        </li>
        <li
          data-value="layerUp"
          style="width: 88px; height: 32px; list-style: none"
        >
          上移一层
        </li>
        <li
          data-value="layerDown"
          style="width: 88px; height: 32px; list-style: none"
        >
          下移一层
        </li>
        <!-- <li data-value="layerTop">锁定</li> -->
      </ul>
    </div>
    <div
      class="edit-shape-point"
      v-for="item in active ? pointList : []"
      :key="item"
      @mousedown="handleMouseDownOnPoint($event, item)"
      :style="getPointStyle(item)"
    ></div>
    <slot></slot>
  </div>
</template>

<script>
import runAnimations from './runAnimations'
import Bus from './eventBus'

export default {
  name: 'EditShape',
  props: {
    active: {
      type: Boolean,
      default: false,
    },
    defaultStyle: {
      require: true,
      type: Object,
    },
    uuid: String,
  },
  data() {
    return {
      // l = left, t = top, r = right, b = bottom
      pointList: ['lt', 'rt', 'lb', 'rb', 'l', 'r', 't', 'b'],
      // 上下左右 对应的 东南西北
      directionKey: {
        t: 'n',
        b: 's',
        l: 'w',
        r: 'e',
      },
      menuOptions: [
        {
          title: '删除',
          icon: 'iconfont iconshanchu',
          value: 'delete',
        },
        {
          title: '复制',
          icon: 'iconfont iconfuzhi',
          value: 'copy',
        },
        {
          title: '更多',
          icon: 'iconfont el-icon-more',
          value: 'more',
        },

        // {
        //   title: '字体放大',
        //   icon: 'iconfont iconzitifangda',
        //   value: 'fontA+',
        // },
        // {
        //   title: '字体缩小',
        //   icon: 'iconfont iconzitisuoxiao',
        //   value: 'fontA-',
        // },
        // {
        //   title: '字体加粗',
        //   icon: 'iconfont iconzitijiacu',
        //   value: 'fontB',
        // },
        // {
        //   title: '图层上移',
        //   icon: 'iconfont iconziyuan1',
        //   value: 'layerUp',
        // },
        // {
        //   title: '图层下移',
        //   icon: 'iconfont iconxiayiyiceng',
        //   value: 'layerDown',
        // },
        // {
        //   title: '图层置顶',
        //   icon: 'iconfont iconcontrol-top',
        //   value: 'layerTop',
        // },
        // {
        //   title: '图层置底',
        //   icon: 'iconfont iconcontrol-bottom',
        //   value: 'layerBottom',
        // },
      ],
      ulenableShow: 'none',
    }
  },
  mounted() {
    this.animatePlaying = false
    Bus.$on('RUN_ANIMATIONS', (uuid, animations) => {
      if (uuid !== this.uuid) {
        return
      }
      // 正在执行的动画不允许插入新动画
      if (this.animatePlaying) return
      let cssText = this.$el.style.cssText
      this.animatePlaying = true
      runAnimations(this.$el, animations, true, () => {
        this.$el.style.cssText = cssText
        this.animatePlaying = false
      })
    })
  },
  methods: {
    handleElementCommand(command) {
      if (command === 'more') {
        //
        this.ulenableShow = 'block'
      } else {
        this.$store.dispatch('elementCommand', command)
      }
    },
    handleliElementCommand(event) {
      this.$store.dispatch('elementCommand', event.dataset.value)
      this.ulenableShow = 'none'
    },
    // /**
    // * 获取point计算后样式
    // * @param point
    // * @returns {{}}
    // */
    getPointStyle(point) {
      const pos = this.defaultStyle
      const height = pos.height
      const width = pos.width
      let hasT = /t/.test(point)
      let hasB = /b/.test(point)
      let hasL = /l/.test(point)
      let hasR = /r/.test(point)
      let newLeft = 0
      let newTop = 0
      if (point.length === 2) {
        newLeft = hasL ? 0 : width
        newTop = hasT ? 0 : height
      } else {
        // !#zh 上下点，宽度固定在中间
        if (hasT || hasB) {
          newLeft = width / 2
          newTop = hasT ? 0 : height
        }
        // !#zh 左右点，高度固定在中间
        if (hasL || hasR) {
          newLeft = hasL ? 0 : width
          newTop = height / 2
        }
      }
      const style = {
        marginLeft: hasL || hasR ? '-5px' : 0,
        marginTop: hasT || hasB ? '-5px' : 0,
        left: `${newLeft}px`,
        top: `${newTop}px`,
        cursor:
          point
            .split('')
            .reverse()
            .map((m) => this.directionKey[m])
            .join('') + '-resize',
      }
      return style
    },
    // /**
    // * 点击事件，点击后设置当前元素为选中元素
    // */
    handleTopWrapperClick(e) {
      e.stopPropagation(e)
      e.preventDefault(e)
    },
    // /**
    // * 鼠标选中元素拖拽事件
    // * @param e
    // */
    handleMouseDownOnElement(e) {
      e.stopPropagation(e)
      e.preventDefault(e)
      if (this.$route.query.d) {
        return
      }
      // 抛出事件让父组件设置当前元素选中状态
      this.$emit('handleElementClick')

      const pos = { ...this.defaultStyle }
      let startY = e.clientY
      let startX = e.clientX
      let startTop = pos.top
      let startLeft = pos.left
      let firstTime = ''
      let lastTime = ''
      firstTime = new Date().getTime()
      let move = (moveEvent) => {
        // !#zh 移动的时候，不需要向后代元素传递事件，只需要单纯的移动就OK
        moveEvent.stopPropagation(moveEvent)
        moveEvent.preventDefault(moveEvent)

        let currX = moveEvent.clientX
        let currY = moveEvent.clientY
        pos.top = currY - startY + startTop
        pos.left = currX - startX + startLeft
        this.$emit('resize', pos)
      }
      let up = () => {
        lastTime = new Date().getTime()
        if (lastTime - firstTime > 200) {
          this.$emit('resize')
          this.$emit('upend')
        }
        document.removeEventListener('mousemove', move, true)
        document.removeEventListener('mouseup', up, true)
      }
      document.addEventListener('mousemove', move, true)
      document.addEventListener('mouseup', up, true)
      return true
    },
    // /**
    // * 鼠标点击可以的按钮resize事件
    // * @param point
    // * @param downEvent
    // */
    handleMouseDownOnPoint(e, point) {
      if (this.$route.query.d) {
        return
      }
      let downEvent = e
      // 抛出事件让父组件设置当前元素选中状态
      this.$emit('handleElementClick')
      downEvent.stopPropagation(downEvent)
      downEvent.preventDefault(downEvent) // Let's stop this event.
      const pos = { ...this.defaultStyle }
      let height = pos.height
      let width = pos.width
      let top = pos.top
      let left = pos.left
      let startX = downEvent.clientX
      let startY = downEvent.clientY
      let move = (moveEvent) => {
        let currX = moveEvent.clientX
        let currY = moveEvent.clientY
        let disY = currY - startY
        let disX = currX - startX
        let hasT = /t/.test(point)
        let hasB = /b/.test(point)
        let hasL = /l/.test(point)
        let hasR = /r/.test(point)
        let newHeight = +height + (hasT ? -disY : hasB ? disY : 0)
        let newWidth = +width + (hasL ? -disX : hasR ? disX : 0)
        pos.height = newHeight > 0 ? newHeight : 0
        pos.width = newWidth > 0 ? newWidth : 0
        pos.left = +left + (hasL ? disX : 0)
        pos.top = +top + (hasT ? disY : 0)
        this.$emit('resize', pos)
      }
      let up = () => {
        this.$emit('resize')
        this.$emit('upend')
        document.removeEventListener('mousemove', move)
        document.removeEventListener('mouseup', up)
        // this.$store.dispatch('addHistoryCache')
      }
      document.addEventListener('mousemove', move)
      document.addEventListener('mouseup', up)
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.edit-shape-point {
  width: 10px;
  height: 10px;
  background-color: #fff;
  border: 1px solid #59c7f9;
  border-radius: 10px;
  position: absolute;
  z-index: 1001;
}

.components-edit-shape {
  cursor: move;
  &.active {
    // outline: 1px dashed #25a589;
    background-color: #4b6eef11;
    &::before {
      content: '';
      border: 2px solid #4b6eef;
      width: 100%;
      display: block;
    }
  }
  &:hover {
    // outline: 1px dashed #25a589;
  }
  ul {
    li {
      background-color: #ffffff;
      font-size: 14px;
      line-height: 34px;
      font-weight: 400;
      padding: 0 16px;
      cursor: pointer;
      &:hover {
        background-color: #edf0fd;
        color: #4b6eef;
      }
    }
  }
}
.menu-item {
  cursor: pointer;

  &.i {
    font-size: 24px;
    line-height: 30px;
  }
  &:hover {
    background-color: #5e7ef4;
    color: $primary;
    &.i {
      font-weight: bold;
      font-size: 26px;
    }
  }
}
</style>

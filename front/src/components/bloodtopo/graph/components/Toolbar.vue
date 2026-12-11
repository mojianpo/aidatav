<template>
  <div class="toolbar">
    <div class="zoom">
      <div class="button" @click="handleZoomOut" title="缩小">
        <i class="el-icon-minus"></i>
        <!--<svg-icon icon-class="bes-eye" />-->
        <!--<svg-icon icon="zoom-out"></svg-icon>-->
      </div>
      <div style="width: 0;height: 20px;border-left: 1px solid #d9d9d9;"></div>
      <div class="button" @click="handleZoomIn" title="放大">
        <i class="el-icon-plus"></i>
        <!--<svg-icon icon="zoom-in"></svg-icon>-->
      </div>
    </div>
    <div class="fullscreen button" @click="handleScreenful" :title="isScreenful?'还原':'最大化'">
      <i class="iconfont" :class="isScreenful ? 'tuichuquanping' : 'quanping'"></i>
    </div>
  </div>
</template>
<script>
  import screenfull from 'screenfull'
  export default {
    props: {
      fullSelector: {
        type: String,
        default: '.graph-card',
      },
      // 画布初始大小，用来还原全屏时还原尺寸
      initSize: {
        type: Object,
        required: true
      }
    },
    data () {
      return {
        step: 0.1,
        isScreenful: false
      }
    },
    computed: {
      container () {
        return document.querySelector(this.fullSelector)
      }
    },
    created () {
      // 使用组件事件来控制状态，防止esc没有更新状态的问题；
      screenfull.on('change', e => {
        this.isScreenful = !this.isScreenful
        this.$nextTick(() => {
          this.updateCanvasSize()
        })
      })
    },
    methods: {
      handleScreenful () {
        if (screenfull.isFullscreen) {
          screenfull.exit()
          this.$emit('screenful', false)
        } else {
          this.$nextTick(() => {
            if (this.container) {
              screenfull.request(this.container)
              this.$emit('screenful', true)
            }
          })
        }
      },
      handleZoomIn () {
        const currentRatio = window.B.getZoom()
        window.B.zoomTo(currentRatio + this.step, window.B.getGraphCenterPoint(), true, { duration: 300 })
        this.$emit('zoomIn', this.zoomValue)
      },
      handleZoomOut () {
        const currentRatio = window.B.getZoom()
        window.B.zoomTo(currentRatio - this.step, window.B.getGraphCenterPoint(), true, { duration: 300 })
        this.$emit('zoomOut', this.zoomValue)
      },
      // 更新画布尺寸
      updateCanvasSize () {
        let width = this.initSize.width
        let height = this.initSize.height
        if (this.isScreenful) {
          width = window.screen.width - 40
          height = window.screen.height
        }
        window.B.changeSize(width, height)
        window.B.fitCenter()
      }
    }
  }
</script>
<style lang="scss" scoped>
  .toolbar {
    display: flex;
    align-items: center;
    .button {
      display: flex;
      align-items: center;
      padding: 6px 15px;
      cursor: pointer;
      height: 32px;
      box-sizing: border-box;
      &:hover {
        .anticon, svg {
          color: #4B6EEF;
        }
      }
    }
    > div {
      background: #FFFFFF;
      border-radius: 4px;
      &.zoom {
        display: flex;
        align-items: center;
      }
      &.fullscreen {
        margin-left: 20px;
      }
    }
    ::v-deep {
      .anticon, svg {
        font-size: 20px;
      }
    }
    .tuichuquanping{
      background: url("../icon/tuichuquanping.svg") center no-repeat;
      width: 16px;
      height: 16px;
      color: #fff;
    }
    .quanping{
      background: url("../icon/quanping.svg") center no-repeat;
      width: 30px;
      height: 30px;
      color: #fff;
    }
  }
</style>

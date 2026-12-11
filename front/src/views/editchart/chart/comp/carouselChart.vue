<template>
  <div class="carousel-chart"
       ref="carouselElement">
    <el-carousel height="100%"
                 style="width:100%"
                 :direction="direction"
                 :interval="timerInterval"
                 :autoplay="true">
      <el-carousel-item v-for="(item,index) in selectedImages"
                        :key="item.url + index"
                        @click="interaction(item,index,$event)">
        <el-image :src="formatUrl(item.url)"
                  style="width: 100%;height: 100%"
                  :fit="fitValue">
          <div slot="error">
            <i class="iconfont bes-loading"></i>
          </div>
        </el-image>
      </el-carousel-item>
    </el-carousel>

  </div>
</template>

<script>
import bus from '@/utils/bus'
import autoResize from '@/mixin/autoResize'
import { formatBg } from '@/utils/index'

export default {
  name: 'carouselChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      fit: 'fill',
      activeIndex: -1,
      dataParam: {},
      mergedConfig: {},
      selectedImages: [],
    }
  },
  computed: {
    fitValue() {
      let fit = 'fill'
      if (this.mergedConfig) {
        fit = this.mergedConfig.fit || 'fill'
      }
      return fit
    },
    direction() {
      let direction = 'horizontal'
      if (this.mergedConfig) {
        direction = this.mergedConfig.direction || 'horizontal'
      }
      return direction
    },
    timerInterval() {
      let timerInterval = 3
      if (this.mergedConfig) {
        timerInterval = this.mergedConfig.timerInterval || 3
      }
      return timerInterval * 1000
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.carouselElement) {
      this.$refs.carouselElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created() {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted() {},
  methods: {
    formatUrl(url) {
      return formatBg(url)
    },
    interaction(item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.dimField
      let value = item.url
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    emitExtra() {
      let extra = { selectedImages: this.selectedImages }
      bus.$emit('dataJson', { extra: extra })
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.mergedConfig = dataParam.config || {}
      this.selectedImages = this.mergedConfig.datas || []
      if (this.selectedImages.length > 0) {
        this.activeIndex = 0
      } else {
        this.activeIndex = -1
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.selectimage {
  font-size: 25px;
  cursor: pointer;
  &:hover {
    border-color: #408eff;
  }
}
.tubiao {
  text-align: center;
}

.carousel-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
}

.el-carousel {
  height: 100%;
}
::v-deep .el-carousel__indicator--vertical {
  list-style: none;
}
::v-deep ::marker {
  display: none;
}
.el-col {
  padding-bottom: 3px;
}
</style>

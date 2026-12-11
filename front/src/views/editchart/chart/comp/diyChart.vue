<template>

  <div class="diy-chart">
     <div class="btns" v-if="mode !=='preview'">
         <el-tag class="btn" @click="resetClick">{{$t('common.reset')}}</el-tag><el-tag class="btn" @click="redoClick">{{$t('common.back')}}</el-tag><el-tag class="btn" @click="emitExtra">{{$t('common.save')}}</el-tag>
     </div>
      <div ref="diyElement" class="diy">

      </div>
  </div>

</template>

<script>
import bus from '@/utils/bus'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'diyChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      dataParam: {}
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.diyElement) {
      this.$refs.diyElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {},
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {},
  methods: {
    emitExtra () {
      if (this.$refs.diyElement) {
        let svg = this.$refs.diyElement.querySelector('svg')
        let code = ''
        if (svg) {
          code = (new XMLSerializer()).serializeToString(svg)
        }

        let extra = { code: code }
        bus.$emit('dataJson', { extra: extra })
      }
    },
    resetClick () {
      if (this.dataParam && this.dataParam.reset) {
        this.dataParam.reset(this.$refs.diyElement)
      }
    },
    redoClick () {
      if (this.dataParam && this.dataParam.redo) {
        this.dataParam.redo(this.$refs.diyElement)
      }
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.diyElement,
            item
          )
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateTitle () {
      this.disposeDom()
      setTimeout(() => {
        this.loadChart(this.dataParam)
      }, 100)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom(this.$refs.diyElement)
      }
    },
    resizeWin () {
      this.loadChart(this.dataParam)
    },
    loadChart (dataParam) {
      this.$nextTick(() => {
        if (this.$refs.diyElement) {
          this.$refs.diyElement.removeAttribute('datajson')
          // this.$refs.diyElement.removeAttribute('style')
          this.$refs.diyElement.innerHTML = ''
          this.dataParam = dataParam
          let extra = {}
          if (this.dataParam && this.dataParam.dataJson && this.dataParam.dataJson.extra) {
            extra = this.dataParam.dataJson.extra || {}
            if (typeof extra === 'string') {
              if (extra.length === 0) {
                extra = '{}'
              }
              extra = JSON.parse(extra)
            }
          }

          if (this.dataParam) {
            if (this.dataParam.init) {
              this.dataParam.init(
                this.$refs.diyElement,
                this.mode,
                dataParam.themeId,
                this,
                extra
              )
            }
          }
        }
      })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.diy-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  .diy{
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  }
  .btns{
      position:absolute;
      top: 55px;
      right: 15px;
      display: flex;
      justify-content: flex-start;
      flex-direction: row;
      z-index: 10;
      .btn{
        color: #4B6EEF;
        margin-right: 10px;
        cursor: pointer;
      }
  }
}
</style>

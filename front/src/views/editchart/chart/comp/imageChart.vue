<template>
  <div class="image-chart"
       :ref="ref">
    <el-image class="image-preview"
              :src="src"
              style="width: 100%;height: 100%"
              @click="interaction(src,$event)"
              :fit="fit">
      <div slot="error">
        <i class="iconfont bes-loading"></i>
      </div>
    </el-image>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'

export default {
  name: 'imageChart',
  mixins: [autoResize],
  data () {
    return {
      ref: 'imageElement',
      src: '',
      fit: 'fill',
      dataParam: {}
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.imageElement) {
      this.$refs.imageElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  mounted () {},
  methods: {
    interaction (src, event) {
      let label = ''
      let value = src
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
      }
      this.rightMenu(label, value, pos, { value: value })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        let src = ''
        // 旧配置把图片存在 extra.src 里（上传/图库时代存的），继续兼容
        if (this.dataParam.dataJson && this.dataParam.dataJson.extra) {
          let extra = this.dataParam.dataJson.extra
          if (typeof extra === 'string') {
            if (extra.length === 0) {
              extra = '{}'
            }
            extra = JSON.parse(extra)
          }
          src = extra.src || ''
        }
        if (this.dataParam.obj) {
          this.fit = this.dataParam.obj.fit
          // 属性-常规里填了地址就以它为准，url 和 base64 图片都支持
          src = this.dataParam.obj.url || src
        }
        this.src = src
        if (this.dataParam.init) {
          this.dataParam.init()
        }
      }
    },
    onResize () {}
  }
}
</script>

<style lang="scss" scoped>
.image-preview {
  margin: 0 auto;
  text-align: center;
  z-index: 1;
  .iconfont {
    text-align: center;
    color: #999;
  }
}
.image-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>

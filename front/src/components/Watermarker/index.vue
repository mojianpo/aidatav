<template>
  <span class="watermarker">
    <el-popover placement="bottom"
                width="230"
                trigger="click">
      <el-form :model="config"
               label-position="left"
               class="watermarkerform"
               label-width="100px">
        <el-form-item :label="$t('watermarker.mode')">
          <el-checkbox v-model="config.mode"
                       size="mini"
                       @change="notifyChange(true)"
                       :placeholder="$t('watermarker.mode')"> </el-checkbox>
        </el-form-item>

        <el-form-item :label="$t('watermarker.watermark_txt')">
          <el-input v-model="config.watermark_txt"
                    size="mini"
                    @change="notifyChange(true)"
                    maxlength="32"
                    :placeholder="$t('watermarker.watermark_txt')"></el-input>
        </el-form-item>

        <el-form-item :label="$t('watermarker.watermark_color')">
          <el-color-picker v-model="config.watermark_color"
                           size="mini"
                           @change="notifyChange(true)"
                           show-alpha
                           :placeholder="$t('watermarker.watermark_color')">
          </el-color-picker>
        </el-form-item>
        <el-form-item :label="$t('watermarker.watermark_alpha')">
          <el-slider v-model="config.watermark_alpha"
                     size="mini"
                     @change="notifyChange(true)"
                     :step="0.1"
                     :min="0"
                     :max="1"
                     :placeholder="$t('watermarker.watermark_alpha')"> </el-slider>
        </el-form-item>
        <el-form-item :label="$t('watermarker.watermark_fontsize')">
          <el-slider v-model="config.watermark_fontsize"
                     size="mini"
                     @change="notifyChange(true)"
                     :step="1"
                     :min="12"
                     :max="30"
                     :placeholder="$t('watermarker.watermark_fontsize')"> </el-slider>
        </el-form-item>
        <el-form-item :label="$t('watermarker.watermark_width')">
          <el-slider v-model="config.watermark_width"
                     size="mini"
                     @change="notifyChange(true)"
                     :step="5"
                     :min="100"
                     :max="300"
                     :placeholder="$t('watermarker.watermark_width')"> </el-slider>
        </el-form-item>
        <el-form-item :label="$t('watermarker.watermark_height')">
          <el-slider v-model="config.watermark_height"
                     size="mini"
                     @change="notifyChange(true)"
                     :step="5"
                     :min="60"
                     :max="150"
                     :placeholder="$t('watermarker.watermark_height')"> </el-slider>
        </el-form-item>
        <el-form-item :label="$t('watermarker.watermark_angle')">
          <el-slider v-model="config.watermark_angle"
                     size="mini"
                     @change="notifyChange(true)"
                     :step="1"
                     :min="0"
                     :max="140"
                     :placeholder="$t('watermarker.watermark_angle')"> </el-slider>
        </el-form-item>
      </el-form>
      <span slot="reference">
        <el-button class="btn iconfont bes-shuiyin">{{$t('watermarker.title')}}</el-button>
      </span>
    </el-popover>
  </span>
</template>

<script>
import { watermark, clearwatermark } from './watermarker.js'
export default {
  name: 'Watermarker',
  props: { setting: Object },
  data () {
    return {
      config: {
        el: null,
        watermark_txt: window.g.vue_app_title || '',
        mode: false, // 1 创建 其他为取消
        watermark_x: 20, // 水印起始位置x轴坐标
        watermark_y: 20, // 水印起始位置Y轴坐标
        watermark_rows: 20, // 水印行数
        watermark_cols: 20, // 水印列数
        watermark_x_space: 100, // 水印x轴间隔
        watermark_y_space: 50, // 水印y轴间隔
        watermark_color: '#aaa', // 水印字体颜色
        watermark_alpha: 0.4, // 水印透明度
        watermark_fontsize: 16, // 水印字体大小
        watermark_width: 210, // 水印宽度
        watermark_height: 80, // 水印长度
        watermark_angle: 15 // 水印倾斜度数
      }
    }
  },
  watch: {
    setting: {
      handler (newVal, oldVal) {
        if (JSON.stringify(newVal) === '{}') {
          newVal = {
            watermark_txt: window.g.vue_app_title || '',
            mode: false, // 1 创建 其他为取消
            watermark_x: 20, // 水印起始位置x轴坐标
            watermark_y: 20, // 水印起始位置Y轴坐标
            watermark_rows: 20, // 水印行数
            watermark_cols: 20, // 水印列数
            watermark_x_space: 100, // 水印x轴间隔
            watermark_y_space: 50, // 水印y轴间隔
            watermark_color: '#aaa', // 水印字体颜色
            watermark_alpha: 0.4, // 水印透明度
            watermark_fontsize: 16, // 水印字体大小
            watermark_width: 210, // 水印宽度
            watermark_height: 80, // 水印长度
            watermark_angle: 15 // 水印倾斜度数}
          }
        }

        for (let key in newVal) {
          if (
            this.config[key] ||
          this.config[key] === false ||
          this.config[key] === 0
          ) {
            this.$set(this.config, key, newVal[key])
          }
        }

        this.notifyChange()
      },
      deep: true
    }

  },
  created () {},
  computed: {},
  mounted () {},
  beforeDestroy () {
    this.config.el = null
    this.tmpEl = null
  },
  methods: {
    elChanged (waterel) {
      if (waterel) {
        this.config.el = waterel
      } else {
        this.config.el = null
      }
    },
    notifyChange (watchconfig) {
      if (watchconfig) {
        this.$store.commit('SET_DATACHANGED', true)
      }
      if (this.config.watermark_color === null) {
        this.config.watermark_color = '#aaa'
      }
      this.$nextTick(() => {
        watermark(this.config, null)
      })
    },
    tmpChange (tmpEl) {
      watermark(this.config, tmpEl)
    },
    getConfig () {
      let cc = {}
      for (let key in this.config) {
        if (key !== 'el') {
          cc[key] = this.config[key]
        }
      }
      return JSON.stringify(cc)
    },
    clearData (tmpEl) {
      clearwatermark(this.config.el, tmpEl)
    }
  }
}
</script>

<style lang="scss" scoped>
.watermarkerform {
  ::v-deep .el-form-item {
    margin-bottom: 0px !important;
  }
}
.markericon {
  font-size: 18px;
  cursor: pointer;
  color: #4B6EEF;
  user-select: none;
}
.btn {
  height: 32px;
  font-size: 14px;
}
</style>

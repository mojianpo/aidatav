<template>
  <div class="autorefreshbtn-chart"
       :ref="ref"
       :style="rootStyle">
    <span class="title"
          :style="titleStyle"
          @click="initTimer">{{name}}</span>
    <el-image v-if="hideimg"
              :src="src"
              :style="style"
              fit="contain"
              @click="interaction($event)"
              :title="name" />

    <el-select v-model="intervaltime"
               :key="selectkey"
               :disabled="!autorefreshable"
               @change="selectedChanged"
               :size="dysize"
               :style="selectstyle">
      <el-option v-for="item in options"
                 :key="item.value"
                 :label="item.label"
                 :value="item.value">
      </el-option>
    </el-select>

  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import bus from '@/utils/bus'

export default {
  name: 'autorefreshbtnChart',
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
      width: 0,
      height: 0,
      ref: 'autorefreshbtnChart',
      dataParam: {},
      defaultConfig: {},
      autorefreshable: false,
      intervaltime: 1,
      swidth: 40,
      mergedConfig: null,
      $timer: null,
      options: [],
      src: '',
      selectkey: 0,
    }
  },
  computed: {
    hideimg() {
      if (this.mergedConfig && this.mergedConfig.hideimg) {
        return false
      } else {
        return true
      }
    },
    dysize() {
      let self = this
      let value = 'mini'
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        if (
          this.mergedConfig.fontSize > 16 &&
          this.mergedConfig.fontSize < 20
        ) {
          value = 'small'
          self.selectkey++
        } else if (this.mergedConfig.fontSize >= 20) {
          value = 'medium'
          self.selectkey++
        } else {
          self.selectkey++
        }
      }
      return value
    },
    name() {
      const { mergedConfig } = this
      if (mergedConfig) {
        return mergedConfig.displayname || ''
      }
      return ''
    },
    rootStyle() {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['justify-content'] = mergedConfig.hdirect
        style['align-content'] = mergedConfig.vdirect
        style['align-items'] = mergedConfig.vdirect
        style['line-height'] = mergedConfig.itemHeight + 'px'
      }
      return style
    },
    titleStyle() {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['font-size'] = mergedConfig.fontSize + 'px'
        style['color'] = mergedConfig.valueColor
      }
      style['margin-right'] = '15px'
      return style
    },
    style() {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['width'] = mergedConfig.itemWidth + 'px'
        style['height'] = mergedConfig.itemHeight + 'px'
      }
      style['cursor'] = 'pointer'
      return style
    },
    selectstyle() {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['width'] = mergedConfig.selectWidth + 'px'
        style['margin-left'] = mergedConfig.selectLeft + 'px'
      }

      return style
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  watch: {},
  components: {},
  created() {},
  mounted() {},
  methods: {
    selectedChanged() {
      if (
        !this.dataParam ||
        !this.dataParam.json ||
        !this.dataParam.json.attrs
      ) {
        return
      }
      this.dataParam.json.attrs.forEach((e, i) => {
        if (e.key === 'intervaltime') {
          this.dataParam.json.attrs[i].value = this.intervaltime
        }
      })
      this.initTimer()
    },
    fillSrc() {
      const { mergedConfig } = this
      if (!mergedConfig) {
        return
      }
      if (this.autorefreshable) {
        this.src = formatBg(mergedConfig.activeimg)
      } else {
        this.src = formatBg(mergedConfig.inactiveimg)
      }
    },
    interaction(event) {
      this.autorefreshable = !this.autorefreshable
      if (
        !this.dataParam ||
        !this.dataParam.json ||
        !this.dataParam.json.attrs
      ) {
      } else {
        this.dataParam.json.attrs.forEach((e, i) => {
          if (e.key === 'autorefreshable') {
            this.dataParam.json.attrs[i].value = this.autorefreshable
          }
        })
      }
      this.fillSrc()
      this.initTimer()
    },
    interactionClickEvent(emitKey, data) {
      if (emitKey) {
        let param = { data: data, emitKey: emitKey }
        if (this.dataParam && this.dataParam.json) {
          param.type = this.dataParam.json.type
          param.id = this.dataParam.json.id
          param.dashboardId = this.dataParam.json.dashboardId
        }
        bus.$emit('interactionClickEvent', param)
      }
    },
    rightMenu(label, value, pos, data) {},
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize() {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    calcData() {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig() {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )

      this.autorefreshable = this.mergedConfig.autorefreshable
      this.intervaltime = this.mergedConfig.intervaltime
      this.itemWidth = this.mergedConfig.itemWidth
      this.fillSrc()

      let options = []
      let labelpref = ''
      if (this.mergedConfig.intervaltype === 'second') {
        labelpref = this.$t('charts.attrs.second')
      } else {
        labelpref = this.$t('charts.attrs.minute')
      }
      let vv = 61

      for (let i = 1; i < vv; i++) {
        options.push({ label: i + labelpref, value: i })
      }
      this.options = options

      this.initTimer()
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      this.initWH(true)
    },
    initTimer() {
      let self = this
      if (this.$timer) {
        clearInterval(this.$timer)
        this.$timer = null
      }
      if (this.autorefreshable) {
        let selectv = this.intervaltime
        if (!selectv) {
          selectv = 1
        }
        if (this.mergedConfig.intervaltype === 'second') {
          selectv = selectv * 1000
        } else {
          selectv = selectv * 1000 * 60
        }
        this.$timer = setInterval(() => {
          bus.$emit('changecomponentsfilter', {
            dashboardId: self.dataParam.dataJson.dashboardId,
            ignoreCompIds: this.mergedConfig.ignoreCompIds
              ? this.mergedConfig.ignoreCompIds.split(',') || []
              : [],
          })
        }, selectv)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.autorefreshbtn-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  cursor: pointer !important;
  ::v-deep .el-autocomplete {
    width: 100%;
  }
  ::v-deep .el-input__inner {
    width: 100%;
    outline: none;
  }
}
</style>

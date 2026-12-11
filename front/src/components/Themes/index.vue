<template>
  <el-popover ref="popover" placement="bottom" width="300" trigger="click">
    <div class="themes-panel">
      <h4>{{ $t('themes.title') }}</h4>
      <div class="themes-panel-inner">
        <el-row :gutter="24">
          <el-col
            :span="12"
            class="col"
            v-for="widget in themes"
            :key="widget.id"
          >
            <el-card
              :body-style="{ padding: '0px' }"
              shadow="hover"
              class="resultCard"
            >
              <div
                :style="themeStyle(widget)"
                class="widget-item"
                @click.stop="chartClick(widget)"
              >
                <el-image
                  :src="selectedTheme(widget)"
                  style="height: 100%; width: 100%; overflow: hidden"
                  fit="fill"
                >
                  <div slot="error" class="imageslot">
                    <i></i>
                  </div>
                </el-image>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </div>

    <span slot="reference" style="align-self: center">
      <el-button class="btn iconfont bes-zhuti">{{
        $t('themes.title')
      }}</el-button>
    </span>
  </el-popover>
</template>

<script>
import themeSrv from './themes.js'

export default {
  name: 'Themes',
  props: {
    themeId: {
      type: String,
      default: function () {
        return 'white'
      },
    },
    icon: {
      type: String,
      default: 'bes-huanfu',
    },
  },
  data() {
    return {
      curItem: null,
      themes: [],
      themeselected: '',
    }
  },
  watch: {
    themeId: {
      handler(val, oldVal) {
        this.themeIdChanged()
      },
      deep: true,
    },
  },
  created() {
    this.themes = themeSrv.themes
    this.themeselected = themeSrv.themeselected
    this.themeIdChanged()
  },
  computed: {
    themeStyle() {
      return function (item) {
        let style = {}
        style['background-image'] = 'url(' + item.icon + ')'
        return style
      }
    },
    selectedTheme() {
      return function (item) {
        if (item === this.curItem) {
          return this.themeselected
        }
        return ''
      }
    },
    iconTheme() {
      return '#' + this.icon
    },
  },
  mounted() {},
  beforeDestroy() {},
  methods: {
    themeIdChanged() {
      if (this.curItem) {
        if (this.curItem.id === this.themeId) {
          return
        }
      }
      if (this.themes) {
        for (let item of this.themes) {
          if (item.id === this.themeId) {
            this.curItem = item
            // this.$emit('themeSelectedEvent', this.curItem)
            break
          }
        }
      }
    },
    chartClick(item) {
      this.curItem = item
      this.$emit('themeSelectedEvent', this.curItem)
      // this.$refs.popover.doClose()
    },
  },
}
</script>

<style scoped>
.theme-chart {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  fill: currentColor;
  overflow: hidden;
  color: #4b6eef;
  cursor: pointer;
  padding: 0 !important;
}
.themes-panel {
  margin: 0;
  padding: 0;
  display: block;
  font-size: 12px;
}
.themes-panel-inner {
  padding: 5px 5px;
}
.themes-panel-flex {
  margin: 0;
  justify-content: flex-start;
  display: flex;
  flex-flow: row wrap;
}

.widget-item {
  height: 80px;
  z-index: 1;
  cursor: pointer;
  position: relative;
  background-size: contain;
  background-position: center center;
}
.widget-item .title {
  text-align: center;
  line-height: 30px;
  font-size: 12px;
}
.widget-item .image {
  text-align: center;
  margin: 0 auto;
  vertical-align: middle;
  width: 100%;
  height: 100%;
}
.btn {
  height: 32px;
  font-size: 14px;
}
</style>

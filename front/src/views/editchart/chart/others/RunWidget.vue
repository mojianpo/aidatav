<template>
  <div
    class="run-widget dvi-widget"
    ref="rw"
    :theme="themeId"
    :themeId="themeId"
  >
    <component :is="compName" ref="runWidgetInstance"></component>
  </div>
</template>

<script>
import blankWidget from './BlankWidget'
import chartWidget from './ChartWidget'
import dashboardWidget from './DashboardWidget'
import { formatBg, autoplayAnimate } from '@/utils/index'
import $ from 'jquery'

export default {
  name: 'runWidget',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return { compId: '', compType: '', content: '' }
      },
    },
  },
  data() {
    return {
      compName: '',
      themeId: 'blue',
    }
  },
  components: {
    blankWidget,
    chartWidget,
    dashboardWidget,
  },
  watch: {
    dataJson: {
      handler(val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true,
    },
  },
  created() {},
  mounted() {},
  beforeDestroy() {},
  methods: {
    refreshJsfragment(jsfragment) {
      if (jsfragment) {
        if (typeof jsfragment === 'string') {
          jsfragment = JSON.parse(jsfragment)
        }
      }

      if (jsfragment) {
        let bg = jsfragment.bg || ''
        if (bg) {
          bg = formatBg(bg)
          // if (bg.indexOf('http:') === 0) {
          //   bg = urlImageToBase64(bg)
          // }
          $('div.story_main div[theme]').css('background-color', 'transparent')
          $('div[compId]').css('background-image', 'url(' + bg + ')')
          $('div.page').css('background-image', 'url(' + bg + ')')
          $('div.sbchart').attr('theme', this.themeId)
        } else {
          $('div.story_main div[theme]').css('background-color', 'transparent')
          $('div.sbchart').attr('theme', this.themeId)
          $('div.page').css('background-image', '')
          $('div[compId]').css('background-image', '')
        }
        let bgColor = ''
        let videoUrl = ''
        let bgVideoUrl = ''
        if (jsfragment.config) {
          bgColor = jsfragment.config.bgColor || ''
          videoUrl = jsfragment.config.videoUrl || ''
          bgVideoUrl = jsfragment.config.bgVideoUrl || ''
        }
        if (bgColor) {
          $('div[compId]').css('background-color', bgColor)
        } else {
          $('div[compId]').css('background-color', '')
        }
        if (bgVideoUrl) {
          bgVideoUrl = formatBg(bgVideoUrl)
          $('.dashboard_video_obj').css('display', '')
          $('.dashboard_video_obj').attr('src', bgVideoUrl)
        } else {
          $('.dashboard_video_obj').attr('src', '')
          $('.dashboard_video_obj').css('display', 'none')
        }
        autoplayAnimate(videoUrl)
      } else {
        $('div[compId]').css('background-color', '')
        $('div[compId]').css('background-image', '')
        $('div.page').css('background-image', '')
        $('.dashboard_video_obj').attr('src', '')
        $('.dashboard_video_obj').css('display', 'none')
        $('div.sbchart').attr('theme', this.themeId)
      }

      // 在body上增加样式名称，保证挂载在body上的元素样式改动有依据
      document.body.setAttribute('theme', this.themeId)
      const path = this.$route.path || ''
      if (
        (path && path.indexOf('/story') >= 0) ||
        (path && path.indexOf('/gushiban') >= 0)
      ) {
        document.body.setAttribute('theme', 'white')
      }
    },
    refresh() {
      this.init()
    },
    init() {
      this.initSelf()
    },
    initSelf() {
      if (
        this.$refs.runWidgetInstance &&
        this.$refs.runWidgetInstance.disposeDom
      ) {
        this.$refs.runWidgetInstance.disposeDom()
      }

      if (this.dataJson) {
        let type = this.dataJson.compType
        let data = this.dataJson.content
        if (type === undefined || type === null || data === '') {
          this.compName = 'blankWidget'
        } else {
          if (this.dataJson.themeId) {
            this.themeId = this.dataJson.themeId
          }
          if (type === 0 || type === '0') {
            this.compName = 'chartWidget'
            if (typeof data === 'string') {
              data = JSON.parse(data)
            }

            setTimeout(() => {
              if (this.$refs.runWidgetInstance) {
                this.$refs.runWidgetInstance.loadChart(data)
              }
            }, 100)
          } else if (type === 1 || type === '1') {
            let data = []
            this.compName = 'dashboardWidget'
            let chartLayout = this.dataJson.content || []
            if (!chartLayout || chartLayout === '') {
              chartLayout = '[]'
            }
            if (typeof chartLayout === 'string') {
              chartLayout = JSON.parse(chartLayout)
            } else if (typeof chartLayout === 'object') {
              chartLayout = []
            }
            if (chartLayout && chartLayout.length > 0) {
              chartLayout.forEach((item) => {
                item.h = item.gridPos.h
                item.w = item.gridPos.w
                item.x = item.gridPos.x
                item.y = item.gridPos.y
              })
              chartLayout.forEach((item, index) => {
                if (item.content) {
                  item.content = item.content
                  if (typeof item.content === 'string') {
                    item.content = JSON.parse(item.content)
                    if (this.themeId && this.themeId.length > 0) {
                      item.content.themeId = this.themeId
                    }
                  } else {
                    if (this.themeId && this.themeId.length > 0) {
                      item.content.themeId = this.themeId
                    }
                  }
                  item.i = index
                }
              })
            }
            data = chartLayout || []
            setTimeout(() => {
              if (this.$refs.runWidgetInstance) {
                this.$refs.runWidgetInstance.loadChart(data)
              }
            }, 100)
          }
        }
      } else {
        this.compName = 'blankWidget'
      }
      setTimeout(() => {
        this.refreshJsfragment(this.dataJson.jsfragment)
      }, 100)
    },
  },
}
</script>

<style lang="scss" scoped>
.run-widget {
  width: 100%;
  height: 100%;
  padding: 0px;
}
</style>

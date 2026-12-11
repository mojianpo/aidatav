<template>
  <div class="reportchart"  :theme="currentThemeId"  ref="reportchart" :compId="yibiaoban.compId">
    <chart-run-widget
      :dataJson="dataJson"
      v-if="yibiaoban.compType === 0"
      ref="runchart"
    />
    <drag-grid-layout
      :chartLayout="dataJson"
      v-if="yibiaoban.compType === 1"
      :getDashboardList="getDashboardList"
      :drag="false"
      :controlToolBar="true"
    >
    </drag-grid-layout>
  </div>
</template>

<script>
import ChartRunWidget from '@/views/editchart/chart/others/ChartRunWidget.vue'
import DragGridLayout from '@/components/GridLayout/DragGridLayout.vue'
import { formatBg, autoplayAnimate } from '@/utils/index'
import $ from 'jquery'

export default {
  name: 'QkYibiaoban',
  props: {
    yibiaoban: {
      type: Object,
      default: function () {
        return {
          compId: '',
          compType: 0,
          content: '',
          currentThemeId: 'white',
        }
      }
    }
  },
  data () {
    return {
      widget: {}
    }
  },
  computed: {
    dataJson: function () {
      // let data = {
      //   compId: id,
      //   compType: compType,
      //   content: content,
      //   jsfragment: item.jsfragment || '',
      //   projectId: item.projectId || '',
      //   themeId: item.themeId || 'white',
      // }

      if (this.yibiaoban.content) {
        if (this.yibiaoban.compType === 1) {
        
          let chartLayout = JSON.parse(this.yibiaoban.content)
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
                }
                item.i = index
                item.jsfragment = this.yibiaoban.jsfragment
              }
            })
          }
          this.refreshBg(this.yibiaoban.jsfragment)
          return chartLayout
        } else {
          this.refreshBg(this.yibiaoban.jsfragment)
          return JSON.parse(this.yibiaoban.content)
        }
      }
      if (this.yibiaoban.compType === 1) {
        return []
      } else {
        return {}
      }
    }
  },
  watch: {
    yibiaoban: {
      handler (newVal, oldVal) {
        if (newVal && newVal.content) {
          this.widget = newVal
          this.currentThemeId = this.yibiaoban.themeId
        }
      },
      deep: true,
      immediate: true
    }
  },
  created () {},
  mounted () {},
  beforeDestroy () {},
  methods: {
    refreshBg (jsfragment) {
      let self = this
      setTimeout(() => {
        if (jsfragment) {
          if (typeof jsfragment === 'string') {
            jsfragment = JSON.parse(jsfragment)
          }
          if (jsfragment) {
            let bg = jsfragment['bg']
            if (bg) {
              bg = formatBg(bg)
              $('<img/>')
                .attr('src', bg)
                .on('load', function () {
                  $(this).remove()
                  let dom = self.$refs['reportchart']
                  $(dom).css('background-image', 'url(' + bg + ')')
                  if (window.parent && window.parent.postMessage) {
                    let message = JSON.stringify({
                      app: 'datacool',
                      page: 'rbpage'
                    })
                    window.parent.postMessage(message, '*')
                  }
                })
            } else {
              setTimeout(() => {
                if (window.parent && window.parent.postMessage) {
                  let message = JSON.stringify({
                    app: 'datacool',
                    page: 'rbpage'
                  })
                  window.parent.postMessage(message, '*')
                }
              }, 2000)
            }
            let url = ''
            if (jsfragment.config) {
              url = jsfragment.config.videoUrl
            }

            autoplayAnimate(url)
          }
        }
      }, 10)
    },
    getDashboardList () {}
  },
  components: {
    ChartRunWidget,
    DragGridLayout
  }
}
</script>

<style lang="scss" scoped>
.reportchart {
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.page {
  position: relative;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
::v-deep .el-dialog__body {
  padding: 0 16px;
}
</style>

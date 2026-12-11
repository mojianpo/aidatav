<template>
  <div class="sharemore">
    <el-popover placement="bottom" width="80" trigger="click" class="popover">
      <div class="sharemore-button">
        <el-button type="text" @click="exportDashboard">{{
          $t('dashboardPlate.exportpdf')
        }}</el-button>
      </div>

      <div class="sharemore-button">
        <el-button type="text" @click="exportDashboardImage">{{
          $t('dashboardPlate.exportimage')
        }}</el-button>
      </div>

      <span slot="reference">
        <el-button class="btn iconfont bes-fenxiang">{{
          $t('dashboardPlate.share')
        }}</el-button>
      </span>
    </el-popover>
  </div>
</template>

<script>
import JsPDF from 'jspdf'
import domtoimage from 'dom-to-image'
import themeFacade from '@/utils/themeFacade'
import Decimal from 'decimal.js'
import { Loading } from 'element-ui'
import { imageLoad } from '@/utils/index'

export default {
  name: 'simplesharemore',
  props: {
    jsfragment: {
      type: String,
      default: function () {
        return ''
      },
    },
    selector: {
      type: String,
      default: function () {
        return ''
      },
    },
    ignoreclass: {
      type: String,
      default: function () {
        return ''
      },
    },
    themeId: {
      type: String,
      default: function () {
        return 'white'
      },
    },
  },
  data() {
    return {
      instance: {},
      viewucp: true,
      sharetitle: '',
    }
  },
  computed: {},
  mounted() {},
  methods: {
    setIntance(instance) {
      this.instance = instance
    },
    getPdf(title) {
      if (!this.instance) {
        return
      }
      let dom = this.instance.$el
      if (this.selector && this.selector !== '' && this.instance.$el) {
        dom = this.instance.$el.querySelector(this.selector)
      }
      if (!dom) {
        return
      }
      const options = {
        target: dom,
        text: '',
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }

      let loadingInstance = null
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        loadingInstance.close()
      }

      let height = dom.scrollHeight
      let width = dom.scrollWidth
      let themeId = this.themeId
      if (!themeId || themeId === '') {
        themeId = 'white'
      }
      let bgcolor = '#fff'
      bgcolor = themeFacade[themeId].dashboardbg
      let jsfragment = this.jsfragment || ''
      if (jsfragment) {
        if (typeof jsfragment === 'string') {
          jsfragment = JSON.parse(jsfragment)
        }
      }
      if (jsfragment) {
        let bb = ''
        if (jsfragment.config) {
          bb = jsfragment.config.bgColor || ''
        }
        if (bb) {
          bgcolor = bb
        }
      }

      let filter = (node) => {
        if (
          this.ignoreclass &&
          this.ignoreclass !== '' &&
          node.getAttribute &&
          (node.getAttribute('class') === this.ignoreclass ||
            node.getAttribute('class') === 'el-loading-mask' ||
            node.getAttribute('class') === 'vue-ruler-section')
        ) {
          return false
        } else {
          return true
        }
      }
      showLoading()

      imageLoad(dom)
      domtoimage
        .toPng(dom, {
          style: { overflow: 'hidden' },
          height: height,
          bgcolor: bgcolor,
          filter: filter,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          let pageHeight =
            new Decimal(width)
              .div(new Decimal(841.89))
              .mul(new Decimal(595.28))
              .toNumber() || 0

          let totalHeight = height

          let position = 0

          let imgWidth = 841.89

          let imgHeight =
            new Decimal(841.89)
              .div(new Decimal(width))
              .mul(new Decimal(height))
              .toNumber() || 0

          let pdf = new JsPDF('landscape', 'pt', 'a4')
          pdf.setFillColor(bgcolor)
          pdf.setDrawColor(bgcolor)
          pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
          while (totalHeight > 0) {
            pdf.addImage(
              pageData,
              'JPEG',
              0,
              position,
              imgWidth,
              imgHeight,
              '',
              'FAST'
            )
            totalHeight = totalHeight - pageHeight
            position = position - 595.28
            // 避免添加空白页
            if (totalHeight > 0) {
              pdf.addPage()
              pdf.setFillColor(bgcolor)
              pdf.setDrawColor(bgcolor)
              pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
            }
          }
          pdf.save(title + '.pdf')
          pdf = null
          closeLoading()
        })
        .catch((e) => {
          // console.log(e)
        })
    },
    exportDashboard() {
      if (!this.instance) {
        return
      }
      // 导出仪表板或者图表组件
      let title = this.sharetitle || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      this.getPdf(title)
    },
    exportDashboardImage() {
      if (!this.instance) {
        return
      }
      let title = this.sharetitle || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      let dom = this.instance.$el
      if (this.selector && this.selector !== '' && this.instance.$el) {
        dom = this.instance.$el.querySelector(this.selector)
      }
      if (!dom) {
        return
      }
      const options = {
        target: dom,
        text: '',
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }

      let loadingInstance = null
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        if (loadingInstance) {
          loadingInstance.close()
        }
      }
      let height = dom.scrollHeight
      let themeId = this.themeId
      if (!themeId || themeId === '') {
        themeId = 'white'
      }
      let bgcolor = '#fff'
      bgcolor = themeFacade[themeId].dashboardbg

      let jsfragment = this.jsfragment || ''
      if (jsfragment) {
        if (typeof jsfragment === 'string') {
          jsfragment = JSON.parse(jsfragment)
        }
      }
      if (jsfragment) {
        let bb = ''
        if (jsfragment.config) {
          bb = jsfragment.config.bgColor || ''
        }
        if (bb) {
          bgcolor = bb
        }
      }

      let filter = (node) => {
        if (
          this.ignoreclass &&
          this.ignoreclass !== '' &&
          node.getAttribute &&
          (node.getAttribute('class') === this.ignoreclass ||
            node.getAttribute('class') === 'el-loading-mask' ||
            node.getAttribute('class') === 'vue-ruler-section' ||
            node.getAttribute('class') === 'vue-ruler-section')
        ) {
          return false
        } else {
          return true
        }
      }
      showLoading()
      imageLoad(dom)
      domtoimage
        .toPng(dom, {
          height: height,
          bgcolor: bgcolor,
          filter: filter,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          let link = document.createElement('a')
          document.body.appendChild(link)
          link.setAttribute('type', 'hidden')
          link.download = title + '.png'
          link.href = pageData
          link.click()
          setTimeout(() => {
            document.body.removeChild(link)
          }, 1000)
          closeLoading()
        })
    },
  },
  beforeDestroy() {
    this.instance = null
  },
}
</script>

<style lang="scss" scoped>
.sharemore {
  display: inline-block;
}
.sharemore-button {
  ::v-deep .el-button--text {
    color: #666 !important;
    background-color: transparent;
    border-color: transparent;
    &:hover {
      color: #4b6eef !important;
      background-color: transparent;
      border-color: transparent;
    }
  }
}
.btn {
  height: 32px;
  font-size: 14px;
}
::v-deep .el-popover {
  padding: 0 12px;
}
.sharemore .popover- > div {
  color: #333435;
}
</style>

<template>
  <div
    class="dbwidget"
    style="height: 100vh; width: 100vw"
    :theme="currentThemeId"
  >
    <chart-run-widget :dataJson="dataJson" ref="runchart" />
  </div>
</template>

<script>
import service from '@/api/data.js'
import DragGridLayout from '@/components/GridLayout/DragGridLayout'
import {
  getUrlParam,
  domAutoScroll,
  scrollIntoElement,
  imageLoad,
} from '@/utils/index'
import { _printSnapshot } from '@/api/snapshot.js'
import domtoimage from 'dom-to-image'
import storage from '@/utils/storage'

export default {
  name: 'dbwidget',
  data() {
    return {
      t: '',
      d: '',
      data: {},
      dataJson: {},
      currentThemeId: 'white',
    }
  },
  components: {
    DragGridLayout,
  },
  created() {},
  mounted() {
    storage.setItem(storage.GFS, '')
    storage.setItem(storage.VGFS, '')
    let interval = parseInt(
      this.$route.query.interval || getUrlParam('interval') || 5
    )
    if (isNaN(interval)) {
      interval = 5
    }
    this.d = this.$route.query.d
    this.t = this.$route.query.t
    this.$nextTick(() => {
      this.getDbData({ tenantId: this.t, id: this.d })
    })

    window.printSnapshot = () => {
      return this.printSnapshot()
    }

    this.autoScroll = this.$route.query.autoScroll || getUrlParam('autoScroll')
    this.autoScrollStep =
      this.$route.query.autoScrollStep || getUrlParam('autoScrollStep')

    if (this.autoScroll) {
      setTimeout(() => {
        let dom = document.body.querySelector('div[compId]')
        domAutoScroll(dom, this.autoScrollStep)
      }, 5000)
    }
    scrollIntoElement(
      this.$route.query.anchorPoint || getUrlParam('anchorPoint')
    )
  },
  beforeDestroy() {
    let tt = document
    if (this.$refs.dbchart) {
      tt = this.$refs.dbchart
    }
    let arr = tt.querySelectorAll('div[compId]')
    if (arr) {
      for (let a of arr) {
        a.setAttribute('style', 'background-image:none;')
      }
    }
  },
  methods: {
    printSnapshot() {
      let obj = this.$refs.dbchart
      if (obj === null || obj === undefined) {
        return
      }
      let storyobj = obj.querySelector('.storypageprivew')
      if (storyobj) {
        obj = storyobj
      }

      let object = obj
      let height = object.scrollHeight || object.offsetHeight
      // let width = object.scrollWidth || object.offsetWidth
      imageLoad(object)
      domtoimage
        .toPng(object, {
          style: { overflow: 'hidden' },
          height: height,
          filter: null,
          background: null,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          _printSnapshot({ t: this.t, p: this.p, d: this.d, content: pageData })
        })
        .catch((e) => {
          // console.log(e)
        })
    },
    getDbData(data) {
      service._getDbviewData(data).then((res) => {
        this.data = res.data.item || {}
        this.currentThemeId = this.data.themeId || 'white'
        this.makeComponent()
        this.dataJson = this.data || []
      })
    },
  },
}
</script>

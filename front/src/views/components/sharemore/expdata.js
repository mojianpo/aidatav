import domtoimage from 'dom-to-image'
import themeFacade from '@/utils/themeFacade'
import { Loading } from 'element-ui'
import { imageLoad } from '@/utils/index'
import ofd from '@/api/ofd'

export function exportImage(defaultOption) {
  let option = {
    title: '',
    selector: '',
    ignoreclass: '',
    themeId: 'white',
  }
  if (!option) {
    option = {}
  }
  Object.assign(option, defaultOption)
  if (!option || !option.instance) {
    return
  }

  let instance = option.instance
  let title = option.title || ''
  title = title + '_' + new Date().getTime()
  let dom = instance.$el
  if (option.selector && option.selector !== '') {
    dom = instance.$el.querySelector(option.selector)
  }
  if (!dom) {
    return
  }
  const options = {
    target: dom,
    text: '',
    lock: true,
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
  let themeId = option.themeId
  if (!themeId || themeId === '') {
    themeId = 'white'
  }
  let bgcolor = '#fff'
  bgcolor = themeFacade[themeId].dashboardbg
  let filter = (node) => {
    if (
      option.ignoreclass &&
      option.ignoreclass !== '' &&
      node.getAttribute &&
      (node.getAttribute('class') === option.ignoreclass ||
        node.getAttribute('class') === 'el-loading-mask')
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
}

export function exportOfd(data) {
  const options = {
    target: document.body,
    text: '',
    lock: true,
    fullscreen: true,
    spinner: 'none',
    background: 'rgba(0,0,0,0)',
  }
  let loadingInstance = null

  function showLoading() {
    loadingInstance = Loading.service(options)
  }

  function closeLoading() {
    if (loadingInstance) {
      loadingInstance.close()
      loadingInstance = null
    }
  }
  showLoading()
  ofd._pdf2ofd(data).then((res) => {
    let value = res.data || []
    let name = data.name || ''
    let index = name.lastIndexOf('.pdf')
    if (index > 0) {
      name = name.substring(0, index)
    }
    if (!name) {
      name = new Date().getTime() + ''
    }
    let fileName = name + '.ofd'
    let blob = new Blob([value], { type: 'application/octet-stream' })
    let downloadElement = document.createElement('a')
    let href = window.URL.createObjectURL(blob)
    downloadElement.href = href
    downloadElement.download = fileName
    document.body.appendChild(downloadElement)
    downloadElement.click()
    setTimeout(() => {
      document.body.removeChild(downloadElement)
      window.URL.revokeObjectURL(href)
    }, 1000)
    closeLoading()
  })
}

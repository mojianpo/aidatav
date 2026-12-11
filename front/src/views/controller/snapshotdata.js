import { _saveSnapshot } from '@/api/snapshot'
import domtoimage from 'dom-to-image'
import themeFacade from '@/utils/themeFacade'
import { imageLoad } from '@/utils/index'
import $ from 'jquery'

export function saveSnapshot(compId, compType, dom, themeId) {
  if (typeof dom === 'string') {
    dom = document.getElementById(dom)
  }
  if (!dom) {
    return new Promise(function (resolve, reject) {
      resolve({})
    })
  }
  if (dom.children && dom.children.length > 0) {
    if (dom.children[0].className === 'image-chart') {
      let t = dom.getElementsByClassName('el-image__inner')
      dom = t[t.length - 1]
    } else if (dom.children[0].className === 'carousel-chart') {
      let t = dom.getElementsByClassName('el-carousel el-carousel--horizontal')
      dom = t[t.length - 1]
      dom = dom.getElementsByClassName(
        'el-carousel__item is-active is-animating'
      )[0]
    }
  }
  if (!themeId || themeId === '') {
    themeId = 'white'
  }
  let bgcolor = '#fff'
  if (compType === 0) {
    bgcolor = themeFacade[themeId].dashboardbg
  } else {
    bgcolor = themeFacade[themeId].dashboardbg
  }
  let cc = $('div[compId]').css('background-color')
  if (cc && cc !== 'transparent') {
    bgcolor = cc
  }

  let height = dom.scrollHeight || dom.offsetHeight
  // let width = dom.scrollWidth || dom.offsetWidth
  let filter = (node) => {
    return node.tagName !== 'IFRAME'
  }
  return new Promise(function (resolve, reject) {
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
        dom = null
        let data = { compId: compId, compType: compType, icon: pageData }
        _saveSnapshot(data).then((res) => {
          data = null
          resolve(res)
        })
      })
      .catch((error) => {
        console.warn(error)
        dom = null
        resolve({})
      })
  })
}

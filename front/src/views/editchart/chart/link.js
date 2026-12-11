import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'
import * as d3 from 'd3'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type
    result.dataJson = json

    let obj = chartSrv.mergeAttrs(json.type, attrs)
    result.obj = obj

    result.init = (el, mode, themeId) => {
      let del = d3.select(el)
      del.selectAll('div').remove()
      let html = '<span>' + obj.text + '</span>'

      let div = del
        .append('div')
        .style('height', '100%')
        .style('width', '95%')
        .style('display', 'flex')
        .style('flex-direction', 'row')
        .style('align-items', 'center')
        .style('justify-content', function () {
          return obj.titlePosition
        })
        .style('font-size', obj.fontSize + 'px')
        .style('color', obj.color)
        .style('margin', '0 auto')
        .style('text-align', 'center')
        .style('overflow', 'auto')
        .style('overflow-y', 'hidden')
        .style('cursor', 'pointer')
        .style('white-space', 'nowrap')
        .style('font-weight', function () {
          if (obj.fontweight) {
            return 'bold'
          } else {
            return 'normal'
          }
        })
        .attr('title', function (d, index) {
          return obj.text
        })

      if (obj.elicon && obj.elicon !== '') {
        div
          .append('i')
          .attr('class', obj.elicon)
          .style('font-size', obj.fontSize + 'px')
          .style('color', obj.color)
          .on('click', function () {
            let url = obj.url
            let openmethod = obj.openmethod
            if (url && url.length > 0) {
              window.open(url, openmethod)
            }
            return false
          })
      }

      let span = div
        .append('span')
        .style('padding', '5px')

        .html(function (d, index) {
          return html
        })
      span.on('click', function () {
        let url = obj.url
        let openmethod = obj.openmethod
        if (url && url.length > 0) {
          window.open(url, openmethod)
        }
        return false
      })
    }

    result.disposeDom = function (el) {}
    result.json = json

    return result
  }
}

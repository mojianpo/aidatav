import * as d3 from 'd3'
import service from '@/api/data.js'
import $ from 'jquery'

function WeatherUI (obj) {
  this.obj = obj
  this.$timer = null
}

WeatherUI.prototype.init = function () {
  var self = this
  d3.select(self.obj.el).selectAll('.weather').remove()

  let json = {
    url: self.obj.url,
    method: self.obj.method,
    contentType: self.obj.contentType,
    headers: self.obj.requestheader,
    body: self.obj.requestbody,
    resEncoding: self.obj.resEncoding || 'UTF-8'
  }

  if (json.url && json.url !== 'http://') {
    service._restApiSimpleQuery(json).then(res => {
      let data = res.data
      this.commandShow(data)
    })
  }
}
WeatherUI.prototype.commandShow = function (data) {
  var self = this
  let del = d3.select(self.obj.el)
  del.selectAll('.weather').remove()

  let html = ''
  if (data !== null && data !== undefined) {
    if (typeof data !== 'string') {
      try {
        html = JSON.stringify(data, null, '\t')
      } catch (e) {
        html = data
      }
    } else {
      html = data
    }
  }
  if (html) {
    let div = del
      .append('div')
      .attr('class', 'weather')
      .style('align-self', 'stretch')
      .style('vertical-align', 'middle')
      .style('text-align', 'center')
      .style('overflow', 'auto')
      .style('width', '100%')
    div.html(function (d, index) {
      let text = ''
      let du = ''
      let image = ''
      let city = ''
      try {
        let json = JSON.parse(html) || {}
        let weatherinfo = json.weatherinfo || {}
        city = weatherinfo.city || ''
        du = weatherinfo.temp1 || ''
        text = weatherinfo.weather || ''
        image = weatherinfo.img1 || ''
      } catch (e) { }
      let opentext = self.obj.opentext
      let openimg = self.obj.openimg
      let opendu = self.obj.opendu
      let opencity = self.obj.opencity
      let imgprefix = self.obj.imgprefix || ''
      if (!imgprefix) {
        let tmp = text
        if (tmp.length > 2) {
          if (tmp.startsWith('雷阵雨')) {
            tmp = '雷阵雨'
          } else {
            tmp = tmp.substring(0, 2)
            if (tmp.endsWith('转')) {
              tmp = tmp.substring(0, 1)
            }
          }
        }

        if (tmp.indexOf('霾') >= 0) {
          tmp = '霾'
        } else if (tmp.indexOf('雾') >= 0) {
          tmp = '雾'
        }

        image = window.btoa(encodeURIComponent(tmp)).toLowerCase() + '.png'
        imgprefix = window.g.vue_app_media_api + '/global/img/tianqi/'
      }
      let labelcolor = self.obj.labelcolor
      let labelfontSize = self.obj.labelfontSize
      let selfstyle = self.obj.selfstyle || ''
      let imageSize = labelfontSize / 1.2
      if (imageSize < 15) {
        imageSize = 15
      }

      let opencityhtml = `<div style="margin: 0 5px 0 0;">${city}</div>`
      let opentexthtml = `<div style="margin: 0 5px 0 0;">${text}</div>`
      let openduhtml = `<div style="margin: 0 5px 0 0;">${du}</div>`
      let openimagehtml = `<img style="overflow: hidden;width: auto;margin: 0 5px 0 0;max-width:${imageSize}px;" src="${imgprefix}${image}" />`
      if (!opentext) {
        opentexthtml = ''
      }
      if (!openimg) {
        openimagehtml = ''
      }
      if (!opencity) {
        opencityhtml = ''
      }
      if (!opendu) {
        openduhtml = ''
      }

      return `<div style="padding: 0;margin:0;overflow: auto;width: 100%;height:100%;display:flex;flex-direction:row;justify-content:flex-end;align-items:center;font-size: ${labelfontSize}px;color: ${labelcolor};${selfstyle}" >${opencityhtml}${opentexthtml}${openimagehtml}${openduhtml}</div>`
    })
    if (self.obj.customJs) {
      try {
        // eslint-disable-next-line no-new-func
        let func = new Function('d3', '$', 'obj', 'el', 'html', self.obj.customJs)
        func(d3, $, self.obj, div, html)
      } catch (e) { }
    }
  }
}

WeatherUI.prototype.dispose = function () {
  var self = this
  if (self.$timer) {
    clearInterval(self.$timer)
    self.$timer = null
  }

  d3.select(self.obj.el).selectAll('.weather').remove()
}
export { WeatherUI }

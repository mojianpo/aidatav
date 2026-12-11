import * as d3 from 'd3'
import service from '@/api/data.js'

function AjaxUI (obj) {
  this.obj = obj
  this.$timer = null
}

AjaxUI.prototype.init = function () {
  var self = this
  d3.select(self.obj.el).selectAll('.ajax').remove()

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
AjaxUI.prototype.commandShow = function (data) {
  var self = this
  let del = d3.select(self.obj.el)
  let renderType = self.obj.renderType
  del.selectAll('.ajax').remove()

  let html = ''
  if (data !== null && data !== undefined) {
    if (typeof data !== 'string') {
      try {
        html = JSON.stringify(data, null, '\t')
      } catch (e) {
        html = data
      }
    } else {
      if ((data && data.indexOf('{') === 0) || data.indexOf('[') === 0) {
        try {
          html = JSON.stringify(JSON.parse(data), null, '\t')
        } catch (e) {
          html = data
        }
      } else {
        html = data
      }
    }
  }
  if (html.replace) {
    html = html.replace(/[<]/g, '&lt;')
    html = html.replace(/[>]/g, '&gt;')
    html = html.replace(/[\n]/g, '<br/>')
    html = html.replace(/[\s]/g, '&nbsp;&nbsp;')
  }

  if (renderType === 'image') {
    let div = del
      .append('div')
      .attr('class', 'ajax')
      .style('align-self', 'stretch')
      .style('vertical-align', 'middle')
      .style('text-align', 'center')
      .style('padding', '10px')
      .style('overflow', 'auto')
      .style('width', '100%')
    div.html(function (d, index) {
      return '<img style="overflow: auto;width: 80%" src="' + html + '" />'
    })
  } else if (renderType === 'text') {
    let div = del
      .append('div')
      .attr('class', 'ajax')
      .style('align-self', 'stretch')
      .style('vertical-align', 'top')
      .style('text-align', 'left')
      .style('padding', '10px')
      .style('overflow', 'auto')
      .style('word-wrap', 'break-word')
      .style('white-space', 'normal')
      .style('width', '100%')
    div.html(function (d, index) {
      return '<code style="overflow: auto;word-wrap:break-word;white-space:normal;">' + html + '</code>'
    })
  } else if (renderType === 'html') {
    let div = del
      .append('div')
      .attr('class', 'ajax')
      .style('align-self', 'stretch')
      .style('vertical-align', 'top')
      .style('text-align', 'left')
      .style('padding', '10px')
      .style('overflow', 'auto')
      .style('word-wrap', 'break-word')
      .style('white-space', 'normal')
      .style('width', '100%')
    div.html(function (d, index) {
      return html
    })
  }
}

AjaxUI.prototype.dispose = function () {
  var self = this
  if (self.$timer) {
    clearInterval(self.$timer)
    self.$timer = null
  }

  d3.select(self.obj.el).selectAll('.ajax').remove()
}
export { AjaxUI }

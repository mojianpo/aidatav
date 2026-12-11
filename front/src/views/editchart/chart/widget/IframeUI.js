import * as d3 from 'd3'

function IframeUI (dataParam) {
  this.dataParam = dataParam
  this.url = this.dataParam.paramObj.url || ''
  this.frameid = this.dataParam.paramObj.frameid || ''
}

IframeUI.prototype.init = function () {
  let self = this
  d3.select(self.dataParam.$el)
    .selectAll('iframe')
    .remove()

  if (this.$timer) {
    this.$timer.stop()
    this.$timer = null
  }

  d3.select(self.dataParam.$el)
    .append('iframe')
    .attr('id', self.frameid)
    .attr('width', '100%')
    .attr('height', '100%')
    .style('width', '100%')
    .style('height', '100%')
    .style('border', 'none')
    .style('background-color', 'transparent')
    .style('visibility', 'hidden')
    .attr('frameborder', '0')
    .attr('allowTransparency', 'true')
    .attr('src', function () {
      if (self.url.indexOf('/') === 0) {
        return window.g.vue_app_url + self.url
      }
      return self.url
    })

  setTimeout(() => {
    d3.select(self.dataParam.$el).select('iframe').style('visibility', '')
  }, 1000)
}
IframeUI.prototype.clearTime = function () {
  if (this.$timer) {
    this.$timer.stop()
    this.$timer = null
  }
}
export { IframeUI }

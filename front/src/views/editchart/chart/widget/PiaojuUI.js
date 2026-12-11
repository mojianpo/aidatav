import * as d3 from 'd3'
import $ from 'jquery'
import * as echarts from 'echarts'
import { numberGolbalFormat } from '@/utils/index.js'
import JsBarcode from 'jsbarcode'
/* eslint-disable */

function PiaojuUI (obj, dataParam, context) {
  this.obj = obj
  this.dataParam = dataParam
  this.context = context
}

PiaojuUI.prototype.init = function () {
  var self = this
  let del = d3.select(self.obj.el)
  del.innerHTML = ''

  let srcdata = JSON.stringify(self.dataParam.srcdata || [])
  let data = JSON.stringify(self.dataParam.data || [])
  let content = self.obj.html || ''

  self.context.ftl(srcdata, data, content).then((res) => {
    let html = res.data.data || ''
    del.html(() => {
      return html
    })
    if (self.obj && self.obj.functionJs) {
      let funcObj = null
      try {
        // eslint-disable-next-line no-new-func
        funcObj = new Function('dataParam', 'd3', '$', 'echarts', 'numberGolbalFormat', 'el', 'self', 'JsBarcode', self.obj.functionJs)
        funcObj(self.dataParam, d3, $, echarts, numberGolbalFormat, self.obj.el, self.context, JsBarcode)
      } catch (ex) {
        console.warn('code', self.obj.functionJs)
        console.warn('error', ex)
      }
    }
  })
}

PiaojuUI.prototype.dispose = function () {
  var self = this
  if (self.$timer) {
    clearInterval(self.$timer)
    self.$timer = null
  }
  self.obj.el.innerHTML = ''
}
export { PiaojuUI }

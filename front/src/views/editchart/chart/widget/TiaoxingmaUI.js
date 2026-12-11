import * as d3 from 'd3'
import { replaceDyVars, replaceUrlVars } from '@/utils/index.js'
import JsBarcode from 'jsbarcode'
/* eslint-disable */

function TiaoxingmaUI(obj, dataParam, context) {
  this.obj = obj
  this.dataParam = dataParam
  this.context = context
}

TiaoxingmaUI.prototype.init = function () {
  let self = this
  let el = self.obj.el
  d3.select(el).html(function () {
    return '<canvas id="barcode"></canvas>'
  })
  let content = self.obj.content || ''
  if (!content) {
    return
  }
  let data = self.dataParam.srcdata || []
  if (self.obj.varreplace) {
    if (data.length > 0) {
      content = replaceDyVars(data, content)
    }
    content = replaceUrlVars(content)
  }

  function removeUndefinedProps(obj) {
    for (var prop in obj) {
      if (obj.hasOwnProperty(prop) && obj[prop] === undefined) {
        delete obj[prop]
      }
    }
  }

  let settings = {
    width: 2,
    height: self.obj.barHeight || 40,
    displayValue: self.obj.displayValue,
    text: content,
    textAlign: !self.obj.displayValue ? null : self.obj.textAlign,
    textPosition: !self.obj.displayValue ? null : self.obj.textPosition,
    textMargin: self.obj.textMargin,
    fontSize: self.obj.fontSize || 20,
    background: self.obj.background || '#fff',
    lineColor: self.obj.lineColor || '#000',
    margin: self.obj.barMargin,
    flat: false
  }

  removeUndefinedProps(settings)
  setTimeout(() => {
    if (el && el.querySelector) {
      JsBarcode(el.querySelector('#barcode'), content, settings)
    }
  }, 100)

}

TiaoxingmaUI.prototype.dispose = function () {
  var self = this
  if (self.$timer) {
    clearInterval(self.$timer)
    self.$timer = null
  }
  self.obj.el.innerHTML = ''
}
export { TiaoxingmaUI }

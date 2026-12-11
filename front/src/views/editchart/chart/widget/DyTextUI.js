import * as d3 from 'd3'
import $ from 'jquery'
import * as echarts from 'echarts'
import 'echarts-liquidfill'
import 'echarts-gl'
import flvjs from 'flv.js'
import {
  _flvstreamUrl
} from '@/api/flvstream.js'
import boot from '@/utils/jquery.bootstrap.newsbox.js'
import {
  numberGolbalFormat,
  replaceDyVars,
  replaceUrlVars,
  marquee,
  fullscreen
} from '@/utils/index.js'
import {
  formatDate
} from '@/utils/commonDate.js'
import * as _ from 'lodash'
boot()

function DyTextUI(obj, dataParam, context) {
  this.obj = obj
  this.dataParam = dataParam
  this.context = context
}

DyTextUI.prototype.init = function () {
  var self = this
  if (!self.obj) {
    return
  }
  if (!self.obj.refreshData || self.context.goone === 0) {
    let del = d3.select(self.obj.el)

    del.innerHTML = ''
    del.html(function (d, index) {
      if (self.obj.varreplace) {
        let html = self.obj.html || ''
        let data = self.dataParam.srcdata || []
        if (data.length > 0) {
          html = replaceDyVars(data, html)
        }
        html = replaceUrlVars(html)
        return html || ''
      }

      return self.obj.html || ''
    })
  }

  if (self.obj && self.obj.functionJs) {
    let funcObj = null
    try {
      // eslint-disable-next-line no-new-func
      funcObj = new Function('dataParam', 'd3', '$', 'flvjs', '_flvstreamUrl', '_', 'echarts', 'numberGolbalFormat', 'marquee', 'el', 'self', 'formatDate', 'fullscreen', self.obj.functionJs)
      funcObj(self.dataParam, d3, $, flvjs, _flvstreamUrl, _, echarts, numberGolbalFormat, marquee, self.obj.el, self.context, formatDate, fullscreen)
    } catch (ex) {
      console.warn('code', self.obj.functionJs)
      console.warn('error', ex)
    }
  }
}

DyTextUI.prototype.dispose = function () {
  var self = this
  if (self.$timer) {
    clearInterval(self.$timer)
    self.$timer = null
  }

  if (!self.obj.refreshData || self.context.goone === 0) {
    self.obj.el.innerHTML = ''
  }
}
export {
  DyTextUI
}

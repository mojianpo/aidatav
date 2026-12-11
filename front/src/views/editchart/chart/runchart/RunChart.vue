<template>
  <div
    class="run-chart dvi-widget"
    ref="runchartDom"
    :notitle="notitle"
    :titleAble="titleAble"
    @mouseenter="mouseenter"
    @mouseleave="mouseleave"
    :style="rootStyle"
  >
    <component
      :is="borderName"
      :color="borderColor"
      :radius="borderRadius"
      style="z-index: 1"
      ref="borderComp"
    >
      <component
        :is="titleName"
        v-if="titleAble"
        v-show="titleShow"
        :title="dataJsontitle"
        :color="titleColor"
        :mode="mode"
        :more="more"
        :moreurl="moreurl"
        :moreEvents="moreEvents"
        :dataJson="dataJson"
        :titleFontColor="titleFontColor"
        :titleFontSize="titleFontSize"
        ref="titleComp"
        :style="titleStyle"
      />
      <div class="chart_content" :style="contentStyle">
        <component
          :is="stepcompName"
          :mode="mode"
          :dataJson="dataJson"
          @rebindClickEvent="rebindClickEvent"
          @rightmenuevent="rightmenuevent"
          @closerightmenu="closerightmenu"
          @loadelement="loadelement"
          :style="style"
          ref="runChartElement"
          v-if="!nodataAble"
        ></component>
        <no-data-view
          v-if="nodataAble"
          :show="nodataShow"
          :themeId="themeId"
          :fontColor="titleFontColor"
          :fontSize="titleFontSize"
        ></no-data-view>
      </div>
      <drill-down
        v-if="isShowDialog"
        :drillLst="drillLst"
        :jumpLst="jumpLst"
        :pos="pos"
        :dataJson="dataJson"
        :rightlv="rightlv"
        @drillrightmenu="drillrightmenu"
        @closerightmenu="closerightmenu"
        @jumprightmenu="jumprightmenu"
        ref="drilldown"
      />
      <el-dialog
        class="iframedialog"
        :visible.sync="isShowJumpDialog"
        :close-on-click-modal="true"
        @close="closeDialog"
        append-to-body
        ref="iframedialog"
      >
        <iframe
          ref="jumpIframe"
          id="jumpIframe"
          :src="jumpurl"
          frameborder="0"
          allowTransparency="true"
          style="
            border: 0;
            background-color: transparent;
            width: 100%;
            height: 100%;
          "
          width="100%"
          height="100%"
        ></iframe>
      </el-dialog>
    </component>
    <video
      class="run_video"
      autoplay
      loop
      muted
      width="100%"
      height="100%"
      style="object-fit: fill; pointer-events: none; z-index: 0"
      :src="bgVideoUrl"
      v-if="mode === 'preview' && dataJson && dataJson.bgVideoUrl"
    ></video>
  </div>
</template>

<script>
/*eslint-disable */
import { filterData } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

import dataService from '@/api/data'
import chartFacade from '../chartFacade.js'
import functionfacade from '../../functionRun/functionfacade.js'
import {
  getUrlParam,
  formatVar,
  formatBg,
  formatVideo,
  deepMerge,
  urlImageToBase64,
} from '@/utils/index.js'
import bus from '@/utils/bus.js'
import drillDown from '../comp/drillDown.vue'
import NoDataView from '@/components/NoDataView/index.vue'
import { buildDDMenus, buildJumpMenus } from '@/utils/rmDataConverter.js'

import themeFacade from '@/utils/themeFacade'
import axios from 'axios'
import storage from '@/utils/storage.js'

import rightmenu from '@/components/rightmenu/index.js'
import {
  animationFunWidget,
  animationFunWidgetClose,
} from '@/utils/animationFun/index.js'
import anime from 'animejs'
import $ from 'jquery'

import drawMixindialog from '@/mixin/drawMixindialog.js'

export default {
  name: 'runChart_' + new Date().getTime() + Math.floor(Math.random() * 100),
  mixins: [drawMixindialog],
  props: {
    drag: Boolean,
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      },
    },
    jsfragment: {
      type: String,
    },
  },
  data() {
    return {
      source: axios.CancelToken.source(),
      loadingfilter: false,
      nodataAble: false,
      nodataShow: true,
      extra: {},
      isShowJumpDialog: false,
      jumpurl: '',
      css: '',
      borderName: 'borderBoxNone',
      titleName: 'titleBoxNone',
      borderColor: [],
      borderRadius: '0px',
      titleColor: [],
      compName: 'noneChart',
      dataParam: {},
      isShowDialog: false,
      drillLst: [],
      jumpLst: [],
      pos: { x: 0, y: 0 },
      rightlv: { label: '', value: '' },
      forbidUpdate: false,
      themeId: 'white',
      themeRefreshFlag: false,
      intervalSeconds: 0,
      autofreshTimer: null,
      titleFontSize: null,
      titleFontColor: null,
      addfieldList: [],
      titleParam: {},
      srcParam: {},
      watchDataJsonRun: true,
    }
  },
  computed: {
    bgVideoUrl() {
      let url = ''
      if (this.dataJson && this.dataJson.bgVideoUrl) {
        url = this.dataJson.bgVideoUrl
        url = formatVideo(url)
      }
      return url
    },
    stepcompName() {
      if (!this.compName || this.compName === 'noneChart') {
        return 'noneChart'
      } else {
        let v = this.compName
        return () => import(/* webpackChunkName: 'chart' */ `../comp/${v}.vue`)
      }
    },
    dataJsontitle() {
      if (!this.dataJson) {
        return ''
      }
      let title = this.dataJson.title || ''
      let dd = null
      if (this.dataJson.ds && this.dataJson.ds.dd) {
        dd = this.dataJson.ds.dd
      }
      if (dd && dd.length > 0) {
        title += '['
        dd.forEach((e, index) => {
          if (!e.ignore) {
            if (index > 0) {
              title += ' → '
            }
            title += e.fieldName + ':' + e.fieldValue
          }
        })
        title += ']'
        if (title === '[]') {
          title = ''
        }
      }
      if (title) {
        title = formatVar(title, this.titleParam)
      }
      return title
    },
    more() {
      if (!this.dataJson) {
        return ''
      }
      let more = this.dataJson.more || ''
      return more
    },
    moreEvents() {
      if (!this.dataJson) {
        return ''
      }
      let moreEvents = this.dataJson.moreEvents || ''
      return moreEvents
    },
    moreurl() {
      if (!this.dataJson) {
        return ''
      }
      let moreurl = this.dataJson.moreurl || ''
      if (!moreurl) {
        return ''
      }
      if (moreurl) {
        moreurl = formatVar(moreurl, this.titleParam)
      }

      if (moreurl.indexOf('/') === 0) {
        moreurl = window.g.vue_app_url + moreurl
      }

      let pos = moreurl.indexOf('#')
      if (pos > 0) {
        let preurl = moreurl.substr(0, pos)
        let ppos = preurl.indexOf(window.g.vue_app_url + '/index.html')
        if (ppos >= 0) {
          if (preurl.indexOf('?') > 0) {
            preurl = preurl + '&_time=' + new Date().getTime()
          } else {
            preurl = preurl + '?_time=' + new Date().getTime()
          }
          moreurl = preurl + moreurl.substr(pos)
        }
      }
      let path = this.$route.path
      if (path === '/') {
        return ''
      }

      return moreurl
    },
    rootStyle() {
      let style = {}
      if (this.mode !== 'preview') {
        let bg = themeFacade[this.themeId].dashboardbg
        style['background-color'] = bg + '!important'
      }
      if (
        this.dataJson.bgFullColor &&
        this.dataJson.bgFullColor !== 'rgba(0, 0, 0, 0)'
      ) {
        style['background-color'] = this.dataJson.bgFullColor
      }
      return style
    },
    titleStyle() {
      let style = {}
      style['text-overflow'] = 'ellipsis'

      if (this.borderName && this.borderName === 'borderBox1') {
        style['top'] = '5px'
      }
      if (this.dataJson) {
        if (this.dataJson.titlefontweight) {
          style['font-weight'] = this.dataJson.titlefontweight
        }
        if (this.dataJson.titleTop) {
          style['top'] = (this.dataJson.titleTop || 0) + 'px'
        }
        let cc = 0
        if (this.dataJson.titleLeft) {
          cc = cc + (this.dataJson.titleLeft || 0)
          style['left'] = (this.dataJson.titleLeft || 0) + 'px'
        }
        if (this.dataJson.titleRight) {
          cc = cc + (this.dataJson.titleRight || 0)
          style['right'] = (this.dataJson.titleRight || 0) + 'px'
        }
        if (cc) {
          style['width'] = 'calc( 100% - ' + cc + 'px)'
        }
        if (this.dataJson.titleshadow) {
          style['box-shadow'] = this.dataJson.titleshadow
        }
        if (this.dataJson.titlebg) {
          let borderImage = formatBg(this.dataJson.titlebg)
          if (borderImage.indexOf('http:') === 0) {
            borderImage = urlImageToBase64(borderImage)
          }
          if (borderImage.startsWith('linear')) {
            style['background-image'] = borderImage
          } else {
            style['border'] = '1px solid transparent'
            style['border-image'] = 'url(' + borderImage + ') 1 fill'
          }
        }
      }
      return style
    },
    notitle() {
      function filterValue(key, attrs) {
        for (let attr of attrs) {
          if (attr.key === key) {
            return attr.value
          }
        }
        return null
      }

      const panelJson = chartSrv.paneByType(this.dataJson.type)
      if (panelJson) {
        let tmpAttrs = chartSrv.formatAttrs(panelJson.attrs())
        for (let attr of tmpAttrs) {
          for (let t of attr.items) {
            let key = t.key
            let v = filterValue(key, this.dataJson.attrs || [])
            if (v !== null && v !== undefined) {
              t.value = v
            }
            if (
              key === 'titlehidden' &&
              (t.value === true ||
                t.value === 1 ||
                t.value === '1' ||
                t.value === 'true')
            ) {
              return true
            }
          }
        }
      }

      return false
    },
    titleShow() {
      function filterValue(key, attrs) {
        for (let attr of attrs) {
          if (attr.key === key) {
            return attr.value
          }
        }
        return null
      }
      if (
        this.dataJson &&
        this.dataJsontitle &&
        this.dataJsontitle.length > 0
      ) {
        const panelJson = chartSrv.paneByType(this.dataJson.type)
        if (panelJson) {
          let tmpAttrs = chartSrv.formatAttrs(panelJson.attrs())
          for (let attr of tmpAttrs) {
            for (let t of attr.items) {
              let key = t.key
              let v = filterValue(key, this.dataJson.attrs || [])
              if (v !== null && v !== undefined) {
                t.value = v
              }
              if (
                key === 'titlehiddenSwitch' &&
                (t.value === true ||
                  t.value === 1 ||
                  t.value === '1' ||
                  t.value === 'true')
              ) {
                return false
              }
            }
          }
        }
        return true
      } else {
        return false
      }
    },

    titleAble() {
      function filterValue(key, attrs) {
        for (let attr of attrs) {
          if (attr.key === key) {
            return attr.value
          }
        }
        return null
      }
      if (
        this.dataJson &&
        this.dataJsontitle &&
        this.dataJsontitle.length > 0
      ) {
        const panelJson = chartSrv.paneByType(this.dataJson.type)
        if (panelJson) {
          let tmpAttrs = chartSrv.formatAttrs(panelJson.attrs())
          for (let attr of tmpAttrs) {
            for (let t of attr.items) {
              let key = t.key
              let v = filterValue(key, this.dataJson.attrs || [])
              if (v !== null && v !== undefined) {
                t.value = v
              }
              if (
                key === 'titlehidden' &&
                (t.value === true ||
                  t.value === 1 ||
                  t.value === '1' ||
                  t.value === 'true')
              ) {
                return false
              }
            }
          }
        }
        return true
      } else {
        return false
      }
    },
    style() {
      let style = {}
      style.height = '100%'
      style.width = '100%'
      let types = ['buttonlist', 'iframe', 'statuStatistic', 'dytext']

      if (types.indexOf(this.dataJson.type) >= 0) {
        if (this.dataJson.padding) {
          style['padding'] = this.dataJson.padding
        } else {
          style['padding'] = '10px 10px'
          if (this.titleAble) {
            style['padding'] = '40px 10px 10px 10px'
          }
        }
      } else {
        if (this.dataJson.padding) {
          style['padding'] = this.dataJson.padding
        } else {
          style['padding'] = '30px 10px'
          if (this.titleAble) {
            style['padding'] = '40px 10px 30px 10px'
          }
        }
      }
      if (this.dataJson.borderShadow) {
        style['box-shadow'] = this.dataJson.borderShadow
      }
      if (this.dataJson.borderImage) {
        let borderImage = formatBg(this.dataJson.borderImage)
        if (borderImage.indexOf('http:') === 0) {
          borderImage = urlImageToBase64(borderImage)
        }
        if (borderImage.startsWith('linear')) {
          style['background-image'] = borderImage
        } else {
          style['border'] = '1px solid transparent'
          style['border-image'] = 'url(' + borderImage + ') 1 fill'
        }
      } else {
        style['border-image'] = 'unset'
      }
      if (this.dataJson.borderRadius) {
        style['border-radius'] = this.dataJson.borderRadius + '%'
      }
      if (this.dataJson.bgColor) {
        style['background-color'] = this.dataJson.bgColor
      }

      return style
    },
    contentStyle() {
      let style = {}

      return style
    },
  },
  components: {
    NoDataView,
    titleBoxNone: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBoxNone/index'),
    titleBox0: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox0/index'),
    titleBox1: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox1/index'),
    titleBox2: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox2/index'),
    titleBox3: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox3/index'),
    titleBox4: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox4/index'),
    titleBox5: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox5/index'),
    titleBox6: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox6/index'),
    titleBox7: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox7/index'),
    titleBox8: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox8/index'),
    titleBox9: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox9/index'),
    titleBox10: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox10/index'),
    titleBox11: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox11/index'),
    titleBox12: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox12/index'),
    titleBox13: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox13/index'),
    titleBox14: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox14/index'),
    titleBox15: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox15/index'),
    titleBox16: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox16/index'),
    titleBox17: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox17/index'),
    titleBox18: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox18/index'),
    titleBox19: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox19/index'),
    titleBox20: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox20/index'),
    titleBox21: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox21/index'),
    titleBox22: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox22/index'),
    titleBox23: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox23/index'),
    titleBox24: () =>
      import(/* webpackChunkName: 'title' */ '../title/titleBox24/index'),
    borderBoxNone: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBoxNone/index'),
    borderBox0: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox0/index'),
    borderBox1: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox1/index'),
    borderBox2: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox2/index'),
    borderBox3: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox3/index'),
    borderBox4: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox4/index'),
    borderBox5: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox5/index'),
    borderBox6: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox6/index'),
    borderBox7: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox7/index'),
    borderBox8: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox8/index'),
    borderBox9: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox9/index'),
    borderBox10: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox10/index'),
    borderBox11: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox11/index'),
    borderBox12: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox12/index'),
    borderBox13: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox13/index'),
    borderBox14: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox14/index'),
    borderBox15: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox15/index'),
    borderBox16: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox16/index'),
    borderBox17: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox17/index'),
    borderBox18: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox18/index'),
    borderBox19: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox19/index'),
    borderBox20: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox20/index'),
    borderBox21: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox21/index'),
    borderBox22: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox22/index'),
    borderBox23: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox23/index'),
    borderBox24: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox24/index'),
    borderBox25: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox25/index'),
    borderBox26: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox26/index'),
    borderBox27: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox27/index'),
    borderBox28: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox28/index'),
    borderBox29: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox29/index'),
    borderBox30: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox30/index'),
    borderBox31: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox31/index'),
    borderBox32: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox32/index'),
    borderBox33: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox33/index'),
    borderBox34: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox34/index'),
    borderBox35: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox35/index'),
    borderBox36: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox36/index'),
    borderBox37: () =>
      import(/* webpackChunkName: 'border' */ '../border/borderBox37/index'),
    drillDown,
    noneChart: () =>
      import(/* webpackChunkName: 'chart' */ '../comp/noneChart'),
  },
  watch: {
    dataJson: {
      handler(val, oldVal) {
        if (!this.watchDataJsonRun) {
          return
        }

        if (this.dataJson) {
          if (
            this.$refs.runChartElement &&
            this.$refs.runChartElement.updateTitle
          ) {
            this.$refs.runChartElement.updateTitle(this.dataJson)
          }
          this.css = this.dataJson.css || ''
          this.borderName = this.dataJson.borderName || 'borderBoxNone'
          this.titleName = this.dataJson.titleName || 'titleBoxNone'
          this.titleFontColor = this.dataJson.titleFontColor || ''
          let autorr = this.dataJson.autorr
          let intervalSeconds = this.dataJson.autorrinterval
          if (autorr && intervalSeconds) {
            this.intervalSeconds = intervalSeconds
          } else {
            this.intervalSeconds = 0
            let _autorefresh_ = getUrlParam('_autorefresh_') || ''
            if (_autorefresh_ && _autorefresh_.length > 0) {
              _autorefresh_ = parseInt(_autorefresh_)
            }
            if (
              _autorefresh_ === '' ||
              isNaN(_autorefresh_) ||
              _autorefresh_ === 0
            ) {
              _autorefresh_ = this.$route.query._autorefresh_ || 0
              _autorefresh_ = parseInt(_autorefresh_)
            }
            if (_autorefresh_ && !isNaN(_autorefresh_) && _autorefresh_ > 0) {
              this.intervalSeconds = _autorefresh_
            }
          }
          this.titleFontColor = this.dataJson.titleFontColor || ''

          this.titleFontSize = this.dataJson.titleFontSize || 12
          this.titleColor = [
            this.dataJson.titleBorderStartColor,
            this.dataJson.titleBorderEndColor,
          ]
          this.borderColor = [
            this.dataJson.titleBorderStartColor,
            this.dataJson.titleBorderEndColor,
          ]
          this.borderRadius = this.dataJson.borderRadius || ''
          if (this.dataJson.ds && this.dataJson.ds.addFields) {
            this.addfieldList = this.dataJson.ds.addFields || []
          }
        }
        if (this.forbidUpdate) {
          this.forbidUpdate = false
          return
        }
        if (this.dataJson && this.mode !== 'preview') {
          console.log(JSON.stringify(this.dataJson))
        }
        bus.$emit('currentRunChartIntance', this)
        this.init()
        this.autorefresh()
        setTimeout(() => {
          if (
            this.compName === 'filterChart' ||
            this.compName === 'varfilterChart' ||
            this.compName === 'pagerfilterChart' ||
            this.compName === 'filterVarDataChart' ||
            this.compName === 'refreshbtnChart' ||
            this.compName === 'autorefreshbtnChart' ||
            this.compName === 'titleChart' ||
            this.compName === 'htabsChart' ||
            this.compName === 'btnpopwindowfilterChart' ||
            this.compName === 'panjiSelectChart'
          ) {
            if (this.$parent) {
              this.$parent.shadow = 'never'
            }
          }
        }, 50)
      },
      immediate: true,
      deep: true,
    },
    titleAble(val, oldVal) {
      this.$nextTick(() => {
        if (
          this.$refs.runChartElement &&
          this.$refs.runChartElement.resizeWin
        ) {
          this.$refs.runChartElement.resizeWin()
        }
      })
    },
  },
  created() {
    const self = this
    let _autorefresh_ = getUrlParam('_autorefresh_') || ''
    if (_autorefresh_ && _autorefresh_.length > 0) {
      _autorefresh_ = parseInt(_autorefresh_)
    }
    if (_autorefresh_ === '' || isNaN(_autorefresh_) || _autorefresh_ === 0) {
      _autorefresh_ = self.$route.query._autorefresh_ || 0
      _autorefresh_ = parseInt(_autorefresh_)
    }
    if (_autorefresh_ && !isNaN(_autorefresh_) && _autorefresh_ > 0) {
      self.intervalSeconds = _autorefresh_
    }
    bus.$on('dcVideoVideoEndEvent', () => {
      this.dcVideoVideoEndEvent()
    })
    bus.$on('heartbeatEvent', (data) => {
      if (
        self.compName === 'filterChart' ||
        self.compName === 'varfilterChart' ||
        self.compName === 'pagerfilterChart' ||
        self.compName === 'filterVarDataChart' ||
        self.compName === 'refreshbtnChart' ||
        self.compName === 'autorefreshbtnChart' ||
        self.compName === 'titleChart' ||
        self.compName === 'htabsChart' ||
        self.compName === 'btnpopwindowfilterChart' ||
        self.compName === 'panjiSelectChart'
      ) {
        return
      }
      if (data.dashboardId === self.dataJson.dashboardId) {
        let title = self.dataJsontitle || ''
        if (!title && self.extra) {
          title = self.extra.name || ''
        }
        let dataParam = self.dataParam || {}

        let v = {
          title: title,
          dataParam: dataParam,
          dashboardId: data.dashboardId,
        }
        bus.$emit('heartbeatResponseEvent', v)
      }
    })
    bus.$on('interactionClickEvent', (data) => {
      if (data.dashboardId === self.dataJson.dashboardId || !data.dashboardId) {
        self.interactionClickEvent(data)
      }
    })
    bus.$on('changecomponentsfilter', (data) => {
      if (data.ignoreCompIds && data.ignoreCompIds.length > 0) {
        if (data.ignoreCompIds.some((e) => e === self.dataJson.id)) {
          return
        }
      }
      if (
        (data.forcerefresh ||
          (self.compName !== 'filterChart' &&
            self.compName !== 'varfilterChart' &&
            self.compName !== 'filterVarDataChart' &&
            self.compName !== 'refreshbtnChart' &&
            self.compName !== 'autorefreshbtnChart' &&
            self.compName !== 'titleChart' &&
            self.compName !== 'htabsChart' &&
            self.compName !== 'headerlinkChart' &&
            self.compName !== 'btnpopwindowfilterChart' &&
            self.compName !== 'cascadeTitleChart' &&
            self.compName !== 'panjiSelectChart')) &&
        data.dashboardId === self.dataJson.dashboardId
      ) {
        if (data.id === self.dataJson.id && data.ignoreself) {
        } else if (data.id === self.dataJson.id && data.refreshself) {
          self.refresh()
        } else {
          if (
            self.compName !== 'layoutrowChart' &&
            self.compName !== 'layout2Chart' &&
            self.compName !== 'layout3Chart' &&
            !data.refreshself
          ) {
            self.refresh()
          }
        }
      }
    })
    bus.$on('linkagefilter', (data) => {
      if (
        self.compName !== 'filterChart' &&
        self.compName !== 'varfilterChart' &&
        self.compName !== 'pagerfilterChart' &&
        self.compName !== 'filterVarDataChart' &&
        self.compName !== 'refreshbtnChart' &&
        self.compName !== 'autorefreshbtnChart' &&
        self.compName !== 'titleChart' &&
        self.compName !== 'headerlinkChart' &&
        self.compName !== 'htabsChart' &&
        self.compName !== 'btnpopwindowfilterChart' &&
        self.compName !== 'cascadeTitleChart' &&
        self.compName !== 'panjiSelectChart' &&
        data.dashboardId === self.dataJson.dashboardId
      ) {
        let id = data.id
        let items = data.items || []
        let fieldValue = data.fieldValue
        let type = data.type
        let format = data.format
        let param = data.param || {}
        param.__data = null

        if (self.dataJson && self.dataJson.id !== id) {
          let linkage = null
          items.forEach((e) => {
            if (e.id === self.dataJson.id) {
              let fieldName = e.fieldName || data.fieldName
              linkage = {
                type: type,
                format: format,
                id: e.id,
                ignore: e.ignore,
                linkOpt: e.linkOpt,
                fieldValue: fieldValue,
                fieldName: fieldName,
                param: param,
              }
            }
          })
          if (linkage) {
            self.refresh(linkage)
          }
        }
      }
    })
  },
  mounted() {
    this.watchDataJsonRun = true
    // setTimeout(() => {
    //   this.$set(this.dataJson, 'moreurl', new Date().getTime())
    // }, 5220)
    this.setTitleParam({})
    this.autorefresh()
  },
  beforeDestroy() {
    try {
      if (this.source && this.source.cancel) {
        this.source.cancel()
      }
      this.watchDataJsonRun = true
    } catch (e) {}

    this.dataParam = null
    if (this.autofreshTimer) {
      clearInterval(this.autofreshTimer)
    }
    this.autofreshTimer = null
  },
  methods: {
    mouseenter() {
      // let self = this
      // setTimeout(() => {
      //   let runchartDom = self.$refs.runchartDom
      //   if (self.mode === 'preview' && self.dataJson && self.dataJson.transform && runchartDom && runchartDom.parentElement && runchartDom.parentElement.parentElement && runchartDom.parentElement.parentElement.parentElement) {
      //     let ee = runchartDom.parentElement.parentElement.parentElement
      //     $(ee).css('transform', '')
      //   }
      // }, 100)
    },
    mouseleave() {
      // let self = this
      // setTimeout(() => {
      //   let runchartDom = self.$refs.runchartDom
      //   if (self.mode === 'preview' && self.dataJson && self.dataJson.transform && runchartDom && runchartDom.parentElement && runchartDom.parentElement.parentElement && runchartDom.parentElement.parentElement.parentElement) {
      //     let ee = runchartDom.parentElement.parentElement.parentElement
      //     $(ee).css('transform', self.dataJson.transform)
      //   }
      // }, 100)
    },
    loadelement() {
      this.loadChart()
    },
    loadChart() {
      let self = this
      this.$nextTick(() => {
        let srcparam = self.dataJson.srcparam || {}
        if (self.srcParam) {
          srcparam = deepMerge(srcparam, self.srcParam || {})
        }
        self.dataParam['themeId'] = self.themeId
        self.dataParam['srcparam'] = srcparam
        if (self.dataParam.config) {
          self.dataParam.config['colors'] = self.colors
        }
        setTimeout(() => {
          let runchartDom = self.$refs.runchartDom
          if (
            self.mode === 'preview' &&
            self.dataJson &&
            self.dataJson.transform &&
            runchartDom &&
            runchartDom.parentElement &&
            runchartDom.parentElement.parentElement
          ) {
            let ee = runchartDom.parentElement.parentElement

            $(ee).css('transform', self.dataJson.transform)
          }
        }, 300)
        setTimeout(() => {
          let instance = null
          instance = self.$refs.runChartElement
          if (instance) {
            let tmpAttrObj = chartSrv.mergeAttrs(
              self.dataJson.type,
              self.dataJson.attrs || []
            )
            instance.loadChart(self.dataParam)
            if (tmpAttrObj && tmpAttrObj.nodataAble) {
              let dd = self.dataParam.data
              if (!dd || dd.length === 0) {
                dd = self.dataParam.srcdata
                if (!dd || dd.length === 0) {
                  // 没有数据
                  if (!self.dataParam.type) {
                    self.nodataShow = false
                  } else {
                    self.nodataShow = true
                  }
                  // console.log(self.dataParam, 'nodataable', self.dataJson)
                  self.nodataAble = true
                } else {
                  self.nodataAble = false
                }
              } else {
                self.nodataAble = false
              }
            } else {
              self.nodataAble = false
            }
            if (self.mode === 'preview') {
              if (self.nodataAble) {
                animationFunWidgetClose(self)
              } else {
                animationFunWidget(self)
              }

              rightmenu(instance, self.dataJson, self.only)
            }
            setTimeout(() => {
              let runchartDom = self.$refs.runchartDom
              if (runchartDom) {
                $(runchartDom)
                  .removeClass()
                  .addClass(self.css + ' run-chart dvi-widget')
              }
            }, 10)

            if (tmpAttrObj && tmpAttrObj.initJs) {
              try {
                // eslint-disable-next-line no-new-func
                let func = new Function(
                  'self',
                  'context',
                  'dataJson',
                  '$',
                  tmpAttrObj.initJs
                )
                func(instance, self, self.dataJson, $)
              } catch (e) {
                // console.log(e)
              }
            }
          } else {
            self.nodataAble = false
          }
        }, 100)
      })
    },
    closeDialog() {
      let self = this
      setTimeout(() => {
        self.jumpurl = ''
        self.isShowJumpDialog = false
      }, 10)
    },
    setTitleParam(param) {
      if (!param) {
        param = {}
      }
      let ps = this.buildUrlParams()
      if (ps && ps.length > 0) {
        let psItems = ps[0].items || []
        if (psItems.length > 0) {
          for (let psItem of psItems) {
            let name = psItem.name
            let value = psItem.value
            if (param[name] === undefined || param[name] === null) {
              param[name] = value
            }
          }
        }
      }
      this.titleParam = param
    },
    setSrcParam(param) {
      if (param) {
        this.srcParam = param
      }
    },
    addSrcParam(param) {
      if (param) {
        if (!this.srcParam) {
          this.srcParam = {}
        }
        this.srcParam = deepMerge(this.srcParam, param || {})
      }
    },
    builddsdata() {
      let dsdata = ''
      if (this.dataJson && this.dataJson.ds) {
        dsdata = this.dataJson.ds.dsdata || ''
      }
      return dsdata
    },
    buildgfsbeans() {
      let arr = []
      if (
        this.compName !== 'filterChart' &&
        this.compName !== 'filterVarDataChart' &&
        this.compName !== 'varfilterChart' &&
        this.compName !== 'panjiSelectChart' &&
        this.compName !== 'btnpopwindowfilterChart'
      ) {
        let gfs = storage.getItemObj(storage.GFS) || []
        gfs.forEach((e) => {
          arr.push(e.bean)
        })
      }
      return arr
    },
    buildvgfsbeans() {
      let arr = []
      if (
        this.compName !== 'filterChart' &&
        this.compName !== 'filterVarDataChart' &&
        this.compName !== 'varfilterChart' &&
        this.compName !== 'panjiSelectChart' &&
        this.compName !== 'btnpopwindowfilterChart'
      ) {
        let gfs = storage.getItemObj(storage.VGFS) || []
        gfs.forEach((e) => {
          arr.push(e)
        })
      }
      return arr
    },
    autorefresh() {
      let self = this
      if (self.autofreshTimer) {
        clearInterval(self.autofreshTimer)
        self.autofreshTimer = null
      }
      if (self.intervalSeconds && self.intervalSeconds > 0) {
        let v = Math.round(Math.random() * 10) * 1000
        setTimeout(() => {
          if (self.autofreshTimer) {
            clearInterval(self.autofreshTimer)
            self.autofreshTimer = null
          }
          self.autofreshTimer = setInterval(() => {
            self.refresh()
          }, self.intervalSeconds * 1000)
        }, v)
      }
    },
    buildUrlParams() {
      let items = []

      try {
        let url = window.location.search.substring(1)
        let vars = url.split('&')
        for (let i = 0; i < vars.length; i++) {
          let pars = vars[i].split('=')
          if (pars.length === 2) {
            let item = { name: pars[0], value: pars[1] }
            items.push(item)
          }
        }
      } catch (e) {}

      try {
        let ps = this.$route.query || {}
        for (let k in ps) {
          let item = { name: k, value: this.$route.query[k] }
          items.push(item)
        }
      } catch (e) {}

      try {
        if (this.dataJson && this.dataJson.srcparam) {
          for (let k in this.dataJson.srcparam) {
            let item = { name: k, value: this.dataJson.srcparam[k] }
            items.push(item)
          }
        }
      } catch (e) {}

      try {
        if (
          this.dataJson &&
          this.dataJson.ds &&
          this.dataJson.ds.requestParam
        ) {
          let requestParam = JSON.parse(this.dataJson.ds.requestParam) || {}
          for (let key in requestParam) {
            let item = { name: key, value: requestParam[key] }
            items.push(item)
          }
        }
      } catch (e) {}

      try {
        if (this.srcParam) {
          for (let key in this.srcParam) {
            let item = { name: key, value: this.srcParam[key] }
            items.push(item)
          }
        }
      } catch (e) {}

      let po = storage.getItemObj(Storage.CUR_PO)
      if (po && po.ssoToken) {
        let item = { name: 'dcSsoToken', value: po.ssoToken }
        items.push(item)
      }

      let params = { varname: '_', items: items }
      return [params]
    },
    setForbidUpdate(flag) {
      this.forbidUpdate = flag
    },
    closerightmenu() {
      this.isShowDialog = false
    },
    shangjuanClick() {
      let dd = null
      if (this.dataJson.ds && this.dataJson.ds.dd) {
        dd = this.dataJson.ds.dd
      }
      if (dd && dd.length > 0) {
        this.drillrightmenu({ type: 'return' })
      }
    },
    drillrightmenu(item) {
      let ignore = item.ignore || false
      this.isShowDialog = false
      if (!this.dataJson.ds.dd) {
        this.dataJson.ds.dd = []
      }
      if (item.type && item.type === 'return') {
        let tem = this.dataJson.ds.dd.pop()
        if (!tem) {
          return
        }
        let d = this.dataJson.ds.d

        if (d && d.length > 0) {
          let index = tem._index
          d[index].fieldName = tem.fieldName
          d[index].format = tem.format
          d[index].type = tem.type
        }
      } else {
        let data = item._data
        if (data) {
          data.ignore = ignore
          this.dataJson.ds.dd.push(data)
        }
        let d = this.dataJson.ds.d

        if (d && d.length > 0) {
          let index = d.length - 1
          if (data && data.fieldName) {
            d.forEach((e, i) => {
              if (e.fieldName === data.fieldName) {
                index = i
              }
            })
          }
          d[index].fieldName = item.fieldName
          d[index].format = item.format
          d[index].type = item.type
        }
      }
      let instance = this.$refs.runChartElement

      if (instance && instance.beforerightMenu) {
        instance.beforerightMenu(item)
      }
    },
    jumprightmenu(item) {
      let url = item.url

      let target = item.target || '_blank'

      if (url) {
        this.isShowDialog = false
        if (target === 'dialog') {
          this.isShowJumpDialog = true
          setTimeout(() => {
            let iframedialog = this.$refs.iframedialog
            let jumpIframe = this.$refs.jumpIframe
            if (iframedialog && jumpIframe) {
              let dom = iframedialog.$el.querySelector('.el-dialog')
              let height = 650
              if (item.height) {
                height = item.height
              }
              if (dom) {
                dom.style.background = themeFacade[this.themeId].dashboardbg
                if (item.width) {
                  dom.style.width = item.width + 'px'
                } else {
                  dom.style.width = '75%'
                }
              }
              jumpIframe.style.height = height + 'px'
            }
          }, 100)
          let pos = url.indexOf('#')
          if (pos > 0) {
            let preurl = url.substr(0, pos)
            let ppos = preurl.indexOf(window.g.vue_app_url + '/index.html')
            if (ppos >= 0) {
              if (preurl.indexOf('?') > 0) {
                preurl = preurl + '&_time=' + new Date().getTime()
              } else {
                preurl = preurl + '?_time=' + new Date().getTime()
              }
              url = preurl + url.substr(pos)
            }
          }
          this.jumpurl = url
        } else {
          if (target === '_self') {
            location.href = url
          } else if (target === 'transdialog') {
            let pos = url.indexOf('#')
            if (pos > 0) {
              let preurl = url.substr(0, pos)
              let ppos = preurl.indexOf(window.g.vue_app_url + '/index.html')
              if (ppos >= 0) {
                if (preurl.indexOf('?') > 0) {
                  preurl = preurl + '&_time=' + new Date().getTime()
                } else {
                  preurl = preurl + '?_time=' + new Date().getTime()
                }
                url = preurl + url.substr(pos)
              }
            }

            let width = item.width
            let height = item.height
            let leftimage = formatBg(item.leftimage)
            let rightimage = formatBg(item.rightimage)
            let leftbgimage = formatBg(item.leftbgimage)
            let rightbgimage = formatBg(item.rightbgimage)
            let top = item.top
            let bgvideourl = item.bgvideourl || ''
            if (bgvideourl) {
              bgvideourl = formatVideo(bgvideourl)
              $('#iframeTransdialog').find('.bg_video_obj').css({ display: '' })
              $('#iframeTransdialog')
                .find('.bg_video_obj')
                .attr('src', bgvideourl)
            }

            $('#iframeTransdialog').find('.content').css({
              width: width,
              height: height,
              top: top,
            })
            this.calcRate()
            $('#iframeTransdialog')
              .find('.l-pic-index')
              .css({
                'border-image': "url('" + leftimage + "') 0 fill",
              })
            $('#iframeTransdialog')
              .find('.r-pic-index')
              .css({
                'border-image': "url('" + rightimage + "') 0 fill",
              })
            $('#iframeTransdialog')
              .find('.l-bg-index')
              .css({
                'border-image': "url('" + leftbgimage + "') 0 fill",
              })
            $('#iframeTransdialog')
              .find('.r-bg-index')
              .css({
                'border-image': "url('" + rightbgimage + "') 0 fill",
              })

            $('#iframeTransdialog').fadeIn(1000)
            $('#iframeTransdialog').find('.l-pic-index').animate(
              {
                left: '0px',
              },
              3000
            )

            $('#iframeTransdialog').find('.r-pic-index').animate(
              {
                right: '0px',
              },
              3000
            )
            $('#iframeTransdialog').find('.l-bg-index').animate(
              {
                left: '50px',
                width: '50%',
              },
              3000
            )
            $('#iframeTransdialog')
              .find('.r-bg-index')
              .animate(
                {
                  right: '50px',
                  width: '50%',
                },
                3000,
                function () {
                  $('#iframeTransdialog').find('.iframe').css({ opacity: 1 })
                }
              )
            $('#iframeTransdialog').find('.iframe').attr('src', url)
          } else {
            window.open(url, target)
          }
        }
      }
    },
    rightmenuevent({ label, value, pos, data }) {
      if (
        this.dataJson &&
        this.dataJson.type === 'barLineCombine' &&
        this.dataJson.ds.d.length > 0
      ) {
        label = this.dataJson.ds.d[0].fieldName || ''
      }
      if (
        this.$route.path === '/story' ||
        this.$route.path.indexOf('/gushiban') >= 0
      ) {
        return
      }
      if (this.mode === 'preview') {
        let tmpObj = chartSrv.mergeAttrs(
          this.dataJson.type,
          this.dataJson.attrs
        )
        let emitKey = ''
        if (tmpObj) {
          emitKey = tmpObj.emitKey || ''
        }
        bus.$emit('interactionClickEvent', {
          label,
          value,
          pos,
          data,
          type: this.dataJson.type,
          id: this.dataJson.id,
          dashboardId: this.dataJson.dashboardId,
          emitKey: emitKey,
        })
        let type = 'string'
        let format = 'YMDHMS0'
        let _index = 0
        let flabel = label
        if (this.dataJson.type === 'sankey') {
          if (data.names) {
            flabel = data.srcnames || []
            value = data.value
            label = (data.names || []).join(',')
          } else {
            label = data.label
            flabel = data.fieldName
          }
        } else if (this.dataJson.type === 'scatter') {
          label = data[5]
          flabel = data[5]
          value = data[2]
        } else if (this.dataJson.type === 'funnel') {
          if (data.label) {
            label = data.label
            flabel = data.label
            value = data.name
          } else {
            label = data.name
            flabel = data.name
          }
        }
        this.dataJson.ds.d.forEach((e, i) => {
          if (
            (e.aliasName && e.aliasName !== '' && e.aliasName === label) ||
            e.fieldName === label
          ) {
            flabel = e.fieldName
            type = e.type
            format = e.format
            _index = i
          }
        })

        let __data = filterData(this.dataParam.srcdata, flabel, value)

        if (!this.dataJson.ds.d || this.dataJson.ds.d.length === 0) {
          __data = this.dataParam.srcdata
        }

        if (data instanceof Array) {
          data = { data: data }
        } else if (typeof data === 'string' || typeof data === 'number') {
          data = { value: data }
        }
        if (data) {
          data.__data = __data
        }

        const drillLst = buildDDMenus(
          this,
          this.dataJson.attrs,
          this.dataJson.ds.dd,
          flabel,
          value,
          _index,
          type,
          format
        )
        const jumpLst = buildJumpMenus(
          this,
          this.dataJson.attrs,
          label,
          value,
          data
        )
        this.autoSetGridItemZindex()
        this.drillLst = drillLst
        this.jumpLst = jumpLst
        this.pos = pos
        this.rightlv = { label: label, value: value, data: data }
        this.isShowDialog = true
      }
    },
    resize() {
      let self = this
      if (self.$refs.runChartElement && self.$refs.runChartElement.resizeWin) {
        self.$refs.runChartElement.resizeWin()
      }
      if (self.$refs.borderComp && self.$refs.borderComp.autoResizeMixinInit) {
        self.$refs.borderComp.autoResizeMixinInit()
      }
      if (self.$refs.titleComp && self.$refs.titleComp.autoResizeMixinInit) {
        self.$refs.titleComp.autoResizeMixinInit()
      }
      setTimeout(() => {
        let instance = self.$refs.runChartElement
        if (instance) {
          if (self.mode === 'preview') {
            if (self.dataJson) {
              if (self.nodataAble) {
                animationFunWidgetClose(self)
              } else {
                animationFunWidget(self)
              }
            }
            rightmenu(instance, self.dataJson)
          }
        }
      }, 300)
      setTimeout(() => {
        let runchartDom = self.$refs.runchartDom
        if (
          self.mode === 'preview' &&
          self.dataJson &&
          self.dataJson.transform &&
          runchartDom &&
          runchartDom.parentElement &&
          runchartDom.parentElement.parentElement
        ) {
          let ee = runchartDom.parentElement.parentElement

          $(ee).css('transform', self.dataJson.transform)
        }
      }, 300)
    },
    refresh(linkage, only) {
      this.init(linkage, only)
    },
    getVGFSData(id, key) {
      let vgfs = storage.getItemObj(storage.VGFS) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id || g.key === key) {
            return g.value
          }
        }
      }
      return ''
    },
    urlParam(key) {
      let v = getUrlParam(key)
      if (!v) {
        let q = this.$route.query
        if (q) {
          v = q[key]
        }
      }
      return v
    },
    beforeRequestJsMethod() {
      let self = this
      if (this.dataJson.ds && this.dataJson.ds.beforeRequestJs) {
        let js = this.dataJson.ds.beforeRequestJs
        let funcObj = null
        let instance = self.$refs.runChartElement
        // if (instance) {
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataJson',
            'self',
            'instance',
            'addVGFSData',
            js
          )
          funcObj(self.dataJson, self, instance, self.addVGFSData)
        } catch (ex) {
          console.error('error', js, ex)
        }
        // }
      }
    },
    lookdata() {
      return new Promise((resolve, reject) => {
        if (this.dataJson.ds) {
          this.beforeRequestJsMethod()

          dataService
            ._getFilter2({
              dataid: this.dataJson.ds.dataid,
              filters: this.dataJson.ds.filters,
              params: this.buildUrlParams(),
              gfs: this.buildgfsbeans(),
              dsdata: this.builddsdata(),
              vgfs: this.buildvgfsbeans(),
              srcdata: JSON.stringify(this.dataJson.ds.srcdata || []),
              cancelToken: this.source.token,
              compId: this.dataJson.id || '',
              algorithms: this.dataJson.algorithmValues || {},
            })
            .then((res) => {
              functionfacade.exec(this.addfieldList, res.items || [], false)
              resolve(res)
            })
        }
      })
    },
    init(linkage, only) {
      this.initSelf(linkage, only)
    },
    updateStyle(themeId) {
      this.updateStyleSelf(themeId)
    },
    updateStyleSelf(themeId) {
      this.themeId = themeId
      this.themeRefreshFlag = true
      this.borderColor = [
        this.dataJson.titleBorderStartColor ||
          themeFacade[themeId].border.borderColor[0],
        this.dataJson.titleBorderEndColor ||
          themeFacade[themeId].border.borderColor[1],
      ]
      this.borderRadius = this.dataJson.borderRadius || ''
      this.titleColor = [
        this.dataJson.titleBorderStartColor ||
          themeFacade[themeId].border.borderColor[0],
        this.dataJson.titleBorderEndColor ||
          themeFacade[themeId].border.borderColor[1],
      ]
      this.titleFontColor = this.dataJson.titleFontColor || null
      this.titleFontSize = this.dataJson.titleFontSize || null
      if (
        this.$refs.runChartElement &&
        this.$refs.runChartElement.updateStyle
      ) {
        this.$refs.runChartElement.updateStyle(themeId)
      }
    },
    initSelf(linkage, only) {
      this.only = only
      if (this.$el) {
        let dom = this.$el.querySelector('.chart_content')
        if (dom) {
          anime.remove(dom)
          dom.setAttribute('style', '')
        }
      }
      this.closerightmenu()
      if (this.$refs.runChartElement && this.$refs.runChartElement.disposeDom) {
        this.$refs.runChartElement.disposeDom()
      }
      let type = ''
      if (this.dataJson) {
        if (typeof this.dataJson === 'string') {
          try {
            this.dataJson = JSON.parse(this.dataJson)
          } catch (e) {}
        }
        type = this.dataJson.type || ''
      }
      let themeId = this.dataJson.themeId || 'white'
      let tmpThemeId = this.$route.query.themeId || ''
      if (tmpThemeId !== '') {
        themeId = tmpThemeId
      }
      if (!this.themeRefreshFlag) {
        this.themeId = themeId
      } else {
        themeId = this.themeId
      }
      this.themeId = themeId
      if (this.dataJson) {
        this.css = this.dataJson.css || ''

        this.borderName = this.dataJson.borderName || 'borderBoxNone'
        setTimeout(() => {
          this.resize()
        }, 200)

        this.titleName = this.dataJson.titleName || 'titleBoxNone'
        this.borderRadius = this.dataJson.borderRadius || ''
        this.borderColor = [
          this.dataJson.titleBorderStartColor ||
            themeFacade[themeId].border.borderColor[0],
          this.dataJson.titleBorderEndColor ||
            themeFacade[themeId].border.borderColor[1],
        ]
        this.titleColor = [
          this.dataJson.titleBorderStartColor ||
            themeFacade[themeId].border.borderColor[0],
          this.dataJson.titleBorderEndColor ||
            themeFacade[themeId].border.borderColor[1],
        ]

        this.titleFontColor = this.dataJson.titleFontColor || null
        this.titleFontSize = this.dataJson.titleFontSize || null
        if (this.dataJson.ds) {
          this.addfieldList = this.dataJson.ds.addFields || []
        } else {
          this.addfieldList = []
        }
      }
      let colors = themeFacade[themeId].colors || ['#2773e6', '#86c4fb']
      this.colors = colors

      let panel = chartSrv.paneByType(type)

      // 动态组件引入
      if (panel) {
        this.compName = panel.componentType
      } else {
        this.compName = 'noneChart'
      }
      if (type === 'blank') {
        this.compName = 'blankChart'
      }
      if (
        (this.compName !== 'noneChart' || this.compName !== 'blankChart') &&
        this.dataJson
      ) {
        if (this.dataJson.ds) {
          this.beforeRequestJsMethod()
          let dataid = this.dataJson.ds.dataid
          let dsdata = this.builddsdata()
          let srcdata = JSON.stringify(this.dataJson.ds.srcdata || [])
          try {
            if (!this.loadingfilter) {
              this.loadingfilter = true
              this.source = axios.CancelToken.source()
            } else {
              this.source.cancel()
              this.source = axios.CancelToken.source()
            }
          } catch (e) {}

          dataService
            ._getFilter2({
              dataid: dataid,
              filters: this.dataJson.ds.filters,
              dd: this.dataJson.ds.dd,
              params: this.buildUrlParams(),
              gfs: this.buildgfsbeans(),
              dsdata: dsdata,
              vgfs: this.buildvgfsbeans(),
              linkage: linkage,
              srcdata: srcdata,
              cancelToken: this.source.token,
              compId: this.dataJson.id || '',
              algorithms: this.dataJson.algorithmValues || {},
            })
            .then((res) => {
              this.loadingfilter = false
              try {
                this.extra = null
                this.dataParam = null
                let items = res.items || []
                if (res.extra) {
                  this.extra = res.extra
                }
                let dimensions = res.dimensions
                let measures = res.measures
                functionfacade.exec(this.addfieldList, items, false)

                this.dataParam =
                  chartFacade.exec(
                    this.dataJson,
                    items,
                    dimensions,
                    measures
                  ) || {}
                srcdata = null
              } catch (e) {
                // console.log(e)
                this.loadingfilter = false
              }
              this.loadChart()
            })
            .catch((error) => {
              this.loadingfilter = false
              if (axios.isCancel(error)) {
                // console.log('canceledddd')
              } else {
                // console.log(error)
              }
            })
        }
      } else {
        this.loadChart()
      }
      // setTimeout(() => {
      //   this.resize()
      // }, 100)
    },
    autoSetGridItemZindex() {
      let cur = this.$refs.runchartDom
      if (cur) {
        let curitem = cur.parentElement.parentElement.parentElement
        if (curitem) {
          let pitem = curitem.parentElement
          let zindex = 1
          if (pitem) {
            let arr = pitem.querySelectorAll('.vue-grid-item')
            if (arr) {
              for (let a of arr) {
                let tt = window.getComputedStyle(a).zIndex
                if (tt && tt !== 'auto' && tt > zindex) {
                  zindex = tt
                }
              }
            }
          }
          curitem.style.zIndex = parseInt(zindex) + 1
        }
      }
    },
    rebindClickEvent() {
      let instance = this.$refs.runChartElement
      if (instance) {
        if (this.mode === 'preview') {
          if (self.dataJson) {
            if (self.nodataAble) {
              animationFunWidgetClose(self)
            } else {
              animationFunWidget(self)
            }
          }
        }
      }
    },
    interactionClickEvent(data) {
      // 点击广播事件
      let self = this
      let instance = this.$refs.runChartElement

      if (instance && this.dataParam && this.dataJson) {
        let tmpObj = chartSrv.mergeAttrs(
          this.dataJson.type,
          this.dataJson.attrs
        )
        if (
          tmpObj &&
          tmpObj.interactionClickJs &&
          tmpObj.interactionClickJs.length > 0
        ) {
          let js = tmpObj.interactionClickJs
          let funcObj = null
          try {
            // eslint-disable-next-line no-new-func
            funcObj = new Function(
              'dataParam',
              'data',
              'dataJson',
              'instance',
              'self',
              js
            )
            funcObj(this.dataParam, data, this.dataJson, instance, self)
          } catch (ex) {
            console.error('error', js, ex)
          }
        }
      }
    },
    addVGFSData(id, key, value) {
      let vgfs = storage.getItemObj(storage.VGFS) || []
      if (vgfs.length > 0) {
        for (let i = vgfs.length - 1; i >= 0; i--) {
          let g = vgfs[i]
          if (g.id === id) {
            vgfs.splice(i, 1)
          }
        }
      }
      vgfs.push({ id: id, key: key, value: value })

      storage.setItem(storage.VGFS, vgfs)
    },
    dcVideoVideoEndEvent() {
      // 点击广播事件
      let self = this
      let instance = this.$refs.runChartElement

      if (instance && this.dataParam && this.dataJson) {
        let tmpObj = chartSrv.mergeAttrs(
          this.dataJson.type,
          this.dataJson.attrs
        )
        if (tmpObj && tmpObj.initJs) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function(
              'self',
              'context',
              'dataJson',
              '$',
              tmpObj.initJs
            )
            func(instance, self, self.dataJson, $)
          } catch (e) {
            // console.log(e)
          }
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.run-chart {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-size: cover;
  .chart_content {
    width: 100%;
    height: 100%;
    top: 0;
    z-index: 1;
    position: absolute;
  }
  .run_video {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 0;
    position: absolute;
    mix-blend-mode: color-dodge;
  }
}
</style>

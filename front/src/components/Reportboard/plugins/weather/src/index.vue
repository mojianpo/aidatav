<!--矩形边框-->
<template>
  <div class="qk-tianqitu" :style="borderStyle" ref="chartRef"></div>
</template>

<script>
/* eslint-disable */
import { formatUrl } from '@/utils/index.js'
import service from '@/api/data.js'
import $ from 'jquery'
export default {
  name: 'QkTianqitu', // 这个名字很重要，它就是未来的标签名
  props: {
    weather: {
      type: Object,
      default: () => {
        return {
          url: '/weather.json',
          imgprefix: '',
          method: 'GET',
          requestheader: '{}',
          requestbody: '',
          resEncoding: 'UTF-8',
          labelfontSize: 16,
          labelcolor: 'rgba(0,0,0,1)',
          hdirect: 'center',
          opentext: true,
          opencity: false,
          openimg: true,
          opendu: true,
          customJs: '',
          imgField: ''
        }
      }
    }
  },
  data() {
    return {
      borderStyle: {
        width: '100%',
        height: '100%'
      }
    }
  },
  watch: {
    weather: {
      handler(newVal, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.init()
  },
  mounted() {},
  methods: {
    init() {
      let url = formatUrl(this.weather.url)
      let json = {
        url: url,
        method: this.weather.method,
        headers: this.weather.requestheader,
        body: this.weather.requestbody,
        resEncoding: this.weather.resEncoding || 'UTF-8'
      }
      service._restApiSimpleQuery(json).then(res => {
        let data = res.data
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
          let div = this.$refs.chartRef
          let text = ''
          let du = ''
          let image = ''
          let city = ''
          try {
            let json = JSON.parse(html) || {}
            if (json.weatherinfo) {
              let weatherinfo = json.weatherinfo || {}
              let imgField = this.weather.imgField || ''
              city = weatherinfo.cityname || weatherinfo.city || ''
              du = weatherinfo.temp || weatherinfo.temp1 || ''
              text = weatherinfo.weather || ''
              image = imgField ? weatherinfo[imgField] : ''
            } else {
              let items = json.items || []
              let weatherinfo = {}
              if (items && items.length > 0) {
                weatherinfo = items[0] || {}
              }
              city = weatherinfo.city || weatherinfo.cityname || ''
              du = weatherinfo.temp || weatherinfo.temp1 || ''
              text = weatherinfo.weather || ''
              image = ''
            }
          } catch (e) {
            //
          }
          if (!du.endsWith('℃')) {
            du = `${du}℃`
          }
          let opentext = this.weather.opentext
          let openimg = this.weather.openimg
          let opendu = this.weather.opendu
          let opencity = this.weather.opencity
          let imgprefix = this.weather.imgprefix || ''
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
            image = `${window.btoa(encodeURIComponent(tmp)).toLowerCase()}.png`
            imgprefix = `${window.g.vue_app_media_api}/global/img/tianqi/`
          }
          let hdirect = this.weather.hdirect || 'flex-end'
          let labelcolor = this.weather.labelcolor
          let labelfontSize = this.weather.labelfontSize
          let imageSize = labelfontSize * 1.5
          if (imageSize < 20) {
            imageSize = 20
          }

          let opencityhtml = `<div style="margin: 0 25px 0 0;">${city}</div>`
          let opentexthtml = `<div style="margin: 0 5px 0 20px;">${text}</div>`
          let openduhtml = `<div style="margin: 0 10px 0 0;">${du}</div>`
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

          div.innerHTML = `<div style="padding: 0;margin:0;overflow: auto;width: 100%;height:100%;display:flex;flex-direction:row;justify-content:${hdirect};align-items:center;font-size: ${labelfontSize}px;color: ${labelcolor};" >${opencityhtml}${openimagehtml}${opentexthtml}${openduhtml}</div>`
          if (this.weather.customJs) {
            try {
              // eslint-disable-next-line no-new-func
              let func = new Function(
                '$',
                'this.weather',
                'el',
                'html',
                this.weather.customJs
              )
              func($, this.weather, div, html)
            } catch (e) {
              //
            }
          }
        }
      })
    }
  }
}
</script>

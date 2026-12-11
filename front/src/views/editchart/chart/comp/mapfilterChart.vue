<template>
  <div class="mapfilter-chart"
       ref="mapfilterElement">
    <div class="MapUpDownWrap">
      <div style="height: 10%;background-color: transparent;display: flex;justify-content: center;align-items: center;margin-top: 22px;">
        <div class="zaiku"
             ref="zaiku"
             style="height: 80%;width: 100%;background-color: #00f8ff11;box-shadow: inset 0px 0px 10px 0px rgba(18,243,252,0.77);border-radius: 9px;border: 1px solid #00f8ff;"></div>
      </div>
      <div style="width: 100%;height: 90%;position: relative;display: flex;">
        <div class="chart"
             style="width: 80%;height: 100%;transform: rotateX(0deg)scaleX(1)scaleY(1);"
             ref="mapchart"></div>
             <div style="width: 8%;">&nbsp;&nbsp;</div>
        <div style="width: 12%;height: 90%;margin-bottom: 20%;display: inline-block;">

          <div ref="zhiliang"
               class="zhiliang"
               style="width: 100%;height: 80%;margin-top: 20px;"></div>
          <div ref="shouming"
               class="shouming"
               style="width: 132%;height: 20%;position: relative;right: 33%;">
            <div style="height: 12%;">&nbsp;</div>
          </div>
          <div class="backBtn"
               style=""></div>
        </div>
      </div>
    </div>
    <div class="btnpopwindowfilter-chart"
         :style="btnstyle">
      <div ref="tablehide"
           :style="`pointer-events: all;visibility: hidden;position: fixed;display: flex;flex-direction: column;align-items: center;width: 100%;background-image: linear-gradient(90deg, #141f3c 0%, #263c5d 100%);border-style: solid;border-width: 1px;border-image-source: linear-gradient(0deg, #93a5cf 0%, #bac8e0 100%);border-image-slice: 1;${tablestyle}`">
        <div class="hidescroll"
             style="width: 95%;height: 100%;overflow-y: scroll; overflow-x: hidden;">
          <div style="height: 5%;"></div>
          <table style="width: 100%;height: 95%;color: #97c6ff;"
                 rules="rows">
            <thead style="font-size: 16px;">
              <tr style="height: 36px;line-height: 36px;">
                <th style="text-align: left;width: 50px;"
                    colspan="3">
                  <input type="checkbox"
                         class="checkall"
                         ref="checkall"
                         @click="checkall" /><span>全选</span>
                </th>

              </tr>
            </thead>
            <tbody class="tb"
                   ref="tb">
              <tr v-for="(item,i) in tableData"
                  :key="item"
                  @click="checkone(i)"
                  ref="tablerow"
                  class="singlerow"
                  style="cursor: pointer;border-top: 1px solid #7ba4d8;height: 36px;line-height: 36px;">
                <td style="text-align: left;">
                  <input type="checkbox"
                         ref="singleitem"
                         @click="checkone(i)" />
                </td>
                <td style="font-size: 16px;text-align:left;"
                    :rowid="item.id">{{item.name}}</td>
                <td style="font-size: 16px;">{{item.value}}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="width: 100%;height: 36px;position: relative;cursor: pointer;transition: height .25s;"
             class="tabledown"
             @click="hidebar"></div>
      </div>
      <div class="btnpopwindowfilter"
           :ref="ref"
           @mouseover="mouseOver()"
           @mouseout="mouseOut()">
        <ul class="ulTab"
            ref="tabWrapper"
            :style="style">
          <li v-for="(item,index) in datas"
              :key="index"
              :style="normalStyle(item,index)"
              ref="tabitem"
              :title="item.name"
              @click="interaction(item,index,$event)">
            <div class="tab_text"
                 :title="item.name">
              {{item.name}}
            </div>
          </li>
        </ul>
      </div>
    </div>
    <div class="openline"
         style="z-index: 9999;position: absolute;left: 10px;top: 10px;font-size: 14px;color: rgba(8, 235, 255, 1);">
      开启调拨显示：
      <el-switch v-model="openline"
                 active-color="rgba(8, 235, 255, 1)"
                 @change="feixianablechange" />
    </div>
    <img ref="img" style="width: 10px;" v-show="false" :src="imgTietu" />
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import * as echarts from 'echarts'
import * as $ from 'jquery'
import { deepMerge, deepClone, formatBg, urlImageToBase64, marquee } from '@/utils/index'
import bus from '@/utils/bus.js'
// import { debounce } from 'lodash'
let wjmapchart = null
export default {
  name: 'mapfilterChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      labelLevel: 2,
      option: {},
      openline: false,
      tableData: [
        { name: '', value: '' },
        { name: '', value: '' },
        { name: '', value: '' }
      ],
      filtervalue: [],
      mouseInAble: false,
      width: 0,
      height: 0,
      ref: 'btnpopwindowfilterChart',
      defaultConfig: {
        datas: [],
        fontSize: 12,
        borderRadius: 5
      },
      mergedConfig: null,
      datas: [],
      activeIndex: -1,
      $timer: null,
      dataParam: {},
      imgTietu: '',
      imgBar: ''
    }
  },
  watch: {},
  components: {},
  computed: {
    btnstyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style['bottom'] = mergedConfig.btnbottom + '%'
        style['right'] = mergedConfig.btnright + '%'
        style['transform'] = 'scale(' + mergedConfig.btnscale + ')'
      }
      return style
    },
    tablestyle () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        style = mergedConfig.tablestyle
      }
      return style
    },
    style () {
      let style = {}
      const { mergedConfig } = this
      if (mergedConfig) {
        // let h = mergedConfig.rowheight
        let w = mergedConfig.width
        let leftTransSize = mergedConfig.leftTransSize
        let len = 0
        if (this.datas) {
          len = this.datas.length
        }
        let ww = w * len + leftTransSize * len
        if (ww <= 0) {
          ww = w
        }
        // style['width'] = ww + 'px'
        // style['height'] = h + 'px'
        style['justify-content'] = 'flex-start'
      }
      return style
    },

    normalStyle () {
      return function (item, index) {
        let style = {}
        const { mergedConfig } = this
        if (!mergedConfig) {
          return style
        }

        let fontSize = mergedConfig.fontSize
        let color = mergedConfig.color
        let borderRadius = mergedConfig.borderRadius
        let bgColor = mergedConfig.bgColor
        let bgImage = mergedConfig.bgImage
        // let h = mergedConfig.rowheight
        if (index === this.activeIndex) {
          color = mergedConfig.activeColor
          bgColor = mergedConfig.bgActiveColor
          bgImage = mergedConfig.activeBgImage
        }
        // let w = mergedConfig.width
        if (index === 0) {
          style['margin-left'] = '0px'
        } else {
          style['margin-left'] = mergedConfig.leftTransSize + 'px'
        }
        // style['width'] = w + 'px'
        style['border-radius'] = borderRadius + '%'
        style['background-color'] = bgColor
        style['font-size'] = fontSize + 'px'
        style['color'] = color
        style['border'] = '1px solid transparent'
        // style['name'] = item.name
        // style['line-height'] = h + 'px'
        if (bgImage) {
          try {
            let bg = formatBg(bgImage)
            if (bg.indexOf('http:') === 0) {
              bg = urlImageToBase64(bg)
            }
            if (bg.startsWith('linear')) {
              style['background-image'] = bg
            } else {
              style['background-image'] = 'url(' + bg + ') '
            }
          } catch (e) {
            console.warn(e)
          }
        }

        return style
      }
    }
  },
  mounted () {
    if (!wjmapchart) {
      wjmapchart = echarts.init(this.$refs['mapchart'])
    } else {
      wjmapchart.clear()
    }

    // if (window.mapre) {
    //   clearInterval(window.mapre)
    // }
    // window.mapre = setInterval(() => {
    //   this.refresh()
    // }, 5000)
  },
  beforeDestroy () {
    this.dataParam = {}
    if (wjmapchart) {
      try {
        wjmapchart.clear()
      } catch (e) { }
      try {
        wjmapchart.dispose()
      } catch (e) { }
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
    if (this.gaojinglabel) {
      clearTimeout(this.gaojinglabel)
      this.gaojinglabel = null
    }
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    if (this.scroll) {
      this.scroll.destroy()
      this.scroll = null
    }
  },
  methods: {
    feixianablechange () {
      this.dataParam.json.attrs.forEach((e, i) => {
        if (e.key === 'openline') {
          this.dataParam.json.attrs[i].value = this.openline
        }
      })
    },
    disposeDom () { },
    renderMap () {
      // window.wjmapchart.setOption({})
      let self = this
      // 34个省、市、自治区的名字拼音映射数组
      const PROVINCES = [
        // 23个省
        '台湾',
        '河北',
        '山西',
        '辽宁',
        '吉林',
        '黑龙江',
        '江苏',
        '浙江',
        '安徽',
        '福建',
        '江西',
        '山东',
        '河南',
        '湖北',
        '湖南',
        '广东',
        '海南',
        '四川',
        '贵州',
        '云南',
        '陕西',
        '甘肃',
        '青海',
        // 5个自治区
        '新疆',
        '广西',
        '内蒙古',
        '宁夏',
        '西藏',
        // 4个直辖市
        '北京',
        '天津',
        '上海',
        '重庆',
        // 2个特别行政区
        '香港',
        '澳门'
      ]

      if (!self.dataParam.srcdata || self.dataParam.srcdata.length === 0) {
        // return
      }
      let srcdata = self.dataParam.srcdata // .slice(0, self.dataParam.srcdata.length - 3)
      // let pointcoor = self.dataParam.srcdata.slice(self.dataParam.srcdata.length - 3, self.dataParam.srcdata.length - 2)[0]

      // let coorres = []

      const getGeoJson = (type, name) => {
        let chinaurl =
          window.g.vue_app_base_api +
          '/static/mapdata/' +
          self.mergedConfig.chinaurl

        if (type === 'qu') {
          let jsonUrl =
            window.g.vue_app_base_api + '/static/mapdata/' + name + '.json'
          d3.json(jsonUrl).then(geoJson => {
            let partData = null
            let provinname = self.getVGFSData('quvar', 'quvar')
            partData = getQuData(provinname)

            registeRenderMap(name, partData, geoJson, {
              澳门: {
                left: 113,
                top: 20.5,
                width: 0.7
              },
              香港: {
                left: 115,
                top: 21.3,
                width: 2
              }
            })
          })
        } else if (type === 'country') {
          let jsonUrl = chinaurl
          d3.json(jsonUrl).then(geoJson => {
            let partData = null
            partData = getChinaData()

            registeRenderMap(name, partData, geoJson, {
              澳门: {
                left: 113,
                top: 20.5,
                width: 0.7
              },
              香港: {
                left: 115,
                top: 21.3,
                width: 2
              }
            })
          })
        } else if (type === 'province') {
          let jsonUrl1 = chinaurl
          d3.json(jsonUrl1).then(geoJson1 => {
            let jsonUrl =
              window.g.vue_app_base_api + '/static/mapdata/' + name + '.json'
            d3.json(jsonUrl).then(geoJson => {
              let partData = null
              // geoJson.features.forEach(e=>{
              //   e['geometry']['coordinates'].forEach(m=>{
              //     m[0].forEach(n=>{

              //     })
              //   })
              // })
              let provinname = geoJson1.features.find(
                e => e.properties.adcode === parseInt(name)
              ).properties.name

              partData = getProvinceData(provinname)

              registeRenderMap(name, partData, geoJson, {
                澳门: {
                  left: 113,
                  top: 20.5,
                  width: 0.7
                },
                香港: {
                  left: 115,
                  top: 21.3,
                  width: 2
                }
              })
            })
          })
        } else {
          // 判断是区，县，获取相应数据
          // let jsonUrl1 =
          // d3.json(jsonUrl1).then(geoJson1 => {
          let jsonUrl =
            window.g.vue_app_base_api + '/static/mapdata/' + name + '.json'

          // if (name === '110000' || name === '500000' || name === '120000' || name === '310000') {
          //   jsonUrl = chinaurl
          // }

          d3.json(jsonUrl).then(geoJson => {
            let partData = null

            let provinname = self.getVGFSData('cityvar', 'cityvar')
            partData = getCityData(provinname)
            // if (name === '110000' || name === '500000' || name === '120000' || name === '310000') {
            //   provinname = geoJson.features.find(
            //     e => e.properties.adcode === parseInt(name)
            //   ).properties.name
            //   partData = getProvinceData(provinname)
            // }

            registeRenderMap(name, partData, geoJson, {
              澳门: {
                left: 113,
                top: 20.5,
                width: 0.7
              },
              香港: {
                left: 115,
                top: 21.3,
                width: 2
              }
            })
          })
          // })
        }
        //   return geoJson
      }

      let mapStack = []
      if (self.getVGFSData('quvarcode', 'quvarcode')) {
        // if (window.wjmapchart && window.wjmapchart.dispose) {
        //   window.wjmapchart.dispose()
        //   window.wjmapchart = null
        // }
        // window.wjmapchart = echarts.init(self.$refs['mapchart'])
        bindOnClickChart()
        getGeoJson('qu', self.getVGFSData('quvarcode', 'quvarcode'))
      } else if (self.getVGFSData('cityvarcode', 'cityvarcode')) {
        // if (window.wjmapchart && window.wjmapchart.dispose) {
        //   window.wjmapchart.dispose()
        //   window.wjmapchart = null
        // }
        // window.wjmapchart = echarts.init(self.$refs['mapchart'])
        bindOnClickChart()

        getGeoJson('city', self.getVGFSData('cityvarcode', 'cityvarcode'))
      } else if (self.getVGFSData('provincevarcode', 'provincevarcode')) {
        // if (window.wjmapchart && window.wjmapchart.dispose) {
        //   window.wjmapchart.dispose()
        //   window.wjmapchart = null
        // }
        // window.wjmapchart = echarts.init(self.$refs['mapchart'])
        bindOnClickChart()
        getGeoJson(
          'province',
          self.getVGFSData('provincevarcode', 'provincevarcode')
        )
      } else {
        // if (self.mergedConfig && self.mergedConfig.fenbubusidataid && self.mergedConfig.busidatapara) {
        // let paras = self.mergedConfig.busidatapara.split(',') || []
        // let extraParas = { vgfs: [] }
        // paras.forEach(e => {
        //   extraParas['vgfs'].push({
        //     id: e,
        //     key: e,
        //     value: self.getVGFSData(e, e)
        //   })
        // })
        // let option = { dataid: self.mergedConfig.fenbubusidataid }
        // deepMerge(option, extraParas)
        //  点位分布数据
        // this.dataFilter(option).then((res, rej) => {
        // id: "1000"
        // 名称: "北京总队"
        // 弹药动用: 593
        // 枪支动用: 1413
        // 纬度经: "116.38737,39.835961"
        // if (res.data.items.length > 0) {
        //   res.data.items.forEach(e => {
        //     let coor = e['纬度经'].split(',')
        //     coorres.push({ name: e['名称'], visualMap: false, value: [coor[0], coor[1], 10], sheng: e['省'], shi: e['市'] })
        //   })
        // }
        // res.data.items
        initChart()
        // })
        // }
      }
      function initChart () {
        // 初始化echarts实例
        // if (window.wjmapchart && window.wjmapchart.dispose) {
        //   window.wjmapchart.dispose()
        //   window.wjmapchart = null
        // }
        // window.wjmapchart = echarts.init(self.$refs['mapchart'])
        bindOnClickChart()

        //   bindOnContextmenuChart()
        //   bindChangeWindow()

        //   mapChart.showLoading()
        // 获取数据
        const mapName = 'china'
        let params = self.buildUrlParams()[0].items
        let mapType = null
        let acode = null
        let name = null
        params.forEach(item => {
          if (item.name === 'mapType') {
            mapType = item.value
          } else if (item.name === 'acode') {
            acode = item.value
          } else if (item.name === 'name') {
            name = item.value
          } else if (item.name === 'level') {
            self.addVGFSData('level', 'level', item.value)
          }
        })
        if (mapType && acode && name) {
          if (mapType === 'province') {
            self.addVGFSData('provincevar', 'provincevar', name)
            // if (acode === '110000' || acode === '500000' || acode === '120000' || acode === '310000') {

            // } else {
            self.addVGFSData('cityvar', 'cityvar', '')
            // }
            // self.busBroadcast({ ignoreself: true })
          } else if (mapType === 'city') {
            self.addVGFSData('provincevar', 'provincevar', '')
            self.addVGFSData('cityvar', 'cityvar', name)
            // self.busBroadcast({ ignoreself: true })
          } else if (mapType === 'qu') {
            self.addVGFSData('provincevar', 'provincevar', '')
            self.addVGFSData('cityvar', 'cityvar', '')
            self.addVGFSData('quvar', 'quvar', name)
            // self.busBroadcast({ ignoreself: true })
          }
          getGeoJson(mapType, acode)
        } else {
          if (
            self.getVGFSData('provincevar', 'provincevar') ||
            self.getVGFSData('cityvar', 'cityvar') ||
            self.getVGFSData('quvar', 'quvar')
          ) {
            // self.busBroadcast({ ignoreself: true })
          } else {
            self.addVGFSData('provincevar', 'provincevar', '')
            self.addVGFSData('cityvar', 'cityvar', '')
            self.addVGFSData('quvar', 'quvar', '')
            // self.busBroadcast({ignoreself:true})
            getGeoJson('country', mapName)
          }
        }
      }
      // 监听屏幕大小改变
      // function bindChangeWindow() {
      //   window.onresize = () => {
      //     if (timer) return

      //     timer = setTimeout(() => {
      //       mapChart.resize()
      //       timer = null
      //     }, 100)
      //   }
      // }

      // 绑定自定义单击事件
      function bindOnClickChart () {
        wjmapchart.off('click')
        wjmapchart.on('click', async params => {
          const {
            name,
            data: { adcode }
          } = params
          //  点击柱形、标签无响应
          if (!adcode) {
            return
          }
          if (name === '南海诸岛') return
          // 点击的是否是省级
          if (PROVINCES.includes(name)) {
            const mapName = `${adcode}`
            setTimeout(() => {
              self.addVGFSData('provincevar', 'provincevar', name)
              self.addVGFSData('provincevarcode', 'provincevarcode', mapName)
              // if (mapName === '110000' || mapName === '500000' || mapName === '120000' || mapName === '310000') {
              //   self.addVGFSData('cityvar', 'cityvar', name)
              //   self.addVGFSData('cityvarcode', 'cityvarcode', mapName)
              // } else {
              self.addVGFSData('cityvar', 'cityvar', '')
              // }
              self.addVGFSData('quvar', 'quvar', '')
              getGeoJson('province', mapName)
              self.busBroadcast({ ignoreself: true })
              self.uptable()
            }, 500)
            return
          }
          // data:
          //    adcode: 110114
          //    name: "昌平区"
          //     teamname: ""
          //    times: 0
          //    use: 0
          //    value: 0
          // [[Prototype]]: Object
          // dataIndex: 10
          // dataType: undefined
          // dimensionNames: []
          // encode: {value: Array(1)}
          // event: {type: 'click', event: PointerEvent, target: e, topTarget: e, cancelBubble: false, …}
          // name: "昌平区"
          // seriesId: "\u0000china\u00000"
          // seriesIndex: 5
          // seriesName: "110000"
          // seriesType: "map"
          // type: "click"
          // value: 0
          const mapName = `${adcode}`
          // 锁定特定区县，禁止全国下钻
          if (
            params &&
            (params.seriesName === '110000' ||
              params.seriesName === '500000' ||
              params.seriesName === '120000' ||
              params.seriesName === '310000')
          ) {
            setTimeout(() => {
              self.addVGFSData('quvar', 'quvar', name)
              self.addVGFSData('quvarcode', 'quvarcode', mapName)
              getGeoJson('qu', mapName)
              self.busBroadcast({ ignoreself: true })
              self.uptable()
            }, 500)
            return
          }
          let tem = ['县', '区', '旗']
          let containcounty = false
          if (params && params.name) {
            tem.forEach(e => {
              if (params.name.indexOf(e) > 0) {
                containcounty = true
              }
            })
          }
          if (containcounty) {
            return
          }

          // 点击的是否是特殊区域，无法下钻三级，'北京', '天津', '上海', '重庆', '香港', '澳门', '台湾'

          // 点击的是否是县级区域，其 seriesName 格式为 '省级-市级'，无法下钻四级地图
          // if (COUNTY.some(item => seriesName.indexOf(item) > -1)) {
          //  return
          // }
          // alert(adcode)
          // 点击的是否是市级 or 区级

          setTimeout(() => {
            self.addVGFSData('cityvar', 'cityvar', name)
            self.addVGFSData('cityvarcode', 'cityvarcode', mapName)
            getGeoJson('city', mapName)
            self.busBroadcast({ ignoreself: true })
            self.uptable()
          }, 500)
        })
      }
      $('.backBtn')
        .off('click')
        .click(backbtnClick)

      function backbtnClick () {
        // debounce(() => {
        // if (window.wjmapchart && window.wjmapchart.dispose) {
        //   window.wjmapchart.dispose()
        //   window.wjmapchart = null
        // }
        // window.wjmapchart = echarts.init(self.$refs['mapchart'])
        if (self.getVGFSData('quvarcode', 'quvarcode')) {
          self.addVGFSData('quvarcode', 'quvarcode', '')
          self.addVGFSData('quvar', 'quvar', '')
          // bindOnClickChart()
        } else if (self.getVGFSData('cityvarcode', 'cityvarcode')) {
          self.addVGFSData('cityvarcode', 'cityvarcode', '')
          self.addVGFSData('cityvar', 'cityvar', '')
          // bindOnClickChart()
        } else {
          // let tem = self.getVGFSData('provincevarcode', 'provincevarcode')
          // if (tem === '110000' || tem === '500000' || tem === '120000' || tem === '310000') {
          //   self.addVGFSData('cityvarcode', 'cityvarcode', '')
          //   self.addVGFSData('cityvar', 'cityvar', '')
          // }
          self.addVGFSData('provincevarcode', 'provincevarcode', '')
          self.addVGFSData('provincevar', 'provincevar', '')

          // bindOnClickChart()
          // getGeoJson('country', 'china')
        }
        self.getRunChart().refresh()
        self.busBroadcast({ ignoreself: true })
        self.uptable()
        // goBack();
        // } , 500)
      }
      function getChinaData () {
        let data = []
        srcdata.forEach(item => {
          data.push({
            name: item['省'],
            省: item['省'],
            市: item['市'],
            区: item['区'],
            teamname: item.name,
            ks: item.ks || 0,
            namearea: item['_name'],
            value: item.value,
            times: item.times,
            use: item.use
          })
        })
        var map = {}
        for (var i = 0; i < data.length; i++) {
          let oldData = data[i]
          let res = {}
          if (map[oldData.name] == null) {
            res.name = data[i].name
            res['省'] = data[i]['省']
            res['市'] = data[i]['市']
            res['区'] = data[i]['区']
            res.teamname = data[i].teamname
            res.namearea = data[i].namearea
            res.ks = data[i].ks || 0
            res.value = data[i].value
            res.times = data[i].times || 0
            res.use = data[i].use || 0
            res._value = '' + (data[i].value || 0)
            res._times = '' + (data[i].times || 0)
            res._use = '' + (data[i].use || 0)
            map[oldData.name] = res
          } else {
            //  合并计数
            res = map[oldData.name]
            res.teamname = res.teamname + ' | ' + oldData.teamname

            res.value += (oldData.value || 0)
            res.times += (oldData.times || 0)
            res.use += (oldData.use || 0)
            res.ks += (oldData.ks || 0)

            res._value = res._value + '  ' + oldData.value
            res._times = res._times + '  ' + (oldData.times || 0)
            res._use = res._use + '  ' + (oldData.use || 0)
          }
        }
        var relDatas = []
        for (let i in map) {
          relDatas.push(map[i])
        }

        $('.backBtn').css('display', 'none')
        return relDatas
      }
      function getProvinceData (provinname) {
        let data = []
        // id: "1000"
        // name: "北京总队"
        // value: 593
        // 名称: "北京总队"
        // 市: "北京市"
        // 弹药总数: 593
        // 枪支总数: 1413
        // 省: "北京市"
        // 纬度经: "116.39737,39.935961"

        srcdata.forEach(item => {
          if (item['省'].indexOf(provinname) >= 0) {
            data.push({
              name: item['name'],
              namearea: item['_name'],
              teamname: item.name,
              省: item['省'],
              市: item['市'],
              区: item['区'],
              ks: item.ks,
              value: item.value,
              times: item.times,
              use: item.use,
              _value: '' + item.value,
              _times: '' + item.times,
              _use: '' + item.use,
              coord: item['纬度经'].split(',')
            })
          }
        })
        let tem = self.getVGFSData('level', 'level')
        if (tem === 'province') {
          $('.backBtn').css('display', 'none')
        } else {
          $('.backBtn').css('display', 'block')
        }
        return data
      }
      function getQuData (quname) {
        let data = []
        srcdata.forEach(item => {
          if (
            (item['区'] && item['区'].indexOf(quname) >= 0) ||
            (item['县'] && item['县'].indexOf(quname) >= 0)
          ) {
            data.push({
              name: item['name'],
              namearea: item['_name'],
              teamname: item.name,
              省: item['省'],
              市: item['市'],
              区: item['区'] || item['县'],
              value: item.value,
              times: item.times,
              use: item.use,
              _value: '' + item.value,
              _times: '' + item.times,
              _use: '' + item.use,
              coord: item['纬度经'].split(',')
            })
          }
        })

        let tem = self.getVGFSData('level', 'level')
        if (tem === 'qu') {
          $('.backBtn').css('display', 'none')
        } else {
          $('.backBtn').css('display', 'block')
        }
        return data
      }
      function getCityData (cityname) {
        let data = []
        srcdata.forEach(item => {
          if (item['市'].indexOf(cityname) >= 0) {
            data.push({
              name: item['name'],
              namearea: item['_name'],
              teamname: item.name,
              省: item['省'],
              市: item['市'],
              区: item['区'],
              value: item.value,
              times: item.times,
              use: item.use,
              _value: '' + item.value,
              _times: '' + item.times,
              _use: '' + item.use,
              coord: item['纬度经'].split(',')
            })
          }
        })

        let tem = self.getVGFSData('level', 'level')
        if (tem === 'city') {
          $('.backBtn').css('display', 'none')
        } else {
          $('.backBtn').css('display', 'block')
        }
        return data
      }

      function pushStack (mapName, partData, geoJson) {
        mapStack.push({
          mapName,
          partData,
          geoJson
        })
      }

      function registeRenderMap (mapName, partData, geoJson, specialAreas = {}) {
        // 注册地图
        echarts.registerMap(mapName, geoJson, specialAreas)
        renderMap(mapName, partData, geoJson)
        // 绘制地图
      }
      //  最终渲染地图
      function renderMap (mapName, partData, geoJson) {
        let barres = []
        let zhiduiData = []
        const seriesData = getSeriesByPart(partData, geoJson)

        const maxValue = Math.max(...partData.map(item => item.value))
        let linear = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 5])
        let linear2 = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 0.5])
        let linear3 = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 0.3])
        let linear4 = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 0.1])

        // 动态计算柱形图的高度（定一个max）
        function lineMaxHeight (val) {
          if (mapName === 'china') {
            return linear(val)
          } else if (self.getVGFSData('quvar', 'quvar')) {
            return linear4(val)
          } else if (self.getVGFSData('cityvar', 'cityvar')) {
            return linear3(val)
          } else if (self.getVGFSData('provincevar', 'provincevar')) {
            return linear2(val)
          }
        }
        if (mapName === 'china') {
        } else {
          partData.forEach(item => {
            barres.push({
              name: item.name,
              value: item.value,
              coords: [
                item.coord,
                [
                  item.coord[0],
                  parseFloat(item.coord[1]) + lineMaxHeight(item.value) // (item.value * 2) / (maxValue * 1)
                ]
              ]
            })
          })

          // coord: (2) ["116.10672332657124", "40.23706492618629"]
          // name: "昌平支队"
          // namearea: "北京市"
          // teamname: "昌平支队"
          // times: 0
          // use: 0
          // value: 112
          // 区: "昌平区"
          // 市: "北京市"
          // 省: "北京市"
          // _times: "0"
          // _use: "0"
          // _value: "112"
          // mapName === '110000' || mapName === '500000' || mapName === '120000' || mapName === '310000'
          if (self.getVGFSData('quvar', 'quvar') || self.getVGFSData('cityvar', 'cityvar')) {
            if (mapName === '110000' || mapName === '500000' || mapName === '120000' || mapName === '310000') {

            } else {
              partData.forEach(e => {
                zhiduiData.push({
                  name: e.name,
                  value: e.coord,
                  _times: e._times,
                  _use: e._use,
                  _value: e._value
                })
              })
            }
          }
        }

        let res = []
        let barslen = barres.length
        // 支队数据排列图标
        seriesData.forEach(item => {
          geoJson.features.forEach(fe => {
            if (item.adcode === fe.properties.adcode && item.value) {
              res.push({
                name: item.name,
                value: fe.properties.center.concat(item.value)
              })
              if (barslen === 0) {
                barres.push({
                  name: item.name,
                  value: item.value,
                  visualMap: false,
                  coords: [
                    fe.properties.center,
                    [
                      fe.properties.center[0],
                      fe.properties.center[1] + lineMaxHeight(item.value)
                    ]
                  ]
                })
              }
            }
          })
        })
        barres.sort(function (x, y) {
          return y.value - x.value
        })
        if (barres.length > 5) {
          barres = barres.slice(0, 5)
        }
        let newBarRes = []

        newBarRes = barres

        function getVisualMapMax (seriesData) {
          const maxValue = Math.max(...seriesData.map(item => item.value))
          return parseInt(maxValue) + 50
        }
        const visualMapMax = getVisualMapMax(seriesData)
        // 在这里获取对应数据  先获取全部  后边删减
        //  飞线数据  [{ fromName: '北京市', toName: '大理市', coords: [[114, 28], [108, 18]], value: 25 }]
        // 告警预警动用数据 [{ type: 'gunAlarm', name: '北京市', value: [114, 28] }]
        let feixianarr = []
        let dianweiarr = []
        let paras = []
        if (self.mergedConfig.busidatapara) {
          paras = self.mergedConfig.busidatapara.split(',') || []
        }

        let extraParas = { vgfs: [] }
        paras.forEach(e => {
          extraParas['vgfs'].push({
            id: e,
            key: e,
            value: self.getVGFSData(e, e)
          })
        })
        let option1 = { dataid: self.mergedConfig.feixiandataid }
        deepMerge(option1, extraParas)

        self
          .dataFilter(option1)
          .then((res, rej) => {
            if (res.data && res.data.items && res.data.items.length > 0) {
              feixianarr.push(...res.data.items)
            }
            if (!self.mergedConfig.openline) {
              feixianarr = []
            }
          })
          .then(result => {
            let paras = []
            if (self.mergedConfig.busidatapara) {
              paras = self.mergedConfig.busidatapara.split(',') || []
            }

            let extraParas = { vgfs: [] }
            paras.forEach(e => {
              extraParas['vgfs'].push({
                id: e,
                key: e,
                value: self.getVGFSData(e, e)
              })
            })
            let option2 = { dataid: self.mergedConfig.dianweidataid }
            deepMerge(option2, extraParas)

            self
              .dataFilter(option2)
              .then((res, rej) => {
                if (res.data && res.data.items && res.data.items.length > 0) {
                  dianweiarr.push(...res.data.items)
                }
              })
              .then(res => {
                /// //////////////////////////////////////////////////////
                // series 外移
                let linePointSeries = {}
                let paras = []
                if (self.mergedConfig.busidatapara) {
                  paras = self.mergedConfig.busidatapara.split(',') || []
                }

                let extraParas = { vgfs: [] }
                paras.forEach(e => {
                  extraParas['vgfs'].push({
                    id: e,
                    key: e,
                    value: self.getVGFSData(e, e)
                  })
                })
                let option3 = { dataid: self.mergedConfig.linePointdataid }
                deepMerge(option3, extraParas)
                const linePoint =
                  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAXCAYAAADk3wSdAAAAAXNSR0IArs4c6QAABFZJREFUSEt9lVtsVFUUhv+191zKdFDaWCqRBi0tBhKbmNSAdEJojDEp+kQQ08SgPqi8GIMxPhn1xXghSAKJD4YEMRh5IBiDIeEWwpOJWJRbCwaBTplW2plO53LmnJm91zL7TFtLWzhvZ529v/2v/1+zhzDvubdtc9Ko2t58MVifD4KbAN1WoLQRvlaO0PmXTl4qz98z/53mF0ZfS30igk+1AryKQc7zERgOlxHhqLX8RerclQsPA98HHdmeejmicQSCJWxFVEQTGyt5L+BCpUpWRCuiMSv4kiL4sefkpXuLwWeh9/o3dVqxJ5ixWoGYFMAsIGhSCvCrVZ70fJQD65qAKJxkkd2pM1dOLdr+nf5UU9TgCEhe1IrEwRgIZYGVCJhIQ8QKCl5VJsu+siBShKyIHAqY9vSeuzQyAw+Vjm7v+Upp/aGxLICIRlgmhgiB4KQ6sDuJFKRaY+RKFVuumqgmgoD+suCvU2cuHw43jr2aesuwfKs1xdxeF0noJwClQ457J00kcJY4ie5MBRRLgeSgPQqCqAiLaUyeNU8+vZ/+7d90WIT7bU1C9TpKokiJsRYiIK3Ds8Va5y/IHQTXgoLyV3Zkhvp2LEc1MHoqy6owWRMdG6LJNzYvi73zcdY7uLdam8w1MANak2ilwGAYK3DWOjhbgEVEa1LS0DhxrX/XY37y0fk5jYXmGWN8nsrFK8cOepWzv8atMdr1rbUWl7xlWw+u7rWyUJX01rdNtq1j6SLJZ2ahAOKu3+rgn/C+31OspYeX2now7NJwUMvi7KRsT196+LkX2h4wo3XoVLFYLXhetCmZREM8Di5OwT91tOwdO5SwVggWomPkRhel1lV/X9+6s5MjkZBZLJWwNJmc5RNQh07k87WbmUxEa40VTU1obW52kw9z9xbKB3YXqzeu1VUnGjJDr3/U5CcfWeL2eZUKRkZHsaa9fSE0OzVVuzU2FvGDKhLxOLpW/79Iggr88ycq3s8/4HbvtsLEqjWtM4Sr12+gEvjo7upaCC2USrX0+HhkslhCY0MDnml/Cp7vg5mRTCTqqnPj+bP/DC8LXZ1+Bi5fAQvfB4VgdCYotsyUGZ+AX6uhc+UTyBUKuJkZRdvyFjze3Axr7ejpgYstAOpmAnDQSESja+3auZnNjtRPAF5h5oQb+lg0ilyhiBsj9Z/zhnVrHTR9euDiirnQ4bt30drSgngsFq5zIUFwPFQqIspa+6aI7CKida6WL5UwNJx+KNQPgnBaANQIclyU+nzL+vUX7rtPRWSNtfZ9ADssc8JZMDI+gWc7OxZVOt3zIEH2LfH973p7e8204oUjbIzZCuADAM/PfF2kfXelHSDhfVs2brw8l7Lg72Tmo4i0GWN2EtF7ABqnoSvD20VwFaDPVD77S19fXzBf1gOh015HjDEbiGi3Ze44/cfAMgj2Q+w3W3p67izssV55KHSO6tZ8ofDub4ODv7dEIqe6u7trDwK6+n/ApXT7aA1c7AAAAABJRU5ErkJggg=='

                self.dataFilter(option3).then((res, rej) => {
                  if (res.data && res.data.items) {
                    if (!self.mergedConfig.openline) {
                      res.data.items = []
                    }
                    linePointSeries = {
                      name: '线端点',
                      type: 'scatter',
                      zlevel: 10,
                      z: 10,
                      coordinateSystem: 'geo',
                      data: res.data.items,
                      symbol: 'image://' + linePoint,
                      symbolSize: function () {
                        return 10
                      },
                      symbolOffset: [0, 0],
                      silent: true,
                      label: {
                        normal: {
                          show: false,
                          formatter: function (params) {
                            return '' // + params.name + '枪弹动用'
                          },
                          position: 'right',
                          color: '#fff',
                          fontSize: '16'
                        },
                        emphasis: {
                          show: false
                        }
                      },
                      itemStyle: {
                        normal: {
                          color: '#00ff00',
                          borderWidth: 2,
                          borderColor: '#55E355'
                        }
                      }
                    }

                    // })
                  }
                  /// /////////////////////////////////////////////////////
                  //  继续执行渲染
                  generateOption(feixianarr, dianweiarr, linePointSeries)
                })
              })
          })
        function generateOption (feixianarr, dianweiarr, linePointSeries) {
          var planePath = 'path://M.23,23.43H10.66a.23.23,0,0,0,.23-.28L5.82.18a.23.23,0,0,0-.45,0L0,23.15A.22.22,0,0,0,.23,23.43Z'
          // var dataFrom = '北京市'
          // var data = [
          //   {
          //     name: '齐齐哈尔'
          //   }, {
          //     name: '盐城'
          //   }, {
          //     name: '青岛'
          //   }, {
          //     name: '金昌'
          //   }, {
          //     name: '泉州'
          //   }, {
          //     name: '拉萨'
          //   }, {
          //     name: '上海浦东'
          //   }, {
          //     name: '攀枝花'
          //   }, {
          //     name: '威海'
          //   }, {
          //     name: '承德'
          //   }, {
          //     name: '汕尾'
          //   }, {
          //     name: '克拉玛依'
          //   }, {
          //     name: '重庆市'
          //   }, {
          //     name: '北京市'
          //   }

          // ]

          // var geoCoordMap = {
          //   '齐齐哈尔': [123.97, 47.33],
          //   '盐城': [120.13, 33.38],
          //   '青岛': [120.33, 36.07],
          //   '金昌': [102.188043, 38.520089],
          //   '泉州': [118.58, 24.93],
          //   '拉萨': [91.11, 29.97],
          //   '上海浦东': [121.48, 31.22],
          //   '攀枝花': [101.718637, 26.582347],
          //   '威海': [122.1, 37.5],
          //   '承德': [117.93, 40.97],
          //   '汕尾': [115.375279, 22.786211],
          //   '克拉玛依': [84.77, 45.59],
          //   '重庆市': [108.384366, 30.439702],
          //   '北京市': [116.4551, 40.2539]

          // }
          var gunAlarm = dianweiarr.filter(e => e.type === 'gunAlarm')
          // [
          //   {
          //     name: '攀枝花-xxxZD',
          //     value: [101.718637, 26.582347, 250],
          //     type: 'gunAlarm'
          //   },
          //   {
          //     name: '攀枝花-xxxZD',
          //     value: [91.11, 29.97, 250],
          //     type: 'gunAlarm'
          //   }
          // ]

          var roomAlarm = dianweiarr.filter(e => e.type === 'roomAlarm')
          //  [
          //   {
          //     name: '重庆市-xxxZD',
          //     value: [108.384366, 30.439702, 250],
          //     type: 'roomAlarm'
          //   },
          //   {
          //     name: '威海-xxxZD',
          //     value: [122.1, 37.5, 250],
          //     type: 'roomAlarm'
          //   }
          // ]
          var roomWarn = dianweiarr.filter(e => e.type === 'roomWarn')
          // [
          //   {
          //     name: '泉州-xxxZD',
          //     value: [118.58, 24.93, 250],
          //     type: 'roomWarn'
          //   },
          //   {
          //     name: '金昌-xxxZD',
          //     value: [102.188043, 38.520089, 250],
          //     type: 'roomWarn'
          //   }
          // ]
          var gunUse = dianweiarr.filter(e => e.type === 'gunUse')
          // [
          //   {
          //     name: '北京-xxxZD',
          //     value: [118.58, 24.93, 250],
          //     type: 'roomWarn'
          //   }
          // ]
          const gunAlarmIcon =
            'data:image/png;base64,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'
          const roomAlarmIcon =
            'data:image/png;base64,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'
          const roomWarnIcon =
            'data:image/png;base64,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'
          const gunUseIcon =
            'data:image/png;base64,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'
          const zhudiIocn = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAXCAYAAADk3wSdAAAEVklEQVRIS32VW2xUVRSG/7X3XMp0UNpYKpEGLS0GEpuY1IB0QmiMMSn6RBDTxKA+qLwYgzE+GfXFeCFIAokPhgQxGHkgGIMh4RbCk4lYlFsLBoFOmVbamU7ncuacmb3XMvtMW0tbOG9nnb2//a//X7OHMO+5t21z0qja3nwxWJ8PgpsA3VagtBG+Vo7Q+ZdOXirP3zP/neYXRl9LfSKCT7UCvIpBzvMRGA6XEeGotfxF6tyVCw8D3wcd2Z56OaJxBIIlbEVURBMbK3kv4EKlSlZEK6IxK/iSIvix5+Sle4vBZ6H3+jd1WrEnmLFagZgUwCwgaFIK8KtVnvR8lAPrmoAonGSR3akzV04t2v6d/lRT1OAISF7UisTBGAhlgZUImEhDxAoKXlUmy76yIFKErIgcCpj29J67NDIDD5WObu/5Smn9obEsgIhGWCaGCIHgpDqwO4kUpFpj5EoVW66aqCaCgP6y4K9TZy4fDjeOvZp6y7B8qzXF3F4XSegnAKVDjnsnTSRwljiJ7kwFFEuB5KA9CoKoCItpTJ41Tz69n/7t33RYhPttTUL1OkqiSImxFiIgrcOzxVrnL8gdBNeCgvJXdmSG+nYsRzUweirLqjBZEx0bosk3Ni+LvfNx1ju4t1qbzDUwA1qTaKXAYBgrcNY6OFuARURrUtLQOHGtf9djfvLR+TmNheYZY3yeysUrxw56lbO/xq0x2vWttRaXvGVbD67utbJQlfTWt022rWPpIslnZqEA4q7f6uCf8L7fU6ylh5faejDs0nBQy+LspGxPX3r4uRfaHjCjdehUsVgteF60KZlEQzwOLk7BP3W07B07lLBWCBaiY+RGF6XWVX9f37qzkyORkFkslbA0mZzlE1CHTuTztZuZTERrjRVNTWhtbnaTD3P3FsoHdherN67VVScaMkOvf9TkJx9Z4vZ5lQpGRkexpr19ITQ7NVW7NTYW8YMqEvE4ulb/v0iCCvzzJyrezz/gdu+2wsSqNa0zhKvXb6AS+Oju6loILZRKtfT4eGSyWEJjQwOeaX8Knu+DmZFMJOqqc+P5s/8MLwtdnX4GLl8BC98HhWB0Jii2zJQZn4Bfq6Fz5RPIFQq4mRlF2/IWPN7cDGvt6OmBiy0A6mYCcNBIRKNr7dq5mc2O1E8AXmHmhBv6WDSKXKGIGyP1n/OGdWsdNH164OKKudDhu3fR2tKCeCwWrnMhQXA8VCoiylr7pojsIqJ1rpYvlTA0nH4o1A+CcFoA1AhyXJT6fMv69Rfuu09FZI219n0AOyxzwlkwMj6BZzs7FlU63fMgQfYt8f3vent7zbTihSNsjNkK4AMAz898XaR9d6UdIOF9WzZuvDyXsuDvZOajiLQZY3YS0XsAGqehK8PbRXAVoM9UPvtLX19fMF/WA6HTXkeMMRuIaLdl7jj9x8AyCPZD7DdbenruLOyxXnkodI7q1nyh8O5vg4O/t0Qip7q7u2sPArr6f8CldPtoDVzsAAAAAElFTkSuQmCC'
          // const thrcolor = self.mergedConfig.threebarColor.split(';') || [
          //   'rgba(243, 191, 110, 1)',
          //   'rgba(243, 191, 110, 0.5)',
          //   'rgba(243, 191, 110, 0.2)'
          // ]
          self.option = {
            title: {
              text: mapName,
              show: false
            },
            legend: {
              orient: 'vertical',
              id: 1,
              zlevel: 10,
              z: 6,
              left: '10',
              type: 'plain',
              bottom: 60,
              itemGap: 20,
              itemWidth: self.mergedConfig.legendIconWidth, // 30, // 图例宽度
              itemHeight: self.mergedConfig.legendIconHeight, // 28, // 图例高度
              borderColor: 'red',
              data: [
                {
                  name: '枪支异常告警',
                  icon: 'image://' + gunAlarmIcon
                },
                {
                  name: '库室异常告警',
                  icon: 'image://' + roomAlarmIcon
                },
                {
                  name: '弹药库存临界预警',
                  icon: 'image://' + roomWarnIcon
                },
                {
                  name: '枪弹动用',
                  icon: 'image://' + gunUseIcon
                }
              ],
              textStyle: {
                color: self.mergedConfig.legendFontColor, // '#fff',
                fontSize: self.mergedConfig.legendFontSize, // 20
                padding: [0, 0, 0, self.mergedConfig.legendFontPadding]
              }
            },
            visualMap: {
              orient: 'horizontal',
              min: self.mergedConfig.visualMin, // 1, // 这里应该为动态
              max: visualMapMax,
              align: 'left',
              left: 10,
              bottom: 20,
              // categories: ['多数', '中等', '少数'],
              splitNumber: 3,
              precision: 0,
              itemWidth: self.mergedConfig.visualMapIconWidth, // 20
              itemHeight: self.mergedConfig.visualMapIconHeight, // 20
              itemSymbol: 'circle',
              textStyle: {
                color: '#fff',
                fontSize: self.mergedConfig.visualMapFontsize// 16
              },
              inRange: {
                color: self.mergedConfig.gradientColor.split(';') // ['green', 'red']
              },
              seriesIndex: 0,
              formatter: function (val, val2) {
                return parseInt(val) + ' ~ ' + parseInt(val2)
              },
              type: 'piecewise',
              show: true
            },
            geo: [{
              map: mapName,
              zoom: mapName === 'china' ? 1.2 : 1, // 当前视角的缩放比例
              zlevel: 1, // 用于 Canvas 分层，不同zlevel值的图形会放置在不同的 Canvas 中
              scaleLimit: {
                min: 0.7,
                max: 2
              },
              roam: false, // 开启鼠标缩放和漫游
              selectedMode: 'single',
              layoutCenter: ['58%', '50%'],
              layoutSize: '100%',
              itemStyle: {
                // areaColor: 'skyblue',
                normal: {
                  // shadowOffsetX: 0,
                  // shadowOffsetY: 0,
                  // shadowColor: '#31f8fb',
                  // shadowBlur: 0,
                  borderWidth: 0, // 设置外层边框
                  borderColor: '#31f8fb',
                  areaColor: {
                    image: self.$refs['img'], // urlImageToBase64(formatBg('http://192.168.0.31:8888/datacool-dvc/pagemock/global/thd/wj/danyao.png')), // self.mergedConfig.textureImage)),
                    repeat: 'repeat'
                  }
                }
              },
              regions: [
                {
                  name: '南海诸岛',
                  itemStyle: {
                    areaColor: 'rgba(0, 10, 52, 1)',
                    borderColor: 'rgba(0, 10, 52, 1)',
                    normal: {
                      opacity: 0,
                      label: {
                        show: false,
                        color: '#009cc9'
                      }
                    }
                  }
                }
              ]
            },
            {
              map: mapName,
              zoom: mapName === 'china' ? 1.2 : 1, // 当前视角的缩放比例
              zlevel: 0, // 用于 Canvas 分层，不同zlevel值的图形会放置在不同的 Canvas 中
              scaleLimit: {
                min: 0.7,
                max: 2
              },
              roam: false, // 开启鼠标缩放和漫游
              selectedMode: 'single',
              layoutCenter: ['58%', self.mergedConfig.mapWhiteBorderBottom],
              layoutSize: '100%',
              itemStyle: {
                // areaColor: 'skyblue',
                normal: {
                  // shadowOffsetX: 0,
                  // shadowOffsetY: 10,
                  // shadowColor: '#31f8fb',
                  // shadowBlur: 1,
                  borderWidth: 3, // 设置外层边框
                  borderColor: '#31f8fb'

                },
                emphasis: {
                  areaColor: '#31f8fb'
                }
              },
              regions: [
                {
                  name: '南海诸岛',
                  itemStyle: {
                    areaColor: 'rgba(0, 10, 52, 1)',
                    borderColor: 'rgba(0, 10, 52, 1)',
                    normal: {
                      opacity: 0,
                      label: {
                        show: false,
                        color: '#009cc9'
                      }
                    }
                  }
                }
              ]
            },
            {
              map: mapName,
              zoom: mapName === 'china' ? 1.2 : 1, // 当前视角的缩放比例
              zlevel: -1, // 用于 Canvas 分层，不同zlevel值的图形会放置在不同的 Canvas 中
              scaleLimit: {
                min: 0.7,
                max: 2
              },
              roam: false, // 开启鼠标缩放和漫游
              selectedMode: 'single',
              layoutCenter: ['58%', self.mergedConfig.mapGreyBorderBottom],
              layoutSize: '100%',
              itemStyle: {
                // areaColor: 'skyblue',
                normal: {
                  // shadowOffsetX: 0,
                  // shadowOffsetY: 12,
                  // shadowColor: 'red',
                  // shadowBlur: 1
                  areaColor: {
                    type: 'radial',
                    x: 0.5,
                    y: 0.5,
                    r: 0.8,
                    colorStops: [
                      {
                        offset: 0,
                        color: '#31f8fb' // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: '#1e3a3a' // 100% 处的颜色
                      }
                    ],
                    globalCoord: true // 缺省为 false
                  }
                }
              },
              regions: [
                {
                  name: '南海诸岛',
                  itemStyle: {
                    areaColor: 'rgba(0, 10, 52, 1)',
                    borderColor: 'rgba(0, 10, 52, 1)',
                    normal: {
                      opacity: 0,
                      label: {
                        show: false,
                        color: '#009cc9'
                      }
                    }
                  }
                }
              ]
            }],
            tooltip: {
              trigger: 'item',
              formatter: function (params) {
                // data:
                //    adcode: 150000
                //    name: "内蒙古"
                //    value: 9449
                // seriesName  弹药库存临界预警  枪支异常告警   库室异常告警 枪弹动用
                let html = ''
                // seriesType: "scatter"  "map"
                // if (params.seriesName === '弹药库存临界预警' || params.seriesName === '枪支异常告警' || params.seriesName === '库室异常告警' || params.seriesName === '枪弹动用') {
                if (params.seriesType === 'scatter') {
                  html = `<div style="color: #fff;">
                         <div>${params.data.name || '暂无名称数据'}</div>
                         <div style="color: rgba(0,247,225,1);">库存: ${params.data._value || 0}</div>
                         <div style="color: rgba(240,181,11,1);">动用: ${params.data._use || 0}</div>
                         <div style="color: rgba(227,98,15,1);">频次：${params.data._times + '次/月' || 0}</div>
                        </div>`
                } else if (params.seriesType === 'map') {
                  // debugger
                  // let tname = ''
                  // if (self.getVGFSData('quvar', 'quvar')) {
                  //   tname = params.data['区']
                  // } else if (self.getVGFSData('cityvar', 'cityvar')) {
                  //   tname = params.data['市']
                  // } else if (self.getVGFSData('provincevar', 'provincevar')) {
                  //   tname = params.data['省']
                  // }

                  // adcode: 110114
                  // name: "昌平区"
                  // teamname: "昌平支队 | 昌平特战一中队 | 昌平特战二中队"
                  // times: 13
                  // use: 15
                  // value: 303
                  // _times: "0  13  0"
                  // _use: "0  15  0"
                  // _value: "112  33  158"
                  let feizhiduikushi = ''
                  if (self.getVGFSData('quvar', 'quvar') || self.getVGFSData('cityvar', 'cityvar')) {
                    feizhiduikushi = ''
                  } else {
                    feizhiduikushi = `<div style="color: rgba(255,255,255,1);">库室数量: ${params.data.ks || 0}</div>`
                  }

                  html = `<div style="color: #fff;">
                         <div>${params.data.name || '暂无名称数据'}</div>
                         <div style="color: rgba(255,255,255,0.2);width: 100%;height: 1px;margin-top: 5px;margin-bottom: 5px;border-bottom: 1px solid rgba(255,255,255,0.2);">&nbsp;</div>
                         ${feizhiduikushi}
                         <div style="color: rgba(0,247,225,1);">库存: ${params.data.value || 0}</div>
                         <div style="color: rgba(240,181,11,1);">动用: ${params.data.use || 0}</div>
                         <div style="color: rgba(227,98,15,1);">频次：${params.data.times || 0}</div>
                        </div>`
                }
                // else if (params.seriesName === '库室异常告警') {
                //   html = `<div style="color: red;width: 40px;height: 40px;border: 1px solid red;">
                //          <div>异常预警</div>
                //          <div>${params.data.name}${params.seriesName}</div>
                //         </div>`
                // } else if (params.seriesName === '枪弹动用') {
                //   html = `<div style="color: red;width: 40px;height: 40px;border: 1px solid red;">
                //          <div>异常预警</div>
                //          <div>${params.data.name}${params.seriesName}</div>
                //         </div>`
                // }
                return html
              }, // '{b}<br/>{c}',
              backgroundColor: 'rgba(20,42,74,0.8)',
              borderColor: 'rgba(0,247,225,1)',
              padding: 5,
              textStyle: {
                color: '#fff',
                fontSize: 12
              }
            },
            series: [
              {
                name: mapName, // 系列名称
                type: 'map',
                showLegendSymbol: false,
                map: mapName, // 同 registerMap 方法的第一个参数一致
                zoom: mapName === 'china' ? 1.2 : 1, // 当前视角的缩放比例
                zlevel: 1, // 用于 Canvas 分层，不同zlevel值的图形会放置在不同的 Canvas 中
                scaleLimit: {
                  min: 0.7,
                  max: 2
                },
                label: {
                  // 非高亮状态下的文本样式
                  normal: {
                    show: true,
                    position: 'inside', // 文本标签显示的位置
                    textStyle: {
                      color: '#fff', // 文本颜色
                      fontSize: self.mergedConfig.mapFontSize // 24
                    },
                    formatter: '{b}' // 文本上显示的值  data:[{name: "地名", value: 数据}],  {b}表示label信息,{c}代表value
                  },
                  // 高亮状态下的文本样式
                  emphasis: {
                    show: true,
                    areaColor: '#e9ea96',
                    textStyle: {
                      color: '#fff' // 文本颜色
                    }
                  }
                },
                layoutCenter: ['58%', '50%'],
                layoutSize: '100%',
                itemStyle: {
                  normal: {
                  // 非高亮状态下的地图块样式
                    borderWidth: 1,
                    borderColor: self.mergedConfig.mapBorderColor, // 'rgba(49, 248, 251, 0.5)', // 边颜色应按照设计稿， 变为半透明 #31f8fb
                    // areaColor: {
                    //   type: 'radial',
                    //   x: 0.5,
                    //   y: 0.5,
                    //   r: 0.8,
                    //   colorStops: [
                    //     {
                    //       offset: 0,
                    //       color: '#1f4d82' // 0% 处的颜色
                    //     },
                    //     {
                    //       offset: 1,
                    //       color: '#3676ab' // 100% 处的颜色
                    //     }
                    //   ],
                    //   globalCoord: true // 缺省为 false
                    // },
                    // areaColor: {
                    //   image: self.$refs['img'], // urlImageToBase64(formatBg('http://192.168.0.31:8888/datacool-dvc/pagemock/global/thd/wj/danyao.png')), // self.mergedConfig.textureImage)),
                    //   repeat: 'repeat'
                    // },
                    areaColor: 'red',
                    color: 'red'
                  },
                  // 高亮状态下的地图块样式
                  emphasis: {
                    areaColor: '#31f8fb'
                  }
                },
                select: {
                  itemStyle: {
                    areaColor: 'rgba(8, 235, 255, 1)'
                  }
                },
                data: seriesData
              },
              linePointSeries,
              {
                name: '枪弹动用',
                type: 'effectScatter',
                zlevel: 10,
                z: 10,
                coordinateSystem: 'geo',
                data: gunUse,
                symbol: 'image://' + gunUseIcon,
                symbolSize: function () {
                  return 20
                },
                symbolOffset: ['-80%', 0],
                silent: true,
                label: {
                  normal: {
                    show: true,
                    formatter: function (params) {
                      //   data:
                      //     content: "dddddddd"
                      //     name: "泉州"
                      //     type: "gunUse"
                      //     value: (2) [118.58, 24.93]
                      // [[Prototype]]: Object
                      // dataIndex: 0
                      // dataType: null
                      // dimensionIndex: undefined
                      // dimensionNames: (2) ['lng', 'lat']
                      // encode: {lng: Array(1), lat: Array(1)}
                      // name: "泉州"
                      // seriesId: "\u0000枪械备件库存临界\u00000"
                      // seriesIndex: 1
                      // seriesName: "枪械备件库存临界"

                      //   <div style="color: #fff;">
                      //     <div>${params.seriesName}</div>
                      //     <div style="color: #fff;">${params.data.name}</div>
                      //     <div style="color: red;">${params.data.content}</div>
                      //   </div>

                      let arr = [
                        params.seriesName + '\n',
                        params.data.name + '\n  ',
                        '{b|' + params.data.content + '}'
                      ]
                      return arr.join('')
                    },
                    rich: {
                      b: {
                        color: '#79f9f1'
                      }
                    },
                    position: 'right',
                    backgroundColor: 'rgba(20,42,74,0.8)',
                    borderColor: '#79f9f1',
                    borderWidth: 1,
                    padding: 10,
                    color: '#fff',
                    fontSize: 14,
                    width: 150,
                    overflow: 'breakAll'
                  },
                  emphasis: {
                    show: false
                  }
                },
                itemStyle: {
                  normal: {
                    color: '#00ff00',
                    borderWidth: 2,
                    borderColor: '#55E355'
                  }
                }
              },
              {
                name: '弹药库存临界预警',
                type: 'effectScatter',
                zlevel: 10,
                z: 10,
                coordinateSystem: 'geo',
                data: roomWarn,
                symbol: 'image://' + roomWarnIcon,
                symbolSize: function () {
                  return 20
                },
                symbolOffset: ['-80%', 0],
                silent: true,
                label: {
                  normal: {
                    show: true,
                    formatter: function (params) {
                      let arr = [
                        params.seriesName + '\n',
                        params.data.name + '\n  ',
                        '{b|' + params.data.content + '}'
                      ]
                      return arr.join('')
                    },
                    rich: {
                      b: {
                        color: '#f4b305'
                      }
                    },
                    position: 'right',
                    backgroundColor: 'rgba(20,42,74,0.8)',
                    borderColor: '#f4b305',
                    borderWidth: 1,
                    padding: 10,
                    color: '#fff',
                    fontSize: 14,
                    width: 150,
                    overflow: 'breakAll'
                  },
                  emphasis: {
                    show: false
                  }
                },
                itemStyle: {
                  normal: {
                    color: '#00ff00',
                    borderWidth: 2,
                    borderColor: '#55E355'
                  }
                }
              },
              {
                name: '库室异常告警',
                type: 'effectScatter',
                zlevel: 10,
                z: 10,
                coordinateSystem: 'geo',
                data: roomAlarm,
                symbol: 'image://' + roomAlarmIcon,
                symbolSize: function () {
                  return 20
                },
                symbolOffset: ['-80%', 0],
                silent: true,
                label: {
                  normal: {
                    show: true,
                    formatter: function (params) {
                      let arr = [
                        params.seriesName + '\n',
                        params.data.name + '\n  ',
                        '{b|' + params.data.content + '}'
                      ]
                      return arr.join('')
                    },
                    rich: {
                      b: {
                        color: '#d74802'
                      }
                    },
                    position: 'right',
                    backgroundColor: 'rgba(20,42,74,0.8)',
                    borderColor: '#d74802',
                    borderWidth: 1,
                    padding: 10,
                    color: '#fff',
                    fontSize: 14,
                    width: 150,
                    overflow: 'breakAll'
                  },
                  emphasis: {
                    show: false
                  }
                },
                itemStyle: {
                  normal: {
                    color: '#00ff00',
                    borderWidth: 2,
                    borderColor: '#55E355'
                  }
                }
              },
              {
                name: '枪支异常告警',
                type: 'effectScatter',
                zlevel: 10,
                z: 10,
                coordinateSystem: 'geo',
                data: gunAlarm,
                symbol: 'image://' + gunAlarmIcon,
                symbolSize: function () {
                  return 20
                },
                symbolOffset: ['-80%', 0],
                silent: true,
                label: {
                  normal: {
                    show: true,
                    formatter: function (params) {
                      let arr = [
                        params.seriesName + '\n',
                        params.data.name + '\n  ',
                        '{b|' + params.data.content + '}'
                      ]
                      return arr.join('')
                    },
                    rich: {
                      b: {
                        color: '#fb3030'
                      }
                    },
                    position: 'right',
                    backgroundColor: 'rgba(20,42,74,0.8)',
                    borderColor: '#fb3030',
                    borderWidth: 1,
                    padding: 10,
                    color: '#fff',
                    fontSize: 14,
                    width: 150,
                    overflow: 'breakAll'
                  },
                  emphasis: {
                    show: false
                  }
                },
                itemStyle: {
                  normal: {
                    color: '#00ff00',
                    borderWidth: 2,
                    borderColor: '#55E355'
                  }
                }
              },
              {
                name: '北京市',
                type: 'lines',
                zlevel: 15,
                symbolSize: 10,
                effect: {
                  show: true,
                  period: 6,
                  symbol: planePath, // planePath,arrow
                  trailLength: 0.4,
                  symbolSize: 10
                },
                lineStyle: {
                  normal: {
                    color: '#31f8fb',
                    width: 1,
                    opacity: 0.5,
                    curveness: 0.2
                  }
                },
                silent: true,
                data: feixianarr
              },
              {
                type: 'custom',
                zlevel: 50,
                coordinateSystem: 'geo',
                renderItem: function (params, api) {
                  return {
                    type: 'image',
                    style: {
                      image: self.imgBar, // 'http://192.168.0.31:8888/datacool-dvc/pagemock/global/thd/wj/zhuzhuangtu.png',
                      x: api.coord([newBarRes[params.dataIndex].coords[0][0], newBarRes[params.dataIndex].coords[0][1]])[0] - 6,
                      y: api.coord([newBarRes[params.dataIndex].coords[0][0], newBarRes[params.dataIndex].coords[0][1]])[1] - (api.coord([newBarRes[params.dataIndex].coords[0][0], newBarRes[params.dataIndex].coords[0][1]])[1] - api.coord([newBarRes[params.dataIndex].coords[1][0], newBarRes[params.dataIndex].coords[1][1]])[1]),
                      width: 20,
                      height: api.coord([newBarRes[params.dataIndex].coords[0][0], newBarRes[params.dataIndex].coords[0][1]])[1] - api.coord([newBarRes[params.dataIndex].coords[1][0], newBarRes[params.dataIndex].coords[1][1]])[1]
                    }
                  }
                },
                data: newBarRes
              },
              {
                type: 'lines',
                zlevel: 50,
                lineStyle: {
                  width: 130, // 尾迹线条宽度
                  opacity: 1, // 尾迹线条透明度'
                  // curveness: 0, // 尾迹线条曲直度
                  color: 'transparent',
                  // {
                  // data:image/png;base64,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
                  // image: self.$refs['imgbar'], // 'data:image/png;base64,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', // self.$refs['img'], // 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAmCAYAAAAfgBGJAAAAAXNSR0IArs4c6QAAA+dJREFUSEttVE1sG1UQnnm2m0RVkAqKoEKlF2hEW9W7KWSdwiFex2vDBRWJA71Bb3AsB6QKKYemu5Uo4uAXCYmotyL1UMQFYqe7zgHSrFE5QUUol7RCpapMS6v+YXsHzXvrtQ37ZGme3zfzzTc/Nm5vf7xLPMF9CPQyIOwDpGkkmAaAvQCwTQhbQLgFGG1RlPk1GqPfsOU7t8YnJm+Mje28s2NsspfLje8UIrubAJ5Hgj863c7Nhw8fPLjbvptpt+/sut3+ew+GDbsD+iAAUGzIcoId0jX+Ue+ICEQa409Ytx8p95FAAMsJJqRrPAZgZz4CACIAFMCZ7ichOh8BAVpOMCm9mXsKI+2sLLuEDbvNooayKZFWJXim5pltJlcP/SNQybvJqhW/omH9QFbF3y1d80+AKH7nTMT1EYb14nW+ABA7c5Byspxgb801tpVXXBcKRFVW2LCvad0CAFmLLthygpeka1wDRN2LgSUO+nmkEfEXywkOSs/UGKneaOEsplW3ryhyjSXAbDk4LD3zSkIY16O7V7c3YtmDaQGCVfGPSNfcUIQqEaDuCXdvzQ5S5ZUDW3pGKoabDfvbtKCCE7wpPVNjFPHyJMPCsFG6qIY3PGA93Lela1z8z7bo7Qwb9nk9dQEgokS/5QTHpGucJx4mVzS0FRiulVaQCBlUg0PlRVbZPy5dc4UR1TEO1bsJuLlWkqk1lf0PpWtIPWw+g8FzTWd5TZDXSHVXMxac4CPp5j8dEAr2QKSId2/hFLPo5dO7zvdCJfhEusapeIeJiJRyZcM1+6SqRfdU6xYAVjlYkmdmTkIUwWhdArDVKJ1InGMtTDDr+Gela55gOcTrHdt494of/L8RAmYr/rJ0DY31e9En3awX3x8EZQCgx9VRoRqcWz6dfw8yGYiiHgqRIbZ6YRv2uzwEdhzOaDnBV8uecSweoRplH+ego0wOnGToWE7wdc3NHx191U74Y91+YxigDBL2CF+tBN8te+YIlmTaXC0VUzei6jflUj4Vw/BSaW4kiP9vcwDWgn+5dtqcQ0FIka6H78peXrVn0jLNVYOfakuHNJbLaZeYEFurxQP9oCgrSHT5BwcwW23+UvPyCZaNBHWFxnBjdf7FtExHquu/S3cmFcNW3dmjhh6zRJEgvr9SvnT9C+/wC92uoGxWZ+h2nxDABGCrOf8cP0S9DImMnjjfCwv+rc+XDj6rS5rATucRsY3lVZ5Ol1f/68vPDqRi+P03r032gzpP5Sh3r6PYXn/rh/srZ6YTbJgYm8358bRMxeL643OL6RheuPBOsnVTU7eTf9licb27uDif7RPu3z9FV69q/F+8hcupNsnP1gAAAABJRU5ErkJggg==',
                  // repeat: 'no-repeat'
                  // },

                  // 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAmCAYAAAAfgBGJAAAAAXNSR0IArs4c6QAAA+dJREFUSEttVE1sG1UQnnm2m0RVkAqKoEKlF2hEW9W7KWSdwiFex2vDBRWJA71Bb3AsB6QKKYemu5Uo4uAXCYmotyL1UMQFYqe7zgHSrFE5QUUol7RCpapMS6v+YXsHzXvrtQ37ZGme3zfzzTc/Nm5vf7xLPMF9CPQyIOwDpGkkmAaAvQCwTQhbQLgFGG1RlPk1GqPfsOU7t8YnJm+Mje28s2NsspfLje8UIrubAJ5Hgj863c7Nhw8fPLjbvptpt+/sut3+ew+GDbsD+iAAUGzIcoId0jX+Ue+ICEQa409Ytx8p95FAAMsJJqRrPAZgZz4CACIAFMCZ7ichOh8BAVpOMCm9mXsKI+2sLLuEDbvNooayKZFWJXim5pltJlcP/SNQybvJqhW/omH9QFbF3y1d80+AKH7nTMT1EYb14nW+ABA7c5Byspxgb801tpVXXBcKRFVW2LCvad0CAFmLLthygpeka1wDRN2LgSUO+nmkEfEXywkOSs/UGKneaOEsplW3ryhyjSXAbDk4LD3zSkIY16O7V7c3YtmDaQGCVfGPSNfcUIQqEaDuCXdvzQ5S5ZUDW3pGKoabDfvbtKCCE7wpPVNjFPHyJMPCsFG6qIY3PGA93Lela1z8z7bo7Qwb9nk9dQEgokS/5QTHpGucJx4mVzS0FRiulVaQCBlUg0PlRVbZPy5dc4UR1TEO1bsJuLlWkqk1lf0PpWtIPWw+g8FzTWd5TZDXSHVXMxac4CPp5j8dEAr2QKSId2/hFLPo5dO7zvdCJfhEusapeIeJiJRyZcM1+6SqRfdU6xYAVjlYkmdmTkIUwWhdArDVKJ1InGMtTDDr+Gela55gOcTrHdt494of/L8RAmYr/rJ0DY31e9En3awX3x8EZQCgx9VRoRqcWz6dfw8yGYiiHgqRIbZ6YRv2uzwEdhzOaDnBV8uecSweoRplH+ego0wOnGToWE7wdc3NHx191U74Y91+YxigDBL2CF+tBN8te+YIlmTaXC0VUzei6jflUj4Vw/BSaW4kiP9vcwDWgn+5dtqcQ0FIka6H78peXrVn0jLNVYOfakuHNJbLaZeYEFurxQP9oCgrSHT5BwcwW23+UvPyCZaNBHWFxnBjdf7FtExHquu/S3cmFcNW3dmjhh6zRJEgvr9SvnT9C+/wC92uoGxWZ+h2nxDABGCrOf8cP0S9DImMnjjfCwv+rc+XDj6rS5rATucRsY3lVZ5Ol1f/68vPDqRi+P03r032gzpP5Sh3r6PYXn/rh/srZ6YTbJgYm8358bRMxeL643OL6RheuPBOsnVTU7eTf9licb27uDif7RPu3z9FV69q/F+8hcupNsnP1gAAAABJRU5ErkJggg==',
                  // {
                  //   type: 'linear',
                  //   x: 0,
                  //   y: 0,
                  //   x2: 0,
                  //   y2: 1,
                  //   colorStops: [
                  //     {
                  //       offset: 0,
                  //       color: thrcolor[0] // 'rgba(243, 191, 110, 1)'// 'rgba(236, 215, 119, 1)' // 0% 处的颜色
                  //     },
                  //     {
                  //       offset: 0.5,
                  //       color: thrcolor[1] // 'rgba(236, 215, 119, 1)' // 40% 处的颜色
                  //     },
                  //     {
                  //       offset: 1,
                  //       color: thrcolor[2] // 'rgba(236, 215, 119, 1)' // 100% 处的颜色
                  //     }
                  //   ],
                  //   global: false // 缺省为 false
                  // },
                  emphasis: {
                    color: {
                      type: 'linear',
                      x: 0,
                      y: 0,
                      x2: 0,
                      y2: 1,
                      colorStops: [
                        {
                          offset: 0,
                          color: 'rgba(243, 191, 110, 1)' // 0% 处的颜色
                        },
                        {
                          offset: 0.5,
                          color: 'rgba(243, 191, 110, 0.5)' // 40% 处的颜色
                        },
                        {
                          offset: 1,
                          color: 'rgba(243, 191, 110, 0.2)' // 100% 处的颜色
                        }
                      ],
                      global: false // 缺省为 false
                    }
                  }
                },
                selectedMode: false, // 只有配置了这个选项才能有选中状态
                select: {
                  lineStyle: {
                    color: {
                      type: 'linear',
                      x: 0,
                      y: 0,
                      x2: 0,
                      y2: 1,
                      colorStops: [
                        {
                          offset: 0,
                          color: 'rgba(243, 191, 110, 1)' // 0% 处的颜色
                        },
                        {
                          offset: 0.5,
                          color: 'rgba(243, 191, 110, 0.5)' // 40% 处的颜色
                        },
                        {
                          offset: 1,
                          color: 'rgba(243, 191, 110, 0.2)' // 100% 处的颜色
                        }
                      ],
                      global: false // 缺省为 false
                    }
                  },
                  label: {
                    position: 'top',
                    show: true,
                    lineHeight: 18,
                    padding: [5, 10]
                  }
                },
                silent: true,
                emphasis: {
                  label: {
                    position: 'top',
                    show: true,
                    lineHeight: 18,
                    padding: [5, 10]
                  }
                },
                label: {
                  position: 'top',
                  normal: {
                    padding: [5, 10],
                    show: true,
                    formatter: function (params) {
                      return ['{img|' + params.value + '}']
                    },
                    rich: {
                      img: {
                        color: '#31f8fb',
                        fontSize: 24,
                        fontWeight: 600,
                        borderWidth: 1,
                        borderColor: '#31f8fb',
                        backgroundColor: '#0f3d65',
                        padding: 5
                      }
                    }
                  }
                },
                data: newBarRes
              },
              {
                name: '支队驻地',
                type: 'scatter',
                zlevel: 1111,
                z: 1111,
                coordinateSystem: 'geo',
                data: zhiduiData,
                symbol: 'image://' + zhudiIocn,
                symbolSize: function () {
                  return 15
                },
                symbolOffset: [0, 0],
                silent: false,
                // label: {
                //   normal: {
                //     show: true,
                //     formatter: function (params) {
                //       let arr = [
                //         params.seriesName + '\n',
                //         params.data.name + '\n  ',
                //         '{b|' + params.data.content + '}'
                //       ]
                //       return arr.join('')
                //     },
                //     rich: {
                //       b: {
                //         color: '#fb3030'
                //       }
                //     },
                //     position: 'right',
                //     backgroundColor: 'rgba(20,42,74,0.8)',
                //     borderColor: '#fb3030',
                //     borderWidth: 1,
                //     padding: 10,
                //     color: '#fff',
                //     fontSize: 14,
                //     width: 150,
                //     overflow: 'breakAll'
                //   },
                //   emphasis: {
                //     show: false
                //   }
                // },
                itemStyle: {
                  normal: {
                    color: '#00ff00',
                    borderWidth: 2,
                    borderColor: '#55E355'
                  }
                }
              }
            ],
            animation: true,
            animationDuration: 1000,
            animationDurationUpdate: 600,
            animationEasingUpdate: 'cubicInOut'
          }
          self.option.series[5].z = 10
          self.option.series[2].z = 10
          self.option.series[3].z = 10
          self.option.series[4].z = 10

          self.option.series[5].zlevel = 10
          self.option.series[2].zlevel = 10
          self.option.series[3].zlevel = 10
          self.option.series[4].zlevel = 10

          self.option.series[self.labelLevel].z = 15
          self.option.series[self.labelLevel].zlevel = 15

          self.labelLevel++
          if (self.labelLevel > 5) {
            self.labelLevel = 2
          }

          // 绘制图表
          wjmapchart.setOption(self.option)

          // 标签消失术
          if (self.gaojinglabel) {
            clearTimeout(self.gaojinglabel)
            self.gaojinglabel = null
          }
          self.gaojinglabel = setTimeout(() => {
            self.option.series[2].label.normal.show = false
            self.option.series[3].label.normal.show = false
            self.option.series[4].label.normal.show = false
            self.option.series[5].label.normal.show = false

            wjmapchart.setOption(self.option, true)
            // if (window.refreshmap) {
            //   clearInterval(window.refreshmap)
            // }
            // window.refreshmap = setInterval(() => {
            //   console.log(2222)
            //   window.wjmapchart.setOption(option, true)
            // }, 5000)
          }, 3000)
          // 入栈
          pushStack(mapName, partData, geoJson)
          // }, 1000)
        }
      }

      function getSeriesByPart (partData, geoJson) {
        let originData = geoJson.features.map(({ properties }) => ({
          name: properties.name,
          adcode: properties.adcode,
          teamname: '',
          value: 0,
          times: 0,
          use: 0,
          ks: 0
        }))

        if (geoJson.attach) {
          const attachOriginData = geoJson.attach.map(item => ({
            name: item,
            teamname: '',
            value: 0,
            times: 0,
            use: 0,
            ks: 0
          }))
          originData.push(...attachOriginData)
        }
        originData = originData.filter(item => item.name !== '')
        originData.forEach(item => {
          // item.name 是当前层级的地图数据的区域名称，中国地图下就是省份名称，省份地图下就是各市名称
          const currData = partData.filter(e => {
            return (
              (e['省'] ? e['省'].includes(item.name) : 0) ||
              (e['市'] ? e['市'].includes(item.name) : 0) ||
              (e['区'] ? e['区'].includes(item.name) : 0)
            )
          })
          if (currData) {
            // 合并计数
            currData.forEach(e => {
              item.value = item.value + e.value
              item.times = item.times + e.times
              item.use = item.use + e.use
              item.ks = item.ks + (e.ks || 0)

              item._value = item._value
                ? item._value + '  ' + e._value
                : e._value
              item._times = item._times
                ? item._times + '  ' + e._times
                : e._times
              item._use = item._use ? item._use + '  ' + e._use : e._use

              item.teamname =
                item.teamname === ''
                  ? e.teamname
                  : item.teamname + ' | ' + e.teamname
            })
          }
        })
        return originData
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam

      this.calcData()
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.imgTietu = window.g.vue_app_base_api + '/pagemock/global/thd/wj/' + self.mergedConfig.imgTietu
      this.imgBar = window.g.vue_app_base_api + '/pagemock/global/thd/wj/' + self.mergedConfig.imgBar
      let paras = []
      if (self.mergedConfig.busidatapara) {
        paras = self.mergedConfig.busidatapara.split(',') || []
      }

      let extraParas = { vgfs: [] }
      paras.forEach(e => {
        extraParas['vgfs'].push({
          id: e,
          key: e,
          value: self.getVGFSData(e, e)
        })
      })
      let option = { dataid: self.mergedConfig.btnbusidataid }
      deepMerge(option, extraParas)

      // 两个按钮数据
      this.dataFilter(option).then((res, rej) => {
        if (res.data && res.data.items && res.data.items.length > 0) {
          self.datas = []
          res.data.items.forEach(e => {
            self.datas.push({ name: e['名称'] || '' })
          })
        }

        let varkey = self.mergedConfig.varkey
        let vv = self.getVGFSData(varkey, varkey)
        if (vv) {
          for (let i = 0; i < self.datas.length; i++) {
            let item = self.datas[i]
            if (item.name === vv) {
              self.activeIndex = i
              break
            }
          }
        }
        if (self.activeIndex === -1 && self.datas[0] && self.datas[0].name) {
          this.activeIndex = 0
          this.addVGFSData(varkey, varkey, self.datas[0].name)
          // this.rightMenu(self.mergedConfig.dimField || '', self.datas[0].name, { x: 0, y: 0 }, self.datas[0])
        }
        if (self.mergedConfig.autoClickEnable && self.datas.length > 0) {
          self.$nextTick(() => {
            setTimeout(() => {
              self.interaction(self.datas[0], 0, null)
            }, 100)
          })

          if (self.mergedConfig.autoLoop || !self.mergedConfig.firstok) {
            self.$timer = setInterval(() => {
              if (self.mouseInAble) {
                return
              }
              let nowindex = self.activeIndex + 1
              if (nowindex >= self.datas.length) {
                nowindex = 0
                if (!self.mergedConfig.autoLoop) {
                  clearInterval(self.$timer)
                  self.$timer = null
                  return
                }
              }
              self.interaction(self.datas[nowindex], nowindex, null)
            }, self.mergedConfig.autointerval * 1000)
          }
        }
        this.renderMap()
        this.renderZhiliang()
        this.renderGaojing()
        this.renderZaiku()
      })

      if (self.$timer) {
        clearInterval(self.$timer)
        self.$timer = null
      }
    },
    renderZaiku () {
      let self = this
      let paras = []
      if (self.mergedConfig.busidatapara) {
        paras = self.mergedConfig.busidatapara.split(',') || []
      }
      let extraParas = { vgfs: [] }
      paras.forEach(e => {
        extraParas['vgfs'].push({
          id: e,
          key: e,
          value: self.getVGFSData(e, e)
        })
      })
      let option = { dataid: self.mergedConfig.zaikudataid }
      deepMerge(option, extraParas)
      //  点位分布数据
      this.dataFilter(option).then((res, rej) => {
        if (res.data && res.data.items && res.data.items.length > 0) {
          let data = res.data.items
          let dom = '<div style="width: 100%;height: 100%;display: flex;justify-content: space-between;font-family: lcd;" class="qiangzhidongyong" >'
          // [ { type: 'danyao', 'xiaohao': 200000, 'zaiku': 3000000 } ]
          // [ { type: 'qiangzhi', 'dongyong': 200000, 'zaiku': 3000000 } ]

          // topNameSize: 26,
          // topValueSize: 35,
          // topFormLeft: 0,  // 左部整体位置调整
          // topValueLeft: 0, // 左部值部分位置调整
          // topFormRight: 0, // 右部整体位置调整
          // topValueRight: 0,// 右部值部分位置调整
          data.forEach((e, i) => {
            // if (e.type === 'danyao') {
            //   dom =
            //     dom +
            //     `<div style="width: 100%;height: 100%;display: flex;justify-content: space-between;font-family: lcd;" class="qiangzhidongyong" >
            //                  <div style="margin-left: 20px;width: 10%;height: 100%;background-image: url(${window.g.vue_app_base_api}/pagemock/global/thd/wj/danyao.png);background-size: contain;background-repeat: no-repeat;background-position: center;"></div>
            //                  <div style="width: 45%;display: flex;align-items: center;"><span style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 30px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormLeft}%;white-space: nowrap;">库外:</span><span style="width: 80%;text-align: left;font-size:  ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #fc9c29);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueLeft}%;" class="gundongpanduan">${e.xiaohao || 0}</span></div>
            //                  <div style="width: 45%;display: flex;align-items: center;"><span  style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 30px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormRight}%;white-space: nowrap;">在库:</span><span style="width: 80%;text-align: left;font-size: ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #0de5ff);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueeRight}%;" class="gundongpanduan">${e.zaiku || 0}</span></div>
            //                </div>`
            // } else {
            //   dom =
            //     dom +
            //     `<div style="width: 100%;height: 100%;display: flex;justify-content: space-between;font-family: lcd;" class="qiangzhidongyong">
            //                  <div style="margin-left: 20px;width: 60px;height: 100%;background-image: url(${window.g.vue_app_base_api}/pagemock/global/thd/wj/gunicon.png);background-size: contain;background-repeat: no-repeat;background-position: center;"></div>
            //                  <div style="width: 45%;display: flex;align-items: center;"><span style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 30px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormLeft}%;white-space: nowrap;">动用:</span><span style="display: inline-block; width: 80%;text-align: left;font-size: ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #fc9c29);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueLeft}%;" class="gundongpanduan">${e.dongyong || 0}</span></div>
            //                  <div style="width: 45%;display: flex;align-items: center;"><span style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 30px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormRight}%;white-space: nowrap;">在库:</span><span style="width: 80%;text-align: left;font-size: ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #0de5ff);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueRight}%;" class="gundongpanduan">${e.zaiku || 0}</span></div>
            //                </div>`
            // }
            if (e.type === 'danyao') {
              dom =
                dom +
                `
                             <div style="margin-left: 20px;width: 5%;height: 100%;background-image: url(${window.g.vue_app_base_api}/pagemock/global/thd/wj/danyao.png);background-size: contain;background-repeat: no-repeat;background-position: center;"></div>
                             <div style="width: 22%;display: flex;align-items: center;justify-content: flex-start;"><span style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 10px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormLeft}%;white-space: nowrap;">弹药库外:</span><span style="width: 80%;text-align: left;font-size:  ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #fc9c29);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueLeft}%;" class="gundongpanduan">${e.xiaohao || 0}</span></div>
                             <div style="width: 22%;display: flex;align-items: center;"><span  style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 10px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormRight}%;white-space: nowrap;">弹药在库:</span><span style="width: 80%;text-align: left;font-size: ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #0de5ff);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueeRight}%;" class="gundongpanduan">${e.zaiku || 0}</span></div>
                           `
            } else {
              dom =
                dom +
                `
                             <div style="margin-left: 20px;width: 5%;height: 100%;background-image: url(${window.g.vue_app_base_api}/pagemock/global/thd/wj/gunicon.png);background-size: contain;background-repeat: no-repeat;background-position: center;"></div>
                             <div style="width: 22%;display: flex;align-items: center;justify-content: flex-start;"><span style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 10px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormLeft}%;white-space: nowrap;">枪支库外:</span><span style="display: inline-block; width: 80%;text-align: left;font-size: ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #fc9c29);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueLeft}%;" class="gundongpanduan">${e.dongyong || 0}</span></div>
                             <div style="width: 22%;display: flex;align-items: center;"><span style="font-size: ${self.mergedConfig.topNameSize}px;display:inline-block;margin-right: 10px;color: #1ee3f3;margin-left: ${self.mergedConfig.topFormRight}%;white-space: nowrap;">枪支在库:</span><span style="width: 80%;text-align: left;font-size: ${self.mergedConfig.topValueSize}px;color: transparent;background-image: linear-gradient(#ffffff, #0de5ff);background-clip: text;-webkit-background-clip: text;margin-left: ${self.mergedConfig.topValueRight}%;" class="gundongpanduan">${e.zaiku || 0}</span></div>
                           `
            }
          })
          dom = dom + '</div>'
          dom = new DOMParser().parseFromString(dom, 'text/html')
          let tem = dom.querySelector('.qiangzhidongyong')
          setTimeout(() => {
            $('.mapfilter-chart')
              .find('.qiangzhidongyong')
              .remove()
            this.$refs['zaiku'].appendChild(tem)
            setTimeout(() => {
              document.querySelectorAll('.gundongpanduan').forEach((e, i) => {
                if (e) {
                  marquee(e, `-webkit-background-clip: ${e.style['background-clip']};background-image: ${e.style['background-image']};`)
                }
              })
            }, 200)
          }, 300)
        }
      })
    },
    renderGaojing () {
      let self = this
      let paras = []
      if (self.mergedConfig.busidatapara) {
        paras = self.mergedConfig.busidatapara.split(',') || []
      }
      let extraParas = { vgfs: [] }
      paras.forEach(e => {
        extraParas['vgfs'].push({
          id: e,
          key: e,
          value: self.getVGFSData(e, e)
        })
      })
      let option = { dataid: self.mergedConfig.gaojingdataid }
      deepMerge(option, extraParas)
      //  点位分布数据
      this.dataFilter(option).then((res, rej) => {
        if (res.data && res.data.items && res.data.items.length > 0) {
          let data = res.data.items
          let dom = ''
          data.forEach((e, i) => {
            // 9-21 修改记录：去除 flex: 1, 使各个部分不再均分  所有值右对齐  所有值减小固定宽度   外框宽度还原为 100%   将名称和值的固定宽度都去掉  外框距离右侧 30% 去掉
            // display 改为  space-between   每块的宽度改为 46%
            dom =
              dom +
              `<div style="display: flex;justify-content: space-between;width: 46%;"> <span style="white-space: nowrap;display: inline-block;margin-right: 5px;line-height: 40px;text-align: left;font-size: ${self.mergedConfig.gaojingNameFontsize}px;">${e.name || ''}</span>  <span style="display: inline-block;margin-right: 0px;
            color: transparent;background-image: linear-gradient(#ffffff, #fc9c29);background-clip: text;-webkit-background-clip: text;font-size: ${self.mergedConfig.gaojingValueFontsize}px;white-space: nowrap;text-overflow: ellipsis;text-align: right;" title="${e.value || 0}">${e.value || 0}</span> </div>`
          })
          let gaojing = `<div style="width: 100%;height: 80%;display: flex;display: flex;flex-direction: row;flex-wrap: wrap;justify-content: space-between;align-items: center;position: relative;right: 0%;" class="gaojing">${dom}</div>`
          gaojing = new DOMParser().parseFromString(gaojing, 'text/html')
          let tem = gaojing.querySelector('.gaojing')
          setTimeout(() => {
            $('.mapfilter-chart')
              .find('.gaojing')
              .remove()
            this.$refs['shouming'].appendChild(tem)
          }, 300)
        }
      })
    },
    renderZhiliang () {
      // var xinpin = 0
      // var kanyong = 0
      // var daixiu = 0
      // var baofei = 0
      let self = this
      let paras = []
      if (self.mergedConfig.busidatapara) {
        paras = self.mergedConfig.busidatapara.split(',') || []
      }
      let extraParas = { vgfs: [] }
      paras.forEach(e => {
        extraParas['vgfs'].push({
          id: e,
          key: e,
          value: self.getVGFSData(e, e)
        })
      })
      let option = { dataid: self.mergedConfig.zhiliangztdataid }
      deepMerge(option, extraParas)
      //  点位分布数据
      this.dataFilter(option).then((res, rej) => {
        if (res.data && res.data.items && res.data.items.length > 0) {
          let data = res.data.items
          //  [
          //   {
          //     'name': '新品',
          //     'value': 52560,
          //     'qushi', 10
          //   },
          //   {
          //     'name': '堪用',
          //     'value': 190139,
          //     'qushi', 10
          //   },
          //   {
          //     'name': '待修',
          //     'value': 52560,
          //     'qushi', 10
          //   },
          //   {
          //     'name': '报废',
          //     'value': 190139,
          //     'qushi', 10
          //   }
          // ]
          // let colors = ['#0ee0eb', '#005aff', '#fe8d1e', '#e03d03']
          let imagesBg = ['xinpinbg', 'kanyongbg', 'daixiubg', 'baofeibg']
          // let imagesIcon = ['xinpinicon', 'kanyongicon', 'daixiuicon', 'baofeiicon']
          let qushis = ['up', 'down']
          let dom = ''
          data.forEach((e, i) => {
            dom =
              dom +
              `<div style="width: 88%;background-position: center;background-size: contain;display: flex;flex-direction: column;justify-content: center;align-items: center;flex: 1;background-image: url('${window.g.vue_app_base_api}/pagemock/global/thd/wj/subpage/${imagesBg[i]}.png');background-repeat: no-repeat;">
              <div style="height: 35%;font-size: 20px;color: #fff;">
                  <div style="height: 45%;"></div>
                  <div style="height: 35px;padding: 0px 0 10px 0;">
                    <span>&nbsp;&nbsp;</span>
                    <span style="font-size: ${self.mergedConfig.zhiliangNameFontSize}px;">${e.name || ''}</span>
                    <span>&nbsp;&nbsp;</span>
                  </div>
              </div>
              <div style="display: flex;flex-direction: row;margin-top: 5px;margin-bottom: 5px;">
                <div style="width: 12px;background-image: url('${window.g.vue_app_base_api}/pagemock/global/thd/wj/subpage/${e.qushi >= 0 ? qushis[0] : qushis[1]}.png');background-repeat: no-repeat;background-size: 100%;"></div>
                            <div style="color: ${e.qushi >= 0 ? '#44d052' : '#ec0606'};font-size: ${self.mergedConfig.zhiliangqushiFontSize}px;">${Math.abs(e.qushi || 0)}%</div>
              </div>
              <div style="height: 50%;color: transparent;font-size: ${self.mergedConfig.zhiliangValueFontSize}px;font-weight: bold;background-image: linear-gradient(#ffffff, #ffffff);background-clip: text;-webkit-background-clip: text;">
                <div class="baofei">${e.value || 0}</div>
              </div>
              </div>`
          })

          let gaojing = `<div style="width: 100%;height: 100%;display: flex;font-family: lcd;display: flex;flex-direction: column;border: 1px solid #11e7fa;background-color: #16b6eb30;border-radius: 14px;align-items: center;" class="zhiliangzhuangtai">
                              <div style="height: 20px;">&nbsp;</div>
                              ${dom}
                              <div style="height: 20px;">&nbsp;</div>
                        </div>
                        <style>
                        .xinpin, .kanyong, .daixiu, .baofei {
                            color: #fff;
                            animation: qiangdan 1.3s ease-in-out 2.7s infinite alternate;
                        }
                        @keyframes qiangdan {
                          0% {
                            transform: translate(0, -16px)
                          }
                          100% {
                            transform: translate(0, 6px)
                          }
                        }
                        </style>`

          gaojing = new DOMParser().parseFromString(gaojing, 'text/html')
          let tem = gaojing.querySelector('.zhiliangzhuangtai')
          setTimeout(() => {
            $('.mapfilter-chart')
              .find('.zhiliangzhuangtai')
              .remove()
            this.$refs['zhiliang'].appendChild(tem)
          }, 300)

          // data.forEach(e => {
          //   if (e.name === '新品') {
          //     qiangzhi = e.value
          //   } else {
          //     danyao = e.value
          //   }
          // })
          // document.querySelector('.yujinggaojing .qiangzhi').innerHTML = qiangzhi || ''
          // document.querySelector('.yujinggaojing .danyao').innerHTML = danyao || ''
        }
      })
    },
    hidebar () {
      // this.$refs['tablehide'].style.height = 0
      this.$refs['tablehide'].style.visibility = 'hidden'
    },
    checkone (i) {
      this.$refs['singleitem'].forEach((e, index) => {
        if (i === index) {
          e.checked = !e.checked
        }
      })
      this.broadData()
    },
    checkall () {
      let status = this.$refs['checkall'].checked
      this.$refs['singleitem'].forEach(e => {
        e.checked = status
      })
      this.broadData()
    },
    broadData () {
      if (this.$refs['tablerow'].length > 0) {
        let value = this.$refs['tablerow']
          .map(e => {
            let status = e.cells[0].childNodes[0].checked
            if (status) {
              let id = e.cells[1].attributes.rowid.value
              return id
            } else {
              return null
            }
          })
          .filter(e => e !== null)
          .join(',')
        let tablekey = this.mergedConfig.tablekey
        this.addVGFSData(tablekey, tablekey, value)
        // this.busBroadcast({ ignoreself: true })
        let dataJson = this.dataParam.json || {}
        bus.$emit('changecomponentsfilter', {
          ignoreself: true,
          dashboardId: dataJson.dashboardId
        })
      }
    },
    mouseOver () {
      this.mouseInAble = true
    },
    mouseOut () {
      this.mouseInAble = false
    },
    uptable () {
      // let paras = this.mergedConfig.busidatapara.split(',') || []
      // let extraParas = { vgfs: [] }
      // paras.forEach(e => {
      //   extraParas['vgfs'].push({ id: e, key: e, value: this.getVGFSData(e, e) })
      // })
      // let option = { 'dataid': this.mergedConfig.busidataid }
      // deepMerge(option, extraParas)
      // // 点击按钮弹窗表格数据
      // this.dataFilter(option).then((res, rej) => {
      //   this.tableData = res.data.items || []
      //   this.$refs['tablehide'].style.visibility = 'visible'
      // })
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.mergedConfig.dimField || ''
      let value = item.name
      let varkey = this.mergedConfig.varkey
      this.addVGFSData(varkey, varkey, value)
      this.uptable()

      // let pos = { x: 0, y: 0 }
      // if (event) {
      //   pos = {
      //     x:
      //     event.clientX -
      //     this.$refs[this.ref].getBoundingClientRect().left +
      //     10,
      //     y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      //   }
      // }

      let interactionJs = this.mergedConfig.interactionJs

      if (interactionJs) {
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function(
            'intance',
            'data',
            'varkey',
            'name',
            'value',
            interactionJs
          )
          func(this, item, varkey, label, value)
        } catch (e) {
          console.log(e)
        }
      }
      this.getRunChart().refresh()
      // this.rightMenu(label, value, pos, item)
      // this.busBroadcast({ ignoreself: true, pos: pos, label: label, value: value, data: item })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize () {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.mapfilter-chart {
  width: 100%;
  height: 100%;
  position: relative;
  // display: flex;
  // justify-content: center;
  // align-items: center;
  // margin: 0 auto;
  // z-index: 1;
}
.MapUpDownWrap {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
}
.chart {
  display: inline-block;
}
.backBtn {
  width: 125px;
  height: 50px;
  background: url("data:image/png;base64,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")
    center no-repeat;
  background-size: 100% 100%;
  position: absolute;
  top: 10%;
  left: 2%;
  cursor: pointer;
  text-align: center;
  display: none;
}
.backBtn:hover {
  background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJ0AAAA4CAYAAADn9/qLAAAgAElEQVR4Xu19CXhV1bn2t9beZ8gASURU4giIVEICgQAioyjUakWLpdZapehVb72tHeytf9trldp6S+d6r7V2SrXiBDjgVBEVZ6tYBYQAYQxDCCQkJ8PJGfbwP++31tpnJ4wieMGnecRz9tprD2evd7/fuL4l6HD++b442NPfRnTQxx7sNT9Jx91G5B/07xHi4I89gIse/MDuBVDdwbKiG3jKFncF07Ye7+52D6Xx+F7vqykWO/h7PoAHcrR16ZVO7xUg21Kp3faVtg3v0rZiYldwlnUD617B+xGAeWAD2A1gYWAZUG34yQPDMWC+dPmctiX505fq0yabxxP7TZslhLq+pz5t1SU4xpKq3Xd1P40IS0ohoqKzasqQ1XsCSVpf0+xbtvD9geR48aMNUOTs+45dz+sCIGH5vO166lPo/Y45j9T7/dx+4Vl+/4qBy4r75XMvA2IDWANSA84wKHcD5AECcd+gC4HNAA0gM2wFlgIrgX1enfN6ik8WxocwNKe+qIvp76pz7qma/fr43O5cn9ypBUlLrB7z+bM+w2A14N3LGL08961nfM8beNSBrtsNd0EYb6gWBSHz53Nz0OT76nu3PnyM2SHlYyMvqrimR7SPk+/4fvuxCsyFnucnXNcvchy/yXF8ABJgDAPRgLALAPcDvr2DTgMOYDNAC4Osl22LhG2LIssStMuWCx59tg0gUsDoBixsGjDp/aZfACQhFATxae7KtHVvJwbdtmNLS37iC4t7S+Ht9bc0bm3+nud5pUc16EKgyYEsBDrdqHDUtX23NvJ1F/NJJC25YPRnh/y7ZRVnowWe77uul/I833UcL88t9gFGOsbx9gZCMCEAGIBvH8Db80DtBXCxoiIJsFEsJtulFLLFkiLSKiHOXp3zWrMBkpRymZAAj26RCjXYYmjJYI8QEm34n8+NAgcaDpTqoID8BJHv0TG+7x+rz7gbjroKYsWlOAcktW1buyKW1QLpC3bEJ0S1hX0SV5YkcU3Fnl2Z+JAg1ieMHUDgeeR7vkcOxtf3CaIS0tDx/eATUhCtaA8Tk7oVBgx65wgPDAfAeTny833P5zZf4Gx4foxKxiVjyx1sCM+yracqP1P1tYJCOwvQqX/5npfver7jeDHP8/1sT88rdj2wIKXTHhgwnUh4YL8DBd4Bga7k3XclK/cFBRKAA7MlMWqRVilsWwrLks/fu7hRjZOgiZeNe0cQjTgk4/QRTmJgA8CBDy1isBGDTChgqe/6k4i38Q/viYL/ofuD0MKYM8h8n1U2/jTb/D3URujH2MiB7tDdDs7UXvve+r9v37D980rc+ngxnx56QcXX863CLAFlruvZTtylPA1Cx/EAPMN8AB51dHgQu83Dh3sHwnafaNAZxgzYTqucUnErs58BF9rw0mAbbKxY+dD+6XEFRzH4NCmRASPAhXZPiz/V57ABTv84vw3Aq1/fMF1RJ5EVkU9Xnj/iPwzj/Z+ADoYD9LkDFa+TLh//NhGNPLRD9q+zHb4n4LetWbLumW3rt1+mxTZZlvXkWZ+tuB463scjXpXY5xf9QxkSWvE/94qJbxHRWYfvIf3rzIf6CQii1pq3Vj+5bcP2K4xlKyz5+JCLh17Tyzoue/gNCfOLDtJlMvnKiW8SidHmNK/MefH+dUvWbIXssqJRIaM2kbCEtCX0FSHjERJR7fS1BbfZEZtEzBZkRVkZ8xyX7KhFIh4VvrBJ2JJ8OKCkTSI/ImABQB4qY98jGY8R2ZL3e56jlKmITdK2iPuSR67jkYhESUYtvlUPOrnnkrAtkhGbD8H/fNchEpIE7tsIJYf38n2wHIaujjbPIWHbJHENzyMv65DveSSkJBgq0OQ9xyM/myXLspU8Z0UvQ17WV+LeEsQuNtchryNNeF5si7m+77ku+ekMHyPwjNAxkyEnmWZZLHFOGA+uR14y43uZDNnRKHm+65Pjkdue8imbpYlfmHBOab8TqsLgBfA+eH3FY9s27JhhXCxC0KNlo4ZeBT/e4XeZhO/mAJzDa277a+DK/PSMc18nojHmFC/et+i+2nfWbMZgS3iAWVMXJON46JJkJCI8fOLJ4qEBbNhAX4xpxBJkabDoNvQLwGLayBJo8wAE42lmi1SSB6uAMQMgAv08vGrQeUR1OywMjQNu5ZvKGbLAhzTHKdyFevMBGr2mXW9j03EVwPQxEhgFoHEYEG8OyaCf3oa56cKsdfCZOx4vUgb/XGXxuD4JN+sz0FOuwrLn8jalMgTAeb7n45rqu0PnTRtz7smnnzgqPNRElFj+6sr529bXX23aBYl5A8qqrqDpZe7hdw53u5sum92AWPHDan5KcE98+ivnvkZEY03/Rfcu/Ovaf26o4+2IEA4eoG2TXVig2UiS5zgE4Nk98xmEGDwHD8fzyC6Mk8yLkadZwQHr9cwjGY8GTOZ4HslolOyCfDWuOD6dIhmLq34Ak4fnrXxYdmFMAQT9MhkFfj6fAhmui4HG8QqYklkLgwgWBIOqfg5R1iEwDF4oxY4OeZ0Z3pYMbo88MA8GH9fGdfAMcInWToLrRkYBZclAcpKdfK1oQT4DBB2dRDsfA9biFzeTIa89RZnWDor2LCCJk/H5OshrS5KdHyU7GvFxHq81SU5LO0m0xePq/nDsrgRddP1Fk08dcGJ3VSix7OXl8+o37LhGBy8wrnPtEzNXvHvddeotOcDow54gdMgMtIpb/hK4L8+feV4X0L34txerV723tg7P1IO4w2BCZOTnRCBAA3FoF+YrIFpCQAwxA+Zp4GDg8XhxfM98IpwDA423G2MTxzlzIHEyjgJSPKrYzoAJWIP41aDD+Rh0EJ9h0HmUawNmmWlwn7YSlfg9YCoAg9v0IwbAzDkNU+Klwv0Av/h9fM8QgVl9G5pR0S8JZnI0ONU1ndaUarPB3HiGGe7ntScpit/IbAnQtZPXmcSL6+PlkI5HTmeKPIAubpNtR9W1kylydrWRHY/QhVecO+XkAaWBOqR/RWLp4uVz6zc0/FvAeD7NLbHrvrT4ttv2E6DbF1sdQq9AGHTnXj5+ZSQeHWQu/eIDL1Wv/GdtnRlkikdyDGdELgYcbzDrYVKJSLAHsw+Rx/s0KLhvrh+/+WYf9EQjmnUfPdJKvIKhDHMx7RjxG8jZYL8BoBrR8IM0ilh4R0j0ma6ByFSikkWoURS1TsggZlbVnwC6adNsi2MAHtUPIFeMq7YhLiFmlZ4nwbzoi39oc/CaQh9Ux3gpfDokcVxwPo8umD5uyikfE/AOC9ONuqCKSo4vDkbpxUderv7grdV1EI9gGCXutGjDA4jHNUMpwHh4ehC/BXEiKMFGawJADROC4cAK6Ad2i9osfs2YysJ4AEQ+Hx49M6MGpWY9iOTgZcCVuStYz6BMMavSRxUw+XwaUErn0yJUAynQA/EEcI8YeKM3KhlPUPDBWNwMMDBwFIHYrBeCGcFISdUPjwuXTaUUE3pK1CoQggnbGay20WVTGXLakyz67ZhiN+k45CSSfI4onhn+Ug7385JpuuSa8/cIvPdfXj5v+/qGa8yA+kT3L7/96iv3zWd73/uxgG7R/FerV/6jto7HszCmRJZmJgegK8xn0CmlEBatRxSLsqhlhmNppEUYxCoDSOl8DCSAmC1LJUL5D3qgEZ8atHxdY4EC3BgIw5Ba/BpWC/QzDYocMPX5DYsZ8Wn6oV23MRQNQ2mbhW+QgegwmPg1wTEZLX6NQcVspXQvBXbNgCmI3xQfw7ohgAow7WpVgIXOx+fLsB6H/fxSalaDbgjdEqBTRoWjRHJ7ivXAiy6fNOXk/n12E7XdgFe37ParT/0/Bx1uYPjN9xRlo5GW7ky36NHXqlcu21DHAAlEn00e8AQmw8BDOTfiNSxqjegE84DdzDZbqMbCzX1nsSwl9Y5FeiRIJjOWcAPAaBAq3dJYrtpq5VFVgzvSsuJnRWTJnY5bn3uwmvm6iFm19wuWVVImqeRkKUpOtUSfYiFLvprMzH076wIdNFJY8QujVmnOB6PjYQF1KOCp1ElfGw8mZAGfjerflE533tXQXN9V1CoGC0SqEb3QH8OiOKOAHYhmF/uNuA59eh5dcOnYKad0A1424zzxwpzFF+tbPgpAN/+16lW1W+vUQGvxJGG9xskDwCxbsRt0OIhFiA2IS4gdYAFvZTyu9DwtQrENw4GBiH7aEACIL863zutr0ZiUTy3Vnn13p21lAFCt3ShpGDCcoUENOilpaWHsxogQef/Tmb3vbs8PgPdo3DrvOCH74MH3EKIkIigvQrTHPL3Nrr9yUjI9F32/H7X6zYxFDlocGWwmHbd5+Hu1dxqGAmOB9SBS+V1gIyQVsCOLaWZQsF5Suy1txXqdsF5blWECdoTIh3HRnuTvU2dM7iJqjz7QLXizetWaLXU86Dz4atAZdPDLoQ0vO6xXiE8AgkEHRoJIzmeRnBO1CogsKk0/YCYepUsK7Mn9pH+2GagnRPSeWjuynZ94IDsN6JjeFOoMCxLRd7KpM64q6nm5Q5SalXX+8IRLzej2VtS+MZ+oBEcliZozPnvAOluSHW07mpuTW+u3p2tX1tBDL7+YodvvWCJ79cqi73dSqTOuKu55eUcm01qXaN2SY88gQyTXtHs6CeXZduy0Y3v170hnEuNq6n7DdwzWMqDDc2CdzWPAQQ9kIOIF534pBToADO3GZdLcSrb2ABh90Wlp5fOMuXBUeeWoT00zN3ZEgq78lr9cJ3yRR8L/zW7i9cl/VK9avaWOwcXiFTpZFE5gLVIVoAKdy4Au3LeLxar6MkuGGOuSvK6AaxCyZk604JHgmgZjIYAFFmrgICbypk8793tXzjjpc5+/9LROouZvOt4f3iNKvZBNfadHXn7ByGtmLqTGXfmUTkUplYrsptvgraqo2Ea/+vUSnPaGVTWVV1WUT33vnXcar7/pps2qv3H+6qO1w4mDG75PgnerxrOGVMR++/vfD2pNJFIXbG2eHVi7WlyyDhe2WGGkKP+QdiBr69ZYsugLwKKfy04oZdywE1mJ6tHjyo580IVdJruB7pl3qj/4YCO7TOArUqISYhVGAxEVRBVzQVQaxRy+NbZyAUjNjiGjAf4+4/oAgC/Jl5P7iRzDAXAP5xXMzwjpKoIzEQejm6lzBlalsXxx0uf/3pt+Pnv07Nt/fMJJVSNafxqJPr6cKPVkR9vNPYuK4hMmTniPioo7KC8vSwUFWep9bJJ6H9dBJ52YpFP6dtCIEYkAiB7RdWtWVF4xuHzqsvff2/71OQ8iLp2LOPCGz/och8uMt5MfDKIRPo05+aSin3zv5nPaEonUJfWJ2cyvYDY8T4DFGBxsnEhtSCirVPn2bOXohqiF+E1lApHMIhp+PBbTygeIviOHDygfNvoIZ7ohP/zLT31fxIj8b+4RdMs21sFPxi4PgAlilSQ5vkOyQFmvzIRaR2OHLixQDcSw81cZE0okw4qdVhDtIlIbSNY8HM+bl7Fs46tQOp9hTs14JnLRRewatFRXn0pz7hvC4PrDX16hXr2y8zoSN/foWRRvIlq/G7t1a6j2vKee96kZzVevqqm8rKxs6qra2o3fOq3vvbjuZJ9K+luiJDC3odMimS6UOnpPR3I9ADZpV0Ppfw4pvxag++KONgU6sBaMKxgIAF1rO2MUwOF90ONak8p6NREQWKqwaJMZdigrMZ1RbhQ4mfNNtMOhquEDyquOdNDhYe3Vev37kuqVqzbXsSjU7MWxT81igcsjLFZNP27TYhlMx9ZuzmrtrsMxw8UM4AyVaZbTTmFljBgfhkbgHqxSuuMnZ9LOHQX0w9uWAnRz2hI3F/YsOqAJPnd6dOcLvsegu2pVTeWlZWVTV9fWbvzuaf3vxdVvt6wxFVKcty/wXtrUOgssNmFHQ+k3y8+8tj2RSM3Y1TEbQGMnsHZ5GEdwd6tWgdNRzGcsVbSlEBnJuWoonVEuHONnzDg0csQZ5cNGDTyydbp9gW7hM0uqV63dyi6TXCTB5vAWt3EEQulnnAQAYHG7Bg0sVX2sMSZYpBZGJ/ezuonUCAAnFcOpmNPuEQZOADDDHQbfvtqIqjXopv/bNQv3BJZTevWK/HL2z87Z1dTUen1j4z10+sAkkHH5qprKaWVlU9fU1m78Qb/+92K8/yvZes6QouLxGxobV7Z0prQ4VoZF+YknDrMtK3ZZU+ss6Gajd2wtvbFMge7aXZ2zcyCCXgZQaR+edjBDZKKPsXI5TpvUbbhx9NNGCPdhHyDixcroAEDPGj+4fFjVgCMbdENu+cs9RCLqk/+V7uJ14TPvVK/ZuL2O9TAWiwju2xQt6RmwVhB77VmoLNKwVQrrlTNSclGHab0Lp/Szc+lTDZ6sedCOzHMiWqQa3VCnN3UJfRkwq8fdJcR1lyWvLCHqZ0CVImq+2qc7sf3XTPoHyDP8/syrVlxx/Q3Hz7nndw3btjconZGI/uM73z1+zIUXlj7/8EObq4dWPkRnDEwCYF9YtaLykrKyqbW1tRtvBeiI6KaaFVOHDy6vnPPLX6x9esGCNnUGBbo/LHhqUGFxcezLze2zAJ6ztm8tvUGD7gaADv20MzlwmWg2g+XKjl62Xkn14zgr3CN2IGo54L9zFzuT7ZiK0XrpFGUaW/mYCReMLK880kG3T0Ni4ZLqlWvq61g/MxEBOINNJEGLWcV02ngwTMfiFUH7nKV6TlF85JC4xdMP8dfgi5UPC3t+oMMFMVcjVkOOYAytYcE9gO42Kc/rJYh9ccVE/QC6azXo/ibo1qb6+mRDnz5vDCI6D/sWEM190qf6sUQl15B/XSqREF+94d/foDkPvWJwNH3VisqpZWVT19bWbpylme5bq1dMHTa4vHLe/PmvP7l+/cbwPMG7rrvu8wDdDDAdrNftW0uv16D7umE6HXXgEJt2lxgxy0xnIhic/pRh4wHAUv48WK/KoFBMp90tyNNDvDbj0Oixg7uAbsfmnU3/XLS0l37kR4ZzOAy68ZeevTW/Z/6JBhSLALqVm1XAX1upFFFuExZzBmwAFxsTWmcL6XWqTTkyL+uV97k+tqzQ5/efc+VfV0iLdcYAUKHwViCmmdgMs+1FxF5/7What7Y3ut730suV7a2J1A09imZfJKjPdKLrNtbU7Pph7+N+f8Xy5eecO3FCJSZTLCVaNJBoeCFRnwd//Yu1zxaVvEYzr9lk4rPTV9VUXqRB9yOt031jdQ0z3ZPLly+Yf/rA91Q4TFm1d3nZmwuKiuJfaWqdBYCcvaO+9LryM6/tSCRSAB1HFhA+1Llx+A49Lay/IRrBLhCIXzxjFr0KbNxmEgZwrjQcyCklprX4HVn1qfJhI3PitX79dlr68gdmSI880HVPbQLoPli2qY7fKBaVcAorYCG3zsReTViL47HwknNwPxTI53SoOJ1cEO01tUdsZkRQAT8jovRC375/lbS2BBapSVPSTmG84xzDNGI3iIzogL3R8e64/UzaVMfZCn/705+nAHRfLSia/S2Lhg8j+uw/Fr+07n//+d5b9OQTg8aff4H48k039c2z7SL0f//VV+t/+ctfrKP5T7wQytYkgM4w3e2n9b8XcZZvra5hpgPo5gF0JuODiO4i9+bCoqL4zJ0ts6Cznd3YUHr9kDLW6b7e2DGbdOyVHb1aj1PuEU85e3UaFfLooLvBegXIcC6kOEHccuwVqQtoS7STgzY8czy3TEZZryHnsAZdVvj0uC+pcdmPrr7BIPDDfh6WgP9uoIP1+sEmDoMhkTCILsBPBzCA0fKVWGWQ4ZVnP5323XX309k2nZYf7X1hYWRGV+BZ968kuYWBZUAXird2CdqHwGekbJcwGRE9aMtbWXkv6DH7V6nkl/oUFg7405/+/NoLX5n5As1/pLT06WeGf//nPxvY6/gTGPzb1q9vu2tT3SPrx40PRR2IvriqpvLiwUqnu+3UvmxIfLu2Zurw8vJKx3XTjrSS4Sn4cSE46nHldoAuQ2OaGkpvqCxn0H21QbtMQn46ZSioJADlu1MZK9Dbwn46k0DQPXTmdChw8rE6dDZyxIDyYbuDLrHs9qtz6UMfFm26/8cDOkQkahGR0KAysc8YANhNpHJoS8deA+tVZ5FokQlRi+P2DDzNeAHYdAQkJFYDcWuiEEbs8meg0tP8mH0rmO6OvB6/vSMib26sr09eP+eBx+gb31r7/yw5vJK8ybaUsSWLFzfkFRRYZSNGHAs97w+O97eXETrT0d7L19RUTisvn7pmTe3GH5x4KhsSV7/79qSKk0qHRo/rnbDyC1RKsf5Lb958jOe61rdjxb8CkMbsrC+9cVj5tbiXazcnVEQiFG0wEQU2BqCTaZ0uYE8dMjO5dUb0Kt3PIwn3IOffQSQr63X0uMHllSGXiWa6owd0Cxe8Wb1mzZY6tj7ZetX5coiz6tRviFTOjYNI7RJTNSJZ++fgUDZJANE9M94iXzGech4ri7lLqpIBfRhs3fQ9bC7It2+FQ3ZXYc8Vp1pi+Nw//nFDv4sv2Vp2XO+yOFGJ4/upJx56eF31Xb9j0PzoN78qHlZV1Rca1oNp9765LpIFPLpy7erK6RXlU1evWbPxP084hUFHd915uvfUgkEUi2Uplpfht19PKvKbWwqwYT/8xAIAZ3zTjtJvj6hg5/CMDU2z+b1ggIDhkjqdSQf821Pk6NgrO4qN9drSzo5jlYOn8vQyO1tYHLPzmLOJMypFyvNo3AVnlVfurtMdPaBbhID/SjCd8ptxqqIJ7kO3QpYJAxEB/0Lls4ND2CRUwvjQk3g4yRNiROt7ANVpUdn7wuK8LqJ2kSvu/8ChLeHcvcA3Z9KrAtDpJM8gKYDou/HIoMlRa3omnXaeSKbnnvz+u5N+cPfdK3/34IPR/pY1fMWGjbW/veWW7KaNmwSdM6mWksko/eOtU2/54X+VjDr33OI7U959i3y3GaJ05vrayi8NLZ9as2bNxhuPPUmB7vH5pf4LC0/NJQBq1KlyDzzwkZ/9+k0AZOKuHaU3nzWUQfeF2oZuoEspPY6NECVSWXwi8RPP24CzFcmgUofElN/OScCNgiiEnjyExE9ENhDw/8zIo5vpFj3+RvUqnU8X6Fsmd87kx4HxjKPYOJGRzx981xatiVoY/5u2alnUdgdeVuR0vO75c4GDOJxXRzREWPFZPWPTj7Vkv3Qq5cbicSuTyWafnj9v+zOx+Es1q2utvrWr+q9bsyZGsfysnDFjKV1y6TYG0s9/eqb30qIB3P69W94YMmpkeqnrpq7fsLbyysqKqes3bdr6UNFx8wNLVcdc9YwhJVwxDwN/AJ6u8dW3LXHCF8vP+AIC/pfU1M82QfkukQadOxdEJTgZIJcnpxI7lYXL0QdMJtKGRDgXzziUR4wtK688e1DgHD7qxOuLj75R/cGS1XWYoonJOJwRrPU1njyDGCtmPunkSs62Be33zCeP08l1Bi6sNZOGri1fFp2wxKJROqUg0vvCEjCeCKza+5L+b1tcr5NTpDRgeVABOo5fhqIkHtFzx/e4srdl9duws3H95y6+JDGuaric9dP/Lj0mP5/dKJlsNtPc1JR1pNUeKS5OCstioYj8u6iguNeZihTm5xWibUXaef3K5vZFX9+8oXLmiMqpYb3tYL4DdFPe3TCbjQZYqpAAxnptUWIRFij/GdZKZtQMOw1AzhxuT1G0J6xXPfuspZWTA9iihfGWcahq9MDyYRMqjl7Qtexq3fjcfS8+2rB9VxtAB2s1AB0eHoCkpxMiJuv4HkkYGSYJAO+kEb8mhR26Ic/CUqAzaeinFMZ6X3hcjwB4j3dkf7c+5ezkgeDcMQ1iDWRjyJi8uj8X5Y0/sSNRMXn6ZXWsb6XTEYrGsrfecUdyeGVl0fGxyAkFEgmcYrcYbNLzOdbK4PT91F/rdz77e8/afFN9XeW1o4ZNbW1vT9Y7fi2XTkI2sCmFxvXkuFIOH8uFq/i7T75LFCW3sO/xvfsnEonUuDdrGXQ8HyKcro5APqerK1ELgwIukyA1nVkNUxlblRsFrivNfpyublwrkAieR1Vnl5UPm7gb6EDDG0nQtmU/unrcwbw4/PsO9sDux3VxDn9+zKP5PfKCtwR9WxpbNz73yOJHd+5ItKmJL3qOqLZEc7l2Wsxiit9uaetGxJqZYJqlgtlgytF8UmHs2NHHFo5rynrbFiU6/9ElXT0creBRyvnuoC+6P7hp9EA3c8LqHsWbrVv/ewltWJfv/mZ2Fe3YoVwF8XiWeuq0JmZM/Rg7khFKd0YYTK2tzLRizPha+2vfrLmmbu2gy04uPX/FihVtX/vxjxvCBQqDVKaulQ0V6LjEF9HAk0qtu3/7676pdDo9bUPrXWbObFhkGlFqnLvGGs3NHCOSqCLAWSm5HLpgvxHF/MY4NOKcoeWVE8q7M50Z9iPGOYxXTT1sIZonTB/3brwg2iWLgoH3wOJHG7bsYOBhwrSZFwExy2NYXKj8dmyMOWxMYAI1xKqaKaayZpWTOZTWDjGDOKLuh/NjEjU7meED1JOjeaI3+wvVxB2eQca6k8r1c++vPt1bu7q3ddtP3+SEYq1nus89XeotX9qbtm4uova2AmZA/Jn6cKj4VFTSwW2wBKOxrDXj2qVyyLCE//ri3s49/zOa8nt0UL9+jZiALVBzDlWaMi7Pl9Vl+RhsftYllI+wIhaDTqY6I07tqlKRV9iRd/NPXmBLnCdbJ3k+bBTqiYYD0pm8tnayI5hYrWaLeR0pysB6ZUtVMaEDK3dXi5qgbtKcUkhh72BRPHr62PLKkHjdubmx8d1F73NdQCI6UkBXPY7IfzYMvImXjV0Sy4tNDrMigPds9XOP7qxvbrOLNegAEJj/ILfingHDcRvECHSSPK3zQR9OpyhapMEZRVRDT+FjPRDqlAITvOwAJgPUpMRjsEiSXaxnlaEfwkUGiOiXaIlQXmGWdT6Ifj1Di18Mniiu887YYFRzEDg6YPQp5K3h2joV3HQVKdMAAAuOSURBVF2xrMib+8Ag/+TTdtrTr1prXBQAJ8DAVmWQ3wYLNMkvVhQuJTBQa3Ok8093VpEVyebNvHGJmuGvZnEhPy6OF1WLRWxDb4O+F82Lq/tra+dAPrfB6veQ4JmizPZmsvNjnEfH70oyQ5nGBL80Y66Y1AV0R2S6Om664pYDA14CjPfgS481NiAhX6cfsZgNTaZmFgpl+xoxaIrOmPmq7IbpNitMZ6Oo9lxNFJaFxi2ipywGFBF2JoccxGYaY/DigGpNTRQ1VLl5FoFnWTtvNRCCWWA6tsqnN1MYddEdZlWmd8y9VblygagM5cMFaegmbKanOBpLlvXccH0UPelaJQZwFkDgCGZAh2K+PJ/CU/VWRpxfVV45aegRltq0l5L+5bPuHSdc7xmhLUghRfP4S8fuJmoBvOcfePHxHesaWnkuLItAVDUSguuSAIRmYjVb/qh/ospOcEUlPemE65+EDAlTYoJrlTCIVdUmZakqURvURAFDgWEi+toQixgwLs6jrUCdXWuSDYKJ1fB/EWKdENN6wj3PstfX0Y1c/gHqAE+/VBNoWDSi1gnKPEB3xTWQSKlDURCDbDgxm3WQtCNkI0uYJ1tnmQlxnmA+a8ahTFuS8cRpSjifq9PVUw7ZeTFloYCBwaKY94oJ7mB1Dpd1kgMrF/cTjfC5h54ztHzolGGfMy/bbkz3o5mnHWw9k/0bEnsA1/7Witjw4/vHZR3nqbCo3RPwWnYmNj33x6cXtLSlWu3CvIA33GQnWbGosIsgai0um8XxQSEpehyHJbkwTSrZyaU04+iHUhUYp1SWnHSG8o8rginHQM10JBl00A3tHnmqXJfnUaqlg6LFBSTzUOvEZh3Q6czyNfmcegpkKtHKQI8WFqqBcjzKwOKDXXFMoXI94Hxoy3oUL1H9+H64tkiWogWw2tWkZ0QDUs1tFC8pUi8XoiwdHQwc24pSFGqH4zIgUlubKNozj2zUcwFuMHWwuY3Idf383seo2V6eQ8mtTbw/fkwB11lB4Zzk9l08Xy3e5xidZexRpmEXuR1JP+/4EqXnOg5lm9sok+jw40WFLG5Rlm3ohPLBQz8zIgBdJuMseOmBl9nt4xPVTZv1lb74vsd1Jj50dfUDKAsWLumPC5vFRlDanwthE9Hf5709Nt3R+RgJwT4rIUXLuGmj/xnLi00K63itOxN1r8597anmRDsbF6i8yrF46FFYqATZKLoyjY8SY6gnhxpzZj6VJbiWHYXqzvEke7AX2EHqWm84wLIUgxlmMozKZcg0W6kUhEDUq7m3uk2XbFApaMqJy+IXtWJhFITb9I9kRyzfkK7KZByycAtpljMTcJQIhFGj6+DhexqlwHAhEZQac1IZn2OmzKaqtp2Tdrh2rJlo5DtZH+lOAJAECDihM0NOCg4pldog0K7DX17W9c1z91zHH3JO5eCK8yrN5GrKZpwnX3rwlYvg2pFCbL54wgxOdD2Y9SVyTLeXAog4sSn/agBmwBWU9EfFZClFYaMUKIDdabWIfCnFW88sO7s90Y4Jx2zVSilbxkwdtTSaH50QBl5bU+vmZGtnC2Qr16HDXbGMUBVBhbSUdWeKD8KTL/XSJ0IEdXm5Ejv6QUrzoic+ai/qJQb0T9U1fIFsxgoboPg/jg05kbTHgqu/64wUzNZS7jUZWJs4FhXOuUaxVC9D1zajIJrK5kzYwR/uUb+Uqk3PCuMZYroj3CqwZrEvsHLhw0ORYkQw8GKaKYsMft/n91T/QA/OPsdD+fquvwVFISUAqfyC/PtQC49fUEkn9OszxNxoNus8tfihVz+rtzdffNX4M8JrSzA2dIV1xoyOJO9pfQk1EqFSr4xevUDJ3taNMABriiUkwIWS/qiyHsev6rRkVnSIKBddk/KdF5afldjZ9jcATw2MTIy6sGp5LB4N6teFAfiv70fmE8hms8++8sjrn1GvJ2256HPnn4lFTva1wIkp8Y9fFF5fAjQR1BbeE+BQxh+MZkUiEkxmgGZK+Wc6pBBWksv6RwRYzlIolGkppJQiK+XKt2tG7Nre8mfyKZ8rmFuytWrK8BXRuN2lUIuhXVMN3ZTkNy8tV0DXLzBXQNfEFK6ErpdA+cgjp9eZUUyoV6DRMYJg21RBN5PyVV9z5EdZEe4j3/4hP4GTdf/+yrzXz1e/Smw578vjKrC2RNLz/F7pIg8AdLNZD6vrmBL/4bUlwsDrArruDBcGnFmoBGBjTCUtacAGwBE3KrCB4VwH8g+KTFaKrJBrlq6v2rml8XdElI93xbJlW+WkITXReISrsLNE1SX2zToOak0HVS3WxjH6u1nrgb0lek0ILtPPkvWjw05Nc8bCIeoT01Ehycy6D2YdCEhGh9d6UOs94JNVLFOaPwTAQ46Cj/mETsZd+Opjb0xR+oXcOn7axKGous4Lmui1JbCoyb6AZ9hur6ALl+/HYiVgOAsLldi23B/gKCulJ6VlAMcarxCydum6qp2bd2JmVT6gIS3ZPmBY/+eFFLYllUqORWyilpS2ENIWloygHrYQVkRKGYEzA2ulCGHZUqDENdiVoQ6EQ8vDHzQrPJpu47J/Sz23hJZazYYn3fu+oxax8bM+vntcp1p9+v6uRMeAdNbpwYuQeBqA+tMw4YHio/vySznFL1gUJ6BPU5ZVaUdKGQyO77IeWG5JJjwUK2Lv6NGr4C3YM+YwpRWHl6xgLZJtI3PmVFt6x9r3132DMUdi6/jpI4eFV9PBck5gPCzltL+VdA4L07kOzESBhY8CpjPAW/P+2mGNmxv/l4QCHv/HSzFpcam9/7DsIDYtrfDjEwzHqFRLQClmhOpojjfLQIXWauqCtAOCndHncwu7BSvW8LJJanQME6qllHjMk1YssglfPF9AK/9QC67mhHII+QpRChv6/8GyXwCWXu0w1IdfFr45BqHAIk+EQc5mnEG+7+cpeKkEA71kkzq3WvNJq/gaqHoxE9WeazukTPdRdTqI2SyopptOpxmIAZiRUq59e11V05amu1nUMhD0CjVaOQuDkfcaEHVZ2C63pE2w2J3qrFDT9eNAyeag+9mRyKrBYz91y0GfIHSg73MCOX6C71nkS58Vb1YXsRiYZHvZghsEdOQBVMA6+pFlYTEwbmfD2rb4+5JnltzvZN3TNeJyuqcGljqFBp/5NGAMbx8SnU6dcJ/GRHcXyYexXh1QUVpKB2CUaTY2wHofvLpqRGtj2wxf+OyrYKLDJ+4FTBYSj7xynCrozX474RuKxDp2WplTRTy7cVnIN3Eo0LCPc0QiVl3F2EHVh+oyykFCxEDS07DxHUAC6FzbBjQZXTZWrcMyuehr+57rq30Am+v7vuX7/tvPv3eT47h9cIQAA8Ilw8gMYEi+pxatU94YPFuFXIFmlXmlkCm8ps9O/fQ3D956NU/pMPjpQHhx7VLp7k4BIwKAACV/TwkBYHKbSOlPIbDunZtR9AXGdAVh6RLhanqzhJpegG3Thm07c+jStg4VkD7seZxoTkIDOPjHv9WP8ie2HUI7XJJqnxVlHdS3fZ91UNuP60/fz8Z9P4I2z+M2fM94nh/xC3wsOJfyfR+GAZbcxCcsU7PspgEYrrGn5TfR/uH8dOGncYgiEnCz4LRYDxbMiO/GeYzvxoGM7wacwXcNKLhj0BbVK1zD/6e2c+sTArDm9plFP6F/AEnwO0PfARq0M3AQdNB6HtZsxbYBEn/XYMJ3Ayh839PCwjx2cH8QkXEC4/uhWPF6/4P0IWOvJkRmHhAczPwWYOlO/Qdxbb6bsBm/QRqoBqxh/BjghtsA4k8oxvb7s8zq012eR7fl1cFIZr8BkAFR8PzT6aBPd0CZPibUhe3wijnYPjSx1/3+XN1hL1km5vDuSQHh08IfuLfLdAftnvoZIB/orX6S+5mlzff1G8Og6d6vO4jC+/cIqHCHg1w15+Njiv2A9JMMjKPmtx0kiD7s7/v/SSeCutlIUwsAAAAASUVORK5CYII=")
    center no-repeat;
  background-size: 100% 100%;
}
.btnpopwindowfilter-chart {
  pointer-events: none;
  position: absolute;
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
  justify-content: center;
  align-items: center;
  z-index: 1;
  padding: 0 2px;
  flex-direction: column;
  .btnpopwindowfilter {
    align-self: center;
    justify-self: center;
    overflow: hidden;
    min-width: 100%;
    height: 100%;
    // min-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    .ulTab {
      pointer-events: all;
      width: 20%;
      height: 10%;
      overflow: hidden;
      display: flex;
      li {
        background-repeat: no-repeat;
        background-size: 100%;
        // background-attachment: fixed;
        width: 45%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        flex: none;
        list-style: none;
        background-repeat: no-repeat;
        background-size: 100% 100%;
        background-position: center center;
        text-align: center;
        .tab_text {
          width: 100%;
          height: 100%;
          padding: 0 15px;
          box-sizing: border-box;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
      li:first-child {
        margin-right: 1%;
      }
    }
  }
}
.tabledown:hover {
  background: #095cda22;
}
.tabledown::after {
  content: "";
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #fff;
  position: absolute;
  top: 50%;
  left: 50%;
}
.singlerow:hover {
  background: #095cda22;
}
.hidescroll::-webkit-scrollbar {
  width: 0 !important;
}
.hidescroll {
  -ms-overflow-style: none;
  overflow: -moz-scrollbars-none;
}
.tablehide {
}
</style>

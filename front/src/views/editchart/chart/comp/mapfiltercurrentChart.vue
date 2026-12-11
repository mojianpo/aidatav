<template>
  <div class="mapfiltercurrent-chart" :ref="ref">
    <div class="chart" ref="mapchart" :style="mapStyle"></div>
    <div class="backBtn" v-show="backBtnVisiable" @click="back"></div>
  </div>
</template>

<script>
/*eslint-disable*/
import autoResize from "@/mixin/autoResize"
import * as d3 from "d3"
import * as echarts from "echarts"
import { deepMerge, deepClone, formatBg, urlImageToBase64, getHashUrlParam } from "@/utils/index"

export default {
  name: "mapfiltercurrentChart",
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function() {
        return "preview"
      },
    },
  },
  data() {
    return {
      ref: "mapfiltercurrentChart",
      defaultConfig: {
        datas: [],
        fontSize: 12,
        borderRadius: 5,
      },
      mergedConfig: null,
      datas: [],
      dataParam: {},
      newAreaCode: "",
      mapStack: [],
      currentMap: {},
    }
  },
  watch: {},
  components: {},
  computed: {
    mapStyle() {
      let style = {}
      if (!this.mergedConfig) return
      style["transform"] = `rotateX(${this.mergedConfig.mapSkew})`
      return style
    },
    backBtnVisiable() {
      return this.mapStack.length > 0
    },
  },
  mounted() {},
  beforeDestroy() {
    this.dataParam = {}
    const el = this.$refs["mapchart"]
    if (el && el.myChart) {
      try {
        el.myChart.getZr().off("click")
        el.myChart.off("click")
      } catch (e) {}
      try {
        el.myChart.clear()
        el.myChart.dispose()
      } catch (e) {}
      el.myChart = null
    }
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ""
    }
    if (this.$timer) {
      clearInterval(this.$timer)
      this.$timer = null
    }
  },
  methods: {
    back() {
      this.mapStack.pop()
      this.renderMap()
    },
    disposeDom() {},
    renderMap() {
      let self = this
      if (!self.dataParam || !self.dataParam.srcdata || self.dataParam.srcdata.length === 0) {
        return
      }
      // 获取url参数
      let areaCode = getHashUrlParam("areaCode")
      if (areaCode && areaCode !== "") {
        areaCode = areaCode + ".json"
      } else {
        areaCode = self.mergedConfig.chinaurl
      }
      // 经纬度数据
      let mapdatas = self.dataParam.datas || []
      // 默认配置项
      let defalutConfig = {
        threebarColor: "rgba(239,169,16,1);rgba(239,169,16,0.5);rgba(239,169,16,0.1)",
      }
      // 三段渐变柱颜色数组
      let gradColors = []
      if (this.mergedConfig.threebarColor !== "") {
        gradColors = this.mergedConfig.threebarColor.split(";")
      } else {
        gradColors = defalutConfig.threebarColor.split(";")
      }

      // 判断省市区
      function checkProvince(str) {
        if (str.indexOf("china") >= 0) {
          return "china"
        } else {
          let s = str.split("").filter((item) => item == "0").length
          if (s == 5) {
            return "省"
          } else if (s == 4) {
            return "省"
          } else if (s == 3) {
            return "市"
          } else {
            return "区"
          }
        }
      }

      function deepSearchName(code, arr) {
        for (let i = 0; i < arr.length; i++) {
          if (code && code == arr[i].code) {
            return arr[i].name
          } else {
            if (arr[i].children && arr[i].children.length > 0) {
              let a = deepSearchName(code, arr[i].children)
              if (a) {
                return a
              }
            } else {
              continue
            }
          }
        }
      }

      const getGeoJson = (type, name) => {
        if (areaCode && areaCode !== "") {
          if (self.mapStack && self.mapStack.length > 0) {
            areaCode = self.mapStack[self.mapStack.length - 1].code + ".json"
          }
          let code = areaCode.slice(0, 6)
          self.currentMap = { code: code, type: checkProvince(code), name: deepSearchName(code, window.g.maps) }
          let chinaurl = window.g.vue_app_base_api + "/static/mapdata/" + areaCode
          if (type === "province") {
            let jsonUrl1 = chinaurl
            d3.json(jsonUrl1).then((geoJson) => {
              let partData = null
              registeRenderMap(name, partData, geoJson, {
                澳门: {
                  left: 113,
                  top: 20.5,
                  width: 0.7,
                },
                香港: {
                  left: 115,
                  top: 21.3,
                  width: 2,
                },
              })
            })
          }
        }
      }
      let mapStack = []
      const el = this.$refs["mapchart"]
      if (!el) {
        return
      }
      if (el.myChart === null || el.myChart === undefined || !el.myChart) {
        el.myChart = echarts.init(el)
      } else {
        el.myChart.clear()
      }
      getGeoJson("province", "")

      function pushStack(mapName, partData, geoJson) {
        mapStack.push({
          mapName,
          partData,
          geoJson,
        })
      }
      function registeRenderMap(mapName, partData, geoJson, specialAreas = {}) {
        // 注册地图
        echarts.registerMap(mapName, geoJson, specialAreas)
        // 绘制地图
        renderMap(mapName, partData, geoJson)
      }
      function renderMap(mapName, partData, geoJson) {
        let barres = []
        let maxValue = 0
        // const seriesData = getSeriesByPart(partData, geoJson)
        if (mapdatas && mapdatas.length > 0) {
          maxValue = Math.max(...mapdatas.map((item) => item._jwd_v))
        }
        let linear = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 5])
        let linear2 = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 1])
        let linear3 = d3
          .scaleLinear()
          .domain([0, maxValue])
          .range([0, 0.6])

        // 动态计算柱形图的高度（定一个max）
        function lineMaxHeight(val) {
          if (areaCode.indexOf("china") !== -1) {
            return linear(val)
          } else {
            return linear3(val)
          }
        }
        // 计算柱状图高度
        // function lineMaxHeights() {
        //   const maxHeight = Math.max(...mapdatas.map(item => item._jwd_v))
        //   console.log(maxHeight)
        //   return 0.1 / maxHeight
        // }
        function lineData() {
          return mapdatas.map((item) => {
            if (typeof item._jwd_f === "string") {
              let jwd = item._jwd_f.split(",").map((v) => Number(v))
              return {
                name: item._jwd_v || 0,
                value: item._jwd_v || 0,
                coords: [jwd, [jwd[0], jwd[1] + lineMaxHeight(item._jwd_v)]],
              }
            }
          })
        }
        // 波浪效果
        function convertData(data) {
          let res = []
          for (let i = 0; i < data.length; i++) {
            let geoCoord = data[i]._jwd_f.split(",").map((v) => Number(v))
            if (geoCoord) {
              res.push({
                name: "xxx",
                value: geoCoord.concat(data[i]._jwd_v),
              })
            }
          }
          return res
        }

        let option = {
          title: {
            text: mapName,
            show: false,
          },
          geo: {
            map: mapName,
            zoom: 1.18, // 当前视角的缩放比例
            zlevel: 1, // 用于 Canvas 分层，不同zlevel值的图形会放置在不同的 Canvas 中
            scaleLimit: {
              min: 0.7,
              max: 2,
            },
            roam: false, // 开启鼠标缩放和漫游
            selectedMode: "single",
            itemStyle: {
              areaColor: "skyblue",
              shadowOffsetX: 0,
              shadowOffsetY: 20,
              shadowColor: self.mergedConfig.shadowColor,
              shadowBlur: self.mergedConfig.mapShadowBlur,
              borderWidth: 1, // 设置外层边框
              borderColor: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0,
                    color: "#31f8fb",
                  },
                  {
                    offset: 1,
                    color: "red",
                  },
                ],
                true
              ),
              emphasis: {},
            },
            regions: [],
          },
          series: [
            {
              // 系列名称
              type: "map",
              map: mapName, // 同 registerMap 方法的第一个参数一致
              zoom: 1.18, // 当前视角的缩放比例
              zlevel: 1, // 用于 Canvas 分层，不同zlevel值的图形会放置在不同的 Canvas 中
              selectedMode: false,
              scaleLimit: {
                min: 0.7,
                max: 2,
              },
              label: {
                // 非高亮状态下的文本样式
                normal: {
                  show: true,
                  position: "inside", // 文本标签显示的位置
                  textStyle: {
                    color: self.mergedConfig.areaColor, // 文本颜色
                    fontSize: self.mergedConfig.mapFontSize, // 24
                  },
                  // formatter: '{b}\n{c}', // 文本上显示的值  data:[{name: "地名", value: 数据}],  {b}表示label信息,{c}代表value
                },
                // 高亮状态下的文本样式
                emphasis: {
                  textStyle: {
                    color: self.mergedConfig.hoverFontSizeColor, // 文本颜色
                  },
                },
              },
              itemStyle: {
                normal: {
                  // 非高亮状态下的地图块样式
                  borderWidth: self.mergedConfig.mapborderWidth,
                  borderColor: self.mergedConfig.mapborderColor,
                  areaColor: {
                    image: urlImageToBase64(formatBg(self.mergedConfig.textureImage)),
                    repeat: "repeat",
                  },
                },

                emphasis: {
                  areaColor: self.mergedConfig.hoverColor,
                },
              },
              data: lineData(),
            },
            {
              type: "lines",
              zlevel: 5,
              lineStyle: {
                width: 10,
                opacity: 0.9,
                curveness: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    {
                      offset: 0,
                      color: gradColors[0],
                    },
                    {
                      offset: 0.5,
                      color: gradColors[1],
                    },
                    {
                      offset: 1,
                      color: gradColors[2],
                    },
                  ],
                  global: false,
                },
              },
              selectedMode: true,
              label: {
                position: "top",
                normal: {
                  backgroundColor: "rgba(0,0,0,0)",
                  // 柱上字体颜色
                  color: self.mergedConfig.linesColor,
                  fontSize: self.mergedConfig.fontSize,
                  fontWeight: self.mergedConfig.linesFontWeight,
                  padding: [10, 10],
                  width: 80,
                  show: true,
                  formatter: function(params) {
                    return `${params.value}`
                  },
                },
              },
              data: lineData(),
            },
            {
              type: "effectScatter",
              coordinateSystem: "geo",
              zlevel: 4,
              symbolSize: [10, 5],
              showEffectOn: "render",
              rippleEffect: {
                brushType: "stroke",
                period: 10,
                scale: 4,
                number: 4,
              },
              itemStyle: {
                normal: {
                  color: "#00FFFF",
                },
              },
              data: convertData(mapdatas),
            },
          ],
          animation: true,
          animationDuration: 1000,
          animationDurationUpdate: 600,
          animationEasingUpdate: "cubicInOut",
        }
        if (self.mergedConfig && self.mergedConfig.customOption) {
          let customOption = null
          let chart = el.myChart
          try {
            // debugger
            // eslint-disable-next-line no-new-func
            let func = new Function("self", "srcOption", "dataParam", "chart", "d3", self.mergedConfig.customOption)
            customOption = func(self, option, self.dataParam, chart, d3)
          } catch (e) {
            console.log(e)
          }
          if (customOption) {
            option = deepMerge(option, customOption || {})
          }
        }
        // 绘制图表
        el.myChart.setOption(option)

        el.myChart.resize()

        //递归查询地区代码
        function deepSearch(name, arr) {
          for (let i = 0; i < arr.length; i++) {
            if (name && (name.startsWith(arr[i].name) || arr[i].name.startsWith(name))) {
              return arr[i].code
            } else {
              if (arr[i].children && arr[i].children.length > 0) {
                let a = deepSearch(name, arr[i].children)
                if (a) {
                  return a
                }
              } else {
                continue
              }
            }
          }
        }
        el.myChart.off("click")
        el.myChart.on("click", function(params) {
          if (self.mergedConfig.xiazuan) {
            if (params.componentSubType === "map") {
              let areaName = params.name
              let newAreaCode = deepSearch(areaName, window.g.maps)
              if (!newAreaCode) return
              self.newAreaCode = newAreaCode
              if (self.mapStack.findIndex((item) => item.code === self.newAreaCode) === -1) {
                let obj = {
                  name: areaName,
                  code: newAreaCode,
                  type: checkProvince(newAreaCode),
                }
                self.currentMap = { code: newAreaCode, type: checkProvince(newAreaCode), name: areaName }
                self.mapStack.push(obj)
              } else {
                return
              }
              self.renderMap()
              // fetch(window.g.vue_app_base_api + "/static/mapdata/" + self.newAreaCode + ".json")
              //   .then((res) => res.json())
              //   .then((data) => {
              //      if(self.mergedConfig.xiazuanJs!==''){
              //     let js = self.mergedConfig.xiazuanJs || ''
              //     try {
              //       let fun = new Function('self','params','option','chart','dataParam',js)
              //       fun(self,params,option,el.myChart,self.dataParam)
              //     } catch (error) {
              //       console.log(error);
              //     }
              //   }
              //     registeRenderMap(mapName, null, data)
              //     self.backBtnVisiable = true
              //   })
            }
          }
          if (self.mergedConfig.emitKey !== "") {
            let label = params.name || ""
            let value = params.value || ""
            let pos = { x: params.event.offsetX + 10, y: params.event.offsetY }
            let data = params.data
            self.rightMenu(label, value, pos, data)
          }
        })

        // click事件

        // 入栈
        pushStack(mapName, partData, geoJson)
      }
    },
    initMap() {
      this.renderMap()
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      if (dataParam && dataParam.srcdata) {
        this.datas = JSON.parse(JSON.stringify(dataParam.srcdata))
      }
      this.mapStack = []
      this.newAreaCode = ""
      this.calcData()
    },
    calcData() {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig() {
      let self = this
      let { dataParam, defaultConfig } = self
      this.mergedConfig = deepMerge(deepClone(defaultConfig, true), dataParam.config || {})
      this.renderMap()
      if (self.$timer) {
        clearInterval(self.$timer)
        self.$timer = null
      }
    },
    rightMenu(label, value, pos, data) {
      this.$emit("rightmenuevent", { label, value, pos, data })
    },
    onResize() {
      const { mergedConfig, calcData } = this
      if (!mergedConfig) return
      calcData()
    },
    updateStyle(themeId) {
      this.dataParam["themeId"] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      this.initWH(true)
    },
  },
}
</script>

<style lang="scss" scoped>
.mapfiltercurrent-chart {
  width: 100%;
  height: 100%;
  position: relative;
}
.chart {
  width: 100%;
  height: 100%;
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
}

.backBtn:hover {
  background: url("data:image/png;base64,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")
    center no-repeat;
  background-size: 100% 100%;
}
</style>

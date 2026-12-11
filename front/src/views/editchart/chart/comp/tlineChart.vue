<template>
  <eno-auto-scroll :isStart="isStart" ref="autoScroll">
    <div class="root" ref="datashuxingtuElement">
      <div class="app" v-for="(one, index) in dataParam.datas" :key="index" :style="appstyle()">
        <div class="appname" :style="appnameimg()">
          <div :style="appnameonetext()">{{ one.name }}</div>
        </div>
        <eno-auto-scroll style="height: 85%" :style="isStartstyle()">
          <ul class="oneapp" ref="datashuxing" :style="ulStyle" :key="componentkey">
            <li class="note" v-for="(item, index) in one.options" :key="index" :style="listyle(item)">
              <div class="item" :style="itemstyle(item)">
                <div class="top" :style="leftstyle">
                  <div class="label" :style="labelimg()">
                    <div :style="labelstyle(item, index)" class="amitor" @click="interaction(item, $event)" :title="getLabel(item)">{{ getLabel(item) }}</div>
                  </div>
                </div>
                <div class="bottom">
                  <div class="imgbottom" :style="divstyle(item)">
                    <div :style="topiconStyle()"></div>
                    <div :style="bottomiconStyle()"></div>
                  </div>
                  <ec ref="ec" @rightmenuevent="rightMenu" />
                  <!-- <span style="height: 100px;width: 1px;background-color: red;"> </span> -->
                </div>
              </div>
            </li>
          </ul>
        </eno-auto-scroll>
      </div>
    </div>
  </eno-auto-scroll>
</template>

<script>
/*eslint-disable*/
import { numberGolbalFormat, isMob } from "@/utils/index.js"
import EnoAutoScroll from "@/components/AutoScroll/index.vue"

import ec from "@/components/Echarts/index"
import { deepMerge, deepClone } from "@/utils/index"
import autoResize from "@/mixin/autoResize"

export default {
  name: "tlineChart",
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
      componentkey: 0,
      $sc: null,
      dataParam: { datas: [], config: {} },
      itemWidth: 100,
      ref: "datashuxingtuElement",
      defaultConfig: {
        columncount: 3,
      },
      isStart: true,
      mergedConfig: null,
    }
  },
  computed: {
    ulStyle() {
      let style = {}
      if (this.mergedConfig) {
        style["justify-content"] = this.mergedConfig.hdirect
        style["align-items"] = this.mergedConfig.vdirect
        style["height"] = "100%"
      }
      return style
    },
    leftstyle() {
      let style = {}
      if (this.mergedConfig) {
        style["flex"] = "0 0 15%"
      }
      return style
    },
    isStartstyle() {
      return function(item) {
        let style = {}
        let height = this.mergedConfig.appnameimgheight
        style["margin-top"] = `${height}px`
        return style
      }
    },
    listyle() {
      return function(item) {
        let style = {}
        style["width"] = this.itemWidth + "%"
        let color = this.mergedConfig.fengexiancolor
        if (this.mergedConfig) {
          style["height"] = this.mergedConfig.rowheight + "px"
          style["justify-content"] = this.mergedConfig.hdirect
          style["align-content"] = this.mergedConfig.vdirect
        }
        if (color) {
          style["border-style"] = "solid"
          style["border-width"] = "0px 1px 0px 0px"
          style["border-right-color"] = color
        }
        return style
      }
    },
    divstyle() {
      return function(item) {
        let style = {}
        style["width"] = this.itemWidth + "%"

        if (this.mergedConfig) {
          style["height"] = this.mergedConfig.rowheight + "px"
          style["justify-content"] = this.mergedConfig.hdirect
          style["align-content"] = this.mergedConfig.vdirect
        }
        return style
      }
    },
    itemstyle() {
      return function(item) {
        let style = {}
        if (this.mergedConfig) {
          let height = this.mergedConfig.rowheight
          style["height"] = `${height}px`
        }
        return style
      }
    },
    labelimg() {
      return function() {
        let style = {}
        if (this.mergedConfig) {
          let icon = this.mergedConfig.labelimg
          let width = this.mergedConfig.labelimgwidth
          let height = this.mergedConfig.labelimgheight

          if (icon) {
            style["border-image"] = "url(" + icon + ") 1 fill / 1 / 0 stretch"
            style["border-width"] = "1px"
            style["border-style"] = "solid"
            style["height"] = `${height}px`
            style["width"] = `${width}px`
          }
        }
        return style
      }
    },
    appnameimg() {
      return function() {
        let style = {}
        if (this.mergedConfig) {
          let icon = this.mergedConfig.appnameimg
          let width = this.mergedConfig.appnameimgwidth
          let height = this.mergedConfig.appnameimgheight
          let fontsize = this.mergedConfig.appnametextfontsize
          if (icon) {
            style["border-image"] = "url(" + icon + ") 1 fill / 1 / 0 stretch"
            style["border-width"] = "1px"
            style["border-style"] = "solid"
          }

          style["height"] = `${height}px`
          style["width"] = `${width}%`
          style["display"] = "flex"
          style["align-items"] = this.mergedConfig.appnametext
          style["font-size"] = `${fontsize}px`
          style["color"] = this.mergedConfig.appnametextcolor
        }
        return style
      }
    },
    appnameonetext() {
      return function() {
        let style = {}
        if (this.mergedConfig) {
          let left = this.mergedConfig.appnametextleft
          style["margin-left"] = `${left}px`
        }
        return style
      }
    },
    appstyle() {
      return function() {
        let style = {}
        if (this.mergedConfig) {
          let height = this.mergedConfig.appheight
          style["height"] = `auto`
        }
        let icon = this.mergedConfig.appstyleimg
        if (icon) {
          style["border-image"] = "url(" + icon + ") 1 fill / 1 / 0 stretch"
          style["border-width"] = "1px"
          style["border-style"] = "solid"
        }
        return style
      }
    },
    topiconStyle() {
      return function() {
        let style = {}
        if (this.mergedConfig) {
          let icon = this.mergedConfig.topicon
          let width = this.mergedConfig.iconWidth
          let height = this.mergedConfig.iconHeight
          if (icon) {
            style["background-image"] = "url(" + icon + ")"
            style["height"] = `${height}px` || "30px"
            style["background-repeat"] = "no-repeat"
            style["background-size"] = "contain"
            style["width"] = `${width}px` || "30px"
          }
        }
        return style
      }
    },
    bottomiconStyle() {
      return function() {
        let style = {}
        if (this.mergedConfig) {
          let icon = this.mergedConfig.bottomicon
          let width = this.mergedConfig.iconWidth
          let height = this.mergedConfig.iconHeight
          if (icon) {
            style["background-image"] = "url(" + icon + ")"
            style["height"] = `${height}px` || "30px"
            style["background-repeat"] = "no-repeat"
            style["background-size"] = "contain"
            style["width"] = `${width}px` || "30px"
          }
        }
        return style
      }
    },
    labelstyle() {
      return function(item, index) {
        let style = {}
        if (this.mergedConfig) {
          let fontsize = this.mergedConfig.labeltextfontsize
          style["font-size"] = `${fontsize}px`
          style["color"] = this.mergedConfig.labeltextcolor
        }

        style["text-align"] = "left"
        style["width"] = "100%"

        return style
      }
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.datashuxingtuElement) {
      this.$refs.datashuxingtuElement.innerHTML = ""
    }
    window.removeEventListener("resize", this.resizeWin, false)
    let autos = this.$refs.autoScroll || []
    for (let tmp of autos) {
      tmp.stopScroll()
      tmp.$_removeMouseListener()
    }
  },
  watch: {
    dataParam: {
      handler: function(newObj, oldObj) {
        // if (newObj.obj && oldObj.obj) {
        // if (newObj.obj !== oldObj.obj) {
        setTimeout(() => {
          this.$nextTick(() => {
            if (this.mergedConfig && this.$refs) {
              if (this.mergedConfig.autoScroll) {
                this.isStart = true
                let autos = this.$refs.autoScroll || []
                // for (let tmp of autos) {
                autos.startScroll()
                // }
              } else {
                this.isStart = false
                let autos = this.$refs.autoScroll || []
                // for (let tmp of autos) {
                autos.stopScroll()
                autos.$_removeMouseListener()
                // }
              }
            }
          })
        }, 2000)

        // }
        // }
      },
      deep: true,
      immediate: true,
    },
  },
  components: { ec, EnoAutoScroll },
  created() {
    window.addEventListener("resize", this.resizeWin, false)
  },
  mounted() {},
  methods: {
    interaction(item, event) {
      let label = this.mergedConfig.namefield
      let value = item[this.mergedConfig.namefield]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu(label, value, pos, data) {
      this.$emit("rightmenuevent", { label, value, pos, data })
    },
    calcItemWidth() {
      setTimeout(() => {
        this.$nextTick(() => {
          let columncount = 3
          if (this.mergedConfig) {
            columncount = this.mergedConfig.columncount
          }
          if (isMob()) {
            if (columncount > 2) {
              columncount = 2
            }
          }
          if (columncount > 0) {
            this.itemWidth = 100 / columncount
          }
        })
      })
    },
    getLabel(item) {
      return item["name"] || ""
    },

    mouseleave() {
      this.tooltip.style("opacity", 0)
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      this.loadChart(this.dataParam)
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.calcItemWidth()
      this.componentkey++
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(deepClone(defaultConfig, true), dataParam.config || {})
      let themeId = dataParam.themeId || "white"
      setTimeout(() => {
        this.$nextTick(() => {
          let ec = this.$refs["ec"]
          if (ec) {
            if (!(ec instanceof Array)) {
              ec = [ec]
            }
            let index = 0

            for (let i = 0; i < dataParam.datas.length; i++) {
              let one = dataParam.datas[i]
              let options = one.options || []
              for (let j = 0; j < options.length; j++) {
                let option = options[j] || {}
                if (ec[index] && ec[index].loadChart) {
                  ec[index].loadChart({
                    option: option,
                    themeId: themeId,
                    mode: this.mode,
                    type: dataParam.type,
                    x: this.x,
                    y: this.y,
                  })
                }
                index++
              }
            }
          }
        })
      }, 10)
    },
    updateStyle(themeId) {
      this.dataParam["themeId"] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    },
  },
}
</script>

<style lang="scss" scoped>
.root {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: row;

  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;
  overflow-y: auto;
}
.app {
  width: 100%;
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  margin-bottom: 15px;
  .appname {
    width: 100%;
    height: 40px;
    position: absolute;
    top: 0px;
    left: 0px;
  }
}

.oneapp {
  flex: 1;
  position: relative;
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  z-index: 1;
  width: 100%;
  height: 100%;

  .note {
    padding: 10px;
    list-style: none;

    .item {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-direction: column;
      cursor: pointer;

      .top {
        height: 35px;
        min-width: 100px;
        overflow: hidden;
        text-align: left;
        padding-top: 5px;
        padding-bottom: 5px;
        padding-right: 10px;
        padding-left: 20px;

        .label {
          margin: 0;
          align-self: center;
          text-align: left;
          white-space: nowrap;
          overflow: hidden;
          display: flex;
          align-items: center;
          flex-direction: row;
          justify-content: center;
          height: 100%;
          width: 100%;

          .amitor {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            line-height: 1.5;
          }
        }
      }

      .bottom {
        flex: 1;
        padding-top: 5px;
        padding-bottom: 5px;
        padding-right: 10px;
        padding-left: 10px;
        height: 100%;
        overflow: hidden;
        text-align: left;
        display: flex;
        align-items: center;
        flex-direction: row;
        justify-content: flex-start;
        flex-direction: row;

        .label {
          margin: 0;
          align-self: center;
          text-align: left;
          white-space: nowrap;
          overflow: hidden;
          display: flex;
          align-items: center;
          flex-direction: column;
          justify-content: center;
          height: 100%;
          width: 100%;
        }
      }
    }
  }
}

.oneapp::-webkit-scrollbar {
  display: none;
}
.imgbottom {
  display: flex;
  flex-direction: column;
  justify-content: space-around !important;
  width: auto !important;
}
</style>

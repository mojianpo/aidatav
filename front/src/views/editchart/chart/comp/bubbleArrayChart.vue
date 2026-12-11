<template>
  <div class="bubbleArray-chart" :ref="ref" @mouseenter="mouseenter" @mouseleave="mouseleave">
    <div class="bubble-container">
      <div class="row" v-for="(row, index) in convertData" :key="index" :style="rowStyle(row)">
        <div class="column" v-for="column in row" :key="column.name" :style="columnStyle(column)">
          <div class="left-bubble" :class="bubbleHoverStyle" @click="bubbleClick(column, $event)">
            <span :style="bubbleStyle(column)" v-html="formartValue(column)"> </span>
            <p :style="textStyle" :title="formartName(column)" v-html="formartName(column)"></p>
          </div>
          <div class="waring" :style="waringStyle">
            <span v-if="column[attrConfig.gaojingField1] && column[attrConfig.gaojingField1] != 0">
              <i style="background-color: #FF0000 ;"></i>
              <em v-html="column[attrConfig.gaojingField1]"></em>
            </span>
            <span v-if="column[attrConfig.gaojingField2] && column[attrConfig.gaojingField2] != 0">
              <i style="background-color: #FF8100;"></i>
              <em v-html="column[attrConfig.gaojingField2]"></em>
            </span>
            <span v-if="column[attrConfig.gaojingField3] && column[attrConfig.gaojingField3] != 0">
              <i style="background-color: #FFE900;"></i>
              <em v-html="column[attrConfig.gaojingField3]"></em>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
import autoResize from "@/mixin/autoResize"
import { deepMerge, deepClone, formatBg, urlImageToBase64, getHashUrlParam } from "@/utils/index"

export default {
  name: "bubbleArrayChart",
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
      ref: "bubbleArrayChart",
      startNumber: 4,
      maxNumber: 6,
      data: [],
      cloneData: [],
      attrConfig: {},
      convertData: [],
      activeIndex: "",
      timeInterval: null,
    }
  },
  watch: {},
  components: {},
  computed: {
    rowStyle() {
      return function(row) {
        let style = {}
        let maxWidth = (this.maxNumber * 2 - 1) * 60
        let width = ((row.length * 2 - 1) * 60 * 100) / maxWidth
        if (width > 100) {
          width = 100
        }
        if (row.length == 1) {
          width = 16
        }
        style["width"] = width + "%"
        style["height"] = this.attrConfig.rowHeight ? this.attrConfig.rowHeight + "px" : 100 + "px"
        return style
      }
    },
    columnStyle() {
      return function(column) {
        let style = {}

        style["width"] = this.attrConfig.columnWidth ? this.attrConfig.columnWidth + "px" : "120px"

        return style
      }
    },
    bubbleHoverStyle() {
      // if (this.attrConfig.clickEffect) {
      //   return "bubble-hover"
      // }
      return ""
    },
    bubbleStyle() {
      return function(column) {
        let style = {}
        if (this.attrConfig.clickEffect) {
          if (this.activeIndex === column.index) {
            style["transition"] = "all .3s"
            style["transform"] = "scale(1.1)"
          }
          style["cursor"] = "pointer"
        }
        if (this.attrConfig) {
          let width = this.attrConfig.bubbleSize || 60
          let color = this.attrConfig.bubbleColor || "#0896ba"
          let fontSize = this.attrConfig.fontSize || 16
          let bubbleFontColor = this.attrConfig.bubbleFontColor || "#fff"

          style["width"] = width + "px"
          style["height"] = width + "px"
          style["line-height"] = width + "px"
          style["background-color"] = color
          style["color"] = bubbleFontColor
          style["font-size"] = fontSize + "px"

          if (this.attrConfig.bubbleStyleJs) {
            let js = this.attrConfig.bubbleStyleJs
            if (js.indexOf("return ") === -1) {
              js = "return " + js
            }
            let fun = null
            try {
              fun = new Function("data", js)
              let v = fun(column)
              style = deepMerge(style, v)
            } catch (error) {
              // console.log(error)
            }
          }
        }

        return style
      }
    },
    textStyle() {
      let style = {}
      if (this.attrConfig) {
        let fontSize = this.attrConfig.nameFontSize || 12
        let nameColor = this.attrConfig.nameColor || "#333"
        let namePosX = this.attrConfig.namePosX || 0
        let namePosY = this.attrConfig.namePosY || 0
        let width = this.attrConfig.bubbleSize + "px"
        let textHeight = this.attrConfig.textHeight || 14
        style["font-size"] = fontSize + "px"
        style["color"] = nameColor
        style["line-height"] = textHeight + "px"
        style["width"] = width
        style["transform"] = `translate(${namePosX}px,${namePosY}px)`
        style["overflow"] = "hidden"
        style["text-overflow"] = "ellipsis"
        style["white-space"] = "nowrap"
      }
      return style
    },
    waringStyle() {
      let style = {}
      if (!this.attrConfig) return
      let height = this.attrConfig.bubbleSize || 60
      let waringPosX = this.attrConfig.waringPosX || 0
      let waringPosY = this.attrConfig.waringPosY || 0
      style["height"] = height + "px"
      style["transform"] = `translate(${waringPosX}px,${waringPosY}px)`
      return style
    },
  },
  mounted() {},
  beforeDestroy() {
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
    }
  },
  methods: {
    loadChart(dataParam) {
      this.dataParam = dataParam
      const { calcData, mergedConfig, autoClick } = this
      this.data = dataParam.data
      mergedConfig()
      calcData()
      autoClick()
    },
    calcData() {
      if (!this.data) return
      let length = this.data.length
      let _data = deepClone(this.data)
      let startNumber = this.startNumber
      let maxNumber = this.maxNumber
      let convertData = []
      let addFlag = true
      for (let i = 0; i < _data.length; i++) {
        _data[i]["index"] = i
      }
      this.cloneData = deepClone(_data)
      // debugger
      while (_data.length > 0) {
        if (startNumber <= 0) break
        convertData.push(_data.splice(0, startNumber))
        if (startNumber < maxNumber && addFlag) {
          startNumber += 1
        } else {
          addFlag = false
          if (startNumber > 0) {
            startNumber -= 1
          }
        }
      }
      // if (_data.length > 0) {
      //   console.log("有剩余")
      // }
      this.convertData = convertData
    },
    mergedConfig() {
      let config = this.dataParam.config
      if (config) {
        this.attrConfig = config
        this.startNumber = config.startNumber
        this.maxNumber = config.maxNumber
      }
    },
    formartValue(data) {
      let valueField = this.attrConfig.statusField
      let js = this.attrConfig.valueJs
      if (valueField) {
        let html = data[valueField]
        if (js) {
          let fun = null
          if (js.indexOf("return ") === -1) {
            js = "return " + js
          }
          try {
            fun = new Function("data", js)
            let v = fun(data)
            html = v
          } catch (error) {
            // console.log(error)
          }
        }
        return html
      }
      return ""
    },
    formartName(data) {
      let nameField = this.attrConfig.nameField
      if (nameField) {
        return data[nameField]
      }
      return ""
    },
    // formartWarningText(data, type) {
    //   let field_level1 = this.attrConfig.gaojingField1 || ""
    //   let field_level2 = this.attrConfig.gaojingField2 || ""
    //   let field_level3 = this.attrConfig.gaojingField3 || ""
    //   if(type==='level1'){
    //     return
    //   }
    // },
    bubbleClick(item, event) {
      let fun = null
      let js = this.attrConfig.clickJs || ""
      if (js) {
        try {
          fun = new Function("data", js)
          fun(item)
        } catch (error) {
          // console.log(error)
        }
      }
      this.interaction(item, event)
    },
    interaction(item, event) {
      // this.activeIndex = index
      this.activeIndex = item.index
      let label = this.attrConfig.nameField
      let value = item[this.attrConfig.nameField]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
        }
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu(label, value, pos, data) {
      this.$emit("rightmenuevent", { label, value, pos, data })
    },
    autoClick() {
      this.activeIndex = 0
      if (this.cloneData.length > 0) {
        let item = this.cloneData.find((item) => item.index === this.activeIndex)
        this.interaction(item, null)
        this.loopClick()
      }
    },
    loopClick() {
      const self = this
      if (self.attrConfig.clickEffect && self.attrConfig.autoClickLoop) {
        let timeout = self.attrConfig.LoopTimeOut || 2000
        let i = self.activeIndex
        if (self.timeInterval) {
          clearInterval(self.timeInterval)
        }
        self.timeInterval = setInterval(() => {
          i++
          if (i > self.cloneData.length - 1) {
            i = 0
          }
          self.activeIndex = i
          let item = self.cloneData.find((item) => item.index === self.activeIndex)
          self.interaction(item, null)
        }, timeout)
      }
    },
    mouseenter() {
      if (this.timeInterval) {
        clearInterval(this.timeInterval)
      }
    },
    mouseleave() {
      this.loopClick()
    },
    onResize() {},
    resizeWin() {},
  },
}
</script>

<style lang="scss" scoped>
.bubbleArray-chart {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: center;
  // align-items: center;

  .bubble-container {
    width: 100%;
    margin-left: 40px;
  }
  .row {
    display: flex;
    margin: 0 auto;
    justify-content: center;
    .column {
      display: flex;

      .left-bubble {
        transition: all 0.3s;
        span {
          display: block;
          width: 60px;
          height: 60px;
          text-align: center;
          border-radius: 50%;
          background-color: aqua;
        }
        p {
          display: inline-block;
        }
      }

      .waring {
        display: flex;
        flex-direction: column;
        justify-content: center;
        margin-left: 10px;
        span {
          display: flex;
          margin-bottom: 6px;
          i {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background-color: red;
          }
          em {
            font-style: normal;
            margin-left: 5px;
            font-size: 12px;
          }
        }
      }
    }
  }
}

.bubble-hover:hover {
  transform: scale(1.1);
}
</style>

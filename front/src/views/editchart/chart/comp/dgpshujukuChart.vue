<template>
  <div class="dgpshujuku-chart"
       ref="dgpshujukuElement"
       @mousemove="uimouseenter($event)">
    <div class="quankv-wrap">
      <el-input
          class="search"
          placeholder="请输入"
          suffix-icon="el-icon-search"
          @change="getQueryList"
          v-model="searchQuery">
      </el-input>
      <div class="first"
           :style="firstBgStyle()">
        <div class="flex"
             :style="firstStyle()">
           <span class="numStyle">{{ score || 0 }} </span>
           <span :style="valueStyle('',-1,0.8)">数据总量({{unit }})</span>
        </div>
      </div>
      <div class="others"
           v-for="(item,index) in queryList"
           :key="index"
           :style="othersBgStyle(item,index)">
        <div class="flex"
             @mousemove="mousemove(item,$event)"
             @mouseout="mouseleave(item,$event)"
             :style="othersStyle(item,index)"
             @click="interaction(item,index,$event)">
             <span :style="textStyle('',-1,0.8)"> {{item.name}} </span>
        </div>
      </div>
      <div class="tooltip"
           ref="tooltip"
           style="opacity: 0;">
      </div>
      <div :theme="dataParam.themeId">
        <el-pagination
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[9]"
            :page-size="pageSize"
            background
            :total="totalSize"
            layout="prev, pager, next"
        ></el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'
import autoResize from '@/mixin/autoResize'
import normal from '@/assets/images/dgp_bg1.png'
import { cloneDeep } from 'lodash'

export default {
  name: 'dgpshujukuChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      queryList: [],
      checkList: [],
      dataList: [], // 存储所有的数据
      currentPage: 1, // 当前页码
      pageSize: 9, // 每页显示的数据条数
      searchQuery: '',
      activeIndex: -1,
      totalSize: 0,
      datas: [],
      data: [],
      unit: '',
      dataSources: [],
      score: 0,
      account: 0,
      tmpAccount: 0,
      currentIndex: 0,
      dataParam: {},
      totalData: {},
      tooltip: null,
      Timer: null,
      x: 0,
      y: 0,
      ref: 'dgpshujukuElement',
      posArr: [
      { top: '62%', right: '42%', background: `url(${normal}) no-repeat center` },
      { top: '50%', left: '16%', background: `url(${normal}) no-repeat center` },
      { top: '50%', right: '16%', background: `url(${normal}) no-repeat center` },
      { top: '38%', left: '10%', background: `url(${normal}) no-repeat center` },
      { top: '38%', right: '10%', background: `url(${normal}) no-repeat center ` },
      { top: '26%', left: '10%', background: `url(${normal}) no-repeat center ` },
      { top: '26%', right: '10%', background: `url(${normal}) no-repeat center` },
      { top: '15%', left: '16%', background: `url(${normal}) no-repeat center ` },
      { top: '15%', right: '16%', background: `url(${normal}) no-repeat center ` },
      ]
    }
  },
  computed: {
    valueStyle () {
      return function (item, index, s) {
        let style = {}
        let color = item._color || ''
        style['color'] = '#ffffff'
        style['margin-bottom'] = '90px'
        style['letter-spacing'] = 2 + 'px'
        if (this.dataParam && this.dataParam.config) {
          if (!color) {
            if (index === -1) {
              color = this.dataParam.config.valueColor
            } else {
              color = this.dataParam.config.color
            }
          }
          if (index === -1) {
            style['font-size'] = (this.dataParam.config.fontSize * 1.6) + 'px'
          } else {
            style['font-size'] = this.dataParam.config.fontSize + 'px'
          }
        }
        if (color) {
          style['color'] = color
        }
        return style
      }
    },
    textStyle () {
      return function (item, index, s) {
        let style = {}
        let color = item._color || ''
        style['color'] = '#ffffff'
        style['margin-top'] = 5 + 'px'
        style['width'] = '100%'
        style['text-align'] = 'center'
        style['word-wrap'] = 'break-word'
        if (this.dataParam && this.dataParam.config) {
          if (!color) {
            if (index === -1) {
              color = this.dataParam.config.valueColor
            } else {
              color = this.dataParam.config.color
            }
          }
          if (index === -1) {
            style['font-size'] = (this.dataParam.config.fontSize) + 'px'
          } else {
            style['font-size'] = this.dataParam.config.fontSize + 'px'
          }
        }
        if (color) {
          style['color'] = color
        }
        return style
      }
    },
    firstBgStyle () {
      return function () {
        let style = {}
        style['z-index'] = 0
          style['width'] = 85 + '%'
          style['height'] = 80 + '%'
        style['background-image'] = `url(${window.g.vue_app_media_api}/global/img/dgp/dongxiaoBg.png)`
        return style
      }
    },
    firstStyle () {
      return function () {
        let style = {}
        style['z-index'] = 1
        style['cursor'] = 'pointer'
        if (this.dataParam && this.dataParam.config) {
          style['font-size'] = this.dataParam.config.fontSize * 1.6 + 'px'
          style['color'] = this.dataParam.config.color
        }
        return style
      }
    },
    othersBgStyle () {
      return function (item, index) {
        let p = this.posArr[index % this.posArr.length]
        let style = JSON.parse(JSON.stringify(p))
        style['z-index'] = 0
        style['cursor'] = 'pointer'
          style['background-size'] = '100%'
          style['width'] = 190 + 'px'
          style['height'] = 96 + 'px'
        return style
      }
    },
    othersStyle () {
      return function (item, index) {
        let style = {}
        style['z-index'] = 1
        if (this.dataParam && this.dataParam.config) {
          style['font-size'] = this.dataParam.config.fontSize + 'px'
          style['color'] = this.dataParam.config.valueColor
          style['font-weight'] = 600
          style['padding'] = '0px 10px'
          if (index < 2) {
            style['align-items'] = 'center'
          } else {
            style['align-items'] = 'center'
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.dgpshujukuElement) {
      this.$refs.dgpshujukuElement.innerHTML = ''
    }
  },
  watch: {},
  components: {
  },
  created () {

  },
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    getQueryList(val) {
      this.currentPage = 1
      const query = this.searchQuery.toLowerCase() // 将搜索关键字转为小写
      const regex = new RegExp(query, 'i') // 创建不区分大小写的正则表达式
      let obj = cloneDeep(this.dataList)
      this.queryList = obj.filter(item => {
        return item.name.toLowerCase().includes(query) || item.name.match(regex)// 使用 includes 方法进行模糊搜索
      })
      this.totalSize = this.queryList.length
      this.queryList.forEach(item => {
        if (val) {
          item.background = `url(${window.g.vue_app_media_api}/global/img/dgp/active.png) center center / 100% no-repeat`
        }
      })
      this.checkList = cloneDeep(this.queryList)
      if (!val) {
        this.handleCurrentChange(1)
      }
    },
    interaction (item, index, event) {
      this.activeIndex = index
      let label = this.dataParam.config.labelName
      let value = item[label]
      let pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement,
            item
          )
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    mousemove (item, e) {
      var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
      var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY
      let html = `英文名称：<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">${item.nameEn}</div></br >
                  数据源名称：<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">${item.dataSourceName}</div></br >
                  数据源：<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">${item.dataSourceType}</div></br >
                  数据库：<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">${item.database}</div>
                  `
      var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
      var currentX = 0
      var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
      var currentY = 0
        if (this.mode === 'preview') {
          currentX = x
          currentY = y
          if (x + tooltipWidth > document.body.clientWidth) {
            currentX = x - tooltipWidth
          }
          if (y + tooltipHeight > document.body.clientHeight) {
            currentY = y - tooltipHeight - 30
          }
          this.tooltip
            .html(html)
            .style('left', currentX + 30 + 'px')
            .style('top', currentY + 50 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
        } else {
          currentX = e.pageX
          if (e.pageX + tooltipWidth > document.body.clientWidth) {
            currentX = e.pageX - tooltipWidth
          }
          currentY = e.pageY
          if (e.pageY + tooltipHeight > document.body.clientHeight) {
            currentY = e.pageY - tooltipHeight - 30
          }

          this.tooltip
            .html(html)
            .style('left', currentX + 30 + 'px')
            .style('top', currentY + 30 + 'px')
            .style('opacity', 1)
            .style('color', '#e6e6e6')
        }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam } = this
      // let srcdata = []
      // if (dataParam.config) {
      //   this.score = dataParam.config.score
      //   this.unit = dataParam.config.unit
      //   srcdata = dataParam.config.dataSources
      // }
      this.searchQuery = ''
      this.currentPage = 1
      if (dataParam.srcdata) {
        let srcdata = dataParam.srcdata[0] || {}
        this.score = srcdata.rowCount || 0
        this.unit = srcdata.rowUnit || ''
        this.dataList = srcdata.list
        this.totalSize = this.dataList.length
        this.queryList = cloneDeep(this.dataList)
        this.handleCurrentChange(1)
      }
      if (this.Timer) {
        window.clearInterval(this.Timer)
        this.Timer = null
      }
      // let scrdataLength = srcdata.length
      // if (srcdata && srcdata.length > 0 && srcdata.length > 9) {
      //     this.$nextTick(() => {
      //       this.Timer = setInterval(() => {
      //       if (this.account === scrdataLength) {
      //        this.tmpAccount = 0
      //        this.account = 0
      //       }
      //       this.data = srcdata.filter((item, index) => index >= this.account && index < 9 + this.account)
      //       if (this.data.length > 0 && this.data.length < 9) {
      //         this.data = this.data.concat(srcdata.filter((item, index) => index <= this.tmpAccount))
      //         ++this.tmpAccount
      //       }
      //       ++this.account
      //       this.dataSources = this.data
      //     }, 3000)
      //   })
      // } else if (srcdata.length < 9 && srcdata.length > 0) {
      //   this.dataSources = srcdata
      // }
    },
    handleCurrentChange(currentPage) {
      const startIndex = (currentPage - 1) * this.pageSize // 计算起始索引
      const endIndex = startIndex + this.pageSize // 计算结束索引
      let obj = cloneDeep(this.dataList)
      if (this.checkList.length > 9) {
        obj = cloneDeep(this.checkList)
      }
      this.queryList = obj.slice(startIndex, endIndex) // 返回当前页的数据列表
    },
    beforeDestroy () {
    if (this.Timer) {
      window.clearInterval(this.Timer)
      this.Timer = null
    }
  },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.dgpshujuku-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;
  .search{
    width: 20%!important;
    border: 1px solid #00E1E4!important;
    border-radius: 4px!important;
    position: absolute;
    right: 10px;
    z-index: 3;
    color: #FFFFFF;
  }
  .quankv-wrap {
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 1;
    background: transparent;
  }
  .bg_video {
    width: 100%;
    height: 100%;
    position: absolute;
    z-index: 0;
    top: 0;
    left: 0;
    video {
      width: 100%;
      height: 100%;
      object-fit: fill;
    }
  }
  .tooltip {
  height: auto;
  width: auto;
  font-size: 12px;
  line-height: 25px;
  position: fixed;
  text-align: left;
  padding: 5px 15px;
  color: #666;
  background: #041C5F;
  border: 1px solid #00E3E4;
  box-shadow: 0px 4px 12px 0px rgba(0,225,228,0.2);
  border-radius: 4px;
  pointer-events: none;
  transition: 0.5s;
  z-index: 10;
}
  .first {
    position: absolute;
    top: 8%;
    left: 8%;
    z-index: 2;
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-position: center center;
    background-size: 100%;
    background-repeat: no-repeat;
    background-position: center;
    .first-quan {
      position: absolute;
      z-index: 0;
      width: 100%;
      height: 100%;
      transform: scale(0.8);
    }
    .first-huan {
      position: absolute;
      z-index: 1;
      width: 80%;
      height: 80%;
    }
    .flex {
      position: absolute;
      display: flex;
      z-index: 2;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      width: 100%;
      overflow: hidden;
      span {
        padding: 5px;
      }
    }
  }
.numStyle{
  margin-bottom:50px;
  font-size:50px;
  margin-right: 22px;
  font-family:lcd;
  letter-spacing: -12px;
  background-image: linear-gradient(#ffffff, #22e3ff);
  -webkit-text-fill-color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  text-align: left;
  background-image: -webkit-linear-gradient(bottom, #00E1E4 0% ,#FFFFFF 100%)
}
  ::v-deep .el-input--medium .el-input__inner{
    background: #041C5F !important;
    color: #FFFFFF;
  }
  ::v-deep .el-input--medium .el-input__icon{
    color: #FFFFFF;
  }
  ::v-deep .el-pagination{
    position: absolute;
    bottom: 0;
    right: 10px;
  }
  ::v-deep .el-pagination.is-background .btn-next,
  ::v-deep .el-pagination.is-background .btn-prev {
    color: #FFFFFF;
    background: rgba(59,139,255,0.20);
    border: 1px solid #3B8BFF;
    border-radius: 4px;
  }
@keyframes shake {
  0% { transform: translate(0, 0); }
  50% { transform: translate(3px, 3px); }
  100% { transform: translate(0, 0); }
}
  .others {
    position: absolute;
    z-index: 2;
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    animation: shake 2s infinite;
    .flex {
      position: absolute;
      top: 0;
      left: 0;
      display: flex;
      z-index: 2;
      flex-direction: column;
      justify-content: center;
      height: 100%;
      width: 100%;
      overflow: hidden;
      span {
        padding: 5px;
      }
    }
  }
}
</style>

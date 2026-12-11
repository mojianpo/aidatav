<template>
   <div class="liushuixian-chart"
    :ref="ref"
 @mousemove="uimouseenter($event)">
     <el-collapse v-model="groupNames" style="width: 100%;">
       <el-collapse-item :style="modelstyle" :title="value.key[groupName]" :name="value.key[groupName]" v-for="(value,key) in datas" :key="key+value">
         <div class="group-rows" v-for="(row,index) in value.data" :key="index+row">
           <template v-if="checkshowrow(index, value.data)">
           <div class="infomessage" :style="infostyle"><span v-for="(iinfo,ii) in infodata(row)" :key="iinfo+ii">&nbsp;&nbsp;&nbsp;&nbsp;{{iinfo.name}}: &nbsp;&nbsp;&nbsp;&nbsp;{{iinfo.value}}</span></div>
           <div class="onerow">
              <span v-for="(item, dex) in names" :key="dex + item" class="row" :style="rowstyle" >
                <div class="nodegroup" v-if="dex>0&&dex%2!==0">
                  <div class="icon line" :style="linestyle(row,item)" aria-hidden="true" ></div>
                </div>
                  <div class="nodegroup" v-if="dex%2===0" >
                      <div class="icon node" @mousemove='mousemove(row,item,dex,$event)'
            @mouseleave='mouseleave()' :style="nodestyle(row,item)" aria-hidden="true" @click="interaction(key,index,item,datas,dex,$event)"></div>
                      <span class="name" @mousemove='mousemove(row,item,dex,$event)'
            @mouseleave='mouseleave()' :style="nametyle" onmouse>{{namehref(row,item)}}</span>
                  </div>
              </span>
           </div>
           </template>
         </div>
       </el-collapse-item>
     </el-collapse>
         <div class="tooltip"
         ref="tooltip"
         :style="tooltipstyle">
    </div>
   </div>
</template>

<script>
import * as d3 from 'd3'
import node0 from '@/assets/images/node-0.svg'
import node1 from '@/assets/images/node-1.svg'
import node2 from '@/assets/images/node-2.svg'
import node3 from '@/assets/images/node-3.svg'
import line0 from '@/assets/images/right-line-0.svg'
import line1 from '@/assets/images/right-line-1.svg'
import line2 from '@/assets/images/right-line-2.svg'
import line3 from '@/assets/images/right-line-3.svg'
import tooltipBg from '@/assets/images/tooltip_bg.png'
import themeFacade from '@/utils/themeFacade'
import { isMob } from '@/utils/index.js'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'liushuixianChart',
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
      ref: 'liushuixianChart',
      dataParam: {},
      datas: {},
      names: [],
      groupNames: [],
      color: '#666',
      config: {},
      tooltip: null,
      modelrows: 'first',
      x: 0,
      y: 0
    }
  },
  computed: {
    tooltipstyle () {
      let style = { opacity: 0 }
      style['border-image'] = 'url(' + tooltipBg + ') 1 fill'
      style['background-size'] = '100% 100%'
      if (this.dataParam && this.dataParam.themeId) {
        style['background-color'] = themeFacade[this.dataParam.themeId].dashboardbg
      }
      style['color'] = this.config['messagecolor']
      return style
    },
    modelstyle () {
      let style = { width: '100%' }
      if (this.config) {
        style['font-size'] = this.config['modelsize'] + 'px'
        style['color'] = this.config['modelcolor']
      }
      return style
    },
    infostyle () {
      let style = { }
      if (this.config) {
        style['font-size'] = this.config['messagesize'] + 'px'
        style['color'] = this.config['messagecolor']
      }
      return style
    },
    infodata () {
      return function (row) {
        if (this.config.stinfo && this.config.stinfo !== '') {
          let tem = []
          if (row[this.config.stinfo]) {
            try {
              tem = JSON.parse(row[this.config.stinfo])
            } catch (e) {}
          }
          return tem
        } else {
          return []
        }
      }
    },
    rowstyle () {
      let style = { width: '5%' }
      style['width'] = this.dataParam.config['rowwidth'] + '%'
      return style
    },
    linestyle () {
      return function (row, item) {
        let style = { width: '100px', height: '100px' }
        if (this.dataParam && this.dataParam.config) {
          style['width'] = this.dataParam.config['linewidth'] + 'px'
          style['height'] = this.dataParam.config['nodewidth'] + 'px'
        }
        if (isMob()) {
          style['width'] = '100%'
        }
        let temp = row[item.fieldName]
        let img = line0
        if (temp === 0 || temp === '0') {
          img = line0
        } else if (temp === 1 || temp === '1') {
          img = line1
        } else if (temp === 2 || temp === '2') {
          img = line2
        } else if (temp === 3 || temp === '3') {
          img = line3
        } else {
          img = line0
        }
        style['background-image'] = 'url(' + img + ')'
        style['background-size'] = '100% 100%'
        return style
      }
    },
    nodestyle () {
      return function (row, item) {
        let tem = row[item.fieldName]
        let style = { width: '100px', height: '100px' }
        if (this.dataParam && this.dataParam.config) {
          style['width'] = this.dataParam.config['nodewidth'] + 'px'
          style['height'] = this.dataParam.config['nodewidth'] + 'px'
        }
        if (isMob()) {
          style['width'] = '100%'
        }
        if (tem === 3 || tem === '3') {
          style['animation'] = 'opacityShine .5s'
          style['animation-iteration-count'] = 'infinite'
        } else if (tem === 1 || tem === '1') {
          style['animation'] = 'opacityShine 2s'
          style['animation-iteration-count'] = 'infinite'
        }
        let temp = row[item.fieldName]
        let img = node0
        if (temp === 0 || temp === '0') {
          img = node0
        } else if (temp === 1 || temp === '1') {
          img = node1
        } else if (temp === 2 || temp === '2') {
          img = node2
        } else if (temp === 3 || temp === '3') {
          img = node3
        } else {
          img = node0
        }
        style['background-image'] = 'url(' + img + ')'
        style['background-size'] = '100% 100%'
        return style
      }
    },
    nametyle () {
      let style = { }
      if (this.dataParam && this.dataParam.config) {
        style['font-size'] = this.dataParam.config['namesize'] + 'px'
        style['color'] = this.dataParam.config['namecolor']
      }
      return style
    }

  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.kpiElement) {
      this.$refs.kpiElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  watch: {},
  components: {
  },
  created () {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    interaction (key, dex, index, item, datas, $event) {
      let label = index.fieldName
      let value = this.datas[key].data[0][label]
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = { x: event.clientX - this.$refs[this.ref].getBoundingClientRect().left + 10, y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top }
      }
      this.rightMenu(label, value, pos, { value: value })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    checkshowrow (index, arr) {
      if (this.modelrows === 'first') {
        if (index === 0) {
          return true
        } else {
          return false
        }
      } else if (this.modelrows === 'last') {
        if (index === arr.length - 1) {
          return true
        } else {
          return false
        }
      } else if (this.modelrows === 'all') {
        return true
      } else {
        if (index === 0) {
          return true
        } else {
          return false
        }
      }
    },
    tooltipdata (row) {
      if (this.config.sttooltip && this.config.sttooltip !== '') {
        let tem = []
        if (row[this.config.sttooltip]) {
          try {
            let str = row[this.config.sttooltip]
            tem = JSON.parse(str)
          } catch (e) {
          }
        }
        return tem
      } else {
        return []
      }
    },
    namehref (row, item) {
      let aliasName = item.aliasName || ''
      if (aliasName === '') {
        aliasName = item.fieldName || ''
      }
      return aliasName
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin () {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        this.datas = this.dataParam.datas || []
        this.names = this.dataParam.names || []
        let temps = Array.from({ length: this.names.length * 2 - 1 }, () => new Array(0).fill(0))

        if (this.names.length >= 1) {
          let tem = this.names.slice(1, this.names.length)
          let index = 0
          for (let i = 1; i < temps.length + 1; i++) {
            if (i % 2 === 0) {
              temps[i - 1] = tem[(i / 2) - 1]
            } else {
              temps[i - 1] = this.names[(i - 1) - index]
              index++
            }
          }
        }
        this.names = temps
        this.config = this.dataParam.config || {}
        this.groupName = this.dataParam.groupName || ''
        this.modelrows = this.config.modelrows || 'first'
        this.groupNames = []
        for (let e of this.datas) {
          this.groupNames.push(e.key[this.groupName])
        }
        this.color = this.dataParam.color
      }
    },
    mousemove (row, item, dex, e) {
      let tem = row[item.fieldName]
      let flag = false
      if (tem === '1' || tem === 1 || tem === '3' || tem === 3) {
        flag = true
      }
      if ((tem === '2' || tem === 2)) {
        if (this.names.length - 1 > dex) {
          let temp = row[this.names[dex + 1].fieldName]
          if (temp === '0' || temp === 0) {
            flag = true
          }
        } else if (this.names.length === (dex + 1)) {
          flag = true
        }
      }
      if (flag) {
        var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
        var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY

        let arr = this.tooltipdata(row)
        if (arr.length === 0) {
          return
        }

        let html = ''
        let aliasName = item.aliasName || ''
        if (aliasName === '') {
          aliasName = item.fieldName || ''
        }
        html += '<p style=\'width: 100%;text-align: center;\'>' + aliasName + '</p>'

        arr.forEach(e => {
          html += '<span>' + e.name + ':</span>'
          html += '&nbsp;&nbsp;<span>' + e.value + '</span><br>'
        })
        this.tooltip.html(html)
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
            .style('left', currentX + 'px')
            .style('top', currentY + 25 + 'px')
            .style('opacity', 1)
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
            .style('left', currentX + 'px')
            .style('top', currentY + 'px')
            .style('opacity', 1)
        }
      }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    }
  }
}
</script>

<style lang="scss" scoped>
.liushuixian-chart {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
  flex-direction: column;
  justify-content: top;
  align-items: flex-start;
  overflow:auto;
  z-index: 1;
  .group-rows {
    display: flex;
    flex-direction: column;
    width: 100%;
    .infomessage {
      width: 100%;
      margin: 0 auto;
      text-align: center;
      padding-top: 20px;
    }
    .onerow {
      display: flex;
      flex-direction: row;
      justify-content: top;
      align-items: flex-start;
      width: 100%;
    }
    .row {
      display: inline-flex;
      flex-direction: row;
      align-items: flex-start;
      width: 5%;
      svg {
        flex-grow: 1;
      }
      .nodegroup {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
        .name{
          height: 35px;
          line-height: 35px;
          text-align: center;
        }
      }
    }
  }
}
::v-deep .el-collapse-item__header {
  color: inherit;
  border: none;
  font-size: inherit;
}
::v-deep .el-collapse-item__wrap {
  border: none;
}
::v-deep .el-collapse {
  border: none;
}
.tooltip {
  height: auto;
  width: auto;
  font-size: 12px;
  line-height: 25px;
  position: fixed;
  text-align: left;
  border-radius: 5px;
  padding: 20px 20px;
transition: 0.5s;
  pointer-events: none;
}
</style>

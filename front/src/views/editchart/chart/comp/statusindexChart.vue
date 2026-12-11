<template>
  <div class="statusindex-chart"
       style="position: relative;width: 100%;height: 100%;"
       :ref="ref">
    <p class=""
       v-if="showBackBtn"
       style="margin-right: 20px;"
       @click="goup"><i class="el-icon-arrow-left"
         style="color: #34fcff;margin-right: 10px;"></i>返回上层</p>
    <div class="chart"
         ref="chart"
         style="position: relative;width: 100%; height: calc(100% - 30px);"></div>
    <pager style="position: absolute;width: 100%;height: 50px;bottom: 0;"
           :mergedColor="mergedColor"
           :totalCount="totalCount"
           :curpage="curpage"
           :pagesize="9"
           :config="pageConfig"
           :has-next="hasNext"
           @changepage="changepage" />
  </div>
</template>

<script>
import {
  deepMerge,
  deepClone,
  numberGolbalFormat,
  formatBg,
  urlImageToBase64
} from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import red from '@/assets/images/cloudtreered.svg'
import yellow from '@/assets/images/cloudtreeyellow.svg'
import green from '@/assets/images/cloudtreegreen.svg'
import grey from '@/assets/images/cloudtreegrey.svg'
import subred from '@/assets/images/subcloudtreered.svg'
import subyellow from '@/assets/images/subcloudtreeyellow.svg'
import subgreen from '@/assets/images/subcloudtreegreen.svg'
import Pager from '@/components/Pager/index.vue'
import $ from 'jquery'
import * as echarts from 'echarts'

export default {
  name: 'statusindexChart',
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
      showBackBtn: false,
      mergedColor: '#2CDBE2',
      hasNext: false,
      totalCount: 0,
      pageConfig: null,
      curpage: 1,
      parentarr: [],
      chartRect: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      ref: 'statusindexElement',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: null
    }
  },
  computed: {},
  beforeDestroy () {
    this.dataParam = {}
  },
  watch: {},
  components: { Pager },
  created () {},
  mounted () {},
  methods: {
    goup () {
      this.showBackBtn = false
      this.getRunChart().refresh()
    },
    changepage (page) {
      this.addVGFSData('pageNum', 'pageNum', page.curpage)
      this.addVGFSData('totalCount', 'totalCount', this.totalCount)
      this.getRunChart().refresh()
    },
    renderToooltip (el, data, ix, issubsys = false) {
      var self = this
      let del = el._groups[0][0] // d3.select(el)
      del.html('') // = ''
      del.html(function (d, index) {
        return (
          '<div xmlns="http://www.w3.org/1999/xhtml" class="statusindex">' +
            self.mergedConfig.html +
            '</div>' ||
          '<foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="statusindex"></div></foreignObject>'
        )
      })

      if (self.mergedConfig) {
        let funcObj = null
        let functionJs = self.mergedConfig.functionJs || ''
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'd3',
            '$',
            'echarts',
            'numberGolbalFormat',
            'el',
            'classel',
            'self',
            'data',
            'index',
            'issubsys',
            functionJs
          )
          funcObj(
            self.parentarr,
            d3,
            $,
            echarts,
            numberGolbalFormat,
            self.$el,
            '.statusindex',
            this,
            data,
            ix,
            issubsys
          )
        } catch (ex) {
          console.error('error', functionJs, ex)
        }
      }
    },
    renderChart () {
      let self = this
      let tooltip = null
      d3.select(this.$refs['chart']).select('svg').remove()
      let svg = d3
        .select(this.$refs['chart'])
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .on('click', function (d, i) {
          if (tooltip) {
            tooltip.transition(200).style('display', 'none')
          }
        })

      this.chartRect = svg._groups[0][0].getBoundingClientRect()

      let w = this.chartRect.width
      let blocksize = (w / 10) * 1.2 || 80
      let h = this.chartRect.height

      let x = 0 // this.chartRect.x
      let y = 0 // this.chartRect.y
      let one = [x + (w / 5) * 2, y + (29 * h) / 56]
      let two = [x + (5 * w) / 8, y + h / 3]
      let three = [x + w / 8, y + h / 3]
      let four = [x + (w / 16) * 13, y + h / 2]
      let five = [x + w / 6, y + (2 * h) / 3]
      let six = [x + w / 3, y + (30 * h) / 39]
      let seven = [x + (5 * w) / 14, y + h / 6]
      let eight = [x + (2 * w) / 3, y + (18 * h) / 24]
      let nine = [x + (13 * w) / 16, y + h / 8]
      let pointarr = [one, two, three, four, five, six, seven, eight, nine]
      let len = self.parentarr.length || 0
      let nodeImage = ''
      if (self.mergedConfig.nodeImagejson) {
        nodeImage = JSON.parse(self.mergedConfig.nodeImagejson)
      }
      if (len > 0) {
        pointarr.splice(len)
        svg
          .selectAll('.point')
          .data(pointarr)
          .enter()
          .append('image')
          .attr('xlink:href', function (d, i) {
            let tem = (
              self.parentarr[i][self.mergedConfig.alarmField] || 0
            ).toString()
            let statusstr = self.mergedConfig.statusstr.split(',') || [
              4, 3, 2, 1
            ]

            if (tem === statusstr[0] || tem === statusstr[1]) {
              if (nodeImage && nodeImage.redImage) {
                let bg = formatBg(nodeImage.redImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return red
              }
            } else if (tem === statusstr[2]) {
              if (nodeImage && nodeImage.yellowImage) {
                let bg = formatBg(nodeImage.yellowImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return yellow
              }
            } else if (tem === statusstr[3]) {
              if (nodeImage && nodeImage.greenImage) {
                let bg = formatBg(nodeImage.greenImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return green
              }
            } else {
              if (nodeImage && nodeImage.greyImage) {
                let bg = formatBg(nodeImage.greyImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return grey
              }
            }
          })
          .attr('x', function (d, i) {
            return d[0]
          })
          .attr('y', function (d, i) {
            return d[1]
          })
          .attr('width', blocksize + 'px')
          .attr('height', blocksize + 'px')
          .attr('class', 'pointimage')
          .on('mouseover', function (d, i) {
            tooltip.transition(200).style('display', '')
            self.renderToooltip(d3.select(tooltip), self.parentarr, i)
            let newX = parseFloat(d3.select(this).attr('x')) + blocksize / 2
            let newY = parseFloat(d3.select(this).attr('y')) + blocksize / 2
            var tooltipWidth = d3.select('.tooltip')._groups[0][0].style.width
            var currentX = 0
            var tooltipHeight = d3.select('.tooltip')._groups[0][0].style.height
            var currentY = 0
            let chartWidth = d3.select(self.$refs['chart'])._groups[0][0]
              .clientWidth
            let chartHeight = d3.select(self.$refs['chart'])._groups[0][0]
              .clientHeight
            tooltip.attr('width', tooltipWidth).attr('height', tooltipHeight)
            if (this.mode === 'preview') {
              currentX = newX
              currentY = newY
              if (newX + parseInt(tooltipWidth) > chartWidth) {
                currentX = newX - parseInt(tooltipWidth)
              }
              if (newY + parseInt(tooltipHeight) > chartHeight) {
                currentY = newY - parseInt(tooltipHeight) - 30
              }
            } else {
              currentX = newX
              if (newX + parseInt(tooltipWidth) + 80 > chartWidth) {
                currentX = newX - parseInt(tooltipWidth) - 80
                if (currentX < 0) {
                  currentX = 0
                }
              } else {
                currentX = currentX + 30
              }
              currentY = newY
              if (newY + parseInt(tooltipHeight) + 30 > chartHeight) {
                currentY = newY - parseInt(tooltipHeight) - 30
                if (currentY < 0) {
                  currentY = 0
                }
              } else {
                currentY = currentY + 30
              }
            }
            tooltip.attr('x', currentX).attr('y', currentY)
          })
        svg.selectAll('.pointimage').on('click', function (d, i) {
          self.interactionNode(self.parentarr[i], i, d3.event)
        })
        // .on('mouseout', function () {
        //   tooltip.remove()
        // })
        svg
          .selectAll('.zuan')
          .data(pointarr)
          .enter()
          .append('image')
          .attr('xlink:href', function (d, i) {
            let tem =
              self.parentarr[i].subsystems &&
              self.parentarr[i].subsystems.length > 0
                ? 100
                : 'kong'
            if (tem < 60) {
              if (nodeImage && nodeImage.subredImage) {
                let bg = formatBg(nodeImage.subredImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return subred
              }
            } else if (tem >= 60 && tem < 80) {
              if (nodeImage && nodeImage.subyellowImage) {
                let bg = formatBg(nodeImage.subyellowImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return subyellow
              }
            } else if (tem >= 80) {
              if (nodeImage && nodeImage.subgreenImage) {
                let bg = formatBg(nodeImage.subgreenImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return subgreen
              }
            } else {
              return ''
            }
          })
          .attr('x', function (d, i) {
            return d[0] + (blocksize / 8) * 3
          })
          .attr('y', function (d, i) {
            return d[1] + (blocksize / 8) * 2
          })
          .attr('width', blocksize / 4 + 'px')
          .attr('height', blocksize / 4 + 'px')
          .on('click', function (d, i) {
            let tem =
              self.parentarr[i].subsystems &&
              self.parentarr[i].subsystems.length > 0
                ? 100
                : 'kong'
            if (tem === 100) {
              self.addVGFSData('pageNum', 'pageNum', 1)
              self.showBackBtn = true
              self.addVGFSData(
                'bizSystemName',
                'bizSystemName',
                self.parentarr[i].bizSystemName || ''
              )
              self.interaction(self.parentarr[i], i, d3.event)
            } else {
            }
          })
          .on('mouseover', function (d, i) {
            tooltip.transition(200).style('display', '')
            if (
              self.parentarr[i].subsystems &&
              self.parentarr[i].subsystems.length > 0
            ) {
              // self.renderToooltip(d3.select(tooltip), self.parentarr[i].subsystems, 0, true)
              self.renderToooltip(d3.select(tooltip), self.parentarr, i)
            } else {
            }
            let newX = parseFloat(d3.select(this).attr('x')) + blocksize / 2
            let newY = parseFloat(d3.select(this).attr('y')) + blocksize / 2
            var tooltipWidth = d3.select('.tooltip')._groups[0][0].style.width
            var currentX = 0
            var tooltipHeight = d3.select('.tooltip')._groups[0][0].style.height
            var currentY = 0
            let chartWidth = d3.select(self.$refs['chart'])._groups[0][0]
              .clientWidth
            let chartHeight = d3.select(self.$refs['chart'])._groups[0][0]
              .clientHeight
            tooltip.attr('width', tooltipWidth).attr('height', tooltipHeight)
            if (this.mode === 'preview') {
              currentX = newX
              currentY = newY
              if (newX + parseInt(tooltipWidth) > chartWidth) {
                currentX = newX - parseInt(tooltipWidth)
              }
              if (newY + parseInt(tooltipHeight) > chartHeight) {
                currentY = newY - parseInt(tooltipHeight) - 30
              }
            } else {
              currentX = newX
              if (newX + parseInt(tooltipWidth) + 80 > chartWidth) {
                currentX = newX - parseInt(tooltipWidth) - 80
                if (currentX < 0) {
                  currentX = 0
                }
              } else {
                currentX = currentX + 30
              }
              currentY = newY
              if (newY + parseInt(tooltipHeight) + 30 > chartHeight) {
                currentY = newY - parseInt(tooltipHeight) - 30
                if (currentY < 0) {
                  currentY = 0
                }
              } else {
                currentY = currentY + 30
              }
            }
            tooltip.attr('x', currentX).attr('y', currentY)
          })

        let foreignObject = svg
          .selectAll('.name')
          .data(pointarr)
          .enter()
          .append('foreignObject')
          .attr('x', function (d, i) {
            return d[0]
          })
          .attr('y', function (d, i) {
            return d[1] + blocksize * 0.7
          })
          .attr('width', function (d, i) {
            return blocksize
          })
          .attr('height', function (d, i) {
            return blocksize / 2
          })

        foreignObject
          .append('xhtml')
          .append('div')
          .attr('xmlns', 'http://www.w3.org/1999/xhtml')
          .attr(
            'style',
            `width: 100%;height: 100%;line-height: 25px;color: ${self.mergedConfig.labelcolor};position: absolute;top: ${self.mergedConfig.top}px;text-align: center;font-size: ${self.mergedConfig.labelfontSize}px;`
          )
          .append('p')
          .attr('title', function (d, i) {
            return self.parentarr[i][self.mergedConfig.labelField]
          })
          .attr(
            'style',
            'white-space: nowrap;overflow: hidden;text-overflow: ellipsis;cursor: pointer;'
          )
          .html(function (d, i) {
            return self.parentarr[i][self.mergedConfig.labelField]
          })
        tooltip = svg
          .append('foreignObject')
          .style('display', 'none')
          .style('font-family', 'sans-serif')
          .style('font-size', '13px')
          .on('mouseover', function () {
            d3.select(this).transition(200).style('display', '')
          })
          .on('mouseout', function () {
            d3.select(this).transition(200).style('display', 'none')
          })
      }
    },
    interactionNode (item, i, event) {
      let label = 'node'
      let value = this.parentarr[i][this.mergedConfig.labelField]
      let data = { label, value, item }
      let pos = {}
      this.rightMenu(label, value, pos, data)
    },
    interaction (item, i, event) {
      let label = 'systemName'
      let value = this.parentarr[i][this.mergedConfig.labelField]
      let data = { label, value, item }
      let pos = {}
      this.rightMenu(label, value, pos, data)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },

    onResize () {
      this.resetImage = false
      this.loadChart(this.dataParam)
    },
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      if (this.dataParam.themeId === 'white') {
        this.mergedColor = 'rgba(36,81,93,0)'
        this.pageConfig = {
          bordercolor: '#D7E2E5',
          activebgcolor: '#fff',
          activeColor: '#19BBFF',
          bgcolor: '#fff',
          textColor: '#24515D',
          fontSize: '12'
        }
      }
      this.parentarr = this.dataParam.parentarr || []
      // this.hasNext = this.dataParam.hasNext || false
      this.totalCount = this.dataParam.totalCount || 0
      this.addVGFSData('totalCount', 'totalCount', -1)
      if (this.mergedConfig.tooltipStylejson) {
        let config = JSON.parse(this.mergedConfig.tooltipStylejson)
        this.pageConfig = config.pageStyle || null
      }
      if (this.parentarr) {
        this.renderChart()
      }
    },
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      let tem = this.getVGFSData('pageNum', 'pageNum')
      let bizname = this.getVGFSData('bizSystemName', 'bizSystemName')
      let showreturn = this.getVGFSData('showreturn', 'showreturn')
      if (showreturn) {
        this.showBackBtn = false
        this.addVGFSData('showreturn', 'showreturn', false)
      }
      if (!tem) {
        this.curpage = 1
      } else {
        this.curpage = parseInt(tem)
      }
      if (bizname) {
        this.addVGFSData('bizSystemName', 'bizSystemName', '')
      }
      this.calcData()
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
.statusindex-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 10;
}
::v-deep .active {
  color: #34fcff;
}
.pointimage {
  cursor: pointer;
}
</style>

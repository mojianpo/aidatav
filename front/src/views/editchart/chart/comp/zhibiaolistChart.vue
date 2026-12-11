<template>
  <div class="root"
       :ref="ref"
       :style="rStyle"
       @scroll="upp">
    <div class="zhibiaolist"
         ref="datashuxingtuRoot"
         :style="rootStyle">
      <div class="rows"
           v-for="(item,index) in sliceData"
           :key="index"
           :style="rowStyle(item,index)"
           @click="interaction(item,$event)">
        <div class="row"
             :style="innerrowStyle(item)">
          <div class="left"
               :style="leftStyle">
            <div class="noleft"
                 v-if="dataParam && dataParam.config && dataParam.config.showNo">
              <div class="rank"
                   :style="tiaostyle(item)">{{xuhaotitle}}{{ index + 1 }}</div>
            </div>
            <div class="title"
                 :title="getTitle(item)"
                 :style="titleStyle">{{getTitle(item)}}</div>
          </div>
          <div class="right"
               :style="rightStyle">
            <div class="value"
                 v-for="(subitem,subix) in values"
                 :key="subitem + subix"
                 :style="valueStyle(item,subitem,subix)"
                 :title="getValue(item,subitem,subix)"
                 v-if="showValue(item,subitem,subix)"
                 @click.stop="childinteraction(item,subitem,$event)">
              <span class="status"
                    :title="subitem"
                    v-if="dataParam && dataParam.config && dataParam.config.statusQuanEnable">
                <div class="bigquan"
                     :style="quanStyle(subitem,item,subix)"></div>
                <div class="smallquan"
                     :title="subitem"
                     :style="quanStyle(subitem,item,subix)"></div>
              </span>
              <span class="valuestr"
                    :title="getValue(item,subitem,subix)">{{getValue(item,subitem,subix)}}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    numberGolbalFormat,
    formatBg,
    urlImageToBase64
  } from '@/utils/index.js'
  import autoResize from '@/mixin/autoResize'
  import EnoAutoScroll from '@/components/AutoScroll/index.vue'
  import $ from 'jquery'

  export default {
    name: 'zhibiaolistChart',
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
        autoScroll: false,
        dataParam: {},
        datas: [],
        values: [],
        ref: 'zhibiaolistElement',
        $sc: null,
        rowHeight: 40,
        offset: 0,
        offsetIndex: 0,
        sliceData: [],
        offsetW: '',
        offsetH: '',
        boxHeight: '',
        seI: null
      }
    },
    computed: {
      rStyle () {
        let style = {}
        if (this.dataParam && this.dataParam.json && this.dataParam.config) {
          let spaceCenterY = this.dataParam.config.spaceCenterY
          if (
            this.dataParam &&
            this.dataParam.config &&
            this.dataParam.config.spaceCenterY
          ) {
            if (this.dataParam.json.title && this.dataParam.json.title !== '') {
              style['top'] = this.dataParam.json.titleTop + spaceCenterY + 'px'
            } else {
              style['top'] = spaceCenterY + 'px'
            }
          }
        }
        return style
      },
      rootStyle () {
        let style = {}
        if (
          this.dataParam &&
          this.dataParam.config &&
          this.dataParam.config.emitKey
        ) {
          style['cursor'] = 'pointer'
        }
        if (
          this.dataParam &&
          this.dataParam.config &&
          this.dataParam.config.autoScroll
        ) {
          style['overflow'] = 'hidden'
          style['height'] = '100%'
        } else {
          style['height'] = '100%'
          style['overflow-y'] = 'auto'
        }

        style['height'] = this.boxHeight + 37 + 'px'
        return style
      },
      quanStyle () {
        return function (item, subitem, index) {
          let style = {}
          if (
            this.dataParam &&
            this.dataParam.config &&
            this.dataParam.config.statusQuanEnable
          ) {
            let config = this.dataParam.config
            let js = config.statusQuanColorJs || ''
            if (js.indexOf('return ') === -1) {
              js = 'return ' + js
            }
            let name = this.getTitle(item)
            let func = null
            try {
              // eslint-disable-next-line no-new-func
              func = new Function('name', 'value', 'index', 'item', js)
              let v = func(name, subitem, index, item)
              if (v) {
                if (
                  v.indexOf('/') === 0 ||
                  v.indexOf('http:') === 0 ||
                  v.indexOf('data:') === 0
                ) {
                  try {
                    let bg = formatBg(v)
                    if (bg.startsWith('linear')) {
                      style['background-image'] = bg
                    } else {
                      if (bg.indexOf('http:') === 0) {
                        bg = urlImageToBase64(bg)
                      }
                      style['border-image'] = 'url(' + bg + ') 1 fill'
                    }
                  } catch (e) {}
                } else {
                  style['background-color'] = v
                }
              }
            } catch (e) {
              console.log(e)
            }
          }
          return style
        }
      },
      rowStyle () {
        return function (item, index) {
          let style = {}
          if (this.dataParam && this.dataParam.config) {
            let h = this.dataParam.config.rowheight || 40
            style['height'] = h + 'px'
            style['line-height'] = h + 'px'
            style['padding-bottom'] =
              this.dataParam.config.rowPaddingBottom + 'px'
            style['top'] =
              Math.floor(index + this.offsetIndex) * h +
              this.dataParam.json.titleTop +
              'px'
          }
          return style
        }
      },
      innerrowStyle () {
        return function (item) {
          let style = {}
          if (
            this.dataParam &&
            this.dataParam.config &&
            this.dataParam.config.rowbgimage
          ) {
            try {
              let bg = formatBg(this.dataParam.config.rowbgimage)
              if (bg.startsWith('linear')) {
                style['background-image'] = bg
              } else {
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                style['border-image'] = 'url(' + bg + ') 1 fill'
              }
            } catch (e) {
              console.warn(e)
            }
          }
          return style
        }
      },
      leftStyle () {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let leftWidth = this.dataParam.config.leftWidth
          style['width'] = leftWidth + '%'
          let labelPadding = this.dataParam.config.labelPadding
          if (labelPadding) {
            style['padding'] = labelPadding
          }
        }
        return style
      },
      xuhaotitle () {
        if (this.dataParam && this.dataParam.config) {
          return this.dataParam.config.xuhaotitle || ''
        }
        return 'No.'
      },
      tiaostyle () {
        return function (item) {
          let style = { }
          if (this.dataParam && this.dataParam.config) {
            if (this.dataParam && this.dataParam.config.xuhaostyle) {
              try {
                style = JSON.parse(this.dataParam && this.dataParam.config.xuhaostyle) || {}
              } catch (e) {}
            }

            let color = this.dataParam.config.xuhaoColor || '#409fff'
            style['color'] = color
          }
          style['padding-right'] = '10px'
          return style
        }
      },
      rightStyle () {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let leftWidth = 100 - this.dataParam.config.leftWidth
          style['width'] = leftWidth + '%'
          let valuePadding = this.dataParam.config.valuePadding
          if (valuePadding) {
            style['padding'] = valuePadding
          }
          style['color'] = this.dataParam.config.valuecolor
          style['font-size'] = this.dataParam.config.valuefontSize + 'px'
          if (!this.dataParam.config.showStatusQuanEnable) {
            style['padding'] = valuePadding
          }
          style['justify-content'] = 'flex-end'
        }
        return style
      },
      titleStyle () {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          style['color'] = this.dataParam.config.labelcolor
          style['font-size'] = this.dataParam.config.labelfontSize + 'px'
        }
        return style
      },
      valueStyle () {
        return function (item, subitem, index) {
          let style = {}
          let v = 100
          if (this.values && this.values.length > 0) {
            v = 100 / this.values.length
          }
          style['width'] = v + '%'
          if (this.dataParam && this.dataParam.config) {
            style['justify-content'] = this.dataParam.config.valuehdirect
          }

          return style
        }
      }
    },
    beforeDestroy () {
      this.dataParam = {}
      if (this.$refs.zhibiaolistElement) {
        this.$refs.zhibiaolistElement.innerHTML = ''
      }
      if (this.seI) {
        window.clearInterval(this.seI)
        this.seI = null
      }
      window.removeEventListener('resize', this.resizeWin, false)
      this.$refs[this.ref].removeEventListener(
        'mouseover',
        this.mouseoverEventFun,
        false
      )
      this.$refs[this.ref].removeEventListener(
        'mouseleave',
        this.mouseleaveEventFun,
        false
      )
    },
    watch: {
      autoScroll: function (o, n) {
        if (this.autoScroll) {
          this.$nextTick(() => {
            this.autoScrollY()
            this.$refs[this.ref].removeEventListener(
              'mouseover',
              this.mouseoverEventFun,
              false
            )
            this.$refs[this.ref].removeEventListener(
              'mouseleave',
              this.mouseleaveEventFun,
              false
            )
            this.$refs[this.ref].addEventListener(
              'mouseover',
              this.mouseoverEventFun,
              false
            )
            this.$refs[this.ref].addEventListener(
              'mouseleave',
              this.mouseleaveEventFun,
              false
            )
          })
        } else {
          if (this.seI) {
            window.clearInterval(this.seI)
            this.seI = null
          }
        }
      }
    },
    components: { EnoAutoScroll },
    created () {
      window.addEventListener('resize', this.resizeWin, false)
    },
    mounted () {},
    methods: {
      interaction (item, event) {
        let label = this.dataParam.config.dimField
        let value = item[this.dataParam.config.dimField] || ''
        item.event = event
        let pos = { x: 0, y: 0 }
        if (event) {
          pos = {
            x:
              event.clientX -
              this.$refs[this.ref].getBoundingClientRect().left +
              10,
            y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
          }
        }
        this.rightMenu(label, value, pos, item)
      },
      childinteraction (item, subitem, event) {
        let label = subitem
        let value = item[this.dataParam.config.dimField] || ''
        item.event = event
        let pos = { x: 0, y: 0 }
        if (event) {
          pos = {
            x:
              event.clientX -
              this.$refs[this.ref].getBoundingClientRect().left +
              10,
            y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
          }
        }
        this.rightMenu(label, value, pos, item)
      },
      beforerightMenu (item) {
        if (this.dataParam) {
          if (this.dataParam.beforerightMenu) {
            this.dataParam.beforerightMenu(this.$refs.commonElement, item)
          }
        }
      },
      rightMenu (label, value, pos, data) {
        this.$emit('rightmenuevent', { label, value, pos, data })
      },
      getTitle (item) {
        let title = item[this.dataParam.config.dimField] || ''
        return title
      },
      getValue (item, subitem, ix) {
        let v = this.formatNum(item[subitem])
        if (
          this.dataParam &&
          this.dataParam.config &&
          this.dataParam.config.unit
        ) {
          let u = this.dataParam.config.unit.split(',')
          if (u && u.length > ix) {
            v = v + u[ix]
          }
        }
        return v
      },
      showValue (item, subitem, ix) {
        let v = true
        if (this.dataParam && this.dataParam.config) {
          if (!this.dataParam.config.showStatusQuanEnable) {
            if (item[subitem] || item[subitem] === 0) {
              v = true
            } else {
              v = false
            }
          }
        }
        return v
      },
      formatNum (v) {
        if (this.dataParam && this.dataParam.config) {
          return numberGolbalFormat(this.dataParam.config.formatterNum, v,null,this.dataParam.config.lang)
        }
        return v
      },
      disposeDom () {
        if (this.dataParam && this.dataParam.disposeDom) {
          this.dataParam.disposeDom()
        }
      },
      resizeWin () {
        if (this.dataParam && this.dataParam.init) {
          this.dataParam.init()
          this.calcData()
        }
      },
      loadChart (dataParam) {
        let self = this
        this.dataParam = dataParam
        let autoScroll = false
        if (dataParam) {
          this.datas = dataParam.data || []
          if (dataParam.config) {
            this.values = dataParam.config.scaleField || []
            autoScroll = dataParam.config.autoScroll
          } else {
            this.values = []
          }
        } else {
          this.datas = []
          this.values = []
        }
        setTimeout(() => {
          let dom = self.$refs[this.ref]
          if (dom) {
            let h = $(dom).innerHeight()
            let rh = 0
            if (dataParam.config) {
              rh = self.datas.length * dataParam.config.rowheight - 5
            }
            if (rh <= h) {
              autoScroll = false
            }
          }
          self.autoScroll = autoScroll
        }, 100)
        this.calcData()
      },
      mouseoverEventFun () {
        if (this.seI) {
          window.clearInterval(this.seI)
          this.seI = null
        }
      },
      mouseleaveEventFun () {
        if (this.autoScroll) {
          this.autoScrollY()
        }
      },
      autoScrollY () {
        if (this.seI) {
          window.clearInterval(this.seI)
          this.seI = null
        }
        let refContainer = this.$refs[this.ref] || null
        let self = this
        this.seI = setInterval(() => {
          if (refContainer) {
            if (
              refContainer &&
              refContainer.scrollHeight -
              (refContainer.scrollTop + refContainer.offsetHeight) <
              1
            ) {
              setTimeout(() => {
                refContainer.scrollTop = 0
                self.autoScrollY()
              }, 500)
            }
            refContainer.scrollTop += 1
          }
        }, 40)
      },
      updateStyle (themeId) {
        this.dataParam['themeId'] = themeId
        this.disposeDom()
        this.loadChart(this.dataParam)
      },
      upp () {
        if (this.$refs[this.ref]) {
          this.offset = this.$refs[this.ref].scrollTop || 0
          this.calcData()
        }
      },
      calcData () {
        /*eslint-disable*/
        let data = this.datas || []
        if (this.dataParam.config) {
          this.rowHeight = this.dataParam.config.rowheight || 40
          this.offsetW = this.$refs[this.ref].offsetWidth
          this.offsetH = this.$refs[this.ref].clientHeight
          let count = Math.ceil(this.offsetH / this.rowHeight)
          let index = Math.floor(this.offset / this.rowHeight)
          this.offsetIndex = index
          this.boxHeight = data.length * this.rowHeight
          this.sliceData = data.slice(index, count * 2 + index)
        }
      }
    }
  }
</script>

<style lang="scss" scoped>
  ::v-deep .chart_content {
    padding-bottom: 50px;
  }
  .root::-webkit-scrollbar {
    display: none;
  }
  .root {
    width: 100%;
    height: 100%;
    z-index: 1;
    // margin-top: 37px;
    overflow-y: auto;
    overflow-x: hidden;
    position: relative;
  }
  .zhibiaolist {
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    .rows {
      width: 100%;
      position: absolute;
      padding: 0 16px;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      .row {
        width: 100%;
        border: 1px solid transparent;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: flex-start;
        align-items: center;
        height: 100%;
        position: relative;
        padding-left: 10px;
        .noleft{
          //height: 50%;
          //position: absolute;
          //left: 4px;
          .rank{
            height: 100%;
            display: flex;
            align-items: center;
          }
        }
        .title {
          text-align: left;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .left {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex-wrap: nowrap;
        }
        .right {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          height: 100%;
          .value {
            overflow: hidden;
            text-overflow: ellipsis;
            height: 100%;
            text-align: left;
            display: flex;
            flex-direction: row;
            align-items: center;
            .status {
              margin-right: 5px;
              position: relative;
              width: 18px;
              height: 18px;
              display: inline-flex;
              flex-direction: column;
              flex-wrap: nowrap;
              justify-content: center;
              align-items: center;
              vertical-align: middle;
              .bigquan {
                border-radius: 50%;
                position: absolute;
                width: 100%;
                height: 100%;
                opacity: 0.3;
              }
              .smallquan {
                border-radius: 50%;
                position: absolute;
                width: 100%;
                height: 100%;
                transform: scale(0.5);
              }
            }
          }
          .valuestr {
            display: inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
  }
</style>

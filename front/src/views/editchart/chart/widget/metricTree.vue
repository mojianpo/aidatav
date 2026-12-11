<template>
  <div style="overflow:auto;height: 100%;"
       class="tree">
    <div v-for="item in  metricdatas"
         :key="item.id+new Date()">
      <div class="ranking-info"
           :style="rankingstyle">
        <div class="info-name"
             :title="item[mergedConfig.name]"
             @click="sendData(item)"
             :style="labelStyle(item)">
          <span v-html="getName(item)"></span>
          <span v-if="mergedConfig.formatterStr"
                v-html="item.srcitem[mergedConfig.formatterStr]"></span>
        </div>
        <div style="display:flex;flex-direction:row;justify-content: space-between;align-items:center;width: 50%;">
          <div class="inside"
               v-if="item.lev==1">
            <div class="inside-column"
                 :style="tiaobgstyle(item)"></div>
            <div class="inside-column"
                 :style="tiaostyle"></div>
          </div>
          <div class="inside"
               v-else>

          </div>
          <div class="ranking-value"
               :style="percentStyle(item)"
               v-html="getPercent(item)"
               v-if="item.lev==1">
          </div>
          <div class="ranking-value"
               :style="percentStyle(item)"
               v-else-if="show5xing">
            <star :size="xingSize"
                  :color="xingColor"
                  :LENGTH = 5
                  :activeColor="xingActiveColor"
                  :score="xingValue(item)"></star>
          </div>
          <div class="ranking-value"
               :style="percentStyle(item)"
               v-html="getPercent(item)"
               v-else>
          </div>

        </div>
      </div>
      <metric-tree v-if="item.children.length>0 &&item.lev<2"
                   :metricdatas="item.children"
                   @sendData="sendData"
                   style="padding-left:20px"
                   :mergedConfig="mergedConfig"></metric-tree>
    </div>
  </div>
</template>

<script>
import { numberGolbalFormat } from '@/utils/index.js'
import star from '@/components/Star/index.vue'

export default {
  name: 'metricTree',
  mixins: [],
  props: {
    metricdatas: {
      type: Array,
      default: function () {
        return []
      }
    },
    mergedConfig: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },

  data () {
    return {
      treeData: []
    }
  },
  watch: {},
  computed: {
    xingValue () {
      return function (item) {
        let value = 0
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function(
            'value',
            'sum',
            'item',
            'context',
            this.mergedConfig.xingValueJs
          )
          value = func(item.value, item.sum, item, this)
        } catch (e) {}
        return value || 0
      }
    },
    xingColor () {
      if (this.mergedConfig) {
        return this.mergedConfig.secondrightfontColor || '#666'
      } else {
        return '#666'
      }
    },
    xingActiveColor () {
      if (this.mergedConfig) {
        return this.mergedConfig.xingActiveColor || '#4B6EEF'
      } else {
        return '#4B6EEF'
      }
    },
    xingSize () {
      if (this.mergedConfig) {
        return this.mergedConfig.secondrightfontsize || 12
      } else {
        return 12
      }
    },
    show5xing () {
      if (this.mergedConfig) {
        return this.mergedConfig.show5xing
      } else {
        return false
      }
    },
    labelStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          if (item.lev === 1) {
            style['font-size'] = this.mergedConfig.firstfontSize + 'px'
            style['color'] = this.mergedConfig.firstlabelColor
            style['font-weight'] = 500
          } else {
            style['font-size'] = this.mergedConfig.secondfontSize + 'px'
            style['color'] = this.mergedConfig.secondlabelColor
            style['font-weight'] = 400
          }
        }
        if (item.detailUrl && item.detailUrl.length > 0) {
          style['text-decoration'] = 'underline'
          style['cursor'] = 'pointer'
        }
        return style
      }
    },
    rankingstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.rowheight + 'px'
      }
      return style
    },
    rowstyle () {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.rowheight + 'px'
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        style['color'] = this.mergedConfig.labelColor
      }

      return style
    },
    tiaostyle () {
      let style = {}
      if (this.mergedConfig) {
        let color = this.mergedConfig.tiaobgcolor || '#409fff'
        style['background-color'] = color
        style['height'] = this.mergedConfig.ceilheight + 'px'
      }
      style['z-index'] = 0
      style['width'] = '100%'
      return style
    },
    tiaobgstyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = this.mergedConfig.tiaocolor || '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
          let shineAble = item._shineAble
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
          let percent = item.percent
          if (percent > 100) {
            percent = 100
          }
          style['background-color'] = color
          style['z-index'] = 1
          style['width'] = percent + '%'
          style['height'] = this.mergedConfig.ceilheight + 'px'
        }
        return style
      }
    },
    percentStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          if (item.lev === 1) {
            style['font-size'] = this.mergedConfig.firstrightfontsize + 'px'
            style['color'] = this.mergedConfig.firstrightfontColor
            style['font-weight'] = 500
          } else {
            style['font-size'] = this.mergedConfig.secondrightfontsize + 'px'
            style['color'] = this.mergedConfig.secondrightfontColor
            style['font-weight'] = 400
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {},
  components: {
    star
  },
  created () {},
  mounted () {},
  methods: {
    sendData (item) {
      this.$emit('sendData', item)
    },
    getName (item) {
      let res = ''
      res = item['label']
      return res
    },
    getPercent (item) {
      let res = ''
      let subData = ''
      // let color = this.mergedConfig.rightfontColor || '#409fff'
      if (
        this.mergedConfig.rightsubdata &&
        item.srcitem[this.mergedConfig.rightsubdata]
      ) {
        subData = item.srcitem[this.mergedConfig.rightsubdata]
      }
      res =
        '<span style="line-height: 100%;' +
        ';padding:0 20px;">' +
        this.formatNum(item['value']) +
        '/' +
        this.formatNum(item['sum']) +
        subData +
        '</span>'

      return res
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    }
  }
}
</script>

<style lang="scss" scoped>
.ranking-info {
  display: flex;
  width: 100%;
  justify-content: flex-start;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  .info-name {
    width: 50%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: left;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    padding-top: 5px;
  }
}
.inside {
  position: relative;
  width: calc(100% - 120px);
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.ranking-value {
  width: 148px;
  text-align: right;
  overflow: hidden;
}
.inside-column {
  position: absolute;
  width: 100%;
  overflow: hidden;
}

.shine {
  width: 100%;
  height: 100%;
}
</style>

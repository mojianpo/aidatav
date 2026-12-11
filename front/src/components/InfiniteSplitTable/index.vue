<template>
  <table class="infinite-split-table"
         cellpadding="0"
         cellspacing="0"
         :style="tableStyle">
    <template>
      <tr v-for="(line, index) in for_data"
          :key="index"
          style="width: 100%;"
          :style="{height:typeof line[0].height!='undefined'?line[0].height:'auto'}">
        <td v-for="(item,index) in line"
            :key="index"
            :style="tdStyle(item)">
          <div v-if="item.type!='row'&&item.type!='column'"
               class="text"
               :style="textStyle">
            <span v-if="item.type=='label'"
                  :title="item.data"
                  class="textcontent">
              {{ item.data}}
            </span>
            <span v-if="item.type=='image'">
              <img :src="item.data" />
            </span>
            <span v-if="item.type=='diagonal'"
                  style="display: block;width:100%;height: 100%;">
              <div class="cell-divided">
                <template v-for="(it,pos) in item.data.split(',')">
                  <div v-if="pos>0"
                       style="width: calc( 100% + 10000px );"
                       :style="splitStyle(pos)"
                       :key="pos+'line'"></div>
                  <div :key="pos+'name'">
                    <span v-for="(it0,inx) in it"
                          :key="inx">{{ it0 }}</span>
                  </div>

                </template>
              </div>
            </span>
          </div>
          <infinite-split-table v-else
                                :tree_data="item"
                                :mergedConfig="mergedConfig"
                                :deep="deep+1"> </infinite-split-table>
        </td>
      </tr>
    </template>
  </table>
</template>

<script>
export default {
  name: 'InfiniteSplitTable',
  props: ['tree_data', 'mergedConfig', 'deep'],
  watch: {
    mergedConfig: {
      handler (val, oldVal) {
        if (this.mergedConfig) {
          this.borderColor = this.mergedConfig.borderColor
          this.$forceUpdate()
        }
      },
      deep: true,
      immediate: true
    }
  },
  data () {
    return {
      borderColor: '#000'
    }
  },
  computed: {
    splitStyle () {
      return function (pos) {
        let style = {}
        if (pos > 0) {
          style['border-bottom'] = '1px solid ' + this.borderColor
        }
        return style
      }
    },
    textStyle () {
      let style = {}
      style['border-right'] = '1px solid ' + this.borderColor
      style['border-bottom'] = '1px solid ' + this.borderColor
      return style
    },
    tableStyle () {
      let style = {}
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        style['color'] = this.mergedConfig.fontColor
        if (this.deep === 0) {
          style['border-left'] = '1px solid ' + this.mergedConfig.borderColor
          style['border-top'] = '1px solid ' + this.mergedConfig.borderColor
        }
      }
      return style
    },
    tdStyle () {
      return function (item) {
        let style = item.style || {}
        return style
      }
    },
    for_data () {
      let result = []
      if (this.tree_data) {
        let type = this.tree_data.type
        let data = this.tree_data.data
        if (type === 'row') {
          result.push(data)
        } else if (type === 'column') {
          for (let i = 0; i < data.length; i++) {
            result.push([data[i]])
          }
        }
      }
      return result
    }
  },
  methods: {}
}
</script>

<style scoped>
.infinite-split-table {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  table-layout: fixed;
}
.infinite-split-table,
tr,
td,
div,
span,
img {
  vertical-align: middle;
}

.text {
  /* padding: 5px; */
  box-sizing: border-box;
  height: 100%;
  word-wrap: break-word;
  word-break: break-all;
}
.textcontent {
  display: inline-flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cell-divided {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.cell-divided > div {
  position: absolute;
  left: 0;
  top: 0;
  height: 1em;
  line-height: 1em;
  margin-top: -0.5em;
  padding: 0 40px 0 0;
  width: 100%;
  text-align: right;
  white-space: nowrap;
  -webkit-transform-origin: 0 bottom;
  transform-origin: 0 bottom;
}
.cell-divided > div > span {
  display: inline-block;
}
.cell-divided > div:nth-child(1) {
  -webkit-transform: rotate(13deg);
  transform: rotate(13deg);
  left: -2px;
  top: -1px;
}
.cell-divided > div:nth-child(1) > span {
  -webkit-transform: rotate(-13deg);
  transform: rotate(-13deg);
}
.cell-divided > div:nth-child(2) {
  -webkit-transform: rotate(30deg);
  transform: rotate(30deg);
  height: 0;
  line-height: 0;
  margin-top: -1px;
}
.cell-divided > div:nth-child(3) {
  -webkit-transform: rotate(38deg);
  transform: rotate(38deg);
  left: -4px;
}
.cell-divided > div:nth-child(3) > span {
  -webkit-transform: rotate(-38deg);
  transform: rotate(-38deg);
}
.cell-divided > div:nth-child(4) {
  -webkit-transform: rotate(60deg);
  transform: rotate(60deg);
  height: 0;
  line-height: 0;
  margin-top: -1px;
}
.cell-divided > div:nth-child(5) {
  -webkit-transform: rotate(75deg);
  transform: rotate(75deg);
  left: -12px;
  top: -30px;
}
.cell-divided > div:nth-child(5) > span {
  -webkit-transform: rotate(-75deg);
  transform: rotate(-75deg);
}
</style>

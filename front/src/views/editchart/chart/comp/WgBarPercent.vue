<template>
  <div class="wg-progress"
       :theme="mergedConfig && mergedConfig.compTheme"
       :style="chartstyle">
    <div class="group">
      <div class="header">
        <span class="h-title">{{ dataInfo.title }}</span>
        <span class="h-sub-title">{{ dataInfo.formatterStr }}</span>
      </div>
      <div v-for="(item, index) in dataList"
           :key="index"
           style="margin-bottom:16px;">
        <el-row>
          <el-col :span="8">
            {{matchLabel(index)}}
          </el-col>
          <el-col :span="8"
                  style="cursor:pointer;"
                  @click.native.stop="postMsg('type',index)">
            {{dataInfo.subtitle}} : {{item.num}}
          </el-col>
          <el-col :span="8">
            <span style="
                font-size: 14px;
                color: #595959;
                letter-spacing: 0;
                font-weight: 400;">
              环比</span>
            <span class="p-num"
                  :style="getPercentColor(item)">{{getPercent(item)}}</span>
          </el-col>
        </el-row>
        <div class="bar"
             :style="`background:${matchColor(index)};width:${matchWidth(item)}`">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as _ from 'lodash'
// import $ from 'jquery'
export default {
  name: 'WgBarPercent',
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
      ref: 'WgBarPercent',
      dataParam: {},
      dataInfo: {
        title: '',
        formatterStr: ''
        // subtitle: '业务系统数量',
        // upIsGood: false,
        // titleField: '健康度小于80,健康度80-90,健康度大于90',
        // bgColor: '#F25750,#FFB436,#00CBAB'
      },
      // 趋势数据
      dataList: [
        {
          num: 0,
          upIsGood: false,
          percent: 20
        },
        {
          num: 4,
          upIsGood: false,
          percent: -20
        },
        {
          num: 180,
          upIsGood: true,
          percent: 20
        }
      ],
      defaultConfig: {},
      mergedConfig: null,
      colors: ['#3ABF81', '#F25750']
    }
  },
  computed: {
    chartstyle () {
      let style = {}
      style['position'] = 'relative'
      style['width'] = '100%'
      style['height'] = '100%'
      return style
    }
  },
  beforeDestroy () {
    this.dataParam = {}
  },
  created () {},
  mounted () {},
  methods: {
    matchColor (index) {
      if (!this.dataInfo.bgColor) return
      return this.dataInfo.bgColor.split(',')[index]
    },
    matchLabel (index) {
      if (!this.dataInfo.titleField) return
      return this.dataInfo.titleField.split(',')[index]
    },
    matchWidth (item) {
      let max = this.dataList[0].num
      this.dataList.forEach(e => {
        max = e.num > max ? e.num : max
      })
      if (max) {
        if (item.num) {
          return _.round((item.num / max) * 100, 2) + '%'
        } else {
          return '0%'
        }
      } else {
        return '100%'
      }
    },
    getPercent (dataInfo) {
      let hb = dataInfo.hb || 0
      let num = dataInfo.num || 0
      let pre = num - hb || 0
      if (hb && pre) {
        dataInfo.percent = Math.round((hb / pre) * 10000) / 100
      } else {
        if (!pre) {
          return ' - '
        } else {
          dataInfo.percent = 0
        }
      }
      return (
        (dataInfo.percent <= 0 ? dataInfo.percent : `+${dataInfo.percent}`) +
        '%'
      )
    },
    getPercentColor (item) {
      if (!item.hasOwnProperty('upIsGood')) {
        item.upIsGood = this.dataInfo.upIsGood
      }
      let color = '#595959'
      if (item.percent > 0) {
        color = item.upIsGood ? this.colors[0] : this.colors[1]
      }
      if (item.percent < 0) {
        color = item.upIsGood ? this.colors[1] : this.colors[0]
      }
      return `color:${color}`
    },
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {}
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    postMsg (key, data = null) {
      this.$emit('rightmenuevent', { label: key, value: key, pos: {}, data })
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
      this.title = this.mergedConfig.title
    },
    loadChart (dataParam) {
      this.dataParam = dataParam || {}
      if (!this.dataParam.json) return
      let funcObj, formatData
      if (dataParam.config && dataParam.config.functionJs) {
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'self',
            dataParam.config.functionJs
          )
          formatData = funcObj(dataParam, this)
          if (formatData) {
            // 返回数据
          }
        } catch (ex) {
          console.error('error', dataParam.config.functionJs, ex)
        }
      }
      this.dataInfo = Object.assign(
        { ...this.dataInfo, title: this.dataParam.json.title },
        dataParam.config
      )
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
.group {
  box-sizing: border-box;
  width: 100%;
  height: auto;
  text-align: left;
  .header {
    font-weight: 600;
    font-size: 16px;
    color: #262626;
    padding-bottom: 16px;
  }
  .h-sub-title {
    font-size: 14px;
    color: #595959;
    letter-spacing: 0;
    font-weight: 400;
    padding-left: 12px;
  }

  .num {
    font-size: 60px;
    color: #262626;
    letter-spacing: 0;
    font-weight: 600;
    line-height: 84px;
  }
  .el-col {
    line-height: 24px;
    font-size: 14px;
    color: #2f343e;
  }
  .bar {
    width: 100%;
    height: 8px;
    background: #f25750;
    border-radius: 6px;
  }
}
</style>

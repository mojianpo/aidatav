<template>
  <div class="wg-progress"
       :theme="mergedConfig && mergedConfig.compTheme"
       :style="chartstyle">
    <div class="common-table">
      <el-table ref="commonTable"
                :data="list"
                max-height="400"
                style="width: 100%;">
        <template v-for="(item, index) in columns">
          <template>
            <el-table-column v-if="item.type === 'index'"
                             :key="index"
                             :fixed="item.fixed || false"
                             :render-header="item.renderHeader || null"
                             label="序号"
                             width="55"
                             type="index" />
            <el-table-column v-if="item.type === 'iconAndText'"
                             :key="index"
                             :width="item.width"
                             :label="item.label"
                             :prop="item.prop"
                             :sortable="item.sortable ? item.sortable : false">
              <template slot-scope="scope">
                <el-image :src="img[scope.row[item.prop+'_icon']]"
                          alt=""
                          style="vertical-align: bottom;" />
                {{scope.row[item.prop]}}
              </template>
            </el-table-column>
            <el-table-column v-if="item.type === 'health'"
                             :key="index"
                             :width="item.width"
                             :label="item.label"
                             :prop="item.prop"
                             :sortable="item.sortable ? item.sortable : false">
              <template slot-scope="scope">
                <el-image :src="img[scope.row[item.prop+'_icon']]"
                          alt=""
                          style="vertical-align: bottom;" />
                {{scope.row[item.prop]}}, <span class="p-num"
                      :style="getPercentColor(item,scope.row[item.prop+'_percent'])">{{getPercent(scope.row[item.prop],scope.row[item.prop+'_percent'])}}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.type === 'live'"
                             :key="index"
                             :width="item.width"
                             :label="item.label"
                             :prop="item.prop"
                             :sortable="item.sortable ? item.sortable : false">
              <template slot-scope="scope">
                <span class="legend-div"
                      :style="`background:${liveColor[scope.row[item.prop + '_icon']]};`"></span>
                {{scope.row[item.prop]}}, <span class="p-num"
                      :style="getPercentColor(item,scope.row[item.prop+'_percent'])">{{getPercent(scope.row[item.prop],scope.row[item.prop+'_percent'])}}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.type === 'count'"
                             :key="index"
                             :width="item.width"
                             :label="item.label"
                             :prop="item.prop"
                             :sortable="item.sortable ? item.sortable : false">
              <template slot-scope="scope">
                <span class="s-health"
                      @click="item.clickMethod(scope.row, item.prop+'_health')">
                  {{scope.row[item.prop+'_health']}}
                </span> /
                <span class="s-warn"
                      @click="item.clickMethod(scope.row, item.prop+'_warn')">
                  {{scope.row[item.prop+'_warn']}}
                </span> /
                <span class="s-bad"
                      @click="item.clickMethod(scope.row, item.prop+'_serious')">
                  {{scope.row[item.prop+'_serious']}}
                </span>
              </template>
            </el-table-column>
            <el-table-column v-if="!item.type"
                             :key="index"
                             :fixed="item.fixed || false"
                             :min-width="item.minWidth || 60"
                             :render-header="item.renderHeader || null"
                             :width="item.width"
                             :label="item.label"
                             :prop="item.prop"
                             :sortable="item.sortable ? item.sortable : false"
                             :formatter="item.formatter"
                             :show-overflow-tooltip="true" />
          </template>
        </template>
      </el-table>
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
      // icons
      img: {
        shangxian: require('@/assets/wg/shangxian.svg'),
        xiaxian: require('@/assets/wg/xiaxian.svg'),
        health_1: require('@/assets/wg/health_1.svg'),
        health_2: require('@/assets/wg/health_2.svg'),
        health_3: require('@/assets/wg/health_3.svg')
      },
      list: [
        {
          name: 'xxx',
          state: '在线',
          state_icon: 'shangxian',
          health: 90,
          health_icon: 'health_1',
          health_percent: 20,
          live: 200,
          live_percent: 20,
          live_icon: 2,
          count_health: 1,
          count_warn: 2,
          count_bad: 3
        }
      ],

      columns: [
        // {
        //   prop: 'name',
        //   label: '名称',
        //   width: 100
        // },
        // {
        //   prop: 'state',
        //   label: '状态',
        //   width: 100,
        //   type: 'iconAndText'
        // },
        // {
        //   prop: 'health',
        //   label: '健康度',
        //   width: 200,
        //   upIsGood: true,
        //   type: 'health'
        // },
        // {
        //   prop: 'live',
        //   label: '活跃度(访问/天)',
        //   width: 200,
        //   upIsGood: true,
        //   type: 'live'
        // },
        // {
        //   prop: 'count',
        //   label: '组件状况',
        //   width: 200,
        //   type: 'count',
        //   clickMethod: (row, key) => {
        //     bus.$emit('chartSelectedEvent', row, key)
        //   }
        // }
      ],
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
      liveColor: ['#F25750', '#FFB436', '#00CBAB'],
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
    calcPercent (num, preNum) {
      let hb = num - preNum
      if (hb && preNum) {
        return _.round((hb / preNum) * 100, 2)
      } else {
        return preNum ? 0 : '-'
      }
    },
    getPercent (num = 0, hb = 0) {
      let pre = num - hb
      if (!pre) {
        return ' - '
      } else {
        return _.round((hb / pre) * 100, 2) + '%'
      }
    },
    getPercentColor (item, percent) {
      let color = '#595959'
      if (percent > 0) {
        color = item.upIsGood ? this.colors[0] : this.colors[1]
      }
      if (percent < 0) {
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
    emit (row, prop) {
      this.$emit('rightmenuevent', {
        label: prop,
        value: row,
        pos: {},
        data: row
      })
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
    caclHealthIcon (val) {
      let icon = 'health_1'
      if (val < 90) {
        icon = 'health_2'
      }
      if (val < 70) {
        icon = 'health_3'
      }
      return icon
    },
    caclLive (val) {
      let icon = 0
      if (val >= 100) {
        icon = 1
      }
      if (val >= 100) {
        icon = 2
      }
      return icon
    },
    loadChart (dataParam) {
      this.dataParam = dataParam || {}
      if (!this.dataParam.json) return
      let funcObj
      if (dataParam.config && dataParam.config.functionJs) {
        try {
          // eslint-disable-next-line no-new-func
          funcObj = new Function(
            'dataParam',
            'self',
            dataParam.config.functionJs
          )
          funcObj(dataParam, this)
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
.legend-div {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 5px;
}
.s-health {
  cursor: pointer;
  color: #00cbab;
  font-weight: 400;
  padding: 2px;
}
.s-warn {
  cursor: pointer;
  color: #ffb436;
  font-weight: 400;
  padding: 2px;
}
.s-bad {
  cursor: pointer;
  color: #f25750;
  font-weight: 400;
  padding: 2px;
}
.el-table ::v-deep th.el-table__cell {
  background: #f3f5fc !important;
  font-size: 14px;
  color: #262626;
  font-weight: 400;
}
</style>

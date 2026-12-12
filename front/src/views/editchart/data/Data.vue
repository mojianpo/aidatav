<template>
  <div class="editchart-data">
    <div class="data-title">
      <span>{{ $t('common.data') }}</span>
      <div class="data-icon">
        <div class="refreshicon" @click="refreshData">
          <el-tooltip placement="top">
            <div slot="content">{{ $t('common.refresh') }}</div>
            <img :src="require('@/assets/icons/refresh.svg')" alt="" />
          </el-tooltip>
        </div>
        <div class="showicon" @click="showDsDatas">
          <el-tooltip placement="top">
            <div slot="content">{{ $t('common.watch') }}</div>
            <img :src="require('@/assets/icons/xiangqing.svg')" alt="" />
          </el-tooltip>
        </div>
      </div>
      <!-- <div v-if="!forbiddata" style="width: 30px;" @click="searchDsData">
       <el-tooltip placement="top">
         <div slot="content">{{$t('common.data')}}</div>
         <i class="iconfont bes-btn-icon-zr"></i>
       </el-tooltip>
     </div> -->
    </div>
    <div>
      <div v-if="forbiddata" class="dsname">{{ dsname }}</div>
      <template v-else>
        <el-input
          type="textarea"
          :rows="6"
          v-model="srcdataText"
          class="data-textarea"
          :placeholder="placeholder"
          @change="applySrcdata"
        ></el-input>
        <div v-if="jsonError" class="data-error">{{ jsonError }}</div>
      </template>
    </div>
  </div>
</template>

<script>
import chartSrv from '@/components/ChartList/charts.js'
import bus from '@/utils/bus.js'
import { generateDM } from '@/utils/index'

export default {
  name: 'Data',
  props: {
    editdsdataname: {
      type: String,
      default: function () {
        return ''
      },
    },
    editdataid: {
      type: String,
      default: function () {
        return ''
      },
    },
    newChart: {
      type: Boolean,
      default: function () {
        return true
      },
    },
    forbiddata: {
      type: Boolean,
      default: function () {
        return false
      },
    },
    dataJson: Object,
  },
  computed: {
    dsname: function () {
      return this.editdsdataname || this.dsdataname || '自定义数据'
    },
  },
  watch: {
    // 打开已有组件时配置是异步整体替换进来的，文本框和字段列表要跟着回显存储的数据
    'dataJson.ds.srcdata': {
      handler (val) {
        let rows = val || []
        let cur
        try {
          cur = this.srcdataText.trim() ? JSON.parse(this.srcdataText) : []
        } catch (e) {
          return // 文本框里是没写完的 JSON，不覆盖正在编辑的内容
        }
        if (JSON.stringify(cur) === JSON.stringify(rows)) {
          return
        }
        this.srcdataText = JSON.stringify(rows, null, 2)
        let dm = generateDM(rows)
        bus.$emit('paddingDM', [dm.dimensions, dm.measures, '', rows])
      }
    }
  },
  data() {
    return {
      dsdataname: '',
      srcdataText: '',
      jsonError: '',
      placeholder:
        '每行一个对象的 JSON 数组，如 [{"月份": "1月", "销售额": 100}]',
    }
  },
  methods: {
    isNeedData() {
      if (!this.dataJson || !this.dataJson.type) {
        return true
      }
      let cc = chartSrv.paneByType(this.dataJson.type)
      if (cc) {
        if (cc.dMax === 0 && cc.mMax === 0 && cc.cMax === 0) {
          if (cc.needdata) {
            return true
          }
          return false
        } else {
          return true
        }
      }
    },
    showDsDatas() {
      if (this.isNeedData()) {
        let param = {
          dataid: '',
          addFields: this.dataJson.ds.addFields,
          srcdata: this.dataJson.ds.srcdata || [],
        }
        bus.$emit('dsDataPreview', param)
      }
    },
    refreshData() {
      this.applySrcdata()
    },
    // 应用文本框里的数据：校验 JSON 后写回配置并刷新字段
    applySrcdata() {
      let rows
      try {
        rows = this.srcdataText.trim() ? JSON.parse(this.srcdataText) : []
      } catch (e) {
        this.jsonError = 'JSON 格式有误：' + e.message
        return
      }
      if (!Array.isArray(rows)) {
        this.jsonError = '数据要是行数组，如 [{"字段": "值"}]'
        return
      }
      this.jsonError = ''
      this.dataJson.ds.srcdata = rows
      this.initFromSrcdata()
    },
    // 按图表字段容量（dMax/mMax）从数据推导维度度量
    initFromSrcdata() {
      let rows = this.dataJson.ds.srcdata || []
      let dm = generateDM(rows)
      let panel = chartSrv.paneByType(this.dataJson.type) || {}
      let dMax = panel.dMax >= 0 ? panel.dMax : (dm.dimensions || []).length
      let mMax = panel.mMax >= 0 ? panel.mMax : (dm.measures || []).length
      this.dataJson.ds.d = (dm.dimensions || [])
        .slice(0, dMax)
        .map((e) => Object.assign({ sortTime: 0, sort: 0 }, e))
      this.dataJson.ds.m = (dm.measures || [])
        .slice(0, mMax)
        .map((e) =>
          Object.assign({ sortTime: 0, sort: 0, polyModel: '总和' }, e)
        )
      bus.$emit('paddingDM', [dm.dimensions, dm.measures, '', rows])
    },
  },
  created() {
    bus.$on('pickDsdata', (data) => {
      if (data && data.srcdata) {
        this.srcdataText = JSON.stringify(data.srcdata, null, 2)
        this.dataJson.ds.srcdata = data.srcdata
        this.initFromSrcdata()
      }
    })
    this.srcdataText = JSON.stringify(
      (this.dataJson.ds && this.dataJson.ds.srcdata) || [],
      null,
      2
    )
  },
  beforeDestroy() {
    bus.$off('pickDsdata')
  },
  mounted() {
    if (this.newChart && this.isNeedData()) {
      this.$nextTick(() => this.initFromSrcdata())
    }
  },
}
</script>
<style lang="scss" scoped>
.editchart-data {
  padding: 0 15px 0 14px;
  min-height: 80px;
  border-bottom: 1px solid #ebebeb;
  > span {
    display: flex;
    align-items: center;
    width: 100%;
    line-height: 40px;
    overflow: hidden;
    font-size: 14px;
  }
  div {
    box-sizing: border-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
  }
  .iconfont {
    font-size: 14px;
    margin-left: auto;
    cursor: pointer;
  }
  .data-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    > span {
      font-size: 14px;
      color: #262626;
      font-weight: 500;
    }
  }
  .data-icon {
    width: 40px !important;
    height: 100% !important;
    display: flex;
    justify-content: space-between;
    align-items: center;
    > div {
      width: 14.4px;
      height: 14.4px;
      cursor: pointer;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .data-textarea {
    ::v-deep textarea {
      font-family: Consolas, Monaco, monospace;
      font-size: 12px;
    }
  }
}

.data-error {
  color: #f56c6c;
  font-size: 12px;
  line-height: 18px;
  white-space: normal;
}

.dsname {
  color: #4b6eef;
  height: 30px;
  line-height: 30px;
  text-align: center;
}
</style>

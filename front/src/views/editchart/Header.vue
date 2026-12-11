<template>
  <div class="header">
    <span class="header-left">
      <el-tooltip content="图表">
        <div :class="{ 'is-focus': side.left }" class="header-left-img" @click="headerLeftClick('left')">
          <img :src="require(`@/assets/icons/basicIcon${side.left ? '-white' : ''}.svg`)" alt="">
        </div>
      </el-tooltip>
      <el-tooltip content="右侧面板">
        <div :class="{ 'is-focus': side.right }" class="header-left-img" @click="headerLeftClick('right')">
          <img :src="require(`@/assets/icons/rightPanel${side.right ? '-white' : ''}.svg`)" alt="">
        </div>
      </el-tooltip>
    </span>

    <span class="header-centre">
      <img :src="require('@/assets/icons/yibiaoban.svg')" alt="" class="img">
      <span style="font-size: 14px;">{{ chartInfo }}</span>
    </span>
    <span class="header-right">
      <sharemore
        :title="$t('common.dataanalysis')"
        ref="sharemore"
        selector=".run-chart"
        :jsfragment="jsfragment"
        ignoreclass=""
        :themeId="dataJson.themeId || 'white'"
      ></sharemore>
     <!-- <span style="margin: 10px 20px 0px 0px">
        <chart-list
          :type="dataJson.type"
          :srctype="srctype"
          :d="dataJson.ds.d"
          :c="dataJson.ds.c"
          :m="dataJson.ds.m"
          :ds="dataJson.ds"
          :colors="dataJson.colors"
          title="charts.chart"
          :btnAble="true"
        />
      </span> -->
      <el-button
        class="topbutton btn iconfont bes-fanhui"
        style="margin-left: 10px;"
        @click="cancel"
        >{{ $t('common.return') }}</el-button
      >
      <el-button
        class="topbutton btn iconfont bes-baocun1"
        type="primary"
        @click="save"
        v-preventReClick
        >{{ $t('common.save') }}</el-button
      >
    </span>
  </div>
</template>

<script>
import ChartList from '@/components/ChartList/index.vue'
import { _insertsheetInfo, _uodatesheetInfo } from '@/api/worksheet.js'
import bus from '@/utils/bus.js'
import { saveSnapshot } from '@/views/controller/snapshotdata'
import { MessageBox } from 'element-ui'
import sharemore from '../components/sharemore/simple.vue'
import chartSrv from '@/components/ChartList/charts.js'
import storage from '@/utils/storage.js'

export default {
  name: 'Header',
  components: {
    ChartList,
    sharemore,
  },
  props: {
    srctype: String,
    jsfragment: String,
    dataJson: {
      type: Object,
      default: () => {},
    },
    newChart: Boolean,
  },
  data() {
    return {
      currentRunChartIntance: null,
      dataChanged: false,
      chartInfo: '',
      side: {
        left: true,
        right: true
      }
    }
  },
  watch: {
    dataJson: {
      handler(val, oldVal) {
        this.dataChanged = true
        this.init()
      },
      deep: true,
      immediate: true,
    },
  },
  created() {},
  mounted() {
    this.dataChanged = false
    bus.$on('currentRunChartIntance', (obj) => {
      this.currentRunChartIntance = obj
    })
    setTimeout(() => {
      this.dataChanged = false
    }, 500)
  },
  beforeDestroy() {
    bus.$off('currentRunChartIntance')
  },
  methods: {
    setIntance(instance) {
      if (this.$refs.sharemore && this.$refs.sharemore.setIntance) {
        this.$refs.sharemore.setIntance(instance)
      }
    },
    init() {
      let srcitem = chartSrv.paneByType(this.dataJson.type)
      if (srcitem) {
        this.chartInfo = srcitem.title + ' (' + srcitem.desc + ')'
      }
    },
    save() {
      bus.$emit('editSave', { message: 'editorSaveOk' })
      this.dataChanged = false
      let compId = this.dataJson.id || ''
      let compType = 0
      let dom = null
      if (this.currentRunChartIntance) {
        dom = this.currentRunChartIntance.$el
      }

      let temInsert = {
        dashboardId: this.dataJson.dashboardId,
        content: JSON.stringify(this.dataJson),
      }
      let temUpdate = {
        id: this.dataJson.id,
        dashboardId: this.dataJson.dashboardId,
        content: JSON.stringify(this.dataJson),
      }
      if (this.newChart) {
        _insertsheetInfo(temInsert).then((res) => {
          compId = res.data.item.id
          saveSnapshot(compId, compType, dom, this.dataJson.themeId).then(
            (res) => {
              const mode = storage.getItem('mode') || 'manage'
              if (mode === 'edit') {
                this.$router.push({
                  path: '/yibiaoban',
                  query: {
                    dashboardId: this.dataJson.dashboardId,
                    groupId: this.$route.query.groupId,
                    t: this.$route.query.t || '',
                  },
                })
              } else {
                this.$router.push({
                  path: '/',
                  query: {
                    dashboardId: this.dataJson.dashboardId,
                    autoSaveSnapshot: true,
                  },
                })
              }
            }
          )
        })
      } else {
        _uodatesheetInfo(temUpdate).then((res) => {
          if (res.data.code !== 200) {
            // 找不到要保存的组件：别假装保存成功，留在编辑页让用户重试
            this.dataChanged = true
            this.$message({
              type: 'error',
              message: this.$t('action.saveFail'),
            })
            return
          }
          saveSnapshot(compId, compType, dom, this.dataJson.themeId).then(
            (res) => {
              const mode = storage.getItem('mode') || 'manage'
              if (mode === 'edit') {
                this.$router.push({
                  path: '/yibiaoban',
                  query: {
                    dashboardId: this.dataJson.dashboardId,
                    t: this.$route.query.t || '',
                  },
                })
              } else {
                this.$router.push({
                  path: '/',
                  query: {
                    dashboardId: this.dataJson.dashboardId,
                    autoSaveSnapshot: true,
                  },
                })
              }
            }
          )
        })
      }
    },
    cancel() {
      if (this.dataChanged) {
        let self = this
        MessageBox.confirm(
          this.$t('action.leavePageDataNoSave'),
          this.$t('action.comfirm'),
          {
            confirmButtonText: this.$t('common.confirm'),
            cancelButtonText: this.$t('common.cancel'),
            type: 'warning',
            callback: (action) => {
              if (action === 'confirm') {
                self.dataChanged = false
                self.fanhui()
              }
            },
          }
        )
      } else {
        this.fanhui()
      }
    },
    fanhui() {
      const mode = storage.getItem('mode') || 'manage'
      if (mode === 'edit') {
        this.$router.push({
          path: '/yibiaoban',
          query: {
            dashboardId: this.dataJson.dashboardId,
            t: this.$route.query.t || '',
          },
        })
      } else {
        this.$router.push({
          path: '/',
          query: {
            dashboardId: this.dataJson.dashboardId,
          },
        })
      }
    },
    headerLeftClick(type) {
      this.side[type] = !this.side[type]
      this.$emit('click', this.side)
    },
  },
  computed: {},
}
</script>
<style lang="scss" scoped>
.topbutton {
  height: 32px;
  font-size: 14px;
  cursor: pointer;
}

.img {
  width: 16px;
  height: 16px;
  margin-right: 6px;
  margin-top: -1px;
}

.header {
  height: 100%;
  display: flex;
  vertical-align: middle;
  justify-content: flex-end;
  &-left {
    width: 256px;
    display: flex;
    align-items: center;
    padding-left: 10px;
    &-img {
      display: flex;
      height: 32px;
      width: 40px;
      justify-content: center;
      align-items: center;
      border: 1px solid rgba(0,0,0,0.15);
      border-radius: 4px;
      cursor: pointer;
      img {
        height: 14px;
        width: 14px;
      }
      &:first-child {
        margin-right: 4px;
      }
    }
    .is-focus {
      background-color: #4B6EEF;
    }
  }
  &-centre {
    flex: 50%;
    display: flex;
    vertical-align: middle;
    font-size: 16px;
    color: rgba(0,0,0,0.85);;
    align-items: center;
    justify-content: center;
  }
  &-right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    width: 340px;
    padding-right: 20px;
  }
}
</style>

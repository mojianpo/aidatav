<template>
  <div class="dashboard theme" theme="white" ref="dashboard">
    <el-container>
      <el-main ref="dashboardmain">
        <div class="dashboard_title">
          <div style="color: #333435">{{ activeDashboardName }}</div>
          <div class="dashboard_tools" v-show="activeDashboardIndex >= 0">
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span class="tool-item">
                <chart-list
                  type=""
                  :d="[]"
                  :c="[]"
                  :m="[]"
                  :colors="[]"
                  icon="bes-tianjiatubiao"
                  title=""
                  @chartSelectedEvent="chartClick"
                />
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span class="tool-item">
                <themes
                  :themeId="currentThemeId"
                  @themeSelectedEvent="themeSelectedEvent"
                  @bgSelectedEvent="bgSelectedEvent"
                />
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span class="tool-item">
                <dashboard-config
                  :themeId="currentThemeId"
                  :jsfragment="currentJsfragment"
                  :dashboardList="dashboardList"
                  @titleConfigChangedEvent="titleConfigChangedEvent"
                  @videoConfigChangedEvent="videoConfigChangedEvent"
                />
              </span>
            </template>
            <template>
              <span class="tool-item">
                <el-button
                  class="btn iconfont bes-yulan"
                  @click="previewDashboard"
                  >{{ $t('common.preview') }}</el-button
                >
              </span>
            </template>

            <span
              class="tool-item"
              v-show="hasPermission(['sys:project:visualdesign'])"
            >
              <sharemore
                :title="activeDashboardName"
                ref="sharemore"
                selector=".grid_warp"
                ignoreclass="dashboard_title"
                :themeId="currentThemeId"
                :compId="compId"
                :compType="1"
                @exportJsonAction="exportJsonAction"
              ></sharemore>
            </span>
            <template
              :content="$t('watermarker.title')"
              placement="bottom"
              v-if="hasPermission(['sys:project:visualdesign'])"
            >
              <span class="tool-item">
                <watermarker
                  ref="watermarker"
                  :setting="watermarkerSetting"
                ></watermarker>
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span class="tool-item">
                <el-button
                  class="btn iconfont bes-shangchuan"
                  @click="importJsonClick"
                  >{{ $t('common.importJson') }}</el-button
                >
                <input
                  ref="importJsonFile"
                  type="file"
                  accept=".json,application/json"
                  style="display: none"
                  @change="importJsonFile"
                />
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span class="tool-item">
                <el-button
                  class="btn iconfont bes-baocun1"
                  @click="saveDashboard"
                  >{{ $t('common.save') }}</el-button
                >
              </span>
            </template>
          </div>
        </div>
        <div
          class="grid_warp"
          :compId="compId"
          :theme="currentThemeId"
          ref="gridLayoutWarp"
        >
          <max-ruler
            v-model="presetLines"
            :content-layout="{ left: 0, top: 0 }"
            :parent="true"
            @input="changePresetLines"
          >
            <bes-grid-layout
              ref="gridLayout"
              :dashboardList="dashboardList"
              :presetLines="presetLines"
              :jsfragment="currentJsfragment"
              :getDashboardList="getDashboardList"
              :activeDashboardIndex="activeDashboardIndex"
              @changePresetLines="changePresetLines"
              :chartLayout="chartLayout"
            ></bes-grid-layout>
          </max-ruler>
        </div>
      </el-main>
    </el-container>
    <bes-pick-dsdata />
    <el-dialog
      :title="$t('common.inputDashboardParam')"
      :visible.sync="paramDialogVisible"
      width="420px"
      :close-on-click-modal="false"
    >
      <el-form label-position="left" label-width="130px">
        <el-form-item :label="$t('common.dashboardName')">
          <el-input v-model="paramDialogName"></el-input>
        </el-form-item>
        <el-form-item :label="$t('common.dashboardId')">
          <el-input
            v-model="paramDialogId"
            :placeholder="$t('common.idAutoTip')"
          ></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmParamDialog">{{
          $t('common.confirm')
        }}</el-button>
        <el-button @click="cancelParamDialog">{{
          $t('common.cancel')
        }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  _loadDashboard,
  _dashboardInfo,
  _updateDashboard,
  _exportDashboardData,
  _importDashboardData,
} from '@/api/dashboard'
import { uid } from '@/data/store'

import charts from '@/components/ChartList/charts'
import sharemore from '../components/sharemore'
import ChartList from '@/components/ChartList/index.vue'
import Themes from '@/components/Themes/index.vue'
import DashboardConfig from '@/components/DashboardConfig/index.vue'
import Watermarker from '@/components/Watermarker/index.vue'
import BesGridLayout from '@/components/GridLayout/index.vue'
import {
  getUrlParam,
  hasPermission,
  formatBg,
} from '@/utils/index'
import BesPickDsdata from '@/views/editchart/data/PickDsdata.vue'
import storage from '@/utils/storage'
import $ from 'jquery'
import MaxRuler from '@/components/MaxRuler/index.vue'

export default {
  name: 'Dashboard',
  data() {
    return {
      loadingui: null,
      presetLines: [],
      loading: false,
      paramDialogVisible: false,
      paramDialogName: '',
      paramDialogId: '',
      drawer: false,
      watermarkerSetting: {},
      disabledDrill: true,
      curItem: {
        type: '',
        title: '',
        desc: ['', ''],
      },
      dataLst: [],
      fr: false,
      activeDashboardName: '',
      activeDashboardIndex: -1,
      dashboardList: [],
      chartLayout: [],
      tableData: [],
    }
  },
  computed: {
    compId() {
      if (
        this.dashboardList &&
        this.dashboardList.length > 0 &&
        this.activeDashboardIndex >= 0
      ) {
        return this.dashboardList[this.activeDashboardIndex].id
      } else {
        return ''
      }
    },
    currentThemeId() {
      if (
        this.activeDashboardIndex >= 0 &&
        this.dashboardList &&
        this.dashboardList.length > this.activeDashboardIndex
      ) {
        // 在body上增加样式名称，保证挂载在body上的元素样式改动有依据
        document.body.setAttribute(
          'theme',
          this.dashboardList[this.activeDashboardIndex].themeId || 'white'
        )
        return this.dashboardList[this.activeDashboardIndex].themeId || 'white'
      }
      return 'white'
    },
    currentJsfragment() {
      if (
        this.activeDashboardIndex >= 0 &&
        this.dashboardList &&
        this.dashboardList.length > this.activeDashboardIndex
      ) {
        let jsfragment =
          this.dashboardList[this.activeDashboardIndex].jsfragment
        if (jsfragment) {
          if (typeof jsfragment !== 'string') {
            jsfragment = JSON.stringify(jsfragment)
          }
        }
        return jsfragment
      }
      return ''
    },
    projectId() {
      if (this.dashboardList.length === 0) {
        return getUrlParam('pjid')
      } else {
        return this.dashboardList[0].projectId
      }
    },
    svgIcon() {
      return function (item) {
        return '#' + item.icon
      }
    },
    compDisabled() {
      return function (item) {
        return !charts.isSupported(
          item.type,
          this.d,
          this.m,
          this.c,
          this.colors
        )
      }
    },
    compChecked() {
      return function (item) {
        if (this.curItem != null) {
          return item.type === this.curItem.type
        }
      }
    },
  },
  beforeDestroy() {
    this.dataLst = []
    this.dashboardList = []
    this.chartLayout = []
    this.tableData = []
    let tt = document
    if (this.$refs.dashboard) {
      tt = this.$refs.dashboard
    }
    let arr = tt.querySelectorAll('div[compId]')
    if (arr) {
      for (let a of arr) {
        a.setAttribute('style', 'background-image:none;')
      }
    }
    // 去除在body上增加样式名称
    document.body.removeAttribute('theme')
    $('div.grid_warp').removeClass('dcgray')
  },
  created() {
    storage.removeItem(storage.VGFS)
    storage.removeItem(storage.GFS)
    storage.setItem(storage.MODE, 'manage')
  },
  mounted() {
    if (
      sessionStorage.getItem('activeDashboardIndex') === null ||
      sessionStorage.getItem('activeDashboardIndex') === undefined
    ) {
      this.activeDashboardName = ''
      this.activeDashboardIndex = -1
    } else {
      this.activeDashboardName = ''
      this.activeDashboardIndex = Number(
        sessionStorage.getItem('activeDashboardIndex')
      )
    }
    this.dataLst = charts.panels
    setTimeout(() => {
      if(this.$refs.sharemore){
      this.$refs.sharemore.setIntance(this.$refs.dashboardmain)
      }
      if(this.$refs.watermarker){
      this.$refs.watermarker.elChanged(this.$refs.gridLayoutWarp)
      }
    }, 100)

    this.getDashboardList()
    this.$store.commit('SET_DATACHANGED', false)
  },
  watch: {
    activeDashboardIndex(val) {
      sessionStorage.setItem('activeDashboardIndex', val)
    },
  },
  methods: {
    changePresetLines(lines) {
      this.presetLines = lines
      if (
        this.dashboardList &&
        this.dashboardList.length > 0 &&
        this.activeDashboardIndex >= 0
      ) {
        let jsfragment =
          this.dashboardList[this.activeDashboardIndex].jsfragment
        if (!jsfragment) {
          jsfragment = {}
        }
        if (jsfragment && typeof jsfragment === 'string') {
          jsfragment = JSON.parse(jsfragment)
        }

        jsfragment['presetLines'] = lines
        this.dashboardList[this.activeDashboardIndex].jsfragment = jsfragment
        this.$store.commit('SET_DATACHANGED', true)
        let c = this.currentJsfragment
        if (c === 0) {
        }
      }
    },
    hasPermission(ar) {
      return hasPermission(ar)
    },
    // PDF/图片导出已在 sharemore 内本地完成，导出成功后的事件只留 JSON 导出
    exportJsonAction(dashboardId) {
      this.expDashboard(this.activeDashboardIndex, { id: dashboardId })
    },
    themeSelectedEvent(item) {
      if (
        this.dashboardList &&
        this.dashboardList.length > 0 &&
        this.activeDashboardIndex >= 0
      ) {
        let oldthemeId = this.dashboardList[this.activeDashboardIndex].themeId
        if (oldthemeId !== item.id) {
          this.dashboardList[this.activeDashboardIndex].themeId = item.id
          this.chartLayout = JSON.parse(
            JSON.stringify(this.$store.state.dashboard.newLayoutList)
          )
          this.chartLayout.forEach((e) => {
            if (e.content && e.content.themeId) {
              e.content.themeId = item.id
            }
            e.jsfragment =
              this.dashboardList[this.activeDashboardIndex].jsfragment
          })

          this.$store.commit('SET_DATACHANGED', true)
          if (this.$refs.gridLayout && this.$refs.gridLayout.updateStyle) {
            this.$refs.gridLayout.updateStyle(item.id)
          }
        }
      }
    },
    bgSelectedEvent(bg) {
      if (
        this.dashboardList &&
        this.dashboardList.length > 0 &&
        this.activeDashboardIndex >= 0
      ) {
        let jsfragment =
          this.dashboardList[this.activeDashboardIndex].jsfragment
        if (!jsfragment) {
          jsfragment = {}
        }
        if (jsfragment && typeof jsfragment === 'string') {
          jsfragment = JSON.parse(jsfragment)
        }

        jsfragment['bg'] = bg
        this.dashboardList[this.activeDashboardIndex].jsfragment = jsfragment
        this.$store.commit('SET_DATACHANGED', true)
        this.refreshJsfragment()
      }
    },
    videoConfigChangedEvent(jsfragment) {
      if (
        this.dashboardList &&
        this.dashboardList.length > 0 &&
        this.activeDashboardIndex >= 0
      ) {
        this.dashboardList[this.activeDashboardIndex].jsfragment =
          JSON.stringify(jsfragment)
        this.$store.commit('SET_DATACHANGED', true)
        this.refreshJsfragment()
      }
    },
    titleConfigChangedEvent(jsfragment) {
      if (
        this.dashboardList &&
        this.dashboardList.length > 0 &&
        this.activeDashboardIndex >= 0
      ) {
        this.dashboardList[this.activeDashboardIndex].jsfragment =
          JSON.stringify(jsfragment)
        this.$store.commit('SET_DATACHANGED', true)
        this.selectDashboard(
          this.activeDashboardIndex,
          this.dashboardList[this.activeDashboardIndex],
          true,
          false
        )
      }
    },
    getDashboardList() {
      // URL 上没有 dashboardName 和 dashboardId 时，弹窗让用户输入后再载入
      if (!this.$route.query.dashboardId && !this.$route.query.dashboardName) {
        this.paramDialogVisible = true
        return
      }
      this.$store.commit('SET_ACTIVE_DASHBOARD_ITEM', null)
      this.$store.commit('SET_DATACHANGED', false)
      // 只载入 URL 上 dashboardId 指定的那一份本地缓存，没有就按这个 id 现建一份；
      // 名称取 URL 上的 dashboardName
      _loadDashboard({
        id: this.$route.query.dashboardId || '',
        title: this.$route.query.dashboardName || '',
      }).then((res) => {
        this.dashboardList = res.data.items || []
        this.activeDashboardIndex = this.dashboardList.findIndex(
          (d) => d.id === res.data.item.id
        )
        this.selectDashboard(
          this.activeDashboardIndex,
          this.dashboardList[this.activeDashboardIndex],
          true
        )
        this.$store.commit(
          'SET_ACTIVE_DASHBOARD_ITEM',
          this.dashboardList[this.activeDashboardIndex]
        )
        this.loading = false
      })
    },
    confirmParamDialog() {
      if (!this.paramDialogName) {
        this.$message({
          message: this.$t('common.nameRequired'),
          type: 'warning',
        })
        return
      }
      let query = {
        dashboardName: this.paramDialogName,
        // 留空就生成一个新 ID，等价于新建看板
        dashboardId: this.paramDialogId || uid('dash'),
      }
      this.paramDialogVisible = false
      // 把输入写回地址栏，刷新后不再弹窗
      this.$router.replace({ query: query }, () => {
        this.getDashboardList()
      })
    },
    cancelParamDialog() {
      // 不载入任何看板，留在空板上
      this.paramDialogVisible = false
    },
    chartClick(item) {
      let dashboardId = this.dashboardList[this.activeDashboardIndex].id
      let themeId =
        this.dashboardList[this.activeDashboardIndex].themeId || 'white'

      let self = this
      let dataChanged = this.$store.state.dashboard.dataChanged
      if (dataChanged) {
        this.$store.commit('SET_DATACHANGED', false)
        let data = this.dashboardList[this.activeDashboardIndex]
        let content = []
        JSON.parse(
          JSON.stringify(this.$store.state.dashboard.newLayoutList)
        ).forEach((item) => {
          content.push({
            workSheetId: item.workSheetId,
            gridPos: {
              h: item.h,
              w: item.w,
              x: item.x,
              y: item.y,
            },
            content: item.content,
          })
        })
        data.waterconfig = this.$refs.watermarker.getConfig()
        data.content = JSON.stringify(content)
        _updateDashboard(data).then((res) => {
          self.$router.push({
            path: '/editchart',
            query: {
              type: item.type,
              dashboardId: dashboardId,
              themeId: themeId,
            },
          })
        })
      } else {
        self.$router.push({
          path: '/editchart',
          query: {
            type: item.type,
            dashboardId: dashboardId,
            themeId: themeId,
          },
        })
      }
    },
    // 预览 = 新标签打开这个仪表板的运行界面，地址带上看板 id 和名称
    previewDashboard() {
      if (this.activeDashboardIndex < 0) {
        return
      }
      // 运行界面读的是保存后的本地缓存，没保存先提醒，别让人对着旧画面找改动
      if (this.$store.state.dashboard.dataChanged) {
        this.$message({
          type: 'error',
          message: this.$t('action.dashboardChangedNoSave'),
        })
        return
      }
      let route = this.$router.resolve({
        path: '/dbpage',
        query: {
          d: this.compId,
          dashboardName: this.activeDashboardName,
        },
      })
      window.open(route.href, '_blank')
    },
    saveDashboard() {
      this.loading = true
      if (this.activeDashboardIndex < 0 || this.dashboardList.length === 0) {
        return
      }
      const options = {
        text: '',
        fullscreen: true,
        background: 'rgba(0,0,0,0)',
      }
      this.loadingui = this.$loading(options)
      this.$store.commit('SET_DATACHANGED', false)
      // let compId = this.dashboardList[this.activeDashboardIndex].id || ''
      // let compType = 1
      // let dom = this.$refs.gridLayoutWarp
      this._saveDashboard()
      // saveSnapshot(compId, compType, dom, this.dashboardList[this.activeDashboardIndex].themeId).then(res => {
      //   this._saveDashboard()
      // }).catch(() => {
      //   this._saveDashboard()
      // })
    },
    _saveDashboard() {
      let data = this.dashboardList[this.activeDashboardIndex]
      let content = []
      JSON.parse(
        JSON.stringify(this.$store.state.dashboard.newLayoutList)
      ).forEach((item) => {
        content.push({
          workSheetId: item.workSheetId,
          gridPos: {
            h: item.h,
            w: item.w,
            x: item.x,
            y: item.y,
          },
          content: item.content,
        })
      })
      data.waterconfig = this.$refs.watermarker.getConfig()
      data.content = JSON.stringify(content)
      _updateDashboard(data).then((res) => {
        if (this.loadingui && this.loadingui.close) {
          this.loadingui.close()
        }

        if (res.data.code === 200) {
          this.$message({
            message: this.$t('action.saveSuccess'),
            duration: 2 * 1000,
            type: 'success',
          })
          this.getDashboardList()
        }
      })
    },

    expDashboard(index, item) {
      let data = _exportDashboardData(item.id)
      if (!data) {
        return
      }
      let blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      })
      let link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = (data.title || 'dashboard') + '.json'
      document.body.appendChild(link)
      link.click()
      setTimeout(() => {
        URL.revokeObjectURL(link.href)
        document.body.removeChild(link)
      }, 1000)
    },
    importJsonClick() {
      this.$refs.importJsonFile.value = ''
      this.$refs.importJsonFile.click()
    },
    importJsonFile(e) {
      let file = e.target.files && e.target.files[0]
      if (!file) {
        return
      }
      let reader = new FileReader()
      reader.onload = () => {
        this.applyImportedJson(reader.result)
      }
      reader.readAsText(file)
    },
    // 导入导出的仪表板 JSON，整份覆盖当前仪表板（含保存），标题不动
    applyImportedJson(text) {
      let data = null
      try {
        data = JSON.parse(text)
      } catch (e) {
        data = null
      }
      if (!data || !Array.isArray(data.sheets)) {
        this.$message({
          type: 'error',
          message: this.$t('action.importJsonFail'),
        })
        return
      }
      if (this.activeDashboardIndex < 0) {
        return
      }
      try {
        let dash = this.dashboardList[this.activeDashboardIndex]
        _importDashboardData({ id: dash.id, data: data }).then((res) => {
          if (res.data.code !== 200) {
            this.$message({
              type: 'error',
              message: this.$t('action.importJsonFail'),
            })
            return
          }
          dash.themeId = data.themeId || 'white'
          dash.jsfragment = data.jsfragment || ''
          dash.waterconfig =
            typeof data.waterconfig === 'string'
              ? data.waterconfig
              : JSON.stringify(data.waterconfig || '')
          this.watermarkerSetting = {}
          try {
            if (dash.waterconfig) {
              this.watermarkerSetting = JSON.parse(dash.waterconfig)
            }
          } catch (e) {
            this.watermarkerSetting = {}
          }
          // 画布按导入的格子重排，和 selectDashboard 载入的形状一致
          this.chartLayout = (res.data.cells || []).map((item, index) => {
            return {
              workSheetId: item.workSheetId,
              content: item.content,
              h: item.gridPos.h,
              w: item.gridPos.w,
              x: item.gridPos.x,
              y: item.gridPos.y,
              i: index,
              jsfragment: dash.jsfragment,
            }
          })
          this.$store.commit('SET_DATACHANGED', false)
          this.refreshJsfragment()
          this.$message({
            type: 'success',
            message: this.$t('action.importJsonSuccess'),
          })
        })
      } catch (e) {
        this.$message({
          type: 'error',
          message: this.$t('action.importJsonFail'),
        })
      }
    },
    // 选择仪表板
    async selectDashboard(index, item, fr, flag) {
      let tt = document
      if (this.$refs.dashboard) {
        tt = this.$refs.dashboard
      }
      let arr = tt.querySelectorAll('div[compId]')
      if (arr) {
        for (let a of arr) {
          a.setAttribute('style', 'background-image:none;')
        }
      }
      if (this.activeDashboardIndex !== index || fr) {
        if(this.$refs.watermarker){
        this.$refs.watermarker.elChanged(this.$refs.gridLayoutWarp)
        }
        this.activeDashboardIndex = index
        this.activeDashboardName =
          this.dashboardList[this.activeDashboardIndex].title || ''
        this.$store.commit(
          'SET_ACTIVE_DASHBOARD_ITEM',
          this.dashboardList[this.activeDashboardIndex]
        )
        this.chartLayout = []
        let data = {
          id: item.id,
        }
        await _dashboardInfo(data).then((res) => {
          if (res.data.code === 200) {
            if (flag) {
              this.dashboardList[this.activeDashboardIndex].themeId =
                res.data.item.themeId || 'white'
            }
            this.activeDashboardName = res.data.item.title
            this.$route.query.dashboardId = res.data.item.id
            if (res.data.item.content && res.data.item.content.length > 0) {
              this.chartLayout = JSON.parse(res.data.item.content)
              this.chartLayout.forEach((item) => {
                item.h = item.gridPos.h
                item.w = item.gridPos.w
                item.x = item.gridPos.x
                item.y = item.gridPos.y
              })
            }
            if (this.chartLayout.length > 0) {
              this.chartLayout.forEach((item, index) => {
                if (item.content) {
                  // 本地缓存里单元格 content 是对象，旧数据是 JSON 字符串，两种都要认
                  if (typeof item.content === 'string') {
                    item.content = JSON.parse(item.content)
                  }
                  item.i = index
                }
                item.jsfragment =
                  this.dashboardList[this.activeDashboardIndex].jsfragment
              })
            }
            if (item.waterconfig && item.waterconfig.length > 0) {
              this.watermarkerSetting = JSON.parse(item.waterconfig)
            }
            this.$store.commit('SET_DATACHANGED', false)
            this.refreshJsfragment()
          }
        })
      }
    },
    refreshJsfragment() {
      setTimeout(() => {
        if (window.parent && window.parent.postMessage) {
          let message = JSON.stringify({ app: 'datacool', page: 'dashboard' })
          window.parent.postMessage(message, '*')
        }
        let jsfragment = ''
        if (
          this.activeDashboardIndex >= 0 &&
          this.dashboardList &&
          this.dashboardList.length > this.activeDashboardIndex
        ) {
          jsfragment = this.dashboardList[this.activeDashboardIndex].jsfragment
          if (jsfragment) {
            if (jsfragment && typeof jsfragment === 'string') {
              jsfragment = JSON.parse(jsfragment)
            }
          }
        }
        let presetLines = []
        if (jsfragment) {
          presetLines = jsfragment.presetLines || []
          let bg = jsfragment.bg || ''
          if (bg) {
            bg = formatBg(bg)
            // if (bg.indexOf('http:') === 0) {
            //   bg = urlImageToBase64(bg)
            // }
            $('div[compId]').css('background-image', 'url(' + bg + ')')
            $('div.page').css('background-image', 'url(' + bg + ')')
          } else {
            $('div.page').css('background-image', '')
            $('div[compId]').css('background-image', '')
          }
          let bgColor = ''
          let bgVideoUrl = ''
          let ceilHeight = ''
          let iframeUrl = ''
          let dyGray = false

          if (jsfragment.config) {
            bgColor = jsfragment.config.bgColor || ''
            bgVideoUrl = jsfragment.config.bgVideoUrl || ''
            ceilHeight = jsfragment.config.ceilHeight || ''
            iframeUrl = jsfragment.config.iframeUrl || ''
            dyGray = jsfragment.config.dyGray || false
          }
          // 判断高度是否发生改变
          if (ceilHeight) {
            let newCharLayout = []
            newCharLayout = this.chartLayout.map((item, index, arr) => {
              if (item.jsfragment && typeof item.jsfragment === 'string') {
                item.jsfragment = JSON.parse(item.jsfragment)
              }
              if (item.jsfragment && item.jsfragment.config) {
                item.jsfragment.config.ceilHeight = ceilHeight
                item.jsfragment = JSON.stringify(item.jsfragment)
              }
              return item
            })
            // 触发监听
            this.chartLayout = newCharLayout
          }
          if (bgColor) {
            $('div[compId]').css('background-color', bgColor)
          } else {
            $('div[compId]').css('background-color', '')
          }
          if (bgVideoUrl) {
            bgVideoUrl = formatBg(bgVideoUrl)
            $('.dashboard_video_obj').css('display', '')
            $('.dashboard_video_obj').attr('src', bgVideoUrl)
          } else {
            $('.dashboard_video_obj').attr('src', '')
            $('.dashboard_video_obj').css('display', 'none')
          }
          if (iframeUrl) {
            iframeUrl = formatBg(iframeUrl)
            $('.dashboard_iframe_obj').css('display', '')
            $('.dashboard_iframe_obj').attr('src', iframeUrl)
          } else {
            $('.dashboard_iframe_obj').attr('src', '')
            $('.dashboard_iframe_obj').css('display', 'none')
          }
          if (dyGray) {
            $('div.grid_warp').addClass('dcgray')
          } else {
            $('div.grid_warp').removeClass('dcgray')
          }
        } else {
          $('div.page').css('background-image', '')
          $('div[compId]').css('background-image', '')
          $('.dashboard_video_obj').attr('src', '')
          $('.dashboard_video_obj').css('display', 'none')
          $('.dashboard_iframe_obj').attr('src', '')
          $('.dashboard_iframe_obj').css('display', 'none')
          $('div.grid_warp').removeClass('dcgray')
        }
        this.presetLines = presetLines
      }, 10)
    },
  },
  components: {
    BesGridLayout: BesGridLayout,
    ChartList: ChartList,
    sharemore,
    Themes,
    DashboardConfig,
    Watermarker,
    BesPickDsdata,
    MaxRuler,
  },
}
</script>
<style lang="scss" scoped>
.dashboard {
  height: 100%;
  .el-container {
    height: 100%;
  }
  ::v-deep .el-popover {
    z-index: 1000000;
  }
  .el-main {
    padding: 0;
    overflow: hidden;
    .dashboard_title {
      position: static;
      height: 40px;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #dcdee1;
      align-items: center;
      padding: 0 20px;
      box-sizing: border-box;
      .dashboard_tools {
        position: relative;
        display: flex;
        align-items: center;
        // Windows 菜单栏（File/Edit）风格：扁平文字项，悬停高亮，无边框
        .tool-item {
          display: inline-flex;
          align-items: center;
          margin-left: 2px;
        }
        ::v-deep .el-button.iconfont {
          height: 28px;
          line-height: 28px;
          padding: 0 12px;
          border: none;
          border-radius: 4px;
          background-color: transparent;
          color: #333435;
          font-size: 13px;
          &::before {
            display: none;
          }
          &:hover,
          &:focus {
            background-color: #e8e8e8;
            border-color: transparent;
            color: #262626;
          }
          &:active {
            background-color: #d6d6d6;
            color: #262626;
          }
        }
      }
    }
    .grid_warp {
      position: relative;
      overflow: auto;
      overflow-x: hidden;
      height: calc(100% - 45px);
      padding: 15px 0px 0px 15px;
    }
  }
}
</style>

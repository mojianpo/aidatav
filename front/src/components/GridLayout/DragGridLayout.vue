<template>
  <div class="dgl" ref="dgl" id="dgl">
    <grid-layout
      ref="gridLayout"
      v-if="chartLayout && chartLayout.length > 0"
      :layout="chartLayout"
      :auto-size="true"
      :col-num="96"
      :row-height="rowHeight"
      :is-draggable="drag"
      :is-resizable="drag"
      :is-mirrored="false"
      :prevent-collision="suodingmapAble()"
      :vertical-compact="false"
      :margin="[2, 2]"
      :use-css-transforms="true"
      :style="gridLayoutStyle"
      @layout-ready="layoutReadyEvent"
      @layout-mounted="layoutMountedEvent"
      @layout-updated="layoutUpdatedEvent"
    >
      <grid-item
        v-for="(item, index) in chartLayout"
        ref="card"
        :is-draggable="!suodingmap[item.content.id] && drag"
        :is-resizable="!suodingmap[item.content.id] && drag"
        :static="!drag || suodingmap[item.content.id]"
        :is-mirrored="false"
        :x="item.x"
        :y="item.y"
        :w="item.w"
        :h="item.h"
        :i="item.i"
        :style="griditemStyle"
        :key="item.i"
        :id="new Date().getTime()"
        @moved="movedEvent"
        @move="moveEvent"
        @resize="resizeEvent"
        @resized="resizedEvent"
      >
        <el-card
          shadow="never"
          :class="`animateclass${index}`"
          :style="cardStyle(item, index)"
          body-style="padding:0px;height: 100%"
        >
          <div
            class="drag_tools_warp"
            id="drag_tools_warp"
            v-if="showToolBar(item)"
          >
            <ul
              class="drag-tools"
              v-if="
                drag &&
                showtools(item) &&
                hasPermission(['sys:project:visualdesign'])
              "
            >
              <li v-if="itemHasData(item) === false"></li>
              <li>
                <el-tooltip v-if="!isfull" placement="top">
                  <div slot="content">{{ $t('common.fullscreen') }}</div>

                  <el-button
                    type="text"
                    class="iconfont bes-quanping"
                    @click="onfullscreen(`animateclass${index}`)"
                  ></el-button>
                </el-tooltip>

                <el-tooltip placement="bottom" v-if="isfull">
                  <div slot="content">{{ $t('common.exitfullscreen') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-huanyuan"
                    @click="onfullscreen(`animateclass${index}`)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="showtools(item) && shangjuanAble(item)">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.shangjuan') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-shangjuan"
                    @click="shangjuanChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="showtools(item)">
                <el-tooltip placement="top">
                  <div slot="content" v-html="suodingTitle(item)"></div>
                  <el-button
                    type="text"
                    class="iconfont"
                    :class="suodingCss(item)"
                    @click="suodingChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="showtools(item)">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.refresh') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-refresh"
                    @click="refreshChart(index)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="showtools(item) && !isfull">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.edit') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-edit"
                    @click="editChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="itemHasData(item) && showtools(item) && !isfull">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.lookdata') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-btn-icon-chakan"
                    @click="viewChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="showtools(item) && !isfull">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.delete') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-chart-icon-shanchu"
                    @click="deleteChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li style="justify-self: flex-end" v-if="!isfull">
                <span>
                  <item-menu
                    :index="index"
                    :item="item"
                    @copyChart="copyChart"
                    @copyToChart="copyToChart"
                    @viewChart="viewChart"
                    @animateChart="animateChart(index)"
                    @conflictChart="conflictChart"
                    @shareChart="shareChart"
                    @expImage="expImage"
                  >
                  </item-menu>
                </span>
              </li>
              <li style="display: none" v-if="!isfull">
                <sharemore
                  :title="item.content.title"
                  ref="sharemore"
                  selector=""
                  ignoreclass=""
                  :themeId="themeId"
                  :compId="item.content.id"
                  :compType="0"
                  :dashContent="item"
                  :hideImagePdf="true"
                  :iconAble="true"
                ></sharemore>
              </li>
              <li style="display: none">
                <animateset
                  :title="item.content.title"
                  ref="animateset"
                  :themeId="themeId"
                  :compId="item.content.id"
                  :compType="0"
                  :index="index"
                  :content="item.content"
                  @changeAnimateSet="changeAnimateSet"
                ></animateset>
              </li>
              <li style="display: none">
                <conflict-form
                  :title="item.content.title"
                  ref="conflictForm"
                  :themeId="themeId"
                  :compId="item.content.id"
                  :compType="0"
                  :index="index"
                  :content="item.content"
                  @changeConflictForm="changeConflictForm"
                ></conflict-form>
              </li>
            </ul>
            <ul class="drag-tools" v-if="!drag">
              <li v-if="itemHasData(item) === false"></li>
              <li v-if="shangjuanAble(item)" style="width: 28px">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.shangjuan') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-shangjuan"
                    @click="shangjuanChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li>
                <el-tooltip v-if="!isfull" placement="top">
                  <div slot="content">{{ $t('common.fullscreen') }}</div>

                  <el-button
                    type="text"
                    class="iconfont bes-quanping"
                    @click="onfullscreen(`animateclass${index}`)"
                  ></el-button>
                </el-tooltip>

                <el-tooltip placement="bottom" v-if="isfull">
                  <div slot="content">{{ $t('common.exitfullscreen') }}</div>
                  <el-button
                    type="text"
                    class="iconfont bes-huanyuan"
                    @click="onfullscreen(`animateclass${index}`)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="!hideChartBtn && itemCanShare(index, item)">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.refresh') }}</div>
                  <el-button
                    type="text"
                    :style="chartBtnColorStyle"
                    class="iconfont bes-refresh"
                    @click="refreshChart(index)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li
                v-if="
                  !hideChartBtn &&
                  itemHasData(item) &&
                  itemCanShare(index, item) &&
                  !isfull
                "
              >
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.lookdata') }}</div>
                  <el-button
                    type="text"
                    :style="chartBtnColorStyle"
                    class="iconfont bes-btn-icon-chakan"
                    @click="viewChart(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
              <li v-if="!hideChartBtn && itemCanShare(index, item) && !isfull">
                <el-tooltip placement="top">
                  <div slot="content">{{ $t('common.expimage') }}</div>
                  <el-button
                    type="text"
                    :style="chartBtnColorStyle"
                    class="iconfont bes-daochu"
                    @click="expImage(index, item)"
                  ></el-button>
                </el-tooltip>
              </li>
            </ul>
            <ul class="drag-tools" v-if="drag && !showtools(item)">
              <li style="justify-self: flex-end">
                <div class="itemmenu">
                  <el-popover
                    placement="bottom"
                    width="80"
                    @show="showdragtool"
                    @hide="hidedragtool"
                    trigger="hover"
                  >
                    <span slot="reference">
                      <el-tooltip placement="top">
                        <div slot="content">{{ $t('common.more') }}</div>
                        <el-button
                          type="text"
                          class="el-icon-more"
                          style="
                            color: #979797;
                            transform: rotate(90deg);
                            font-size: 14px;
                          "
                        ></el-button>
                      </el-tooltip>
                    </span>
                    <div v-if="itemHasData(item) === false"></div>
                    <div>
                      <el-button
                        v-if="!isfull"
                        type="text"
                        @click="onfullscreen(`animateclass${index}`)"
                        >{{ $t('common.fullscreen') }}</el-button
                      >

                      <el-button
                        v-if="isfull"
                        type="text"
                        @click="onfullscreen(`animateclass${index}`)"
                        >{{ $t('common.exitfullscreen') }}</el-button
                      >
                    </div>
                    <div>
                      <el-button type="text" @click="refreshChart(index)">{{
                        $t('common.refresh')
                      }}</el-button>
                    </div>
                    <div>
                      <el-button
                        type="text"
                        @click="editChart(index, item) && !isfull"
                        >{{ $t('common.edit') }}</el-button
                      >
                    </div>
                    <div v-if="itemHasData(item) && !isfull">
                      <el-button type="text" @click="viewChart(index, item)">{{
                        $t('common.lookdata')
                      }}</el-button>
                    </div>
                    <div v-if="!isfull">
                      <el-button
                        type="text"
                        @click="deleteChart(index, item)"
                        >{{ $t('common.delete') }}</el-button
                      >
                    </div>
                    <div class="buttongroup" v-if="!isfull">
                      <div v-if="conflictFormatEnable(item)">
                        <el-button
                          type="text"
                          @click="conflictChart(index, item)"
                          >{{ $t('dashboardPlate.conflict') }}</el-button
                        >
                      </div>
                      <div>
                        <el-button
                          type="text"
                          @click="copyChart(index, item)"
                          >{{ $t('dashboardPlate.copy') }}</el-button
                        >
                      </div>
                      <div v-if="itemCanShare(index, item) && !isfull">
                        <el-button
                          type="text"
                          @click="shareChart(index, item)"
                          >{{ $t('dashboardPlate.shareurl') }}</el-button
                        >
                      </div>
                      <div v-if="!isfull">
                        <el-button type="text" @click="expImage(index, item)">{{
                          $t('dashboardPlate.expimage')
                        }}</el-button>
                      </div>
                      <div v-if="!isfull">
                        <el-button
                          type="text"
                          @click="animateChart(index, item)"
                          >{{ $t('dashboardPlate.animate') }}</el-button
                        >
                      </div>
                    </div>
                  </el-popover>
                </div>
              </li>
              <li style="display: none">
                <animateset
                  :title="item.content.title"
                  ref="animateset"
                  :key="item.content.id"
                  :themeId="themeId"
                  :compId="item.content.id"
                  :compType="0"
                  :index="index"
                  :content="item.content"
                  @changeAnimateSet="changeAnimateSet"
                ></animateset>
              </li>
              <li style="display: none">
                <conflict-form
                  :title="item.content.title"
                  ref="conflictForm"
                  :themeId="themeId"
                  :compId="item.content.id"
                  :compType="0"
                  :index="index"
                  :content="item.content"
                  @changeConflictForm="changeConflictForm"
                ></conflict-form>
              </li>
            </ul>
          </div>
          <run-chart
            :dataJson="item.content"
            :jsfragment="formatJsfragment(item.jsfragment)"
            mode="preview"
            ref="runchart"
            :drag="drag"
          />
          <div class="mask-warp" v-if="showMaskTitle && !item.showMask">
            <el-checkbox v-model="item.isActive"></el-checkbox>
            <el-button :disabled="!item.isActive" @click="linkageConfig">{{
              $t('dashboardPlate.linkage')
            }}</el-button>
          </div>
        </el-card>
      </grid-item>
    </grid-layout>
    <div class="dashboard_video">
      <video
        class="dashboard_video_obj"
        autoplay
        loop
        muted
        width="100%"
        height="100%"
        style="object-fit: cover; pointer-events: none; display: none"
        src=""
      ></video>
    </div>
    <div
      v-if="showIframe"
      class="dashboard_iframe"
      style="pointer-events: auto"
    >
      <iframe
        class="dashboard_iframe_obj"
        width="100%"
        height="100%"
        frameborder="0"
        allowTransparency="true"
        style="
          border: 0;
          background-color: transparent;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: none;
        "
        src=""
      ></iframe>
    </div>
    <el-dialog
      :visible.sync="previewDialog"
      class="pretablewidth"
      width="1000px"
      :append-to-body="true"
      :close-on-click-modal="true"
    >
      <span slot="title" style="font-size: 16px; color: #333435">
        {{ title }}<br />
        <span
          style="
            display: inline-block;
            font-size: 12px;
            color: #606266;
            margin-top: 16px;
          "
          v-if="previewTime"
          >{{ $t('common.recentuptime') }}{{ previewTime }}</span
        >
      </span>
      <bes-table
        :data="dataList"
        :height="400"
        :tableId="pickDsDataTableId"
        :col-configs="colConfigs"
      >
      </bes-table>
      <div slot="footer" class="dialog-footer">
        <export-data :opt="previewTableOpt"></export-data>
        <el-button
          @click="previewDialog = false"
          size="small"
          class="el-icon-close"
          style="font-size: 14px"
          >{{ $t('tagsView.close') }}</el-button
        >
      </div>
    </el-dialog>

    <el-dialog
      :title="$t('common.copyto')"
      :visible.sync="showCopyDashboard"
      :append-to-body="true"
      width="450px"
    >
      <el-form
        :model="copytodashboard"
        ref="copytodashboard"
        :rules="copydashboardRules"
        label-position="left"
        :close-on-click-modal="false"
      >
        <el-form-item
          :label="$t('title.dashboard')"
          label-width="100px"
          prop="dashboardId"
        >
          <el-select
            v-model="copytodashboard.dashboardId"
            :filterable="true"
            placeholder="请选择"
          >
            <el-option
              v-for="dslist in dashboardList"
              :key="dslist.dashboardId"
              :label="dslist.title"
              :value="dslist.dashboardId"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="okCopytodashboard">{{
          $t('common.confirm')
        }}</el-button>
        <el-button @click="cancelCopytodashbpard">{{
          $t('common.cancel')
        }}</el-button>
      </div>
    </el-dialog>
    <div ref="tobottom"></div>
  </div>
</template>

<script>
/*eslint-disable*/
import chartSrv from '@/components/ChartList/charts.js'
import BesTable from '@/views/editchart/data/BesTable.vue'
import RunChart from '@/views/editchart/chart/runchart/RunChart.vue'
import VueGridLayout from 'vue-grid-layout'
import { formatDate } from '@/utils/commonDate.js'
import { isMob, getUrlParam } from '@/utils/index.js'
import { animationFun } from '@/utils/animationFun/index.js'
import {
  _deleteWorksheet,
  _copysheet,
  _insertsheetInfo,
  _canDeleteWorksheet,
} from '@/api/worksheet'
import { _getDashboardList } from '@/api/dashboard'
import sharemore from '@/views/components/sharemore'
import animateset from '@/views/components/animateset'
import conflictForm from '@/views/components/conflictForm'
import ItemMenu from './ItemMenu.vue'
import { msgFormat } from '@/utils/validate'
import storage from '@/utils/storage.js'
import { hasPermission, fullscreen } from '@/utils/index'
import { exportImage } from '@/views/components/sharemore/expdata.js'
import bus from '@/utils/bus.js'
export default {
  name: 'DragGridLayout',
  props: {
    chartLayout: {
      type: Array,
      default: function () {
        return []
      },
    },
    jsfragment: {
      type: String,
      default: function () {
        return '{}'
      },
    },
    getDashboardList: {
      type: Function,
    },
    drag: Boolean,
    controlToolBar: Boolean,
  },
  data() {
    const TID = new Date().getTime() + (Math.random() * 100 + 1)

    const dashboardIdMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('title.dashboard')
    )
    const validateDashboardIdMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(dashboardIdMsg))
      } else {
        callback()
      }
    }
    return {
      isfull: false,
      themeId: 'white',
      suodingmap: {},
      layoutList: [],
      showIframe: false,
      itemWidth: 0,
      dataTime: '',
      copytodashboard: {
        dashboardId: '',
      },
      title: '',
      activeSheetData: {},
      dashboardList: [],
      showMaskTitle: false,
      rowHeight: 20,
      gridLayoutHei: 0,
      hideChartBtn: false,
      chartBtnColor: '',
      dataList: [],
      previewDialog: false,
      showCopyDashboard: false,
      previewTime: '',
      colConfigs: [],
      pickDsDataTableId: 'pickDsDataTableId' + TID,
      previewTableOpt: {
        objId: 'pickDsDataTableId' + TID,
        filename: 'export',
      },
      copydashboardRules: {
        dashboardId: [
          {
            required: true,
            validator: validateDashboardIdMsg,
            trigger: 'blur',
          },
        ],
      },
    }
  },
  watch: {
    chartLayout: {
      handler(newVal, oldVal) {
        // 脏数据兜底：格子缺 i 会让 vue-grid-layout 直接报错，content 是假值会在内部崩，
        // 进网格前统一补齐 i、把假值 content 兜成空配置，别让一格坏数据废掉整块画布
        newVal.forEach((item, index) => {
          if (item.i === null || item.i === undefined) {
            this.$set(item, 'i', index)
          }
          if (!item.content) {
            this.$set(item, 'content', {})
          } else if (typeof item.content === 'string') {
            // 旧数据 content 是 JSON 字符串，统一转成对象再往下走
            try {
              this.$set(item, 'content', JSON.parse(item.content) || {})
            } catch (e) {
              this.$set(item, 'content', {})
            }
          }
          // 组件配置的 id 与 worksheet id 一致，编辑、复制、联动都按它找记录
          if (item.workSheetId && item.content.id !== item.workSheetId) {
            this.$set(item.content, 'id', item.workSheetId)
          }
        })
        // this.layoutList = JSON.parse(JSON.stringify(newVal))
        this.$store.commit('SET_NEWLAYOUTLIST', newVal)
        // this.suodingmap = {}
        for (let item of newVal) {
          let t = this.suodingmap[item.content.id]
          if (t === null || t === undefined) {
            this.suodingmap[item.content.id] = false
          }
        }
        if (newVal && newVal.length > 0) {
          let cc = newVal[0].content
          if (cc && cc.themeId) {
            this.themeId = cc.themeId
          }
        }
        this.$forceUpdate()
        this.resizeGrid()
      },
      deep: true,
      immediate: true,
    },
    jsfragment: {
      handler(newVal, oldVal) {
        if (newVal) {
          if (typeof newVal === 'string') {
            let jsfragment = JSON.parse(newVal)
            if (
              jsfragment &&
              jsfragment.config &&
              jsfragment.config.iframeUrl &&
              jsfragment.config.iframeUrl.length > 0
            ) {
              this.showIframe = true
            }
          }
        } else {
          this.showIframe = false
        }
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
    cardStyle() {
      return function (item, index) {
        let style = {
          width: '100%',
          height: '100%',
          border: 'none',
          borderRadius: '0px',
        }
        return style
      }
    },
    chartBtnColorStyle() {
      let style = {}
      if (this.chartBtnColor) {
        style['color'] = '#' + this.chartBtnColor
      }
      return style
    },
    gridLayoutStyle() {
      let style = {}
      if (this.showIframe) {
        style['pointer-events'] = 'none'
      }
      return style
    },
    griditemStyle() {
      let style = {}
      if (this.showIframe) {
        style['pointer-events'] = 'auto'
      }
      return style
    },
    suodingTitle() {
      return function (item) {
        let flag = this.suodingmap[item.content.id]
        if (!flag) {
          return this.$t('common.suoding')
        } else {
          return this.$t('common.jiesuo')
        }
      }
    },
    suodingCss() {
      return function (item) {
        let flag = this.suodingmap[item.content.id]
        if (!flag) {
          return 'bes-ding0'
        } else {
          return 'bes-ding1'
        }
      }
    },
    conflictFormatEnable() {
      return function (item) {
        return chartSrv.conflictFormatEnable(item.content.type)
      }
    },
    mode() {
      if (this.drag) {
        return 'edit'
      } else {
        return 'preview'
      }
    },
  },
  created() {
    // this.layoutList = JSON.parse(JSON.stringify(this.chartLayout)
    if (
      this.$store.state.dashboard &&
      this.$store.state.dashboard.activeDashboardItem &&
      this.$store.state.dashboard.activeDashboardItem.themeId
    ) {
      this.themeId =
        this.$store.state.dashboard.activeDashboardItem.themeId || 'white'
    }
    this.resizeGrid()

    bus.$on('iframeUrlChange', (data) => {
      if (data && data.length > 0) {
        this.showIframe = true
      } else {
        this.showIframe = false
      }
    })
  },
  mounted() {
    this.hideChartBtn =
      this.$route.query.hideChartBtn || getUrlParam('hideChartBtn')
    if (
      this.hideChartBtn === '0' ||
      this.hideChartBtn === 'false' ||
      this.hideChartBtn === ''
    ) {
      this.hideChartBtn = 0
    }
    if (isMob()) {
      const self = this
      this.hideChartBtn = 1
      setTimeout(() => {
        let gridLayout = self.$refs.gridLayout
        if (gridLayout && gridLayout.$el) {
          gridLayout.$el.style = ''
        }
      }, 1000)
    }

    this.chartBtnColor =
      this.$route.query.chartBtnColor || getUrlParam('chartBtnColor')

    window.addEventListener('resize', this.resizeGrid, false)

    setTimeout(() => {
      if (this.$refs.gridLayout) {
        let gridEL = this.$refs.gridLayout.$el
        if (gridEL) {
          this.itemWidth = gridEL.clientWidth / 96
          this.gridLayoutHei = this.$refs.gridLayout.$el.clientHeight
        }
      } else if (this.$refs.dgl) {
        let gridEL = this.$refs.dgl
        if (gridEL) {
          this.itemWidth = gridEL.clientWidth / 96
          this.gridLayoutHei = gridEL.clientHeight
        }
      }
      if (
        !this.hasPermission(['sys:project:visualdesign']) &&
        this.chartLayout.length
      ) {
        for (let item of this.chartLayout) {
          this.suodingmap[item.content.id] = true
        }
      }
    }, 100)
  },
  updated() {},
  methods: {
    cancelCopytodashboard() {
      this.copytodashboard.dashboardtId = ''
      this.activeSheetData = {}
      this.showCopyDashboard = false
    },
    onfullscreen(el, e) {
      this.isfull = !this.isfull
      fullscreen(document.querySelector('.' + el))
    },
    formatJsfragment(jsf) {
      if (jsf && typeof jsf === 'object') {
        jsf = JSON.stringify(jsf)
      }
      return jsf
    },
    cancelCopytodashbpard() {
      this.showCopyDashboard = false
    },
    showToolBar(item) {
      if (this.hideChartBtn) {
        return false
      }
      let path = this.$route.path
      if (this.controlToolBar) {
        if (item.content.moreurl && item.content.more) {
          if (path !== '/') {
            return false
          }
        }
        return !chartSrv.hideToolEnable(item.content.type)
      } else {
        if (item.content.moreurl && item.content.more) {
          if (path !== '/') {
            return false
          }
        }
        return true
      }
    },
    suodingmapAble() {
      if (this.suodingmap) {
        for (let key in this.suodingmap) {
          if (this.suodingmap[key]) {
            return true
          }
        }
      }
      return false
    },
    hasPermission(ar) {
      return hasPermission(ar)
    },
    changeAnimateSet(data) {
      // let data = { index: this.index, id: this.content.id, content: this.content }
      this.chartLayout[data.index].content = data.content
      animationFun(this.chartLayout)
    },
    changeConflictForm(data) {
      this.chartLayout[data.index].content = data.content
    },
    showdragtool() {
      this.$emit('showdragtool', { item: this.item, index: this.index })
    },
    hidedragtool() {
      this.$emit('hidedragtool', { item: this.item, index: this.index })
    },
    updateStyle(themeId) {
      this.themeId = themeId
      let runchart = this.$refs.runchart
      if (!Array.isArray(runchart)) {
        runchart = [runchart]
      }
      for (let r of runchart) {
        if (r && r.updateStyle) {
          r.updateStyle(themeId)
        }
      }
    },
    shangjuanAble(item) {
      let json = item.content
      if (typeof json === 'string') {
        json = JSON.parse(json)
      }
      let flag = false
      let dd = null
      if (json.ds && json.ds.dd) {
        dd = json.ds.dd
      }
      if (dd && dd.length > 0) {
        flag = true
      }
      return flag
    },
    showtools(item) {
      let res = false
      let width = item.w * this.itemWidth
      if (width <= 130) {
        res = false
      } else {
        res = true
      }
      return res
    },
    itemHasData(item) {
      let json = item.content
      if (typeof json === 'string') {
        json = JSON.parse(json)
      }
      let type = json.type || ''
      let panel = chartSrv.paneByType(type)
      if (panel && panel.scales().length === 0) {
        if (panel.needdata) {
          return true
        }
        return false
      } else {
        return true
      }
    },
    itemCanShare(index, item) {
      let json = item.content
      if (typeof json === 'string') {
        json = JSON.parse(json)
      }
      let type = json.type || ''
      return !chartSrv.hideToolEnable(type)
    },
    itemTitle(item) {
      let json = item.content
      if (typeof json === 'string') {
        json = JSON.parse(json)
      }
      return json.title || ''
    },
    dashboarddom(index) {
      let runchart = this.$refs.runchart
      if (!Array.isArray(runchart)) {
        runchart = [runchart]
      }
      if (runchart.length > index) {
        return runchart[index]
      }
      return null
    },
    runChartData(item) {
      return JSON.parse(JSON.stringify(item.content))
    },
    resizeGrid(e) {
      this.$nextTick(() => {
        // 单元格高度默认 30（与仪表板配置里的默认一致）；没配 window.g.ceilHeight 时
        // 别让它掉进 vue-grid-layout 的 150 默认值，不然组件会被拉得又窄又高
        let ceilHeight = window.g.ceilHeight || 30
        if (this.chartLayout && this.chartLayout.length > 0) {
          let jsf = this.chartLayout[0].jsfragment
          if (jsf) {
            if (typeof jsf === 'string') {
              jsf = JSON.parse(jsf)
            }
            if (jsf.config && jsf.config.ceilHeight) {
              ceilHeight = jsf.config.ceilHeight
            }
          }
        }
        if (isMob()) {
          this.rowHeight = ceilHeight * 1.5
        } else {
          this.rowHeight = ceilHeight
        }
      })

      if (
        !(
          document.fullscreenElement ||
          document.mozFullScreenElement ||
          document.webkitFullscreenElement ||
          document.msFullscreenElement
        )
      ) {
        this.isfull = false
        let runchart = this.$refs.runchart
        if (!runchart) {
          return
        }
        if (!Array.isArray(runchart)) {
          runchart = [runchart]
        }
        if (runchart.length > 0) {
          runchart.forEach((e) => {
            if (e && e.resize) {
              e.resize()
            }
          })
        }
      }
    },
    suodingChart(index, item) {
      this.$nextTick(() => {
        let flag = this.suodingmap[item.content.id]
        if (!flag) {
          this.$set(this.suodingmap, item.content.id, true)
        } else {
          this.$set(this.suodingmap, item.content.id, false)
        }
        this.$forceUpdate()
      })
    },
    shangjuanChart(index, item) {
      this.$nextTick(() => {
        let json = item.content
        if (typeof json === 'string') {
          json = JSON.parse(json)
        }

        let runchart = this.$refs.runchart
        if (!Array.isArray(runchart)) {
          runchart = [runchart]
        }
        if (runchart.length > index) {
          let rc = runchart[index]
          if (rc && rc.shangjuanClick) {
            rc.shangjuanClick()
            this.$forceUpdate()
          }
        }
      })
    },

    // 图表
    refreshChart(index) {
      let runchart = this.$refs.runchart
      if (!Array.isArray(runchart)) {
        runchart = [runchart]
      }
      if (runchart.length > index) {
        runchart[index].refresh()
      }
    },
    editChart(index, item) {
      // 编辑
      let dashboardId = this.$store.state.dashboard.activeDashboardItem.id
      let themeId =
        this.$store.state.dashboard.activeDashboardItem.themeId || 'white'
      this.$router.push({
        path: '/editchart',
        query: {
          sheetId: item.workSheetId,
          dashboardId: dashboardId,
          themeId: themeId,
          t: this.$route.query.t || '',
        },
      })
    },
    deleteChart(index) {
      let data = {
        id: this.chartLayout[index].workSheetId,
      }
      _canDeleteWorksheet(data).then((res) => {
        if (res.data.item === -1) {
          this.$alert(
            this.$t('dashboardPlate.sheethasresultconfirm'),
            this.$t('title.alert'),
            {
              confirmButtonText: this.$t('common.confirm'),
              type: 'warning',
            }
          )
            .then(() => {
              this.$message({
                type: 'info',
                message: this.$t('action.cancelDelete'),
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: this.$t('action.cancelDelete'),
              })
            })
        } else if (res.data.item === 1) {
          this.$confirm(this.$t('dashboardPlate.deleteSheetconfirm'), '', {
            confirmButtonText: this.$t('common.confirm'),
            cancelButtonText: this.$t('common.cancel'),
            type: 'warning',
          })
            .then(() => {
              // 删除图表
              _deleteWorksheet(data).then((res) => {
                if (res.data.code === 200) {
                  let gfs = storage.getItemObj(storage.GFS) || []
                  if (gfs.length > 0) {
                    for (let i = gfs.length - 1; i >= 0; i--) {
                      let g = gfs[i]
                      if (g.id === data.id) {
                        gfs.splice(i, 1)
                      }
                    }
                    storage.setItem(storage.GFS, gfs)
                  }
                  let vgfs = storage.getItemObj(storage.VGFS) || []
                  if (vgfs.length > 0) {
                    for (let i = vgfs.length - 1; i >= 0; i--) {
                      let g = vgfs[i]
                      if (g.id === data.id) {
                        vgfs.splice(i, 1)
                      }
                    }
                    storage.setItem(storage.VGFS, vgfs)
                  }

                  this.$message({
                    type: 'success',
                    duration: 2 * 1000,
                    message: this.$t('action.deleteSuccess'),
                  })
                  storage.removeItem(storage.GFS)
                  this.getDashboardList(true)
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: this.$t('action.cancelDelete'),
              })
            })
        }
      })
    },
    copyChart(index) {
      let data = {
        id: this.chartLayout[index].content.id,
        dashboardId: this.chartLayout[index].content.dashboardId,
        content: this.chartLayout[index].content,
      }
      _copysheet(data).then((res) => {
        if (res.data.code === 200) {
          this.getDashboardList(true)
          this.$message({
            type: 'success',
            duration: 2 * 1000,
            message: this.$t('action.copySuccess'),
          })
        }
      })
    },
    copyToChart({ item }, index) {
      _getDashboardList().then((res) => {
        let { items } = res.data
        this.dashboardList = items.map((v) => ({
          dashboardId: v.id,
          projectId: v.projectId,
          title: v.title,
        }))
      })
      this.activeSheetData = {
        id: item.content.id,
        content: item.content,
      }
      this.showCopyDashboard = true
      // console.log(data)
    },
    okCopytodashboard() {
      this.$refs.copytodashboard.validate((valid) => {
        if (valid) {
          let sheetId = this.activeSheetData.id
          let content = this.activeSheetData.content
          content.dashboardId = this.copytodashboard.dashboardId
          let data = {
            // id: sheetId,
            dashboardId: this.copytodashboard.dashboardId,
            content: content,
          }
          _insertsheetInfo(data).then((res) => {
            if (res.data.code === 200) {
              this.getDashboardList(true)
              this.$message({
                type: 'success',
                duration: 2 * 1000,
                message: this.$t('action.copySuccess'),
              })
              this.showCopyDashboard = false
            }
          })
        }
      })
    },
    drillChart(item, index) {
      // 启用钻取
      this.$set(item, 'disabledDrill', true)
    },
    linkageChart(item, index) {
      // 联动
      this.$set(item, 'showMask', true)
      this.showMaskTitle = true
    },
    linkageConfig() {
      this.showLinkageDialog = true
    },
    jumpChart() {
      // 跳转
      this.showJumpDialog = true
    },
    shareChart(index) {
      // 分享数据
      let sharemore = this.$refs.sharemore

      if (!Array.isArray(sharemore)) {
        sharemore = [sharemore]
      }
      if (sharemore.length > index) {
        const mode = storage.getItem(storage.MODE) || 'manage'
        if (mode === 'edit') {
          sharemore[index].shareEditOptionDialog()
        } else {
          sharemore[index].shareOptionDialog()
        }
      }
    },
    animateChart(index) {
      let animateset = this.$refs.animateset

      if (!Array.isArray(animateset)) {
        animateset = [animateset]
      }
      if (animateset.length > index) {
        let vv = animateset[index]
        if (vv.index === index) {
          vv.animateOptionDialog()
        } else {
          for (let tmpv of animateset) {
            if (tmpv.index === index) {
              tmpv.animateOptionDialog()
              break
            }
          }
        }
      }
    },
    expImage(index) {
      let themeId = this.themeId
      let item = this.chartLayout[index] || {}
      let title = ''
      if (item && item.content) {
        title = item.content.title || ''
      }
      let runchart = this.$refs['runchart']
      if (runchart && runchart.length > index) {
        let instance = runchart[index]
        let option = {
          instance: instance,
          title: title,
          selector: '',
          themeId: themeId,
        }
        exportImage(option)
      }
    },
    conflictChart(index) {
      let conflictForm = this.$refs.conflictForm
      if (!Array.isArray(conflictForm)) {
        conflictForm = [conflictForm]
      }
      if (conflictForm.length > index) {
        conflictForm[index].conflictOptionDialog()
      }
    },
    calcColumnName (aliasName,fieldName,srcdata,js){
      if(js){
        let func = null
        try {
          func = new Function('name','aliasName','srcdata',js)
          return func(fieldName,aliasName,srcdata)
        } catch (error) {
          console.log("ERROR!",error)
          return aliasName || fieldName
        }
      }else{
        return aliasName || fieldName
      }
    },
    preivewDsData(param, srcAble) {
      this.title = param.title || ''
      this.dataList = param.data || []
      this.previewTime = formatDate(param.previewTime, 'YMDHMS')
      const customColumnJs = param.customColumnJs
      let fieldMap = JSON.parse(param.fieldMap || '{}')
      if (!fieldMap) {
        fieldMap = {}
      }
      this.colConfigs = []
      if (param.c && param.c.length > 0) {
        for (let tt of param.c) {
          let tem = {}
          let af = tt.aliasName || tt.fieldName
          if (srcAble) {
            af = tt.fieldName
          }
          if (!fieldMap[tt.fieldName]) {
            fieldMap[tt.fieldName] = tt.aliasName
          }
          tem.prop = af
          tem.label = fieldMap[tem.prop] || tem.prop
          if(customColumnJs){
            tem.label = this.calcColumnName(tt.aliasName,tt.fieldName,param.data,customColumnJs)
          }
          this.colConfigs.push(tem)
        }
      }
      if (param.d && param.d.length > 0) {
        for (let tt of param.d) {
          let tem = {}
          let af = tt.aliasName || tt.fieldName
          if (srcAble) {
            af = tt.fieldName
          }
          if (!fieldMap[tt.fieldName]) {
            fieldMap[tt.fieldName] = tt.aliasName
          }
          tem.prop = af
          tem.label = fieldMap[tem.prop] || tem.prop
          this.colConfigs.push(tem)
        }
      }
      if (param.m && param.m.length > 0) {
        for (let tt of param.m) {
          let tem = {}
          let af = tt.aliasName || tt.fieldName
          if (srcAble) {
            af = tt.fieldName
          }
          if (!fieldMap[tt.fieldName]) {
            fieldMap[tt.fieldName] = tt.aliasName
          }
          tem.prop = af
          tem.label = fieldMap[tem.prop] || tem.prop
          this.colConfigs.push(tem)
        }
      }

      if (this.colConfigs.length === 0) {
        if (this.dataList && this.dataList.length > 0) {
          for (let row of this.dataList) {
            for (let name in row) {
              if (name === 'srcitem') {
                continue
              }
              let index = this.colConfigs.findIndex((e) => {
                return e.prop === name
              })

              if (index >= 0) {
                continue
              }
              let tem = {}
              tem.prop = name
              tem.label = fieldMap[name] || name
              this.colConfigs.push(tem)
            }
          }
        }
      }
      if (param.sortFields) {
        let sortFields = JSON.parse(param.sortFields || '[]')
        if (sortFields && sortFields.length > 0) {
          let cc = []
          for (let s of sortFields) {
            let ccIndex = this.colConfigs.findIndex((n) => {
              if (n.label === s) {
                return true
              } else {
                return false
              }
            })
            if (ccIndex >= 0) {
              let tem = {}
              tem.prop = s
              tem.label = s
              cc.push(tem)
            }
          }
          // for (let s of this.colConfigs) {
          //   let name = s.label
          //   let ccIndex = cc.findIndex((n) => {
          //     if (n.label === name) {
          //       return true
          //     } else {
          //       return false
          //     }
          //   })
          //   if (ccIndex === -1) {
          //     cc.push(s)
          //   }
          // }
          if (cc.length > 0) {
            this.colConfigs = cc
          }
        }
      }
    },
    onCancel() {
      this.previewDialog = false
    },
    viewChart(index, item) {
      let srcTypes = [
        'table',
        'lunbobiaoge',
        'pivottable',
        'crosstable',
        'splitTable',
        'numberext',
      ]
      let srcAble = false
      let fieldMap = '{}'
      let sortFields = '[]'
      let runchart = this.$refs.runchart
      if (!Array.isArray(runchart)) {
        runchart = [runchart]
      }

      if (runchart.length > index) {
        let rc = runchart[index]
        let dataParam = rc.dataParam || {}
        let title = item.title || ''
        let previewTime = ''
        let d = []
        let m = []
        let c = []
        let type = ''
        if (rc.dataJson) {
          type = rc.dataJson.type || ''
        }
        if (type && srcTypes.indexOf(type) >= 0) {
          srcAble = true
        }
        if (rc.dataJson && rc.dataJson.ds) {
          fieldMap = rc.dataJson.ds.fieldMap || '{}'
          sortFields = rc.dataJson.ds.sortFields || '[]'
          d = rc.dataJson.ds.d
          m = rc.dataJson.ds.m
          c = rc.dataJson.ds.c
        }
        if (rc.extra) {
          if (!title) {
            title = rc.extra.name || ''
          }
          previewTime = rc.extra.time
        }
        let data = dataParam.data
        if (type === 'numberext') {
          data = dataParam.srcdata || []
        }
        if (data && data.length > 0) {
          let one = data[0]
          if (!one || typeof one !== 'object') {
            // 不是object
            data = dataParam._data
            if (!data || data.length === 0) {
              data = dataParam.srcdata
            }
            srcAble = true
          }
        }
        if (!data || data.length === 0) {
          data = dataParam.srcdata || []
          srcAble = true
        }
        if (!data) {
          data = []
        }
        //  单独处理存在自定义列JS的图表
        const customColumnChart =  ['table','lunbobiaoge']
        let customColumnJs = undefined
        if(customColumnChart.includes(type)){
          if(dataParam.config && dataParam.config.labelCustomJs){
            customColumnJs = dataParam.config.labelCustomJs
          }
        }
        let param = {
          title: title,
          previewTime: previewTime,
          data: data,
          fieldMap,
          sortFields,
          d,
          m,
          c,
          customColumnJs
        }

        this.preivewDsData(param, srcAble)
        this.previewDialog = true
      }
    },
    // grid
    layoutReadyEvent(newLayout) {
      // 布局完成加载
    },
    layoutUpdatedEvent(newLayout) {
      this.gridLayoutHei = this.$refs.gridLayout.$el.clientHeight
      this.$store.commit('SET_NEWLAYOUTLIST', newLayout)
    },
    layoutMountedEvent(newLayout) {
      // let chartLayout = JSON.parse(JSON.stringify(this.chartLayout))
      // let lastIndex = chartLayout.length - 1
      // if (chartLayout.length > 1) {
      //   let x = chartLayout[lastIndex - 1].x
      //   let y = chartLayout[lastIndex - 1].y + chartLayout[lastIndex - 1].h
      //   this.chartLayout[lastIndex].x = x
      //   this.chartLayout[lastIndex].y = y
      // }
    },
    movedEvent(i, newX, newY, e) {
      // this.gridLayoutHei = this.$refs.gridLayout.$el.clientHeight
      // let h = (newY + this.chartLayout[i].h) * this.rowHeight
      // if (h > this.gridLayoutHei) {
      //   let tobottom = this.$refs.tobottom
      //   tobottom.scrollIntoView()
      // }
    },
    moveEvent(i, newX, newY, e) {
      this.$store.commit('SET_DATACHANGED', true)
    },
    resizeEvent(i, newW, newH, e) {
      this.$store.commit('SET_DATACHANGED', true)
    },
    resizedEvent(index, newW, newH, e) {
      // let h = (newH + this.chartLayout[index].h) * this.rowHeight
      // if (h > this.gridLayoutHei) {
      //   let tobottom = this.$refs.tobottom
      //   tobottom.scrollIntoView()
      // }
      let runchart = this.$refs.runchart
      let sharemore = this.$refs.sharemore
      if (!Array.isArray(runchart)) {
        runchart = [runchart]
      }
      if (!Array.isArray(sharemore)) {
        sharemore = [sharemore]
      }
      if (runchart.length > index) {
        if (runchart[index] && runchart[index].resize) {
          runchart[index].resize()
        }
        if (sharemore.length > index && sharemore[index]) {
          sharemore[index].setIntance(runchart[index])
        }
      }
    },
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeGrid, false)
  },
  components: {
    GridLayout: VueGridLayout.GridLayout,
    GridItem: VueGridLayout.GridItem,
    RunChart,
    BesTable,
    sharemore,
    animateset,
    conflictForm,
    ItemMenu,
  },
}
</script>

<style lang="scss" scoped>
::v-deep .drag-tools {
  .el-button {
    background-color: transparent !important;
    border-color: transparent !important;
  }
}
.el-popover {
  .el-button--text {
    color: #666;
    background-color: transparent;
    border-color: transparent;
    &:hover {
      color: #4b6eef;
      background-color: transparent;
      border-color: transparent;
    }
  }
}
@media (min-width: 800px) {
  .vue-grid-layout {
    min-height: 100%;
    z-index: 100;
    .vue-grid-item {
      .el-card {
        background-color: transparent !important;
      }
    }
    .el-card__body {
      &:hover {
        .drag-tools {
          display: flex !important;
        }
      }
      padding: 0;
      .drag_tools_warp {
        height: 35px;
        text-align: left;
        position: absolute;
        width: 170px;
        right: 0px;
        top: 0px;
        z-index: 2000;
        .drag-tools {
          display: none;
          position: absolute;
          right: 10px;
          top: 0px;
          font-size: 14px;
          z-index: 3;
          justify-content: flex-end;
          flex-direction: row;
          width: 170px;
          height: 30px;
          overflow: hidden;
          li {
            list-style: none;
            margin: 2px;
          }
        }
      }
      .mask-warp {
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.4);
        z-index: 1000;
        .el-checkbox {
          .el-checkbox__input {
            .el-checkbox__inner {
              width: 40px;
              height: 40px;
              border-radius: 20px;
              &::after {
                top: 12px;
                left: 16px;
                transform: rotate(45deg) scale(3);
              }
            }
          }
        }
      }
    }
  }
}

@media (max-width: 800px) {
  .vue-grid-layout {
    min-height: 100%;
    z-index: 100;
    display: flex !important;
    flex-direction: column;
    .vue-grid-item {
      transform: none !important;
      width: 99% !important;
      position: relative !important;
      .el-card {
        background-color: transparent !important;
      }
    }
    .el-card__body {
      &:hover {
        .drag-tools {
          display: none !important;
        }
      }
      padding: 0;
      .drag_tools_warp {
        height: 35px;
        text-align: left;
        position: absolute;
        right: 0px;
        top: 0px;
        z-index: 2000;
        .drag-tools {
          display: none;
          position: absolute;
          right: 10px;
          top: 0px;
          font-size: 14px;
          z-index: 3;
          height: 30px;
          display: flex;
          justify-content: space-between;
          flex-direction: row;
          max-width: 170px;
          overflow: hidden;
          li {
            list-style: none;
          }
        }
      }
      .mask-warp {
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.4);
        z-index: 1000;
        .el-checkbox {
          .el-checkbox__input {
            .el-checkbox__inner {
              width: 40px;
              height: 40px;
              border-radius: 20px;
              &::after {
                top: 12px;
                left: 16px;
                transform: rotate(45deg) scale(3);
              }
            }
          }
        }
      }
    }
  }
}
.dgl {
  width: 100%;
  height: auto;
  position: relative;
}
::v-deep .el-dialog__body {
  padding: 0 16px;
}
</style>

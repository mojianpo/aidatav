<template>
  <div class="dashboard theme" theme="white" ref="dashboard">
    <el-container>
      <el-aside width="200px" v-show="showAside" class="dashboard-left">
        <div class="dashboard_add">
          <span class="dashboardtitle">{{ $t('title.dashboard') }}</span>
          <span
            class="el-icon-plus"
            v-if="hasPermission(['sys:project:visualdesign'])"
            style="
              color: #409fff;
              font-size: 14px;
              font-weight: bold;
              cursor: pointer;
            "
            @click="addDashboard"
          ></span>
        </div>

        <el-dialog
          :title="$t('dashboardPlate.imp')"
          :visible.sync="impDashboardDialog"
          @close="impDashboardDialogCancel"
          :close-on-click-modal="false"
          width="450px"
        >
          <span v-html="$t('dashboardPlate.impInfo')"></span>
          <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="impDashboardDialogOk('update')">{{
              $t('common.forceUpdate')
            }}</el-button>
            <el-button type="primary" @click="impDashboardDialogOk('')">{{
              $t('common.forceAdd')
            }}</el-button>
            <el-button @click="impDashboardDialogCancel">{{
              $t('common.cancel')
            }}</el-button>
          </div>
        </el-dialog>

        <el-dialog
          :title="
            isRenameDialog
              ? $t('dashboardPlate.rename')
              : $t('dashboardPlate.addDashboard')
          "
          :visible.sync="showAddDashboardDialog"
          :close-on-click-modal="false"
          @close="cancelAddDashboard"
          width="450px"
        >
          <el-form
            :model="dashboardForm"
            ref="dashboardForm"
            :rules="dashboardrules"
            @submit.native.prevent="okAddDashboard"
            label-position="left"
          >
            <el-form-item
              :label="$t('dashboardPlate.dashboardName')"
              label-width="100px"
              prop="addDashboardName"
            >
              <el-input
                v-model="dashboardForm.addDashboardName"
                style="width: 300px"
                v-focus
              />
            </el-form-item>
            <el-form-item
              :label="$t('common.fileupload')"
              v-if="!isRenameDialog"
              label-width="100px"
            >
              <el-upload
                class="upload-file"
                ref="upload"
                :action="uploadurl"
                :accept="fileType"
                :on-change="handleChange"
                clearFiles
                :on-success="handleFileSuccess"
                :before-upload="handleFileBeforeUp"
                :limit="1"
                :file-list="fileList"
                :before-remove="beforeRemove"
              >
                <el-button
                  size="small"
                  type="primary"
                  @click="handleFileBeforeUp"
                  slot="trigger"
                  >{{ $t('common.upload') }}</el-button
                >
              </el-upload>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="okAddDashboard">{{
              $t('common.confirm')
            }}</el-button>
            <el-button @click="cancelAddDashboard">{{
              $t('common.cancel')
            }}</el-button>
          </div>
        </el-dialog>
        <el-dialog
          :title="$t('dashboardPlate.copy')"
          :visible.sync="showCopyDashboardDialog"
          :close-on-click-modal="false"
          width="450px"
        >
          <el-form
            :model="copydashboardForm"
            ref="copydashboardForm"
            :rules="copydashboardrules"
            label-position="left"
            @submit.native.prevent="okCopyDashboard"
          >
            <el-form-item
              :label="$t('dashboardPlate.dashboardName')"
              label-width="100px"
              prop="addDashboardName"
            >
              <el-input
                v-model="copydashboardForm.addDashboardName"
                style="width: 300px"
                v-focus
              />
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="okCopyDashboard">{{
              $t('common.confirm')
            }}</el-button>
            <el-button @click="cancelCopyDashboard">{{
              $t('common.cancel')
            }}</el-button>
          </div>
        </el-dialog>

        <el-dialog
          :title="$t('common.' + copytogroup.type)"
          :visible.sync="showgroupscheckdialog"
          :close-on-click-modal="false"
          width="450px"
        >
          <el-form
            :model="copytogroup"
            ref="copytogroup"
            :rules="copytodashboardrules"
            label-position="left"
            @submit.native.prevent="copytogroups"
          >
            <el-form-item
              :label="$t('dashboardPlate.dashboardName')"
              label-width="100px"
              prop="title"
            >
              <el-input v-model="copytogroup.title" v-focus />
            </el-form-item>
            <el-form-item
              :label="$t('dashboardPlate.project')"
              label-width="100px"
              prop="projectId"
            >
              <el-select
                v-model="copytogroup.projectId"
                :filterable="true"
                placeholder="请选择"
              >
                <el-option-group
                  v-for="group in groups"
                  :key="group.id"
                  :label="group.name"
                >
                  <el-option
                    v-for="item in group.projects"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  >
                  </el-option>
                </el-option-group>
              </el-select>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="okCopytogroup">{{
              $t('common.confirm')
            }}</el-button>
            <el-button @click="cancelCopytogroup">{{
              $t('common.cancel')
            }}</el-button>
          </div>
        </el-dialog>

        <ul class="dashboard_list">
          <li class="dashboard_item">
            <span class="dashboard_item_title">
              <el-input
                size="mini"
                maxlength="20"
                v-model="keyword"
                :clearable="true"
                suffix-icon="el-icon-search"
                :placeholder="$t('common.search')"
                @keyup.native="keywordSearch"
                @clear="keywordSearch"
              />
            </span>
          </li>
          <template v-for="(item, index) in dashboardList">
            <li
              class="dashboard_item"
              :key="dashboarduikey + index"
              :class="dashboardItemCss(item, index)"
              @click.stop="selectDashboardBefore(index, item)"
            >
              <span class="dashboard_item_title" :title="item.title">
                {{ item.title }}
              </span>

              <div @click.stop>
                <el-popover
                  placement="right-start"
                  width="80"
                  v-if="hasPermission(['sys:project:visualdesign'])"
                  trigger="click"
                  :open-delay="0"
                  :close-delay="0"
                  popper-class="mypopover"
                  :visible-arrow="false"
                  @show="showRightMenu(index)"
                  ref="popoverRightMenu"
                >
                  <div>
                    <div class="popoveritem">
                      <span
                        type="text"
                        class="dashboard_item_func"
                        @click="renameDashboard(index, item)"
                        ><i
                          class="iconfont bes-edit"
                          style="font-size: 14px; margin-right: 10px"
                        ></i
                        >{{ $t('common.rename') }}</span
                      >
                    </div>
                    <div class="popoveritem">
                      <span
                        type="text"
                        class="dashboard_item_func"
                        @click="copyDashboard(index, item)"
                        ><i
                          class="iconfont bes-fuzhi"
                          style="font-size: 14px; margin-right: 10px"
                        ></i
                        >{{ $t('common.copy') }}</span
                      >
                    </div>
                    <div class="popoveritem">
                      <span
                        type="text"
                        class="dashboard_item_func"
                        @click="beforeDelete(index, item)"
                        ><i
                          class="iconfont bes-shanchu"
                          style="font-size: 14px; margin-right: 10px"
                        ></i
                        >{{ $t('common.delete') }}</span
                      >
                    </div>
                    <div class="popoveritem">
                      <span
                        type="text"
                        class="dashboard_item_func"
                        @click="copyto(index, item)"
                        ><i
                          class="iconfont bes-fanhui"
                          style="font-size: 14px; margin-right: 10px"
                        ></i
                        >{{ $t('common.copyto') }}</span
                      >
                    </div>
                    <div class="popoveritem">
                      <span
                        type="text"
                        class="dashboard_item_func"
                        @click="moveto(index, item)"
                        ><i
                          class="iconfont bes-add"
                          style="font-size: 14px; margin-right: 10px"
                        ></i
                        >{{ $t('common.moveto') }}</span
                      >
                    </div>
                  </div>
                  <span
                    type="text"
                    slot="reference"
                    class="el-icon-more"
                    style="
                      color: #666666;
                      transform: rotate(90deg);
                      font-size: 14px;
                    "
                  ></span>
                </el-popover>
              </div>
            </li>
          </template>
        </ul>
      </el-aside>
      <el-main ref="dashboardmain">
        <div class="dashboard_title">
          <div style="color: #333435">{{ activeDashboardName }}</div>
          <div class="dashboard_tools" v-show="activeDashboardIndex >= 0">
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span style="display: inline-block; margin-right: 12px">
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
              <span style="display: inline-block; margin-right: 12px">
                <themes
                  :themeId="currentThemeId"
                  @themeSelectedEvent="themeSelectedEvent"
                  @bgSelectedEvent="bgSelectedEvent"
                />
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span style="display: inline-block; margin-right: 12px">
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
              <span style="display: inline-block; margin-right: 12px">
                <el-button
                  class="btn iconfont bes-yulan"
                  @click="previewDashboard"
                  >{{ $t('common.preview') }}</el-button
                >
              </span>
            </template>

            <span
              style="display: inline-block; margin-right: 12px"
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
                @exportAction="exportAction"
                @exportJsonAction="exportJsonAction"
                @exportImageAction="exportImageAction"
              ></sharemore>
            </span>
            <template
              :content="$t('watermarker.title')"
              placement="bottom"
              v-if="hasPermission(['sys:project:visualdesign'])"
            >
              <span style="display: inline-block; margin-right: 12px">
                <watermarker
                  ref="watermarker"
                  :setting="watermarkerSetting"
                ></watermarker>
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span style="display: inline-block; margin-right: 12px">
                <el-button
                  class="btn iconfont bes-fangwen"
                  @click="saveKuaizhao"
                  >{{ $t('common.snapshotsave') }}</el-button
                >
              </span>
            </template>
            <template v-if="hasPermission(['sys:project:visualdesign'])">
              <span style="display: inline-block; margin-right: 12px">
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
        <div
          class="preview_warp"
          v-if="showPreview"
          :style="{ backgroundColor: previewBackgroundColor }"
        >
          <div
            class="preview_grid_warp"
            :theme="currentThemeId"
            :compId="compId"
            ref="preview_grid_warp"
          >
            <drag-grid-layout
              :chartLayout="chartLayout"
              ref="gridLayoutPreview"
              :drag="false"
            >
            </drag-grid-layout>
          </div>
        </div>
      </el-main>
    </el-container>
    <bes-pick-dsdata />

    <form
      ref="exportform"
      style="display: none"
      method="post"
      target="_exportiframe"
      :action="exportUrl"
    >
      <input type="hidden" name="pjid" :value="pjid" />
      <input type="hidden" name="token" :value="token" />
      <input type="hidden" name="ssoToken" :value="ssoToken" />
      <input type="hidden" name="ssoSid" :value="ssoSid" />
    </form>
    <iframe
      id="_exportiframe"
      name="_exportiframe"
      style="display: none"
    ></iframe>
  </div>
</template>

<script>
import {
  _getDashboardList,
  _insertDashboard,
  _renameDashboard,
  _deleteDashboard,
  _canDeleteDashboard,
  _copyDashboard,
  _dashboardInfo,
  _updateDashboard,
  _exportDashboardUrl,
  _uploadurl,
  _exists,
  _impDashboard,
  _exportPdf,
  _exportImage,
  _getGroups,
  _moveto,
  _copyto,
} from '@/api/dashboard'

import { saveSnapshot } from '@/views/controller/snapshotdata'
import charts from '@/components/ChartList/charts'
import sharemore from '../components/sharemore'
import ChartList from '@/components/ChartList/index.vue'
import Themes from '@/components/Themes/index.vue'
import DashboardConfig from '@/components/DashboardConfig/index.vue'
import Watermarker from '@/components/Watermarker/index.vue'
import BesGridLayout from '@/components/GridLayout/index.vue'
import DragGridLayout from '@/components/GridLayout/DragGridLayout.vue'
import themeFacade from '@/utils/themeFacade'
import { msgFormat } from '@/utils/validate'
import {
  getUrlParam,
  hasPermission,
  formatBg,
  autoplayAnimate,
} from '@/utils/index'
import { Message, MessageBox, Loading } from 'element-ui'
import BesPickDsdata from '@/views/editchart/data/PickDsdata.vue'
import storage from '@/utils/storage'
import $ from 'jquery'
import MaxRuler from '@/components/MaxRuler/index.vue'

export default {
  name: 'Dashboard',
  data() {
    const nameMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('common.name')
    )
    const validateaddDashboardNameMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(nameMsg))
      } else {
        callback()
      }
    }
    const projectIdMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('dashboardPlate.project')
    )
    const validateProjectIdMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(projectIdMsg))
      } else {
        callback()
      }
    }
    return {
      loadingui: null,
      groups: [],
      copytogroup: {
        title: '',
        id: '',
        type: 'copyto',
        projectId: '',
      },
      presetLines: [],
      dashboarduikey: '' + new Date().getTime(),
      keyword: '',
      pjid: '',
      token: '',
      ssoToken: '',
      ssoSid: '',
      uploadurl: '',
      exportUrl: '',
      impAble: false,
      fileList: [],
      fileType: '.json',
      loading: false,
      drawer: false,
      showPreview: false,
      showAddDashboardDialog: false,
      impDashboardDialog: false,
      watermarkerSetting: {},
      showCopyDashboardDialog: false,
      isRenameDialog: false,
      disabledDrill: true,
      dashboardForm: {
        addDashboardName: '',
        content: null,
      },
      copydashboardForm: {
        addDashboardName: '',
      },
      curItem: {
        type: '',
        title: '',
        desc: ['', ''],
      },
      dataLst: [],
      fr: false,
      renameIndex: null,
      copyIndex: null,
      activeDashboardName: '',
      activeDashboardIndex: -1,
      dashboardList: [],
      chartLayout: [],
      tableData: [],
      dashboardrules: {
        addDashboardName: [
          {
            required: true,
            validator: validateaddDashboardNameMsg,
            trigger: 'blur',
          },
        ],
      },
      copydashboardrules: {
        addDashboardName: [
          {
            required: true,
            validator: validateaddDashboardNameMsg,
            trigger: 'blur',
          },
        ],
      },
      copytodashboardrules: {
        title: [
          {
            required: true,
            validator: validateaddDashboardNameMsg,
            trigger: 'blur',
          },
        ],
        projectId: [
          {
            required: true,
            validator: validateProjectIdMsg,
            trigger: 'blur',
          },
        ],
      },
      showgroupscheckdialog: false,
    }
  },
  computed: {
    showAside() {
      return this.$store.state.dashboard.showAside
    },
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
    previewBackgroundColor() {
      let themeId = this.currentThemeId

      return themeFacade[themeId].dashboardbg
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
    $('div.preview_grid_warp').removeClass('dcgray')
  },
  created() {
    storage.removeItem(storage.VGFS)
    storage.removeItem(storage.GFS)
    storage.setItem(storage.MODE, 'manage')
    this.uploadurl = _uploadurl()
  },
  mounted() {
    this.token = storage.getItem(storage.CUR_TOKEN) || ''
    let user = storage.getItemObj(storage.CUR_PO)
    if (user && user.ssoToken) {
      this.ssoToken = user.ssoToken
    }
    if (user && user.ssoSid) {
      this.ssoSid = user.ssoSid
    }
    this.pjid = getUrlParam('pjid') || ''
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
    document.addEventListener('keyup', (e) => {
      if (e.key === 'Escape' && this.showPreview === true) {
        this.showPreview = false
        this.$refs.watermarker.notifyChange()
      }
    })
    this.$store.commit('SET_DATACHANGED', false)
    _getGroups().then((res, rej) => {
      this.groups = res.data.items || []
      this.groups = this.groups.filter((e, i) => {
        if (!e.projects || e.projects.length === 0) {
          return false
        } else {
          return true
        }
      })
    })
  },
  watch: {
    activeDashboardIndex(val) {
      sessionStorage.setItem('activeDashboardIndex', val)
    },
  },
  methods: {
    cancelCopytogroup() {
      this.copytogroup.id = ''
      this.copytogroup.title = ''
      this.showgroupscheckdialog = false
    },
    okCopytogroup() {
      this.$refs.copytogroup.validate((valid) => {
        if (valid) {
          if (this.copytogroup.type === 'copyto') {
            _copyto(this.copytogroup).then((res) => {
              this.$message({
                type: 'success',
                duration: 2 * 1000,
                message: this.$t('action.copytoSuccess'),
              })
              this.copytogroup.id = ''
              this.copytogroup.title = ''
              this.showgroupscheckdialog = false
            })
          } else {
            _moveto(this.copytogroup).then((res) => {
              this.$message({
                type: 'success',
                duration: 2 * 1000,
                message: this.$t('action.movetoSuccess'),
              })
              this.copytogroup.id = ''
              this.copytogroup.title = ''
              this.showgroupscheckdialog = false
              this.activeDashboardIndex = 0
              this.getDashboardList()
            })
          }
        }
      })
    },
    copyto(index, item) {
      if (this.$refs.copytogroup) {
        this.$refs.copytogroup.clearValidate()
      }
      this.copytogroup.id = item.id
      this.copytogroup.title = item.title || ''
      this.copytogroup.type = 'copyto'
      this.showgroupscheckdialog = true
    },
    moveto(index, item) {
      if (this.$refs.copytogroup) {
        this.$refs.copytogroup.clearValidate()
      }
      this.copytogroup.id = item.id
      this.copytogroup.type = 'moveto'
      this.copytogroup.title = item.title || ''
      this.showgroupscheckdialog = true
    },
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
    dashboardItemCss(item, index) {
      if (index === this.activeDashboardIndex) {
        if (item._hide) {
          return 'active_dashboard hide'
        }
        return 'active_dashboard'
      } else {
        if (item._hide) {
          return 'hide'
        }
        return ''
      }
    },
    keywordSearch() {
      if (this.dashboardList) {
        for (let item of this.dashboardList) {
          if (!this.keyword || item.title.indexOf(this.keyword) >= 0) {
            item._hide = false
          } else {
            item._hide = true
          }
        }
        this.dashboarduikey = '' + new Date().getTime()
      }
    },
    hasPermission(ar) {
      return hasPermission(ar)
    },
    exportAction(dashboardId) {
      _exportPdf(dashboardId)
    },
    exportJsonAction(dashboardId) {
      this.expDashboard(this.activeDashboardIndex, { id: dashboardId })
    },
    exportImageAction(dashboardId) {
      _exportImage(dashboardId)
    },
    handleFileBeforeUp(file) {
      this.dashboardForm.content = null
      if (this.$refs.dashboardForm) {
        this.$refs.dashboardForm.clearValidate()
      }
    },
    handleFileSuccess(res, file, fileList) {
      if (res.success) {
        try {
          let dd = JSON.parse(res.content)
          if (dd) {
            this.dashboardForm.addDashboardName = dd.title || ''
            this.dashboardForm.content = dd
          }
        } catch (e) {}
      } else {
        this.$message({
          type: 'error',
          message: this.$t('action.wrongfiletype'),
        })
      }
    },
    beforeRemove() {
      this.dashboardForm.content = null
      this.fileList = []
    },
    handleChange() {},
    selectDashboardBefore(index, item) {
      this.$nextTick(() => {
        let dd = this.$refs.dashboardmain
        if (dd && dd.$children) {
          for (let c = 0; c < dd.$children.length; c++) {
            let subdd = dd.$children[c].$children
            if (subdd && subdd.length > 0) {
              for (let i = 0; i < subdd.length; i++) {
                if (subdd[i] && subdd[i].doClose) {
                  subdd[i].doClose()
                }
              }
            }
          }
        }
      })
      if (this.activeDashboardIndex === index) {
        return
      }
      let callback = () => {
        this.selectDashboard(index, item, null, true)
      }
      this.hasBoardDataChanged(callback)
      storage.setItem(storage.GFS, '')
      storage.setItem(storage.VGFS, '')
    },
    hasBoardDataChanged(callback) {
      let self = this
      let dataChanged = this.$store.state.dashboard.dataChanged
      if (dataChanged) {
        MessageBox.confirm(
          this.$t('action.leavePageDataNoSave'),
          this.$t('action.comfirm'),
          {
            confirmButtonText: this.$t('common.confirm'),
            cancelButtonText: this.$t('common.cancel'),
            type: 'warning',
            callback: (action) => {
              if (action === 'confirm') {
                this.$store.commit('SET_DATACHANGED', false)
                if (callback) {
                  callback.bind(self)()
                }
              }
            },
          }
        )
      } else {
        if (callback) {
          callback.bind(self)()
        }
      }
    },
    showRightMenu(index) {
      let vs = this.$refs.popoverRightMenu
      if (vs && vs.length > 0) {
        for (var i = 0; i < vs.length; i++) {
          if (i !== index) {
            vs[i].doClose()
          }
        }
      }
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
    onldyDashboardList() {
      _getDashboardList().then((res) => {
        let oldIndex = this.activeDashboardIndex
        let id = ''
        if (oldIndex >= 0 && this.dashboardList.length > 0) {
          id = this.dashboardList[oldIndex].id
        }
        this.dashboardList = res.data.items || []
        this.keywordSearch()
        if (id.length) {
          for (let i = 0; i < this.dashboardList.length; i++) {
            if (this.dashboardList[i].id === id) {
              this.activeDashboardIndex = i
              break
            }
          }
        }

        if (this.dashboardList.length > 0) {
          if (this.activeDashboardIndex === -1) {
            this.activeDashboardIndex = 0
            this.selectDashboard(
              this.activeDashboardIndex,
              this.dashboardList[this.activeDashboardIndex],
              true
            )
            this.$store.commit(
              'SET_ACTIVE_DASHBOARD_ITEM',
              this.dashboardList[this.activeDashboardIndex]
            )
          }
        }
      })
    },
    getDashboardList(autoSaveSnapshot) {
      this.$store.commit('SET_ACTIVE_DASHBOARD_ITEM', null)
      // 仪表板列表
      // let dashboardId = this.$route.query.dashboardId
      _getDashboardList().then((res) => {
        this.$store.commit('SET_DATACHANGED', false)
        if (res.data.code === 200) {
          this.dashboardList = res.data.items || []
          this.keywordSearch()
          if (this.$route.query.dashboardId) {
            this.dashboardList.forEach((item, index) => {
              if (item.id === this.$route.query.dashboardId) {
                this.activeDashboardIndex = index
              }
            })
            this.loading = false
          }
          if (this.dashboardList.length > 0) {
            if (this.activeDashboardIndex === -1) {
              this.activeDashboardIndex = 0
            }
            this.selectDashboard(
              this.activeDashboardIndex,
              this.dashboardList[this.activeDashboardIndex],
              true
            )
            this.$store.commit(
              'SET_ACTIVE_DASHBOARD_ITEM',
              this.dashboardList[this.activeDashboardIndex]
            )
            // let item = this.dashboardList[this.activeDashboardIndex]
            // let contentlen = 0
            // if (item.content && item.content.length > 0) {
            //   contentlen = JSON.parse(item.content).length || 0
            // }

            // let time = (contentlen - 1) / 5 + 2
            // if (this.$route.query.autoSaveSnapshot || autoSaveSnapshot) {
            //   this.loading = true
            //   setTimeout(() => {
            //     let compId = item.id || ''
            //     let compType = 1
            //     let dom = this.$refs.gridLayoutWarp
            //     saveSnapshot(compId, compType, dom, item.themeId).then(() => {
            //       this.loading = false
            //     })
            //   }, time * 1000)
            // }
          } else {
            this.activeDashboardName = ''
            this.chartLayout = []
            this.watermarkerSetting = {}
            this.$store.commit('SET_ACTIVE_DASHBOARD_ITEM', null)
            this.loading = false
          }
        }
      })
    },
    chartClick(item) {
      if (this.dashboardList.length === 0) {
        this.$message({
          type: 'error',
          duration: 3 * 1000,
          message: this.$t('dashboardPlate.noDashboard'),
        })
        return false
      } else {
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
      }
    },
    previewDashboard() {
      if (this.activeDashboardIndex < 0) {
        return
      }
      let dataChanged = this.$store.state.dashboard.dataChanged
      if (dataChanged) {
        this.chartLayout = JSON.parse(
          JSON.stringify(this.$store.state.dashboard.newLayoutList)
        )
        this.chartLayout.forEach((e) => {
          e.jsfragment =
            this.dashboardList[this.activeDashboardIndex].jsfragment
        })
        this.jsfragment =
          this.dashboardList[this.activeDashboardIndex].jsfragment
        // 预览
        this.showPreview = true
        setTimeout(() => {
          this.refreshJsfragment()
          this.$refs.watermarker.tmpChange(this.$refs.preview_grid_warp)
          let msg = this.$t('action.escExitFullScreen')

          Message({
            message: msg,
            type: 'info',
            duration: 2 * 1000,
          })
        }, 300)
      } else {
        // 预览
        this.showPreview = true
        setTimeout(() => {
          this.refreshJsfragment()
          this.$refs.watermarker.tmpChange(this.$refs.preview_grid_warp)
          let msg = this.$t('action.escExitFullScreen')

          Message({
            message: msg,
            type: 'info',
            duration: 2 * 1000,
          })
        }, 300)
      }
    },
    saveKuaizhao() {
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

      let compId = this.dashboardList[this.activeDashboardIndex].id || ''
      let compType = 1
      let dom = this.$refs.gridLayoutWarp
      saveSnapshot(
        compId,
        compType,
        dom,
        this.dashboardList[this.activeDashboardIndex].themeId
      )
        .then((res) => {
          this.$message({
            message: this.$t('action.savesnapshotSuccess'),
            duration: 2 * 1000,
            type: 'success',
          })
          if (this.loadingui && this.loadingui.close) {
            this.loadingui.close()
          }
          this.loading = false
        })
        .catch(() => {
          if (this.loadingui && this.loadingui.close) {
            this.loadingui.close()
          }
          this.loading = false
        })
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

    // 添加仪表板
    addDashboard() {
      this.showAddDashboardDialog = true
      if (this.$refs.dashboardForm) {
        this.$refs.dashboardForm.clearValidate()
      }
      this.dashboardForm.addDashboardName = ''
      this.dashboardForm.content = null
      this.isRenameDialog = false
    },
    okAddDashboard() {
      if (this.isRenameDialog) {
        this.$refs.dashboardForm.validate((valid) => {
          if (valid) {
            let data = {
              id: this.dashboardList[this.renameIndex].id,
              title: this.dashboardForm.addDashboardName,
              projectId: this.dashboardList[this.renameIndex].projectId,
            }
            _renameDashboard(data).then((res) => {
              this.dashboardForm.addDashboardName = ''
              this.dashboardForm.content = null
              if (this.$refs.dashboardForm) {
                this.$refs.dashboardForm.clearValidate()
              }
              this.showAddDashboardDialog = false
              this.getDashboardList()
            })
          }
        })
      } else {
        this.$refs.dashboardForm.validate((valid) => {
          if (valid) {
            if (this.dashboardForm.content) {
              // 进行导入
              this.impDashboard()
            } else {
              // 进行创建
              let data = {
                title: this.dashboardForm.addDashboardName,
                name: this.dashboardForm.addDashboardName,
              }
              _insertDashboard(data).then((res) => {
                if (this.$refs.dashboardForm) {
                  this.$refs.dashboardForm.clearValidate()
                }
                this.showAddDashboardDialog = false
                this.onldyDashboardList()
              })
            }
          } else {
            return false
          }
        })
      }
    },
    impDashboard() {
      // 进行创建
      let data = this.dashboardForm.content
      data['title'] = this.dashboardForm.addDashboardName

      _exists(data).then((res) => {
        if (res.data.flag) {
          // 表示已存在是否要覆盖还是新建
          this.impDashboardDialog = true
        } else {
          // 新建
          this.impDashboardDialogOk('')
        }
      })
    },
    impDashboardDialogCancel() {
      this.impDashboardDialog = false
    },
    impDashboardDialogOk(optSet) {
      let data = this.dashboardForm.content
      data['title'] = this.dashboardForm.addDashboardName
      data['optSet'] = optSet

      _impDashboard(data).then((res) => {
        if (this.$refs.dashboardForm) {
          this.$refs.dashboardForm.clearValidate()
        }
        this.impDashboardDialog = false
        this.showAddDashboardDialog = false
        this.dashboardForm.content = null
        this.fileList = []
        let po = res.data.item || {}
        if (po && po.id) {
          if (this.compId === '' || this.compId === po.id) {
            // 刷新列表 以及重新加载当前页

            this.onldyDashboardList()
            setTimeout(() => {
              this.selectDashboard(this.activeDashboardIndex, po, true)
            }, 500)
          } else {
            this.onldyDashboardList()
          }
        } else {
          this.onldyDashboardList()
        }
      })
    },
    cancelAddDashboard() {
      this.dashboardForm.addDashboardName = ''
      this.dashboardForm.content = null
      this.showAddDashboardDialog = false
      this.fileList = []
      this.$refs.dashboardForm.clearValidate('addDashboardName')
    },
    renameDashboard(index, item) {
      // 重命名
      if (this.$refs.dashboardForm) {
        this.$refs.dashboardForm.clearValidate()
      }
      this.isRenameDialog = true
      this.showAddDashboardDialog = true
      this.dashboardForm.addDashboardName = item.title
      this.renameIndex = index
      let popver = this.$refs.popoverRightMenu
      if (popver && popver.length > 0) {
        popver[index].doClose()
      }
    },
    async beforeDelete(index, item) {
      let data = {
        id: item.id,
      }
      let popver = this.$refs.popoverRightMenu
      if (popver && popver.length > 0) {
        popver[index].doClose()
      }
      _canDeleteDashboard(data).then((res) => {
        if (res.data.item === -1) {
          this.$alert(
            this.$t('dashboard.dashboardhasresultconfirm'),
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
        } else if (res.data.item === 0) {
          this.$alert(
            this.$t('dashboard.worksheethasresultconfirm'),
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
          this.$confirm(
            this.$t('dashboard.deletedashboardconfirm'),
            this.$t('dashboard.tips'),
            {
              confirmButtonText: this.$t('common.confirm'),
              cancelButtonText: this.$t('common.cancel'),
              type: 'warning',
            }
          )
            .then(() => {
              this.deleteDashboard(index, item)
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: this.$t('dashboard.canceldelete'),
              })
            })
        }
      })
    },
    deleteDashboard(index, item) {
      // 删除
      let data = {
        id: item.id,
      }

      _deleteDashboard(data).then((res) => {
        if (res.data.code === 200) {
          this.$message({
            type: 'success',
            duration: 2 * 1000,
            message: this.$t('action.deleteSuccess'),
          })
        }
        this.activeDashboardIndex = 0
        this.getDashboardList()
      })
    },
    expDashboard(index, item) {
      this.exportUrl = _exportDashboardUrl(item.id)

      const options = {
        text: '',
        lock: true,
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }

      let loadingInstance = null
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        loadingInstance.close()
        loadingInstance = null
      }
      showLoading()
      setTimeout(() => {
        this.$refs.exportform.submit()
      }, 100)

      setTimeout(closeLoading, 1000)
    },
    copyDashboard(index, item) {
      // copy
      if (this.$refs.copydashboardForm) {
        this.$refs.copydashboardForm.clearValidate()
      }
      this.showCopyDashboardDialog = true
      this.copydashboardForm.addDashboardName = ''
      this.copyIndex = index
      let popver = this.$refs.popoverRightMenu
      if (popver && popver.length > 0) {
        popver[index].doClose()
      }
    },
    okCopyDashboard() {
      this.$refs.copydashboardForm.validate((valid) => {
        if (valid) {
          let data = {
            id: this.dashboardList[this.copyIndex].id,
            title: this.copydashboardForm.addDashboardName,
            projectId: this.dashboardList[this.copyIndex].projectId,
          }
          _copyDashboard(data).then((res) => {
            this.copydashboardForm.addDashboardName = ''
            this.activeDashboardIndex = 0
            this.$route.query.dashboardId = ''
            this.showCopyDashboardDialog = false
            this.getDashboardList()
          })
        } else {
          return false
        }
      })
    },
    cancelCopyDashboard() {
      this.copydashboardForm.addDashboardName = ''
      this.showCopyDashboardDialog = false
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
        let arr = this.$refs.popoverRightMenu
        if (arr && arr.length) {
          for (let i = 0; i < arr.length; i++) {
            if (i !== index) {
              arr[i].doClose()
            }
          }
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
                if (item.content && item.content.length > 0) {
                  item.content = JSON.parse(item.content)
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
          let videoUrl = ''
          let bgVideoUrl = ''
          let ceilHeight = ''
          let iframeUrl = ''
          let dyGray = false

          if (jsfragment.config) {
            bgColor = jsfragment.config.bgColor || ''
            videoUrl = jsfragment.config.videoUrl || ''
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
          if (this.showPreview) {
            autoplayAnimate(videoUrl)
          }

          if (dyGray) {
            $('div.grid_warp').addClass('dcgray')
            $('div.preview_grid_warp').addClass('dcgray')
          } else {
            $('div.grid_warp').removeClass('dcgray')
            $('div.preview_grid_warp').removeClass('dcgray')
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
    DragGridLayout: DragGridLayout,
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
  .el-aside {
    .dashboard_add {
      display: flex;
      border-bottom: 1px solid #dcdee1;
      justify-content: space-between;
      align-items: center;
      box-sizing: border-box;
      padding: 0px 10px;
      height: 40px;
    }
    .el-dialog__wrapper {
      .el-dialog {
        width: 600px;
      }
    }
    .dashboard_list {
      box-sizing: border-box;
      height: calc(100% - 40px);
      .search_warp {
        width: 100%;
        text-align: center;
        padding: 5px 0;
      }
      .dashboard_item {
        background-color: #e8eaed;
        height: 35px;
        line-height: 35px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        padding: 0px 10px;
        cursor: pointer;
        .dashboard_item_title {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
      }
      .active_dashboard {
        background: #dcdee1;
      }
      .active_dashboard::before {
        content: '';
        width: 3px;
        height: inherit;
        background: #409fff;
        margin-left: -10px;
        position: absolute;
      }
    }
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
      }
    }
    .grid_warp {
      position: relative;
      overflow: auto;
      overflow-x: hidden;
      height: calc(100% - 45px);
      padding: 15px 0px 0px 15px;
    }
    .preview_warp {
      position: fixed;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      .preview_grid_warp {
        height: 100%;
        overflow: auto;
      }
      .close_btn {
        position: absolute;
        top: 0px;
        right: 15px;
        font-size: 30px;
        color: #333;
        z-index: 999;
      }
    }
  }
}
.dashboardtitle {
  font-size: 14px;
  color: #333435;
  letter-spacing: 0;
}
.popoveritem {
  height: 32px;
  line-height: 32px;
}
.dashboard_item_func {
  color: #333435 !important;
  cursor: pointer;
  font-size: 12px;
  &:hover {
    color: #4b6eef !important;
  }
}

.btn {
  height: 32px;
  font-size: 14px;
}
</style>
<style>
.mypopover {
  min-width: 118px;
  padding: 4px 16px;
}
</style>

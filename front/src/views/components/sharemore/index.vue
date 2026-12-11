<template>
  <div class="sharemore">
    <el-popover placement="bottom" width="80" trigger="hover" class="popover">
      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compType === 1
        "
      >
        <el-button type="text" v-preventReClick @click="exportDashboard(1)">{{
          $t('dashboardPlate.exportofd')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compType === 1
        "
      >
        <el-button type="text" v-preventReClick @click="exportDashboard(0)">{{
          $t('dashboardPlate.exportpdf')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compType === 2
        "
      >
        <el-button type="text" v-preventReClick @click="exportStoryboard(1)">{{
          $t('dashboardPlate.exportofd')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compType === 2
        "
      >
        <el-button type="text" v-preventReClick @click="exportStoryboard(0)">{{
          $t('dashboardPlate.exportpdf')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compId !== ''
        "
      >
        <el-button type="text" v-preventReClick @click="exportDashboardJson">{{
          $t('dashboardPlate.exportjson')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        :class="panjiClass"
        v-if="hideImagePdf === false && isreport && compId && compId !== ''"
      >
        <el-button type="text" v-preventReClick @click="exportReportJson">{{
          $t('dashboardPlate.exportjson')
        }}</el-button>
      </div>

      <div
        class="sharemore-button"
        :class="panjiClass"
        v-if="
          hideImagePdf === false &&
          defExportAble === false &&
          compId &&
          compId !== ' ' &&
          isreport
        "
      >
        <el-button type="text" v-preventReClick @click="exportReportboard(1)">{{
          $t('dashboardPlate.exportofd')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        :class="panjiClass"
        v-if="
          hideImagePdf === false &&
          defExportAble === false &&
          compId &&
          compId !== ' ' &&
          isreport
        "
      >
        <el-button type="text" v-preventReClick @click="exportReportboard(0)">{{
          $t('dashboardPlate.exportpdf')
        }}</el-button>
      </div>

      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compType === 1
        "
      >
        <el-button type="text" v-preventReClick @click="exportDashboardImage">{{
          $t('dashboardPlate.exportimage')
        }}</el-button>
      </div>
      <div
        class="sharemore-button"
        v-if="
          hideImagePdf === false && defExportAble && compId && compType === 2
        "
      >
        <el-button
          type="text"
          v-preventReClick
          @click="exportStoryboardImage"
          >{{ $t('dashboardPlate.exportimage') }}</el-button
        >
      </div>

      <div
        class="sharemore-button"
        :class="panjiClass"
        v-if="
          hideImagePdf === false &&
          defExportAble === false &&
          compId &&
          compId !== '' &&
          isreport
        "
      >
        <el-button
          type="text"
          v-preventReClick
          @click="exportReportboardImage"
          >{{ $t('dashboardPlate.exportimage') }}</el-button
        >
      </div>
      <div
        class="sharemore-button"
        :class="panjiClass"
        v-if="compId && compId !== '' && mode === 'manage'"
      >
        <el-button type="text" slot="reference" @click="shareOptionDialog">{{
          $t('dashboardPlate.shareurl')
        }}</el-button>
      </div>
      <span slot="reference">
        <template v-if="iconAble === true">
          <div slot="content">{{ $t('common.share') }}</div>
          <el-button type="text" class="iconfont bes-fenxiang">{{
            $t('common.share')
          }}</el-button>
        </template>
        <el-button
          v-if="iconAble === false"
          class="btn iconfont bes-fenxiang"
          >{{ $t('common.share') }}</el-button
        >
      </span>
      <div
        class="sharemore-button"
        :class="panjiClass"
        v-if="compId && compId !== '' && mode === 'edit'"
      >
        <el-button
          type="text"
          slot="reference"
          @click="shareEditOptionDialog"
          >{{ $t('dashboardPlate.shareurl') }}</el-button
        >
      </div>
      <span slot="reference">
        <template v-if="iconAble === true">
          <div slot="content">{{ $t('common.share') }}</div>
          <el-button type="text" class="iconfont bes-fenxiang">{{
            $t('common.share')
          }}</el-button>
        </template>
        <!-- <el-button
          v-if="iconAble === false"
          class="btn iconfont bes-fenxiang"
          >{{ $t('common.share') }}</el-button
        > -->
      </span>
    </el-popover>
    <el-dialog
      :title="$t('dashboardPlate.shareurl')"
      :visible.sync="showShareDashboardDialog"
      append-to-body
      :before-close="cancelShare"
      @close="closeDialog"
      @open="openDialog"
      :close-on-click-modal="false"
    >
      <el-form v-model="shareDashboardForm">
        <el-form-item
          :label="$t('dashboardPlate.access')"
          v-if="viewucp"
          label-width="100px"
        >
          <el-radio v-model="shareDashboardForm.permType" :label="0">{{
            $t('dashboardPlate.commandAccess')
          }}</el-radio>
          <el-radio v-model="shareDashboardForm.permType" :label="1">{{
            $t('dashboardPlate.anonymousAccess')
          }}</el-radio>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.url')"
          v-if="!viewucp"
          class="shareurl"
          label-width="100px"
        >
          <el-input
            disabled
            id="sharelink"
            v-model="shareDashboardForm.url"
          ></el-input>
          <el-button
            type="primary"
            v-if="shareDashboardForm.permType !== 0 && !viewucp"
            style="margin-left: 10px"
            @click="copyShareLink"
            >{{ $t('dashboardPlate.copyLink') }}</el-button
          >
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.command')"
          label-width="100px"
          class="sharcommand"
          v-if="shareDashboardForm.permType === 0 && !viewucp"
        >
          <el-input
            disabled
            id="shareword"
            v-model="shareDashboardForm.command"
            style="width: 120px"
          ></el-input>
          <el-button
            type="primary"
            v-if="!viewucp"
            style="margin-left: 10px"
            @click="copyShareLink"
            >{{
              shareDashboardForm.permType === 0
                ? $t('dashboardPlate.copyWord')
                : $t('dashboardPlate.copyLink')
            }}</el-button
          >
          <el-tag
            effect="plain"
            style="font-size: 13px; border: 0px; color: #606266"
            >{{ $t('dashboardPlate.period') }} :
            {{ periodOptions[shareDashboardForm.periodValue].label }}</el-tag
          >
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.period')"
          label-width="108px"
          v-if="viewucp"
        >
          <el-select v-model="shareDashboardForm.periodValue">
            <el-option
              v-for="item in periodOptions"
              :key="item.value"
              :value="item.value"
              :label="item.label"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.title')"
          label-width="108px"
          v-if="viewucp"
        >
          <el-input v-model="sharetitle" />
        </el-form-item>
        <el-form-item>
          <div
            ref="qrcodeUrl"
            :id="qrcodeid"
            style="margin: auto; height: 120px; width: 120px"
          ></div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" v-if="!viewucp" @click="viewShare">{{
          $t('dashboardPlate.viewShare')
        }}</el-button>
        <el-button type="primary" v-if="viewucp" @click="creatShare">{{
          $t('dashboardPlate.creatShare')
        }}</el-button>
        <el-button @click="cancelShare" v-if="viewucp">{{
          $t('dashboardPlate.cancelShare')
        }}</el-button>
        <el-button @click="cancelShare" v-if="!viewucp">{{
          $t('dashboardPlate.closeShare')
        }}</el-button>
      </div>
    </el-dialog>

    <el-dialog
      :title="$t('dashboardPlate.shareurl')"
      :visible.sync="showEditShareDashboardDialog"
      append-to-body
      :before-close="cancelShare"
      @close="closeDialog"
      @open="openDialog"
      :close-on-click-modal="false"
    >
      <el-form v-model="shareEditDashboardForm">
        <el-form-item
          :label="$t('dashboardPlate.access')"
          v-if="viewucp"
          label-width="100px"
        >
          <el-radio v-model="shareEditDashboardForm.permType" :label="0">{{
            $t('dashboardPlate.commandAccess')
          }}</el-radio>
          <el-radio v-model="shareEditDashboardForm.permType" :label="1">{{
            $t('dashboardPlate.anonymousAccess')
          }}</el-radio>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.url')"
          v-if="!viewucp"
          class="shareurl"
          label-width="100px"
        >
          <el-input
            disabled
            id="sharelink"
            v-model="shareEditDashboardForm.url"
          ></el-input>
          <el-button
            type="primary"
            v-if="shareEditDashboardForm.permType !== 0 && !viewucp"
            style="margin-left: 10px"
            @click="copyEditShareLink"
            >{{ $t('dashboardPlate.copyLink') }}</el-button
          >
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.command')"
          label-width="100px"
          class="sharcommand"
          v-if="shareEditDashboardForm.permType === 0 && !viewucp"
        >
          <el-input
            disabled
            id="shareword"
            v-model="shareEditDashboardForm.command"
            style="width: 120px"
          ></el-input>
          <el-button
            type="primary"
            v-if="!viewucp"
            style="margin-left: 10px"
            @click="copyEditShareLink"
            >{{
              shareEditDashboardForm.permType === 0
                ? $t('dashboardPlate.copyWord')
                : $t('dashboardPlate.copyLink')
            }}</el-button
          >
          <el-tag
            effect="plain"
            style="font-size: 13px; border: 0px; color: #606266"
            >{{ $t('dashboardPlate.period') }} :
            {{
              periodOptions[shareEditDashboardForm.periodValue].label
            }}</el-tag
          >
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.period')"
          label-width="108px"
          v-if="viewucp"
        >
          <el-select v-model="shareEditDashboardForm.periodValue">
            <el-option
              v-for="item in periodOptions"
              :key="item.value"
              :value="item.value"
              :label="item.label"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.title')"
          label-width="108px"
          v-if="viewucp"
        >
          <el-input v-model="sharetitle" />
        </el-form-item>
        <el-form-item>
          <div
            ref="qrcodeUrl"
            :id="qrcodeid"
            style="margin: auto; height: 120px; width: 120px"
          ></div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" v-if="!viewucp" @click="viewEditShare">{{
          $t('dashboardPlate.viewShare')
        }}</el-button>
        <el-button
          type="primary"
          v-if="viewucp"
          :disabled="shareDisabled"
          @click="creatEditShare"
          >{{ $t('dashboardPlate.creatShare') }}</el-button
        >
        <el-button
          @click="cancelEditShare"
          :disabled="shareDisabled"
          v-if="viewucp"
          >{{ $t('dashboardPlate.cancelShare') }}</el-button
        >
        <el-button @click="cancelEditShare" v-if="!viewucp">{{
          $t('dashboardPlate.closeShare')
        }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import JsPDF from 'jspdf'
import { _insertResult, _insertEditResult } from '@/api/result'
import {
  randomStr,
  imageLoad,
  getHashUrlParam1,
  getUrlParam,
} from '@/utils/index'
import domtoimage from 'dom-to-image'
import themeFacade from '@/utils/themeFacade'
import { exportOfd } from '@/views/components/sharemore/expdata.js'
import Decimal from 'decimal.js'
import QRCode from 'qrcodejs2'
import storage from '@/utils/storage'

import { Loading } from 'element-ui'

export default {
  name: 'sharemore',
  props: {
    isreport: {
      type: Boolean,
      default: function () {
        return false
      },
    },
    hideImagePdf: {
      type: Boolean,
      default: function () {
        return false
      },
    },
    defExportAble: {
      type: Boolean,
      default: function () {
        return true
      },
    },
    title: String,
    selector: {
      type: String,
      default: function () {
        return ''
      },
    },
    ignoreclass: {
      type: String,
      default: function () {
        return ''
      },
    },
    ap: Object,
    compId: String,
    compType: Number,
    iconAble: {
      type: Boolean,
      default: function () {
        return false
      },
    },
    themeId: {
      type: String,
      default: function () {
        return 'white'
      },
    },
    dashContent: {
      type: Object,
      default: function () {
        return {}
      },
    },
    waterConfig: {
      type: Object,
      default: function () {
        return {}
      },
    },
  },
  watch: {
    compId: {
      handler(val, oldVal) {},
      deep: true,
      immediate: true,
    },
  },
  data() {
    let time = new Date().getTime()
    return {
      shareDisabled: false,
      qrcodeid: 'qrcodeid' + time,
      instance: {},
      showShareDashboardDialog: false,
      showEditShareDashboardDialog: false,
      shareDashboardForm: {
        permType: 0,
        url: '',
        command: '',
        periodValue: 0,
        title: this.sharetitle,
        id: '',
      },
      shareEditDashboardForm: {
        permType: 0,
        url: '',
        command: '',
        periodValue: 0,
        title: this.sharetitle,
        id: '',
      },
      periodOptions: [
        { value: 0, label: this.$t('dashboardPlate.permanent') },
        { value: 1, label: this.$t('dashboardPlate.seven') },
        { value: 2, label: this.$t('dashboardPlate.fifteen') },
      ],
      viewucp: true,
      qrcode: null,
      sharetitle: '',
      mode: 'manage',
      groupId: '',
    }
  },
  computed: {
    periodLabelValue() {
      for (let e of this.periodOptions) {
        if (e.value === this.shareDashboardForm.periodValue) {
          return e.label
        }
      }
      return ''
    },
    panjiClass() {
      let panjiClass = ''
      if (
        getHashUrlParam1('datacoolTheme') &&
        getHashUrlParam1('datacoolTheme') === 'cMobile'
      ) {
        panjiClass = 'panji-btn-class'
      }
      return panjiClass
    },
  },
  created() {
    this.mode = storage.getItem(storage.MODE) || 'manage'
  },
  mounted() {
    if (this.qrcode) {
      if (this.qrcode.clear) {
        this.qrcode.clear()
      }
      this.qrcode = null
    }
    this.sharetitle = this.title
    // this.groupId = this.$route.query.groupId
    this.groupId = getUrlParam('groupId') || ''
  },
  methods: {
    createQrCode(url) {
      if (this.qrcode) {
        if (this.qrcode.clear) {
          this.qrcode.clear()
        }
        this.qrcode = null
      }
      let dom = this.$refs.qrcodeUrl
      if (dom) {
        dom.innerHTML = ''
        if (url && url.length > 0) {
          this.qrcode = new QRCode(this.qrcodeid, {
            width: 120,
            height: 120,
            render: 'canvas',
            text: url,
            correctLevel: QRCode.CorrectLevel.Q,
          })
          setTimeout(() => {
            let canvas = this.$refs.qrcodeUrl.querySelector('canvas')
            let img = this.$refs.qrcodeUrl.querySelector('img')
            let logo = window.g.sxlogo || '/sxlogo.svg'
            if (logo.indexOf('/') === 0) {
              logo = window.g.vue_app_media_api + logo
            }
            if (canvas && img) {
              let v = 120
              let x = v * 0.35 + 4
              let y = v * 0.35 + 4
              let lw = v * 0.3
              let lh = v * 0.3
              let logoImage = new Image()
              logoImage.src = logo
              logoImage.onload = () => {
                canvas.getContext('2d').drawImage(logoImage, x, y, lw, lh)

                img.style.display = 'none'
                canvas.style.display = 'block'
              }
            }
          }, 50)
        }
      }
    },
    setIntance(instance) {
      this.instance = instance
    },
    getPdf(title, type) {
      let dom = this.instance.$el
      if (this.selector && this.selector !== '') {
        dom = this.instance.$el.querySelector(this.selector)
      }
      const options = {
        target: dom,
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
      }

      let height = dom.scrollHeight
      let width = dom.scrollWidth
      let themeId = this.themeId
      if (!themeId || themeId === '') {
        themeId = 'white'
      }
      let bgcolor = '#fff'
      bgcolor = themeFacade[themeId].dashboardbg

      let filter = (node) => {
        if (
          this.ignoreclass &&
          this.ignoreclass !== '' &&
          node.getAttribute &&
          (node.getAttribute('class') === this.ignoreclass ||
            node.getAttribute('class') === 'el-loading-mask' ||
            node.getAttribute('class') === 'vue-ruler-section')
        ) {
          return false
        } else {
          return true
        }
      }
      showLoading()
      imageLoad(dom)
      domtoimage
        .toPng(dom, {
          style: { overflow: 'hidden' },
          height: height,
          bgcolor: bgcolor,
          filter: filter,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          // let link = document.createElement('a')
          // link.download = 'a.png'
          // link.href = pageData
          // link.click()

          // 一页pdf显示html页面生成的canvas高度;

          let pageHeight =
            new Decimal(width)
              .div(new Decimal(841.89))
              .mul(new Decimal(595.28))
              .toNumber() || 0

          let totalHeight = height

          let position = 0

          let imgWidth = 841.89

          let imgHeight =
            new Decimal(841.89)
              .div(new Decimal(width))
              .mul(new Decimal(height))
              .toNumber() || 0
          let pdf = new JsPDF('landscape', 'pt', 'a4')
          pdf.setFillColor(bgcolor)
          pdf.setDrawColor(bgcolor)
          pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
          while (totalHeight > 0) {
            pdf.addImage(
              pageData,
              'JPEG',
              0,
              position,
              imgWidth,
              imgHeight,
              '',
              'FAST'
            )
            totalHeight = totalHeight - pageHeight
            position = position - 595.28
            // 避免添加空白页
            if (totalHeight > 0) {
              pdf.addPage()
              pdf.setFillColor(bgcolor)
              pdf.setDrawColor(bgcolor)
              pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
            }
          }
          if (type) {
            let base64 = pdf.output('datauristring')
            let data = { name: title, base64: base64 }
            exportOfd(data)
          } else {
            pdf.save(title + '.pdf')
          }
          pdf = null
          closeLoading()
        })
        .catch((e) => {
          // console.log(e)
        })
    },
    exportDashboard(type) {
      // 导出仪表板或者图表组件
      let title = this.sharetitle || this.title || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      this.getPdf(title, type)
      this.$emit('exportAction', this.compId)
    },
    exportDashboardJson() {
      // 导出仪表板或者图表组件
      this.$emit('exportJsonAction', this.compId)
    },
    exportReportJson() {
      this.$emit('exportJsonAction', this.compId)
    },
    exportDashboardImage() {
      let title = this.sharetitle || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      this.$emit('exportImageAction', this.compId)
      let dom = this.instance.$el
      if (this.selector && this.selector !== '') {
        dom = this.instance.$el.querySelector(this.selector)
      }
      const options = {
        target: dom,
        text: '',
        fullscreen: true,
        background: 'rgba(0,0,0,0.1)',
      }

      let loadingInstance = null
      function showLoading() {
        loadingInstance = Loading.service(options)
      }
      function closeLoading() {
        if (loadingInstance) {
          loadingInstance.close()
        }
      }
      let height = dom.scrollHeight
      let themeId = this.themeId
      if (!themeId || themeId === '') {
        themeId = 'white'
      }
      let bgcolor = '#fff'
      bgcolor = themeFacade[themeId].dashboardbg
      let filter = (node) => {
        if (
          this.ignoreclass &&
          this.ignoreclass !== '' &&
          node.getAttribute &&
          (node.getAttribute('class') === this.ignoreclass ||
            node.getAttribute('class') === 'el-loading-mask' ||
            node.getAttribute('class') === 'vue-ruler-section')
        ) {
          return false
        } else {
          return true
        }
      }

      showLoading()
      imageLoad(dom)
      domtoimage
        .toPng(dom, {
          height: height,
          bgcolor: bgcolor,
          filter: filter,
          imagePlaceholder:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
        })
        .then((pageData) => {
          let link = document.createElement('a')
          document.body.appendChild(link)
          link.setAttribute('type', 'hidden')
          link.download = title + '.png'
          link.href = pageData
          link.click()
          setTimeout(() => {
            document.body.removeChild(link)
          }, 1000)
          closeLoading()
        })
        .catch((e) => {
          // console.log(e)
        })
    },
    exportStoryboardImage() {
      let p = this.instance.getPagesSnapshot()
      p.then((pageDatas) => {
        this._exportStoryboardImage(pageDatas)
      })
    },
    exportReportboardImage() {
      let p = this.instance.getPagesSnapshot()
      p.then((pageDatas) => {
        this._exportStoryboardImage(pageDatas)
      })
    },
    exportReportboard(type) {
      let p = this.instance.getPagesSnapshot()
      // console.log(p)
      p.then((pageDatas) => {
        this._exportReportboard(pageDatas, type)
      })
    },
    _exportStoryboardImage(pageDatas) {
      let width = 0
      let height = 0
      let whs = this.instance.getWH()
      for (let a of whs) {
        if (width === 0) {
          width = a.w
        }
        height += a.h
      }

      this.$emit('exportImageAction', this.compId)
      let len = pageDatas.length
      let canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height

      let ctx = canvas.getContext('2d')

      let title = this.sharetitle || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      let posHeight = 0
      function drawing(n) {
        if (n < len) {
          let pageData = pageDatas[n]
          let img = new Image()
          img.crossOrigin = 'Anonymous'
          img.src = pageData
          img.onload = function () {
            ctx.drawImage(img, 0, posHeight)
            posHeight += whs[n].h
            drawing(n + 1)
          }
        } else {
          let pd = canvas.toDataURL('image/png')
          let link = document.createElement('a')
          document.body.appendChild(link)
          link.setAttribute('type', 'hidden')
          link.download = title + '.png'
          link.href = pd
          link.click()
          setTimeout(() => {
            document.body.removeChild(link)
          }, 1000)

          canvas = null
        }
      }
      drawing(0)
    },

    exportStoryboard(type) {
      let p = this.instance.getPagesSnapshot()
      p.then((pageDatas) => {
        this._exportStoryboard(pageDatas, type)
      })
    },
    _exportReportboard(pageDatas, type) {
      // 导出报告板
      // 获取当前最新快
      let themeId = this.themeId
      if (!themeId || themeId === '') {
        themeId = 'white'
      }
      this.$emit('exportAction', this.compId)
      let bgcolor = '#fff'
      let pdf = new JsPDF('portrait', 'pt', [595.28, 841.89])
      let title = this.sharetitle || this.title || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      let whs = this.instance.getWH()
      for (let i = 0; i < pageDatas.length; i++) {
        let pageData = pageDatas[i]
        let pageHeight =
          new Decimal(whs[i].w)
            .div(new Decimal(595.28))
            .mul(new Decimal(841.89))
            .toNumber() || 0
        let leftHeight = whs[i].h
        let position = 0
        let imgWidth = 595.28
        let imgHeight =
          new Decimal(595.28)
            .div(new Decimal(whs[i].w))
            .mul(new Decimal(whs[i].h))
            .toNumber() || 0
        if (i > 0) {
          pdf.addPage()
        }
        pdf.setFillColor(bgcolor)
        pdf.setDrawColor(bgcolor)
        pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')

        if (leftHeight < pageHeight) {
          pdf.addImage(pageData, 'JPEG', 0, 0, imgWidth, imgHeight, '', 'FAST')
        } else {
          while (leftHeight > 0) {
            pdf.addImage(
              pageData,
              'JPEG',
              0,
              position,
              imgWidth,
              imgHeight,
              '',
              'FAST'
            )
            leftHeight -= pageHeight
            position -= 841.89
            // 避免添加空白页
            if (leftHeight > 0) {
              pdf.addPage()
              pdf.setFillColor(bgcolor)
              pdf.setDrawColor(bgcolor)
              pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
            }
          }
        }
      }

      if (type) {
        let base64 = pdf.output('datauristring')
        let data = { name: title, base64: base64 }
        exportOfd(data)
      } else {
        pdf.save(title + '.pdf')
      }
      pdf = null
    },
    _exportStoryboard(pageDatas, type) {
      // 导出故事板
      // 获取当前最新快
      // let themeId = this.themeId
      // if (!themeId || themeId === '') {
      //   themeId = 'white'
      // }
      this.$emit('exportAction', this.compId)
      let bgcolor = '#ffffffff'
      // bgcolor = themeFacade[themeId].dashboardbg
      let pdf = new JsPDF('landscape', 'pt', [841.89, 595.28])
      let title = this.sharetitle || this.title || ''
      if (title.length === 0) {
        title = '' + new Date().getTime()
      }
      let whs = this.instance.getWH()
      for (let i = 0; i < pageDatas.length; i++) {
        let bgc = ''
        if (
          this.instance &&
          this.instance.pages &&
          this.instance.pages.length > i
        ) {
          let tt = this.instance.pages[i]
          if (tt && tt.widgets && tt.widgets.length > 0) {
            let ww = tt.widgets[0]
            if (ww && ww.themeId) {
              bgc = themeFacade[ww.themeId].dashboardbg
            }
          }
        }
        if (!bgc) {
          bgc = bgcolor
        }
        if (whs[i].compType === 0) {
          let pageData = pageDatas[i]
          let pageHeight =
            new Decimal(whs[i].w)
              .div(new Decimal(841.89))
              .mul(new Decimal(595.28))
              .toNumber() || 0
          let position = 0
          let imgWidth = 841.89

          let imgHeight = 595.28
          if (i > 0) {
            pdf.addPage()
          }

          pdf.setFillColor(bgc)
          pdf.setDrawColor(bgc)
          pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
          pdf.addImage(pageData, 'JPEG', 0, 0, imgWidth, imgHeight, '', 'FAST')
        } else {
          let pageData = pageDatas[i]
          let pageHeight =
            new Decimal(whs[i].w)
              .div(new Decimal(841.89))
              .mul(new Decimal(595.28))
              .toNumber() || 0
          let leftHeight = whs[i].h
          let position = 0
          let imgWidth = 841.89
          let imgHeight =
            new Decimal(841.89)
              .div(new Decimal(whs[i].w))
              .mul(new Decimal(whs[i].h))
              .toNumber() || 0
          if (i > 0) {
            pdf.addPage()
          }
          pdf.setFillColor(bgc)
          pdf.setDrawColor(bgc)
          pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')

          if (leftHeight < pageHeight) {
            pdf.addImage(
              pageData,
              'JPEG',
              0,
              0,
              imgWidth,
              imgHeight,
              '',
              'FAST'
            )
          } else {
            while (leftHeight > 0) {
              pdf.addImage(
                pageData,
                'JPEG',
                0,
                position,
                imgWidth,
                imgHeight,
                '',
                'FAST'
              )
              leftHeight -= pageHeight
              position -= 595.28
              // 避免添加空白页
              if (leftHeight > 0) {
                pdf.addPage()
                pdf.setFillColor(bgcolor)
                pdf.setDrawColor(bgcolor)
                pdf.rect(0, position, imgWidth, pageHeight * 10, 'F')
              }
            }
          }
        }
      }

      if (type) {
        let base64 = pdf.output('datauristring')
        let data = { name: title, base64: base64 }
        exportOfd(data)
      } else {
        pdf.save(title + '.pdf')
      }
      pdf = null
    },
    shareOptionDialog() {
      const dataChanged = this.$store.state.dashboard.dataChanged || false

      const typeArr = ['', '仪表板', '故事板', '报告板']

      if (dataChanged) {
        this.$message({
          type: 'error',
          duration: 2 * 1000,
          message: typeArr[this.compType] + '有修改，请先保存',
        })
        return
      }
      this.shareDashboardForm = {
        permType: 0,
        url: '',
        command: '',
        periodValue: 0,
        title: '',
        id: '',
      }
      if (this.qrcode) {
        if (this.qrcode.clear) {
          this.qrcode.clear()
        }
        this.qrcode = null
      }
      this.showShareDashboardDialog = true
    },
    shareEditOptionDialog() {
      const dataChanged = this.$store.state.dashboard.dataChanged || false
      const typeArr = ['', '仪表板', '故事板', '报告板']

      if (dataChanged) {
        this.$message({
          type: 'error',
          duration: 2 * 1000,
          message: typeArr[this.compType] + '有修改，请先保存',
        })
        return
      }
      this.shareEditDashboardForm = {
        permType: 0,
        url: '',
        command: '',
        periodValue: 0,
        title: '',
        id: '',
      }
      if (this.qrcode) {
        if (this.qrcode.clear) {
          this.qrcode.clear()
        }
        this.qrcode = null
      }
      this.showEditShareDashboardDialog = true
    },
    buildUrl() {
      let baseUrl = window.g.vue_app_url // 获取URL
      const regex = /^(?:https?:\/\/)?([\w.-]+)(?::\d+)?/
      const matches = baseUrl.match(regex)
      if (!matches) {
        const currentUrl = window.location.origin // 获取当前网页的基本 URL（包含协议、主机名和端口号）
        baseUrl = currentUrl + baseUrl
      }
      let url = baseUrl + '/index.html#' + this.shareDashboardForm.url
      return url
    },
    buildEditUrl() {
      let url = ''
      const regex = /^(?:https?:\/\/)?([\w.-]+)(?::\d+)?/
      const matches = this.shareEditDashboardForm.url.match(regex)
      if (!matches) {
        const currentUrl = window.location.origin // 获取当前网页的基本 URL（包含协议、主机名和端口号）
        url = currentUrl + this.shareEditDashboardForm.url
      }
      url = this.shareEditDashboardForm.url
      return url
    },
    viewShare() {
      window.open(this.buildUrl(), '_blank')
    },
    viewEditShare() {
      window.open(this.buildEditUrl(), '_blank')
    },
    copyShareLink() {
      let url = this.buildUrl()
      let command = this.shareDashboardForm.command
      let permType = this.shareDashboardForm.permType
      if (permType === 0) {
        let val = ''
        if (this.sharetitle !== '' && this.sharetitle.length > 0) {
          val =
            this.sharetitle +
            ',' +
            this.$t('dashboardPlate.link') +
            ': ' +
            url +
            ',' +
            this.$t('dashboardPlate.command') +
            ': ' +
            command
        } else {
          val =
            this.$t('dashboardPlate.link') +
            ': ' +
            url +
            ',' +
            this.$t('dashboardPlate.command') +
            ': ' +
            command
        }

        let diycopy = function (event) {
          event.clipboardData.setData('text/plain', val)
          event.preventDefault()
        }
        document.addEventListener('copy', diycopy)
        document.execCommand('copy')
        document.removeEventListener('copy', diycopy)
        this.$message({
          type: 'success',
          duration: 2 * 1000,
          message: this.$t('dashboardPlate.copySuccess'),
        })
      } else {
        let val = ''
        if (this.sharetitle !== '' && this.sharetitle.length > 0) {
          val =
            this.sharetitle + ',' + this.$t('dashboardPlate.link') + ': ' + url
        } else {
          val = this.$t('dashboardPlate.link') + ': ' + url
        }

        let diycopy = function (event) {
          let clipboardData = event.clipboardData || window.clipboardData
          clipboardData.setData('text/plain', val)
          event.preventDefault()
        }
        document.addEventListener('copy', diycopy)
        document.execCommand('copy')
        document.removeEventListener('copy', diycopy)
        this.$message({
          type: 'success',
          duration: 2 * 1000,
          message: this.$t('dashboardPlate.copySuccess'),
        })
      }
      this.cancelShare()
      this.showShareDashboardDialog = false
    },
    copyEditShareLink() {
      let url = this.buildEditUrl()
      let command = this.shareEditDashboardForm.command
      let permType = this.shareEditDashboardForm.permType
      if (permType === 0) {
        let val = ''
        if (this.sharetitle !== '' && this.sharetitle.length > 0) {
          val =
            this.sharetitle +
            ',' +
            this.$t('dashboardPlate.link') +
            ': ' +
            url +
            ',' +
            this.$t('dashboardPlate.command') +
            ': ' +
            command
        } else {
          val =
            this.$t('dashboardPlate.link') +
            ': ' +
            url +
            ',' +
            this.$t('dashboardPlate.command') +
            ': ' +
            command
        }

        let diycopy = function (event) {
          event.clipboardData.setData('text/plain', val)
          event.preventDefault()
        }
        document.addEventListener('copy', diycopy)
        document.execCommand('copy')
        document.removeEventListener('copy', diycopy)
        this.$message({
          type: 'success',
          duration: 2 * 1000,
          message: this.$t('dashboardPlate.copySuccess'),
        })
      } else {
        let val = ''
        if (this.sharetitle !== '' && this.sharetitle.length > 0) {
          val =
            this.sharetitle + ',' + this.$t('dashboardPlate.link') + ': ' + url
        } else {
          val = this.$t('dashboardPlate.link') + ': ' + url
        }

        let diycopy = function (event) {
          let clipboardData = event.clipboardData || window.clipboardData
          clipboardData.setData('text/plain', val)
          event.preventDefault()
        }
        document.addEventListener('copy', diycopy)
        document.execCommand('copy')
        document.removeEventListener('copy', diycopy)
        this.$message({
          type: 'success',
          duration: 2 * 1000,
          message: this.$t('dashboardPlate.copySuccess'),
        })
      }
      this.cancelEditShare()
      this.showEditShareDashboardDialog = false
    },
    creatShare() {
      this.viewucp = false
      let data = {
        compId: this.compId,
        title: this.sharetitle,
        periodValue: this.shareDashboardForm.periodValue,
        permType: this.shareDashboardForm.permType,
        compType: this.compType,
      }
      this.$emit('shareAction', this.compId)
      if (this.shareDashboardForm.permType === 0) {
        data.command = randomStr(4)
      } else {
        data.command = ''
      }
      data.url = '/sharepage'
      data.id = this.shareDashboardForm.id
      data.ap = this.ap
      this.shareDashboardForm.command = data.command
      _insertResult(data).then((res) => {
        let tem = res.data.item
        this.shareDashboardForm.url = tem.url
        this.shareDashboardForm.id = tem.id

        this.createQrCode(this.buildUrl())
      })
    },
    async creatEditShare() {
      this.shareDisabled = true
      let data = {
        compId: this.compId,
        title: this.sharetitle,
        periodValue: this.shareEditDashboardForm.periodValue,
        permType: this.shareEditDashboardForm.permType,
        compType: this.compType,
        content: JSON.stringify(this.dashContent),
        groupId: this.groupId,
      }

      this.$emit('shareAction', this.compId)
      if (this.shareEditDashboardForm.permType === 0) {
        data.command = randomStr(4)
      } else {
        data.command = ''
      }
      // data.url = '/previewpage'
      data.id = this.shareEditDashboardForm.id
      data.ap = this.ap
      this.shareEditDashboardForm.command = data.command
      _insertEditResult(data)
        .then((res) => {
          let tem = res.data.item
          let baseUrl = window.g.vue_app_url // 获取URL
          // 使用正则表达式匹配域名部分是否存在端口和 IP
          const regex = /^(?:https?:\/\/)?([\w.-]+)(?::\d+)?/
          const matches = baseUrl.match(regex)
          if (!matches) {
            // 如果没有匹配到端口和 IP，则获取当前浏览器的 IP 和端口，并拼接在 AI URL 前面
            const currentUrl = window.location.origin // 获取当前网页的基本 URL（包含协议、主机名和端口号）
            baseUrl = currentUrl + baseUrl
          }
          // 192.168.0.74:8888/datacool-dvc/dvi/index.html?groupId=default#/previewpage?d=fc06831a841c45d78bda9b360f0aae33&t=bes&groupId=default&c=2GY2
          this.shareEditDashboardForm.url =
            baseUrl +
            '/index.html?groupId=' +
            this.groupId +
            '#/previewpage?' +
            'd=' +
            tem.id +
            '&t=' +
            this.$route.query.t +
            // '&groupId=' +
            // this.groupId +
            ''
          this.shareEditDashboardForm.id = tem.id
          console.log('window.g.vue_app_url', window.g.vue_app_url)
          console.log('baseUrl', baseUrl)
          this.createQrCode(this.buildEditUrl())
          // this.showEditShareDashboardDialog = false
          this.$message({
            type: 'success',
            duration: 2 * 1000,
            message: this.$t('dashboardPlate.shareSuccess'),
          })
          this.shareDisabled = false
          this.viewucp = false
        })
        .catch((e) => {
          this.$message({
            type: 'error',
            duration: 2 * 1000,
            message: this.$t('action.execFail'),
          })
        })
    },
    cancelShare(done) {
      this.showShareDashboardDialog = false
      this.viewucp = true
      if (done) {
        done()
      }
    },
    cancelEditShare() {
      this.showEditShareDashboardDialog = false
      this.viewucp = true
    },
    closeDialog() {
      this.sharetitle = ''
    },
    openDialog() {
      if (this.sharetitle === '') {
        this.sharetitle = this.title
      }
    },
  },
  beforeDestroy() {
    this.qrcode = null
    this.instance = null
  },
}
</script>

<style lang="scss" scoped>
.sharemore {
  display: inline-block;
}
.sharemore-button {
  ::v-deep .el-button--text {
    color: #666 !important;
    background-color: transparent;
    border-color: transparent;
    &:hover {
      color: #4b6eef !important;
      background-color: transparent;
      border-color: transparent;
    }
  }
}
.panji-btn-class {
  ::v-deep .el-button--text {
    color: #666 !important;
    background-color: transparent;
    border-color: transparent;
    &:hover {
      color: #19bbff !important;
      background-color: transparent;
      border-color: transparent;
    }
  }
}
.btn {
  height: 32px;
  font-size: 14px;
}
::v-deep .el-popover {
  padding: 0 12px;
}
.grid_warp
  > div
  > div.grid_warp
  > div
  > div.vue-grid-layout
  > div:nth-child(1)
  > div
  > div
  > div.drag_tools_warp
  > ul
  > li:nth-child(2)
  > span
  > div
  > span
  > span
  > button {
  color: #979797;
  background-color: transparent;
  border-color: transparent;
}
.sharemore .popover- > div {
  color: #333435;
}
::v-deep .el-dialog__body > form > div:nth-child(1) {
  background: #f1f3f5;
  border: 1px solid #dde1e8;
}
::v-deep .el-dialog__body > form > div:nth-child(2) > label {
  text-align: left;
  padding-left: 33px;
}
::v-deep .el-dialog__body {
  padding: 10px 20px;
}
.shareurl {
  background: #fff !important;
  border: none !important;
}
::v-deep .shareurl .el-form-item__label,
::v-deep .shareperiod .el-form-item__label {
  text-align: left;
}
::v-deep .shareurl .el-form-item__content {
  display: flex;
}
</style>

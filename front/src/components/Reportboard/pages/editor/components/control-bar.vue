<template>
  <div class="components-contrl-bar">
    <!-- <el-tooltip
      :content="$t('common.undo')"
      placement="bottom"
      v-if="hasPermission(['sys:project:visualdesign'])"
    >
      <span style="display: inline-block; margin-right: 14px">
        <el-button
          class="btn iconfont bes-chexiao1"
          :class="{ disabled: !canUndo, panjiClass }"
          @click="editorUndo"
          >撤销</el-button
        >
      </span>
    </el-tooltip>
    <el-tooltip
      :content="$t('common.redo')"
      placement="bottom"
      v-if="hasPermission(['sys:project:visualdesign'])"
    >
      <span
        style="display: inline-block; margin-right: 14px"
        :class="{ disabled: !canRedo }"
      >
        <el-button
          class="btn iconfont bes-chexiao1"
          :class="{ disabled: !canRedo, panjiClass }"
          @click="editorRedo"
          >重做</el-button
        >
      </span>
    </el-tooltip> -->

    <el-tooltip :content="$t('dashboardconfig.authAble')" placement="bottom">
      <div style="display: inline-block; margin-right: 14px">
        <el-switch
          v-model="authAble0"
          :active-color="activeColor"
          active-text=""
          @change="changeAuthAble"
        ></el-switch>
      </div>
    </el-tooltip>

    <span style="margin-right: 14px">
      <sharemore
        :title="activereportboardName"
        :defExportAble="false"
        ref="sharemore"
        selector=".page-preview-wrapper"
        :isreport="true"
        ignoreclass=""
        :compId="reportId"
        :compType="3"
        :dashContent="activereportboardList"
        @exportAction="exportAction"
        @exportJsonAction="exportJsonAction"
        @exportImageAction="exportImageAction"
        @shareAction="shareAction"
      ></sharemore>
    </span>
    <el-tooltip :content="$t('common.preview')" placement="bottom">
      <span style="display: inline-block; margin-right: 14px">
        <el-button
          class="btn iconfont bes-yulan"
          :class="panjiClass"
          @click="previewreportboard"
          >预览</el-button
        >
      </span>
    </el-tooltip>
    <template v-if="hasPermission(['sys:project:visualdesign'])">
      <span style="display: inline-block; margin-right: 12px">
        <el-button class="btn iconfont bes-fangwen" @click="getPagesSnapshot">{{
          $t('common.snapshotsave')
        }}</el-button>
      </span>
    </template>
    <!-- <UploadPsd @upload-success="uploadSuccessPsd">
      <div class="button-item">
        <i class="iconfont iconps"></i>
        <p>导入psd</p>
      </div>
    </UploadPsd> -->
    <!-- <div class="button-item" @click="showPreview">
      <i class="iconfont iconyulan"></i>
      <p>预览保存</p>
    </div> -->
    <el-tooltip :content="$t('common.save')" placement="bottom">
      <span style="display: inline-block; margin-right: 14px">
        <el-button
          class="btn iconfont bes-baocun1"
          :class="panjiClass"
          @click="save"
          :style="btnStyle"
          >保存
        </el-button>
      </span>
    </el-tooltip>
    <!-- <div class="button-item"
         @click="getPagesSnapshot"
         v-if="hasPermission(['sys:project:visualdesign'])">
      <i class="iconfont iconbaocun"></i>
      <p>导出</p>
    </div> -->

    <!--<div class="button-item" @click="publishFn">-->
    <!--<i class="iconfont iconfabu"></i>-->
    <!--<p>发布</p>-->
    <!--</div>-->
    <!-- <div class="button-item" @click="cancelFn">
      <i class="iconfont icontuichu"></i>
      <p>退出</p>
    </div> -->
    <form
      ref="exportform"
      style="display: none"
      method="post"
      target="_exportreportiframe"
      :action="exportUrl"
    >
      <input type="hidden" name="pjid" :value="pjid" />
      <input type="hidden" name="token" :value="token" />
      <input type="hidden" name="ssoToken" :value="ssoToken" />
      <input type="hidden" name="ssoSid" :value="ssoSid" />
    </form>
    <iframe
      id="_exportreportiframe"
      name="_exportreportiframe"
      style="display: none"
    ></iframe>
  </div>
</template>

<script>
/*eslint-disable */
import { mapGetters, mapActions } from 'vuex'
import { getHashUrlParam1, hasPermission, getUrlParam } from '@/utils/index'

import sharemore from '@/views/components/sharemore'
import { _exportPdf, _exportImage, _exportReportUrl } from '@/api/report'
import Storage from '@/utils/storage'
import { Loading } from 'element-ui'
import bus from '@/utils/bus.js'

export default {
  components: {
    sharemore,
  },
  props: {
    width: {
      type: Number,
      default: 1018,
    },
    height: {
      type: Number,
      default: 1439,
    },
    // 是否loading
    loading: {
      type: Boolean,
      default: false,
    },
    authAble: {
      type: Boolean,
      default: false,
    },
    scale: {
      type: Number,
      default: 1,
    },
    activereportboardName: {
      type: String,
      default: '',
    },
    reportId: {
      type: String,
      default: '',
    },
    activereportboardList: {
      type: Object,
      default: {},
    },
  },
  watch: {
    width: {
      handler(val, oldVal) {
        this.width0 = val
      },
      immediate: true,
    },
    height: {
      handler(val, oldVal) {
        this.height0 = val
      },
      immediate: true,
    },
    authAble: {
      handler(val, oldVal) {
        this.authAble0 = val
      },
      immediate: true,
    },
  },
  data() {
    return {
      width0: 0,
      height0: 0,
      // 画板缩放
      scaleValue: 1.4,
      exportUrl: '',
      token: '',
      ssoToken: '',
      ssoSid: '',
      pjid: '',
      authAble0: false,
    }
  },
  computed: {
    ...mapGetters(['canUndo', 'canRedo']),
    btnStyle() {
      let style = {}
      if (
        getHashUrlParam1('datacoolTheme') &&
        getHashUrlParam1('datacoolTheme') === 'cMobile'
      ) {
        style['background'] = '#19bbff'
        style['border-color'] = '#19bbff'
        style['color'] = '#fff'
      }
      return style
    },
    activeColor() {
      if (
        getHashUrlParam1('datacoolTheme') &&
        getHashUrlParam1('datacoolTheme') === 'cMobile'
      ) {
        return '#19bbff'
      }
      return '#4B6EEF'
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
    this.scaleValue = this.scale
  },
  mounted() {
    this.token = Storage.getItem(Storage.CUR_TOKEN) || ''
    let user = Storage.getItemObj(Storage.CUR_PO)
    if (user && user.ssoToken) {
      this.ssoToken = user.ssoToken
    }
    if (user && user.ssoSid) {
      this.ssoSid = user.ssoSid
    }
    this.pjid = getUrlParam('pjid') || ''
    this.t = this.$route.query.t
    bus.$on('updateScale', (e) => {
      this.$emit('update:scale', e / 100)
    })
    bus.$on('changeShensuo', (e) => {
      this.updateScale(e.type, e.value)
    })
  },
  methods: {
    saveKuaizhao() {
      //
    },
    changeW() {
      this.$emit('changeW', this.width0)
    },
    changeH(e) {
      this.$emit('changeH', this.height0)
    },
    changeAuthAble() {
      this.$emit('changeAuthAble', this.authAble0)
    },
    exportJsonAction(id) {
      this.exportUrl = _exportReportUrl(id, this.t)
      const options = {
        text: '',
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
    setSharemoreInstance(dom) {
      this.$refs.sharemore.setIntance(dom)
    },
    exportAction(id) {
      _exportPdf(id)
    },
    shareAction() {},
    exportImageAction(id) {
      _exportImage(id)
    },
    // getPagesSnapshot () {
    //   this.$emit('parentGetPagesSnapshot')
    // },

    hasPermission(ar) {
      return hasPermission(ar)
    },
    ...mapActions(['editorUndo', 'editorRedo']),
    // /**
    //* 更新画板大小
    //* /
    updateScale(type, value) {
      if (type === 'plus') {
        this.scaleValue =
          this.scaleValue + (value || 0.1) > 2
            ? 2
            : this.scaleValue + (value || 0.1)
      } else if (type === 'reduce') {
        this.scaleValue =
          this.scaleValue - (value || 0.1) > 0.2
            ? this.scaleValue - (value || 0.1)
            : 0.2
      } else if (type === 'reset') {
        this.scaleValue = value || 1
      }

      this.$emit('update:scale', this.scaleValue)
    },
    /**
     * 获取psd数据
     */
    // uploadSuccessPsd (dataList) {
    //   this.$emit('import-psd-data', dataList)
    // },
    // /**
    //* 点击保存按钮
    //* /
    save() {
      this.$emit('save')
    },
    // /**
    //* 显示预览
    //* /
    showPreview() {
      this.$emit('showPreview')
    },
    // /**
    //* 发布
    //* /
    publishFn() {
      this.$emit('publish')
    },
    getPagesSnapshot() {
      return this.$parent.getPagesSnapshot()
    },
    previewreportboard() {
      this.$emit('previewreportboard')
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.components-contrl-bar {
  display: inline-block;
  z-index: 3;
  // padding: 2px 12px;
  height: 30px;
  .disabled {
    cursor: not-allowed;
    color: $gray !important;
  }
  .button-item {
    display: inline-block;
    width: 68px;
    cursor: pointer;
    text-align: center;
    vertical-align: bottom;
    font-size: 14px;
    transition: color 0.28s, transform 0.28s;
    user-select: none;
    &.scale-wrappper {
      width: 110px;
      margin-right: 10px;
      &:hover {
        color: inherit;
        transform: none;
      }
      & > .scale-btn {
        display: inline-block;
        vertical-align: middle;
        padding: 6px 2px;
        font-size: 20px;
        transition: all 0.28s;
        &:hover {
          color: $primary;
        }
      }
    }
    &:hover {
      color: $primary;
      transform: scale(1.02);
      font-weight: bold;
    }

    & > i {
      font-size: 18px;
      display: inline-block;
      transition: all 0.28s;
    }
    & > p {
      font-size: 14px;
    }
  }
}
.panji-btn-class:focus,
.panji-btn-class:hover {
  color: #19bbff;
  border-color: #19bbff;
  background-color: transparent;
}
.scale-input {
  display: inline-block;
  position: relative;
  padding: 7px 0;
  width: 46px;
  font-size: 14px;
  text-align: center;
  cursor: pointer;
  white-space: nowrap;
  border-radius: 17px;
  margin: 0 4px;
  &:hover {
    background: #dfdfdf;
  }
}
</style>

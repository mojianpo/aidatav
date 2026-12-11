<template>
  <div class="report-with-bar-btn" style="height: 100%; width: 100%">
    <div
      class="btn-list"
      style="
        width: 100%;
        height: 48px;
        background: #ffffff;
        box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.08);
        position: relative;
        z-index: 3;
        background-color: #f1f4f5;
      "
    >
      <div class="control-bar-wrapper">
        <div style="color: #333435; font-size: 15px">
          {{ activereportboardName }}
        </div>
        <controlBar
          ref="controlBar"
          :scale.sync="canvasConfig.scale"
          @showPreview="showPreviewFn"
          @cancel="cancelFn"
          @publish="publishFn"
          :width="width"
          :height="height"
          :authAble="authAble"
          :wh="[width, height]"
          @changeW="changeW"
          @changeH="changeH"
          @changeAuthAble="changeAuthAble"
          :activereportboardName="activereportboardName"
          :reportId="reportId"
          :activereportboardList="activereportboardList"
          @getPagesSnapshot="getPagesSnapshot"
          @previewreportboard="previewreportboard"
          @save="saveFn"
        />
      </div>
    </div>
    <div class="page-editor editor-wrapper">
      <!--左侧导航-->
      <div class="editor-side-bar border-R">
        <el-tabs
          tab-position="top"
          v-model="activeSideBar"
          style="height: 100%; width: 100%"
        >
          <el-tab-pane
            v-for="(item, index) in sidebarMenus"
            :key="index"
            :name="item.value"
            style="width: 100%"
          >
            <!-- <el-tooltip
            slot="label"
            class="item"
            effect="dark"
            :content="item.label"
            placement="right"
          >
            <i :class="item.elementUiIcon"></i>
          </el-tooltip> -->
            <span
              slot="label"
              style="
                display: inline-block;
                width: 100%;
                text-align: center;
                background-color: #fff;
              "
              >{{ item.label }}</span
            >
            <div class="editor-page-edit-wrapper">
              <componentLibs v-if="activeSideBar === 'componentLibs'" />
              <pageManage v-if="activeSideBar === 'pageManage'" />
              <templateLibs v-if="activeSideBar === 'templateLibs'" />
            </div>
          </el-tab-pane>
        </el-tabs>
        <!--组件&页面&模板-->
      </div>

      <!--页面编辑区域-->
      <div class="editor-main">
        <div
          style="
            width: 100%;
            height: 3%;
            background-color: #ffffff;
            position: absolute;
            bottom: 50px;
            z-index: 999;
          "
        >
          <el-form
            label-width="60px"
            label-position="left"
            :inline="true"
            style="text-align: right; margin-right: 15px"
          >
            <el-form-item label="参考线">
              <el-switch
                v-model="cankaoxian"
                active-color="#4B6EEF"
                active-text=""
                @change="cankaoxianChanged"
              ></el-switch>
            </el-form-item>
            <el-form-item label="">
              <div style="display: flex; align-items: center">
                <span
                  class="iconfont el-icon-minus"
                  style="
                    display: inline-block;
                    margin-right: 10px;
                    cursor: pointer;
                  "
                  @click="changeShensuo({ type: 'reduce', value: 0.1 })"
                ></span>
                <el-slider
                  :style="{ width: '80px' }"
                  :min="0.2"
                  :max="1.5"
                  :step="0.01"
                  :format-tooltip="(e) => (e ? e.toFixed(2) : '')"
                  v-model="canvasConfig.scale"
                  @change="shensuoChanged"
                ></el-slider>
                <span
                  class="iconfont el-icon-plus"
                  style="
                    display: inline-block;
                    margin-left: 10px;
                    cursor: pointer;
                  "
                  @click="changeShensuo({ type: 'plus', value: 0.1 })"
                ></span>
              </div>
            </el-form-item>
          </el-form>
        </div>
        <editorPan
          ref="editorPan"
          :scale.sync="canvasConfig.scale"
          :cankaoxian="cankaoxian"
        />
      </div>
      <!--属性编辑区域-->
      <div class="el-attr-edit-wrapper scrollbar-wrapper">
        <el-tabs
          v-model="activeAttr"
          stretch
          v-if="activeElementUUID"
          type="border-card"
        >
          <el-tab-pane label="属性" name="属性">
            <attrEdit :canvasConfig="canvasConfig"></attrEdit>
          </el-tab-pane>
        </el-tabs>
        <el-tabs v-model="activeAttr2" stretch v-else type="border-card">
          <el-tab-pane label="页面设置" name="页面属性">
            <pageAttrEdit
              @changeW="changeW"
              @changeH="changeH"
              :width="width"
              :height="height"
            ></pageAttrEdit>
          </el-tab-pane>
        </el-tabs>
      </div>
      <!--预览-->
      <!-- <previewPage
            v-if="showPreview"
            :pageData="projectData"
            :pageId="pageData.id"
            @closePreview="showPreview = false"
            @publishFn="publishFn"
            @saveFn="saveFn"></previewPage> -->
      <!--我的图片-->
      <imageLibs />
      <div class="preview_warp" v-if="showPreview">
        <reportPreview
          :pages="pages"
          :width="width || 1018"
          :height="height || 1439"
          :hideTip="false"
          ref="reportpreview"
        />
      </div>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
import componentLibs from './components/component-libs/Index'
import pageManage from './components/page-manage'
import templateLibs from './components/template-libs'
import editorPan from './components/editor-panel/Index'
// 属性编辑相关组件
import attrEdit from './components/attr-configure/attr-edit'
import animationEdit from './components/attr-configure/animation-edit'
import eventEdit from './components/attr-configure/event-edit'
import pageAttrEdit from './components/attr-configure/page-attr-edit'
import scriptEdit from './components/attr-configure/script-edit'

import controlBar from './components/control-bar'

import previewPage from './components/preview'
import imageLibs from '../../image-libs.vue'
import { _saveSnapshot } from '@/api/snapshot'
import bus from '@/utils/bus'

import { mapState } from 'vuex'
import $ from 'jquery'
// import html2canvas from 'html2canvas'

import { getPageDetail, updatePage } from '@/api/report'

import $config from '../../config/index'
import domtoimage from 'dom-to-image'
import { Loading } from 'element-ui'
import { imageLoad, getHashUrlParam1 } from '@/utils/index'
import reportPreview from '@/components/Reportboard/pages/editor/reportPreview.vue'

// import themeFacade from '@/utils/themeFacade'

export default {
  components: {
    reportPreview,
    componentLibs,
    pageManage,
    templateLibs,
    imageLibs,
    editorPan,
    attrEdit,
    animationEdit,
    eventEdit,
    pageAttrEdit,
    scriptEdit,
    controlBar,
    previewPage,
  },
  data() {
    return {
      width: 1018,
      height: 1439,
      authAble: false,
      pages: [],
      showPreview: false,
      whs: [],
      exportInterval: 5000,
      loadingins: {},
      cutgenerate: {},
      loadend: false,
      pagewidth: $config.canvasH5Width,
      imgtoload: [],
      pagetoimage: [],
      reportId: '',
      activereportboardName: '',
      activeAttr: '属性',
      activeAttr2: '页面属性',
      activeSideBar: 'componentLibs',
      sidebarMenus: [
        {
          label: '组件列表',
          value: 'componentLibs',
          elementUiIcon: 'el-icon-s-operation',
        },
        {
          label: '页面管理',
          value: 'pageManage',
          elementUiIcon: 'el-icon-document',
        },
      ],
      canvasConfig: {
        scale: 1.0,
      },
      cankaoxian: true,
      shensuo: 100,
      activereportboardList: {},
    }
  },
  computed: {
    ...mapState({
      projectData: (state) => state.editor.projectData,
      activePageUUID: (state) => state.editor.activePageUUID,
      activeElementUUID: (state) => state.editor.activeElementUUID,
    }),
  },
  props: {
    pageData: Object,
  },
  watch: {
    pageData: {
      handler(val, oldVal) {
        this.initPageData()
      },
      deep: true,
      immediate: true,
    },
  },
  mounted() {
    this.$refs.controlBar.setSharemoreInstance(this)
    document.addEventListener('keyup', (e) => {
      if (e.keyCode === 27 && this.showPreview === true) {
        this.showPreview = false
      }
    })

    const showPreview = this.$route.query.showPreview
    if (showPreview === 'true') {
      this.showPreview = true
    } else {
      this.showPreview = false
    }
    this.$nextTick(() => {
      this.setTabStyle()
    })
  },
  created() {},
  methods: {
    changeShensuo(e) {
      bus.$emit('changeShensuo', e)
    },
    shensuoChanged(e) {
      // bus.$emit('updateScale', e)
    },
    cankaoxianChanged(e) {
      bus.$emit('toggleGuides', e)
    },
    setTabStyle() {
      if (
        getHashUrlParam1('datacoolTheme') &&
        getHashUrlParam1('datacoolTheme') === 'cMobile'
      ) {
        $('.el-tabs__active-bar').css('background-color', '#19bbff')
        $('#tab-属性').css('color', '#19bbff')
        $('#tab-pageManage').css('color', '#19bbff')
        $('#tab-componentLibs').css('color', '#19bbff')
      }
    },
    changeW(v) {
      this.projectData.width = v
      this.width = v
    },
    changeH(v) {
      this.projectData.height = v
      this.height = v
    },
    changeAuthAble(v) {
      let obj = JSON.parse(this.projectData.jsfragment || '{}')
      obj.authAble = v
      this.projectData.jsfragment = JSON.stringify(obj)
    },
    // /**
    // * 初始化页面数据
    // */
    initPageData() {
      if (this.pageData && this.pageData.id) {
        getPageDetail({ id: this.pageData.id })
          .then((res) => {
            this.activereportboardList = res.data.item
            res.data.item.pages = JSON.parse(res.data.item.content) || []
            this.activereportboardName = res.data.item.title
            this.reportId = res.data.item.id
            this.$store.dispatch('setPrjectData', {
              ...res.data.item,
            })
            this.pages = res.data.item.pages
            this.width = res.data.item.width || 1018
            this.height = res.data.item.height || 1439
            if (res.data.item.jsfragment) {
              try {
                let jsfragmen = JSON.parse(res.data.item.jsfragment)
                this.authAble = jsfragmen.authAble ? jsfragmen.authAble : false
              } catch (error) {}
            }
          })
          .catch(() => {})
      } else {
        this.$store.dispatch('setPrjectData', {})
      }
    },
    // /**
    // * 保存
    // */
    saveFn() {
      // await this.screenshots()
      // 提交数据再预览
      this.projectData.content = JSON.stringify(this.projectData.pages)
      updatePage({ ...this.projectData }).then((res) => {
        // this.showPreview = true
        if (res.data.msg && res.data.msg === 'success') {
          this.$message.success({ message: '已成功保存!', duration: 1000 })
          bus.$emit('reportSave', { message: 'saveOk' })
          bus.$emit('reportSaveIndex', { message: 'saveOk' })
          bus.$emit('reportSaveClearRedo', { message: 'saveOk' })
        }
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
          this.$store.dispatch('setExisChange', false)
          this.$store.commit('SET_DATACHANGED', false)
        }, 600)
        setTimeout(closeLoading, 1000)
      })
    },
    // /**
    // * 保存
    // */
    async publishFn() {
      // 提交数据再预览
      let data = { ...this.projectData }
      data.isPublish = true
      data.content = JSON.stringify(data.pages)
      updatePage({ ...data }).then(() => {
        this.$message.success({ message: '已成功保存!', duration: 1000 })
        // this.showPreview = false
        this.$router.push({ name: 'pageList' })
      })
    },
    async showPreviewFn() {
      // 提交数据再预览
      this.projectData.content = JSON.stringify(this.projectData.pages)
      updatePage({ ...this.projectData }).then(() => {
        // this.showPreview = true
        this.$message.success('已成功保存!')
      })
    },
    // /**
    //* 退出
    //* /
    cancelFn() {
      this.$confirm('确认退出编辑?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.$router.push({ name: 'Home' })
        })
        .catch(() => {})
    },
    // /**
    //* 提供截屏作为项目主图
    //* /
    // screenshots () {
    //   const el = document.querySelector('#canvas-panel')
    //   return new Promise((resolve, reject) => {
    //     html2canvas(el, { proxy: `${$config.baseURL}/common/html2canvas/corsproxy` }).then(canvas => {
    //       const dataUrl = canvas.toDataURL('image/jpeg', 0.6)
    //       const blob = this.$mUtils.dataURItoBlob(dataUrl)
    //       const file = new window.File([blob], +new Date() + '.png', { type: 'image/png' })
    //       let params = new FormData()
    //       params.append('file', file)
    //       this.$axios.post('/common/uploadFile', params).then(res => {
    //         // 替换主图链接
    //         this.projectData.coverImage = res.body
    //         resolve(res.body)
    //       }).catch(err => {
    //         reject(err)
    //       })
    //     })
    //   })
    // },
    getNextPageuuid() {
      let curuuid = this.$store.state.activePageUUID
      let index = -1
      if (!this.pageData.pages) {
        this.pageData.pages = JSON.parse(this.pageData.content) || []
      }
      this.pageData.pages.forEach((e, i) => {
        if (e.uuid === curuuid) {
          index = i
        }
      })
      if (index >= 0) {
        index = (index + 1) % this.pageData.pages.length
        curuuid = this.pageData.pages[index].uuid
      }
      return curuuid
    },
    getPagesSnapshot() {
      const reportId = this.reportId
      let self = this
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
      }
      let dom = this.$refs.editorPan.$el.querySelector('.page-preview-wrapper')
      let w = dom.clientWidth
      this.whs = []
      function isIframeSameOrigin(iframeElement) {
        try {
          // 尝试访问iframe的内容
          var content = iframeElement.contentWindow.document
          return true // 没有异常，同源
        } catch (e) {
          return false // 出现异常，不同源
        }
      }

      function d2Image(uuid) {
        let height = dom.scrollHeight || dom.height
        let compType = 3
        self.whs.push({ w: w, h: height, compType: compType })
        let style = window.getComputedStyle(dom)
        let backgroundColor =
          style.getPropertyValue('background-color') || '#fff'
        let bgcolor = backgroundColor || '#fff'
        // var iframes = dom.querySelectorAll('iframe')
        // const sameOris = []
        // if (iframes && iframes.length > 0) {
        //   iframes.forEach((e) => {
        //     try {
        //       const content = e.contentWindow.document
        //       sameOris.push(e)
        //     } catch (e) {
        //       return false
        //     }
        //   })

        //   sameOris.forEach((e) => {
        //     var iframeDocument = e.contentDocument || e.contentWindow.document

        //     // 创建一个临时元素来存放iframe的内容
        //     var tempDiv = document.createElement('div')
        //     tempDiv.innerHTML = iframeDocument.documentElement.innerHTML

        //     // 替换原来的iframe
        //     e.parentNode.replaceChild(tempDiv, e)
        //   })
        // }

        let filter = (node) => {
          return node.tagName !== 'IFRAME'
        }
        imageLoad(dom)
        return domtoimage
          .toPng(dom, {
            style: { overflow: 'hidden' },
            height: height,
            bgcolor: bgcolor,
            filter: filter,
            imagePlaceholder:
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
          })
          .catch((e) => {
            // console.log(e)
          })
      }

      function sleepS(s) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            resolve()
          }, s)
        })
      }

      let lastcupage = this.$store.state.editor.activePageUUID // this.getNextPageuuid()
      async function calcPages(pages) {
        let dataPages = []
        showLoading()
        async function aa() {
          for (let page of pages) {
            self.$store.dispatch('setActivePageUUID', page.uuid)
            await sleepS(self.exportInterval).then(() => {})
            await d2Image(page.uuid).then((pageData) => {
              dataPages.push(pageData)
            })
          }
        }
        await aa()

        self.$store.dispatch('setActivePageUUID', lastcupage)

        let data = { compId: reportId, compType: 3, icon: dataPages[0] }
        _saveSnapshot(data).then((res) => {
          data = null
          self.$message({
            message: self.$t('action.savesnapshotSuccess'),
            duration: 2 * 1000,
            type: 'success',
          })
          closeLoading()
        })

        return dataPages
      }
      if (!this.pageData.pages) {
        this.pageData.pages = JSON.parse(this.pageData.content) || []
      }

      return calcPages(this.pageData.pages)
    },
    getWH() {
      return this.whs
    },
    previewreportboard() {
      // 预览
      this.showPreview = true
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep .el-tabs__header {
  margin: 0px;
}
.editor-wrapper {
  display: flex;
  height: 100%;
  position: relative;
  .editor-side-bar {
    width: 226px;
  }
  .editor-page-edit-wrapper {
    // width: 110px;
    padding: 0 1px;
  }
  .editor-main {
    flex: 1;
    width: 820px;

    background: #f0f2f5;
    position: relative;
  }
  .el-attr-edit-wrapper {
    width: 330px;
    padding: 0;
    z-index: 111;
  }
}

.control-bar-wrapper {
  position: absolute;
  top: 0px;
  left: 0;
  width: 100%;
  text-align: right;
  z-index: 1000;
  height: 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}
</style>
<style lang="scss">
#tab-pageManage,
#tab-componentLibs {
  width: 50%;
}
.editor-side-bar {
  .el-tabs__item {
    padding: 0px;
  }
  .el-tabs__nav {
    width: 100%;
  }
  .el-tabs__item.is-active {
    // background: rgba(37, 165, 137, 0.09);
  }
}

.el-attr-edit-wrapper {
  .el-tabs {
    height: 100%;
    // padding-left: 16px;
    // padding-right: 16px;
    // padding-bottom: 10px;
    .el-tabs__item.is-top.is-active {
      font-size: 16px;
      color: rgba(0, 0, 0, 0.85);
      text-align: center;
      font-weight: 400;
      background: #f8f8f800;
    }
  }
  .el-tabs__content {
    height: calc(100% - 55px);
    & > div {
      height: 100%;
    }
    .attr-edit-inner {
      padding-left: 16px;
      padding-right: 16px;
    }
  }
}
.preview_warp {
  text-align: center;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2000;
  width: 100%;
  background: #f1f3f5;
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
</style>

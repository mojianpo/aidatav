<template>
  <div class="image-chart"
       :ref="ref">
    <el-image class="image-preview"
              v-if="mode === 'preview'"
              :src="src"
              style="width: 100%;height: 100%"
              @click="interaction(src,$event)"
              :fit="fit">
      <div slot="error">
        <i class="iconfont bes-loading"></i>
      </div>
    </el-image>
    <div v-if="mode === 'edit'">
      <el-popover placement="bottom"
                  width="330"
                  trigger="click"
                  ref="imagePopover">
        <el-tabs v-model="activename"
                 @tab-click="handleClick">
          <el-tab-pane :label="$t('title.selectImage')"
                       name="images"
                       class="tabpanel">
            <div class="widget-container">
              <el-row :gutter="24">
                <el-col :span="12"
                        class="col"
                        v-for="(widget, index) in images"
                        :key="index">
                  <el-card :body-style="{ padding: '0px' }"
                           shadow="hover"
                           class="resultCard">
                    <div style="height:80px;z-index:1;cursor:pointer;position: relative"
                         @click.stop="addImage(widget)">
                      <el-image :src="widget.src"
                                style="height:100%;width: 100%;overflow:hidden;"
                                fit="fill">
                        <div slot="error"
                             class="imageslot">
                          <i></i>
                        </div>
                      </el-image>

                    </div>
                  </el-card>
                </el-col>
              </el-row>
            </div>
          </el-tab-pane>
        </el-tabs>
        <div slot="reference"
             class="tubiao">
          <i class="iconfont selectimage bes-select-image"></i>
        </div>
      </el-popover>

      <el-upload class="image-uploader"
                 :show-file-list="false"
                 ref="upload"
                 :auto-upload="true"
                 :action="uploadurl"
                 :accept="fileType"
                 :before-upload="beforeFileUpload"
                 :on-success="handleFileSuccess"
                 :on-remove="handleRemove"
                 :on-progress="hangdprogress">
        <el-image :src="src"
                  class="image"
                  :fit="fit">
          <div slot="error"
               class="imageslot">
            <i class="iconfont bes-add"></i>
          </div>
        </el-image>
      </el-upload>
    </div>
  </div>
</template>

<script>
import bus from '@/utils/bus'
import { _images } from '@/api/worksheet'
import { getUrlParam, getHashValue } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'imageChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'imageElement',
      src: '',
      varname: '',
      fit: 'fill',
      fileType: '.png,.jpg,.svg,.jpeg',
      uploadurl: '',
      dataParam: {},
      activename: 'images',
      images: []
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.imageElement) {
      this.$refs.imageElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {
    // let projectId = getUrlParam('pjid')
    this.loadImages()
    let tenantid = getUrlParam('t') || getHashValue('t') || ''

    if (tenantid === '') {
      tenantid = 'bes'
    }

    this.uploadurl =
      window.g.vue_app_base_api +
      '/api/v1/chartImage/upload' +
      '?synckey=' +
      window.g.synckey +
      '&tenantId=' +
      tenantid
  },
  mounted () {},
  methods: {
    interaction (src, event) {
      let label = ''
      let value = src
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
        }
      }
      this.rightMenu(label, value, pos, { value: value })
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    loadImages () {
      _images().then((res) => {
        this.images = res.data.items || []
      })
    },
    handleClick (tab, e) {
      this.activename = tab.name
    },
    hangdprogress (event, file, fileList) {},
    beforeFileUpload (file) {
      const isFile =
        file.type === 'image/jpeg' ||
        file.type === 'image/png' ||
        file.type === 'svg+xml'
      if (!isFile) {
        this.$message({
          message: this.$t('action.wrongimagetype'),
          duration: 3 * 1000,
          type: 'warning'
        })
        return false
      }
      const isLt2m = file.size / 1024 / 1024 < 2
      if (!isLt2m) {
        this.$message({
          message: this.$t('action.wrongimagetsize2'),
          duration: 3 * 1000,
          type: 'warning'
        })
        return false
      }
      return true
    },
    handleRemove (file, fileList) {
      this.src = ''
      this.varname = ''
    },
    handleFileError (ee, file, fileList) {
      this.src = ''
      this.varname = ''
      this.$message({
        message: ee,
        duration: 3 * 1000,
        type: 'warning'
      })
    },
    handleFileSuccess (res, file, fileList) {
      this.varname = res.varname
      this.src = res.content
      let msg = res.content || this.$t('mock.upLoadWrong')
      if (!res.success) {
        this.$message({
          message: msg,
          duration: 3 * 1000,
          type: 'warning'
        })
      } else {
        this.emitExtra()
      }
    },
    addImage (widget) {
      this.varname = widget.varname
      this.src = widget.src
      this.$refs.imagePopover.doClose()
      this.emitExtra()
    },
    emitExtra () {
      let extra = { src: this.src, varname: this.varname }
      bus.$emit('dataJson', { extra: extra })
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        if (this.dataParam.dataJson && this.dataParam.dataJson.extra) {
          let extra = this.dataParam.dataJson.extra
          if (typeof extra === 'string') {
            if (extra.length === 0) {
              extra = '{}'
            }
            extra = JSON.parse(extra)
          }
          this.src = extra.src || ''
          this.varname = extra.varname || ''
        }
        if (this.dataParam.obj) {
          this.fit = this.dataParam.obj.fit
        }
        if (this.dataParam.init) {
          this.dataParam.init()
        }
      }
    },
    onResize () {}
  }
}
</script>

<style lang="scss" scoped>
.image-preview {
  margin: 0 auto;
  text-align: center;
  z-index: 1;
  .iconfont {
    text-align: center;
    color: #999;
  }
}
.icon-delete {
  font-size: 20px;
  cursor: pointer;
  top: 0px;
  right: 0px;
  position: absolute;
  cursor: pointer;
  color: #fff;
  z-index: 1;
  &:hover {
    border-color: #408eff;
  }
}
.selectimage {
  font-size: 25px;
  cursor: pointer;
  &:hover {
    border-color: #408eff;
  }
}
.tubiao {
  text-align: center;
}
.tabpanel {
  max-height: 300px;
  overflow: auto;
  .item {
    line-height: 32px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    cursor: pointer;
    &:hover {
      color: #409fef;
    }
    .iconfont {
      font-size: 16px;
      margin-right: 4px;
    }
  }
  .widget-container {
    max-height: 300px;
    overflow: auto;
    overflow-x: hidden;
    ::v-deep .el-collapse {
      border-top: none !important;
      border-bottom: 1px solid transparent !important;
    }
    ::v-deep .el-collapse-item__header {
      border-bottom: none !important;
      line-height: 40px !important;
      height: 40px !important;
      &:hover {
        color: #4b6eef !important;
      }
    }
    .groupicon {
      font-size: 16px;
      margin-right: 5px;
    }
    .item {
      line-height: 30px;
      height: 30px;
      overflow: hidden;
      padding-left: 20px;
      font-size: 12px;
      cursor: pointer;

      &:hover {
        background-color: #f1f3f6;
        color: #4b6eef !important;
      }
    }
  }
}
.image-chart {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.image-uploader {
  border: 1px dashed #9d9d9d;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  text-align: center;
  &:hover {
    border-color: #408eff;
  }
  .image {
    width: 100%;
    height: 100%;
    min-width: 200px;
    min-height: 200px;
    display: block;
    display: flex;
    align-items: center;
    justify-content: center;
    .imageslot {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
::v-deep #tab-images {
  cursor: default;
}
</style>

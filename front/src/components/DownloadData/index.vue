<template>
  <span>
    <i class="iconfont idownloaddata bes-download" @click="click" />

    <el-dialog
      :title="$t('downloaddata.title')"
      :visible.sync="reportDialogVisible"
      :close-on-click-modal="false"
    >
      <el-form
        ref="downloaddataForm"
        label-position="left"
        :model="reportForm"
        :rules="rules"
        style="max-height: 440px; overflow: auto"
        label-width="100px"
      >
        <el-form-item :label="$t('common.name')" prop="name">
          <el-input v-model="reportForm.name" />
        </el-form-item>
        <el-form-item :label="$t('downloaddata.pos')" prop="posLeft">
          <el-input-number
            v-model="reportForm.posLeft"
            :min="1"
            :max="500"
            style="margin-right: 10px"
          />
          <el-input-number v-model="reportForm.posTop" :min="1" :max="800" />
        </el-form-item>

        <el-form-item :label="$t('downloaddata.fontsize')" prop="fontsize">
          <el-input-number v-model="reportForm.fontsize" :min="1" :max="100" />
        </el-form-item>
        <el-form-item :label="$t('downloaddata.fontcolor')" prop="fontcolor">
          <el-color-picker v-model="reportForm.fontcolor" show-alpha />
        </el-form-item>
        <el-form-item :label="$t('downloaddata.ymheight')" prop="ymheight">
          <el-input-number v-model="reportForm.ymheight" :min="1" :max="400" />
        </el-form-item>
        <el-form-item :label="$t('downloaddata.fm')" prop="fm">
          <el-radio-group v-model="reportForm.fm">
            <el-radio
              v-for="item in fmLst"
              :key="item.name"
              :value="item.icon"
              :label="item.icon"
            >
              <img
                :src="item.icon"
                class="image-select-item_fm"
                :title="item.name"
              />
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item :label="$t('downloaddata.ym')" prop="ym">
          <el-radio-group v-model="reportForm.ym">
            <el-radio
              v-for="item in ymLst"
              :key="item.name"
              :value="item.icon"
              :label="item.icon"
            >
              <img
                :src="item.icon"
                class="image-select-item_ym"
                :title="item.name"
              />
            </el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item style="margin-top: 10px">
          <el-button
            v-waves
            icon="el-icon-upload"
            type="primary"
            @click="dialogSave"
            >{{ $t('common.save') }}</el-button
          >
          <el-button
            v-waves
            type="primary"
            icon="el-icon-back"
            @click="reportDialogVisible = false"
            >{{ $t('common.cancel') }}</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>
  </span>
</template>

<script>
import domtoimage from 'dom-to-image'
import JsPDF from 'jspdf'
import service from '@/api/pdfparam'
import { msgFormat } from '@/utils/validate'
import { _textBecomeImg } from '@/utils/index'

export default {
  name: 'DownloadData',
  props: {
    downloadId: {
      type: String,
      default: '',
    },
  },
  data() {
    const validateName = msgFormat(
      this.$t('validator.required'),
      this.$t('common.name')
    )
    const validateFm = msgFormat(
      this.$t('validator.required'),
      this.$t('pdfparam.fm')
    )
    const validateYm = msgFormat(
      this.$t('validator.required'),
      this.$t('pdfparam.ym')
    )
    const validatePos = msgFormat(
      this.$t('validator.invalid'),
      this.$t('pdfparam.pos')
    )
    const validateYmheight = msgFormat(
      this.$t('validator.required'),
      this.$t('pdfparam.ymheight')
    )
    const validateFontsize = msgFormat(
      this.$t('validator.required'),
      this.$t('pdfparam.fontsize')
    )
    const validateFontcolor = msgFormat(
      this.$t('validator.required'),
      this.$t('pdfparam.fontcolor')
    )

    return {
      exportImageLoading: false,
      reportDialogVisible: false,
      title: '',
      reportForm: {
        name: '',
        fm: '',
        ym: '',
        posLeft: 100,
        posTop: 350,
        fontsize: 30,
        ymheight: 90,
        fontcolor: '#000000',
      },
      fmLst: [],
      ymLst: [],
      rules: {
        name: [{ required: true, message: validateName, trigger: 'blur' }],
        fm: [{ required: true, message: validateFm, trigger: 'blur' }],
        ym: [{ required: true, message: validateYm, trigger: 'blur' }],
        posleft: [{ required: true, message: validatePos, trigger: 'blur' }],
        posTop: [{ required: true, message: validatePos, trigger: 'blur' }],
        ymheight: [
          { required: true, message: validateYmheight, trigger: 'blur' },
        ],
        fontsize: [
          { required: true, message: validateFontsize, trigger: 'blur' },
        ],
        fontcolor: [
          { required: true, message: validateFontcolor, trigger: 'blur' },
        ],
      },
    }
  },
  created() {
    service._getAll().then((response) => {
      let items = response.data.items
      if (items) {
        for (let item of items) {
          if (item.typeid === 'FM') {
            this.fmLst.push(item)
          } else {
            this.ymLst.push(item)
          }
        }
      }
    })
  },
  mounted() {},
  methods: {
    click() {
      if (this.$route.query.url === '' || this.$route.query.url === undefined) {
        this.$message({
          type: 'error',
          duration: 3 * 1000,
          message: this.$t('snapshot.error'),
        })
      } else {
        if (this.exportImageLoading) {
          return
        }
        this.reportDialogVisible = true
        if (!this.reportForm.name || this.reportForm.name === '') {
          let obj = document.getElementById(this.downloadId)
          if (obj) {
            this.title = obj.getAttribute('title')
            this.reportForm.name = this.title || this.$t('common.reportInfo')
          }
        }
      }
    },
    dialogSave() {
      this.$refs.downloaddataForm.validate((valid) => {
        if (valid) {
          this.downloadOk()
        }
      })
    },
    downloading(width, height, base64) {
      let filename = this.reportForm.name + '.pdf'
      this.exportImageLoading = false
      let contentWidth = width
      let contentHeight = height
      let pageHeight = (contentWidth / 592.28) * 841.89
      let leftHeight = contentHeight
      let position = 0
      let imgWidth = 595.28
      let imgHeight = (592.28 / contentWidth) * contentHeight
      let pageData = base64
      let PDF = new JsPDF('', 'pt', 'a4')
      PDF.setProperties({
        title: this.reportForm.name,
        author: 'BES',
      })

      PDF.addImage(this.reportForm.fm, 'PNG', 0, 0, 592.28, 841.89, '', 'FAST')

      PDF.setFontSize(30)
      let posLeft = this.reportForm.posLeft
      let posTop = this.reportForm.posTop
      let fontsize = this.reportForm.fontsize
      let fontcolor = this.reportForm.fontcolor
      let ymheight = this.reportForm.ymheight
      let titleCanvas = _textBecomeImg(
        this.reportForm.name,
        fontsize,
        fontcolor
      )
      var titleImage = titleCanvas.toDataURL('image/png')
      PDF.addImage(
        titleImage,
        'PNG',
        posLeft,
        posTop,
        titleCanvas.width,
        titleCanvas.height,
        '',
        'FAST'
      )
      PDF.addPage()
      if (leftHeight < pageHeight) {
        PDF.addImage(this.reportForm.ym, 'PNG', 0, 0, 592.28, 80, '', 'FAST')
        PDF.addImage(
          pageData,
          'PNG',
          0,
          ymheight,
          imgWidth,
          imgHeight,
          '',
          'FAST'
        )
      } else {
        while (leftHeight > 0) {
          PDF.addImage(
            this.reportForm.ym,
            'PNG',
            0,
            position,
            592.28,
            80,
            '',
            'FAST'
          )
          PDF.addImage(
            pageData,
            'PNG',
            0,
            ymheight,
            imgWidth,
            imgHeight,
            '',
            'FAST'
          )
          leftHeight -= pageHeight
          position -= 841.89
          if (leftHeight > 0) {
            PDF.addPage()
          }
        }
      }
      PDF.save(filename)
    },
    downloadOk() {
      this.reportDialogVisible = false
      if (this.exportImageLoading) {
        return
      }
      this.exportImageLoading = true
      let obj = document.getElementById(this.downloadId)
      if (obj === null || obj === undefined) {
        return
      }
      let object = obj
      if (obj.tagName === 'iframe' || obj.tagName === 'IFRAME') {
        let iframedoc = obj.contentDocument || obj.contentWindow
        try {
          if (iframedoc.document) {
            iframedoc = iframedoc.document
          }
          object = iframedoc.body
        } catch (e) {}

        let height = object.scrollHeight || object.offsetHeight
        let width = object.scrollWidth || object.offsetWidth

        domtoimage
          .toPng(object, {
            style: { overflow: 'hidden' },
            height: height,
            filter: null,
            background: null,
            imagePlaceholder:
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
          })
          .then((pageData) => {
            this.downloading(width, height, pageData)
          })
      } else {
        let height = obj.scrollHeight || obj.offsetHeight
        let width = obj.scrollWidth || obj.offsetWidth

        domtoimage
          .toPng(object, {
            height: height,
            filter: null,
            background: null,
            imagePlaceholder:
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkE0OTc3ODI5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkE0OTc3ODM5OEQ2MTFFQTk5NzZEMUNDMDgyNUE2RTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCQTQ5Nzc4MDk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCQTQ5Nzc4MTk4RDYxMUVBOTk3NkQxQ0MwODI1QTZFMyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuFznGgAAAAQSURBVHjaYvr//z8DQIABAAkGAwD4D4dkAAAAAElFTkSuQmCC',
          })
          .then((pageData) => {
            this.downloading(width, height, pageData)
          })
      }
    },
  },
}
</script>

<style scoped>
.downloaddata {
  display: inline-block;
  cursor: pointer;
  width: 20px;
  height: 20px;
  vertical-align: middle;
  margin-right: 10px;
  border: none;
}
.image-select-item_fm {
  width: 100px;
  height: 180px;
  border-radius: 10px;
}
.image-select-item_ym {
  width: 100px;
  height: 20px;
  border-radius: 10px;
}
</style>

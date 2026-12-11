<template>
  <div class="animateset">
    <el-dialog :title="$t('dashboardPlate.animate')"
               :visible.sync="showAnimateDialog"
               append-to-body
               :before-close="cancelAnimate"
               :close-on-click-modal="false"
               width="500px">
      <el-form v-model="animateOption"
               style="padding-right: 20px;">
        <el-form-item :label="$t('common.animate')"
                      label-width="120px">
          <el-select v-model="animateOption.animateName"
                     size="mini">
            <el-option v-for="(option,index) in animateLst"
                       :key="index"
                       :label="option.label"
                       :value="option.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('animate.isLoop')"
                      label-width="120px">
          <template>
            <el-switch v-model="animateOption.isLoop"
                       size="mini"
                       :disabled="false">
            </el-switch>
          </template>
        </el-form-item>
        <el-form-item :label="$t('animate.entryTime')"
                      label-width="120px">
          <template>
            <el-slider v-model="animateOption.entryTime"
                       size="mini"
                       :step="0.5"
                       :min="0"
                       :max="30"
                       :disabled="false">
            </el-slider>
          </template>
        </el-form-item>
        <el-form-item :label="$t('animate.delayTime')"
                      label-width="120px">
          <template>
            <el-slider v-model="animateOption.delayTime"
                       size="mini"
                       :step="0.5"
                       :min="0"
                       :max="30"
                       :disabled="false">
            </el-slider>
          </template>
        </el-form-item>
        <el-form-item :label="$t('animate.functionJs')"
                      label-width="120px">
          <template>
            <el-input v-model="animateOption.functionJs"
                      size="mini"
                      type="textarea"
                      :disabled="false">
            </el-input>
          </template>
        </el-form-item>
      </el-form>
      <div slot="footer"
           class="dialog-footer">
        <el-button type="primary"
                   @click="creatAnimate">{{ $t("common.confirm") }}</el-button>
        <el-button @click="cancelAnimate">{{ $t("dashboardPlate.cancelShare") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { _uodatesheetInfo, _worksheetInfo } from '@/api/worksheet.js'
import _ from 'lodash'

export default {
  name: 'animateset',
  props: {
    title: String,
    compId: String,
    compType: Number,
    index: Number,
    content: {
      type: Object,
      default: function () {
        return {}
      }
    },
    themeId: {
      type: String,
      default: function () {
        return 'white'
      }
    }
  },
  data () {
    return {
      showAnimateDialog: false,
      viewucp: true,
      qrcode: null,
      animateOption: {
        animateName: 'animateName',
        isLoop: false,
        inAnimate: '',
        entryTime: 2,
        delayTime: 0,
        repetition: 0,
        functionJs: ''
      },
      animateLst: [
        { label: this.$t('animate.animateName'), value: 'animateName' },
        { label: this.$t('animate.animate1'), value: 'animate1' },
        { label: this.$t('animate.animate2'), value: 'animate2' },
        { label: this.$t('animate.animate3'), value: 'animate3' },
        { label: this.$t('animate.animate4'), value: 'animate4' },
        { label: this.$t('animate.animate5'), value: 'animate5' },
        { label: this.$t('animate.animate6'), value: 'animate6' },
        { label: this.$t('animate.animate7'), value: 'animate7' },
        { label: this.$t('animate.animate8'), value: 'animate8' },
        { label: this.$t('animate.animate9'), value: 'animate9' },
        { label: this.$t('animate.animate10'), value: 'animate10' },
        { label: this.$t('animate.animate11'), value: 'animate11' },
        { label: this.$t('animate.animate12'), value: 'animate12' },
        { label: this.$t('animate.animate13'), value: 'animate13' },
        { label: this.$t('animate.animate14'), value: 'animate14' },
        { label: this.$t('animate.animate15'), value: 'animate15' },
        { label: this.$t('animate.animate16'), value: 'animate16' },
        { label: this.$t('animate.animate17'), value: 'animate17' },
        { label: this.$t('animate.animate18'), value: 'animate18' },
        { label: this.$t('animate.animate19'), value: 'animate19' },
        { label: this.$t('animate.animate20'), value: 'animate20' },
        { label: this.$t('animate.animate21'), value: 'animate21' },
        { label: this.$t('animate.animate22'), value: 'animate22' },
        { label: this.$t('animate.animate23'), value: 'animate23' },
        { label: this.$t('animate.animate24'), value: 'animate24' },
        { label: this.$t('animate.animate25'), value: 'animate25' }
      ]
    }
  },
  computed: {
  },
  mounted () {
  },
  methods: {
    animateOptionDialog () {
      this.animateOption = _.cloneDeep(this.content.animateOption) || {}
      this.showAnimateDialog = true
    },
    creatAnimate () {
      this.showAnimateDialog = false
      let newcontent = _.cloneDeep(this.content)
      newcontent.animateOption = this.animateOption || {}
      let data = { index: this.index, id: this.content.id, content: newcontent }
      this.$emit('changeAnimateSet', data)
      this.updateInfo({ index: this.index, id: this.content.id, content: newcontent })
    },
    updateInfo (param) {
      param.content = null
      _worksheetInfo(param).then(res => {
        let cc = res.data.item.content
        if (typeof cc === 'string') {
          cc = JSON.parse(cc)
        }
        cc.animateOption = this.animateOption || {}
        param['content'] = JSON.stringify(cc)

        _uodatesheetInfo(param).then(res => { })
      })
    },
    cancelAnimate () {
      this.animateOption = {
        animateName: 'animateName',
        isLoop: false,
        inAnimate: '',
        entryTime: 2,
        delayTime: 0,
        repetition: 0
      }
      this.showAnimateDialog = false
    }
  },
  beforeDestroy () {
  }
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

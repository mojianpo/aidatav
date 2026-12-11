<template>
  <el-form :model="algorithmForm"
           :label-position="labelposition"
           label-width="60px"
           class="attrs">
      Arima预测算法<el-tooltip :content="$t('timeForcast.info')" placement="right"><i class="el-icon-question"/></el-tooltip>

        <el-form-item :label="$t('timeForcast.enabled')">
          <el-switch v-model="algorithmForm.timeForcast.enabled"
                     size="mini"
                     type="text"
                     @change="enableTimeForcast"></el-switch>
        </el-form-item>
        <el-form-item :label="$t('timeForcast.timeField')">
          <el-input v-model="algorithmForm.timeForcast.timeField"
                    size="mini"
                    type="text"
                    disabled
                    @input="notifyAlgorithmFormChange"></el-input>
        </el-form-item>

        <el-form-item :label="$t('timeForcast.predictDuration')">
          <el-input-number v-model="algorithmForm.timeForcast.predictDuration"
                           :precision="0"
                           :step="1"
                           :min="1"
                           :max="4000"
                           size="mini"
                           @change="notifyAlgorithmFormChange"/>
        </el-form-item>
        <el-form-item :label="$t('timeForcast.predictUnit')">
          <el-select v-model="algorithmForm.timeForcast.predictUnit"
                     size="mini"
                     @change="predictUnitChange">
            <el-option v-for="(option, index) in timeForcastUnits"
                       :key="index"
                       :label="option.label"
                       :value="option.value">
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item v-if="predictIntervalShow" :label="$t('timeForcast.predictInterval')">
          <el-input-number v-model="algorithmForm.timeForcast.predictInterval"
                           :precision="0"
                           :step="1"
                           :min="1"
                           size="mini"
                           @change="notifyAlgorithmFormChange"/>
        </el-form-item>
        <el-form-item :label="$t('timeForcast.p')">
          <el-input-number v-model="algorithmForm.timeForcast.p"
                           :precision="0"
                           :step="1"
                           :min="0"
                           size="mini"
                           @change="notifyAlgorithmFormChange"/>
        </el-form-item>
        <el-form-item :label="$t('timeForcast.d')">
          <el-input-number v-model="algorithmForm.timeForcast.d"
                           :precision="0"
                           :step="1"
                           :min="0"
                           size="mini"
                           @change="notifyAlgorithmFormChange"/>
        </el-form-item>
        <el-form-item :label="$t('timeForcast.q')">
          <el-input-number v-model="algorithmForm.timeForcast.q"
                           :precision="0"
                           :step="1"
                           :min="0"
                           size="mini"
                           @change="notifyAlgorithmFormChange"/>
        </el-form-item>

        <el-form-item :label="$t('timeForcast.remarklabel')">
          <el-switch
              v-model="algorithmForm.timeForcast.remarklabel">
          </el-switch>
        </el-form-item>
        <el-form-item :label="$t('timeForcast.remark')">
          <el-input v-model="algorithmForm.timeForcast.remark"
                    type="textarea"
                    :rows="5"
                    size="mini"
                    @input="notifyAlgorithmFormChange"></el-input>
        </el-form-item>
  </el-form>
</template>

<script>
/*eslint-disable */

export default {
  name: 'dataAlgotithm',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      },
    },
  },
  data() {
    return {
      labelposition: 'top',
      algorithsLst: [],
      curTabName: 0,
      predictIntervalShow: false,
      algorithmForm: {
        timeForcast: {
          enabled: false,
          timeField: '',
          predictDuration: 1,
          predictUnit: 'default',
          predictInterval: 1,
          p: 1,
          d: 1,
          q: 1,
          remark: '',
          remarklabel: true
        }
      },
      timeForcastUnits: [
        {
          label: '默认',
          value: 'default'
        },
        {
          label: '年',
          value: 'year'
        },
        {
          label: '月',
          value: 'month'
        },
        {
          label: '日',
          value: 'day'
        },
        {
          label: '时',
          value: 'hour'
        },
        {
          label: '分',
          value: 'minute'
        },
        {
          label: '秒',
          value: 'second'
        }
      ]
    }
  },
  watch: {
    dataJson: {
      handler(val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
  },
  created() {
  },
  beforeDestroy() {
  },
  mounted() {},
  methods: {
    enableTimeForcast() {
      if (this.dataJson.ds && this.dataJson.ds.d && this.dataJson.ds.d.length > 0) {
        this.algorithmForm.timeForcast.timeField = this.dataJson.ds.d[0].fieldName
      }
      this.notifyAlgorithmFormChange()
    },
    init() {
      // console.log(this.dataJson)
      if (this.dataJson.ds && this.dataJson.ds.d && this.dataJson.ds.d.length > 0) {
        this.algorithmForm.timeForcast.timeField = this.dataJson.ds.d[0].fieldName
      }
      if (this.dataJson.algorithms && this.dataJson.algorithms.length > 0) {
        this.algorithsLst = this.dataJson.algorithms
      }
      if (this.dataJson.algorithmValues) {
        this.algorithmForm = this.dataJson.algorithmValues
      }
      this.predictUnitChange()
    },
    notifyAlgorithmFormChange() {
      this.$emit('algorithmFormChangedEvent', this.algorithmForm)
    },
    predictUnitChange() {
      if (this.algorithmForm.timeForcast.predictUnit !== 'default') {
        this.predictIntervalShow = true
      } else {
        this.predictIntervalShow = false
      }
    }
  },
}
</script>

<style lang="scss" scoped>
::v-deep .el-form {
  padding: 10px;
}
::v-deep .el-form-item {
  margin-bottom: 0px !important;
}
::v-deep .el-form-item__label {
  line-height: 25px;
  padding: 0 0;
}
::v-deep .el-form-item__content {
  padding: 0px 10px;
}
::v-deep .el-input-number--mini {
  width: 100%;
}
.opt {
  font-size: 16px;
  color: #333;
}
</style>

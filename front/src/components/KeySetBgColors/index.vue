<template>
  <div class="keysets-panel">
    <table class="table">
      <tr v-for="(item,index) in datas"
          :key="index">
        <td v-text="item.value"
            :title="item.value"
            style="padding: 0 5px;overflow:hidden;text-overflow:ellipsis;"></td>
        <td :style="`width: 20px;background-color:${item.startColor};`"></td>
        <td :style="`width: 20px;background-color:${item.endColor};`"></td>
        <td style="text-align: right;padding: 0 2px;width:40px;">
          <i class="el-icon-edit btn"
             style="margin-right: 4px;"
             @click="editItem(item,index)"></i><i class="el-icon-delete btn"
             @click="delItem(item,index)"></i>
        </td>
      </tr>
    </table>
    <div style="text-align: center">
      <el-button @click="addItem()"
                 size="mini"
                 v-html="$t('common.plus')"></el-button>
    </div>

    <el-dialog class="dialog"
               :visible.sync="showDialog"
               :close-on-click-modal="false"
               :title="$t('charts.attrs.keyset')"
               width="450px">
      <el-form :model="curItem"
               ref="curItemForm"
               :rules="rules"
               size="mini"
               label-width="120px"
               @submit.native.prevent="okClick"
               label-position="left">
        <el-form-item :label="$t('keyset.value')"
                      prop="value">
          <el-input v-model="curItem.value"
                    style="width: 200px"
                    v-focus />
        </el-form-item>
        <br style="height: 10px" />
        <el-form-item :label="$t('keyset.startColor')"
                      prop="startColor">
          <el-color-picker v-model="curItem.startColor"
                           @change="notifyChangeColor2()"
                           show-alpha
                           v-focus />

        </el-form-item>
        <el-form-item :label="$t('keyset.endColor')"
                      prop="endColor">
          <el-color-picker v-model="curItem.endColor"
                           @change="notifyChangeColor()"
                           show-alpha
                           v-focus />
        </el-form-item>
        <el-form-item :label="$t('keyset.shineAble')"
                      prop="shineAble">
          <el-switch v-model="curItem.shineAble" />
        </el-form-item>
      </el-form>
      <div slot="footer"
           class="dialog-footer">
        <el-button type="primary"
                   @click="okClick">{{ $t("common.confirm") }}</el-button>
        <el-button @click="cancelClick">{{ $t("common.cancel") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { msgFormat } from '@/utils/validate'
export default {
  name: 'keySets',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'keyset', value: '' }
      },
    },
  },
  data() {
    const valueMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('keyset.value')
    )
    const valueExistsMsg = msgFormat(
      this.$t('validator.exists'),
      this.$t('keyset.value')
    )
    const startColorMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('keyset.startColor')
    )
    const endColorColorMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('keyset.endColor')
    )
    const validatevalueMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(valueMsg))
      } else {
        callback()
      }
    }
    const validatevalueMsgExists = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback()
      } else {
        if (this.actDialog !== -1) {
          callback()
        } else {
          for (let item of this.datas) {
            if (item.value === value) {
              callback(new Error(valueExistsMsg))
              return
            }
          }
          callback()
        }
      }
    }
    const validateStartColorMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(startColorMsg))
      } else {
        callback()
      }
    }
    const validateEndColorMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(endColorColorMsg))
      } else {
        callback()
      }
    }
    return {
      showDialog: false,
      datas: [],
      curItem: {},
      actDialog: 0,
      labels: ['KEY', '颜色'],
      rules: {
        value: [
          {
            required: true,
            validator: validatevalueMsg,
            trigger: 'blur',
          },
          {
            required: true,
            validator: validatevalueMsgExists,
            trigger: 'blur',
          },
        ],
        startColor: [
          {
            required: true,
            validator: validateStartColorMsg,
            trigger: 'change',
          },
        ],
        endColor: [
          {
            required: true,
            validator: validateEndColorMsg,
            trigger: 'change',
          },
        ],
      },
    }
  },
  watch: {
    item: {
      handler(val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true,
    },
  },
  created() {},
  computed: {},
  mounted() {},
  beforeDestroy() {},
  methods: {
    notifyChangeStartColor() {
      if (!this.curItem.startColor || this.curItem.startColor === '') {
        this.curItem.startColor = 'rgba(0, 79, 231, 0.6)'
      }
    },
    notifyChangeEndColor() {
      if (!this.curItem.endColor || this.curItem.endColor === '') {
        this.curItem.endColor = 'rgba(0, 79, 231, 0.6)'
      }
    },
    notifyChanged() {
      let item = { key: this.item.key, value: JSON.stringify(this.datas) }
      this.$emit('keysetChanged', item)
    },
    init() {
      if (this.item && this.item.value && this.item.value !== '') {
        this.datas = JSON.parse(this.item.value)
      }
    },
    editItem(item, index) {
      this.actDialog = index
      this.curItem = JSON.parse(JSON.stringify(item))
      this.showDialog = true
      if (this.$refs.curItemForm) {
        this.$refs.curItemForm.clearValidate()
      }
    },
    delItem(item, index) {
      this.datas.splice(index, 1)
      this.notifyChanged()
    },
    addItem() {
      this.actDialog = -1
      this.showDialog = true
      if (this.$refs.curItemForm) {
        this.$refs.curItemForm.clearValidate()
      }

      let item = {
        value: '',
        startColor: 'rgba(0, 79, 231, 0.6)',
        endColor: 'rgba(0, 79, 231, 0.6)',
        shineAble: false,
      }
      this.curItem = item
    },
    cancelClick() {
      this.showDialog = false
      this.$refs.curItemForm.clearValidate()
    },
    okClick() {
      this.$refs.curItemForm.validate((valid) => {
        if (valid) {
          if (this.actDialog === -1) {
            this.datas.push(this.curItem)
          } else {
            this.datas[this.actDialog] = this.curItem
          }
          this.showDialog = false
          this.notifyChanged()
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.keysets-panel {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  font-size: 12px;
  .dialog {
    width: 100%;
    ::v-deep .el-form-item__label {
      float: left;
      padding: 0 0 0px 10px;
      line-height: 30px;
    }
  }

  .table {
    table-layout: fixed;
    width: 100%;
    border-spacing: 0;
    margin: 0;
    padding: 0;
    border: 1px solid #ddd;
    border-collapse: collapse;
    td {
      border-bottom: 1px solid #ddd;
      border-right: 1px solid #ddd;
      padding: 0px;
      white-space: nowrap;
      line-height: 22px;
      text-overflow: ellipsis;
    }
    .btn {
      font-size: 14px;
      cursor: pointer;
    }
  }
}
</style>

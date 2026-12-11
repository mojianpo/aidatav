<template>
  <div class="formula-panel">

    <table class="table">

      <tr v-for="(item,index) in datas"
          :key="index">
        <td v-text="item.value + ' ' + item.str"
            :title="item.value"
            style="padding: 0 5px;overflow:hidden;text-overflow:ellipsis;"></td>
        <td :style="`width: 20px;background-color:${item.color};`"></td>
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
               :title="$t('charts.attrs.formula')"
               width="450px">
      <el-form :model="curItem"
               ref="curItemForm"
               :rules="rules"
               size="mini"
               label-width="120px"
               @submit.native.prevent="okClick"
               label-position="left">
        <el-form-item :label="$t('formula.value')"
                      prop="value">
          <el-input v-model="curItem.value"
                    style="width: 200px" />
        </el-form-item>
        <br style="height: 5px" />
        <el-form-item :label="$t('formula.color')"
                      prop="color">
          <el-color-picker v-model="curItem.color"
                           @change="notifyChangeColor()"
                           show-alpha
                           v-focus />
        </el-form-item>
        <br style="height: 5px" />
        <el-form-item :label="$t('formula.shineAble')"
                      prop="shineAble">
          <el-switch v-model="curItem.shineAble" />
        </el-form-item>
        <br style="height: 5px" />
        <el-form-item :label="$t('formula.str')"
                      prop="str">
          <el-input v-model="curItem.str"
                    style="width: 200px" />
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
  name: 'formula',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'formula', value: '', str: '', shineAble: false }
      }
    }
  },
  data () {
    const valueMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('formula.value')
    )
    const valueExistsMsg = msgFormat(
      this.$t('validator.exists'),
      this.$t('formula.value')
    )
    const colorMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('formula.color')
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
    const validatecolorMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(colorMsg))
      } else {
        callback()
      }
    }
    return {
      showDialog: false,
      datas: [],
      curItem: {},
      actDialog: 0,
      rules: {
        value: [
          {
            required: true,
            validator: validatevalueMsg,
            trigger: 'blur'
          },
          {
            required: true,
            validator: validatevalueMsgExists,
            trigger: 'blur'
          }
        ],
        color: [
          {
            required: true,
            validator: validatecolorMsg,
            trigger: 'change'
          }
        ],
        str: []
      }
    }
  },
  watch: {
    item: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created () { },
  computed: {},
  mounted () { },
  beforeDestroy () { },
  methods: {
    notifyChangeColor () {
      if (!this.curItem.color || this.curItem.color === '') {
        this.curItem.color = 'rgba(0, 79, 231, 0.6)'
      }
    },
    notifyChanged () {
      let item = { key: this.item.key, value: JSON.stringify(this.datas) }
      this.$emit('formulasetChanged', item)
    },
    init () {
      if (this.item && this.item.value && this.item.value !== '') {
        this.datas = JSON.parse(this.item.value)
      }
    },
    editItem (item, index) {
      this.actDialog = index
      this.curItem = JSON.parse(JSON.stringify(item))
      if (!this.curItem) {
        this.curItem = {
          value: '',
          str: '',
          color: 'rgba(0, 79, 231, 0.6)',
          shineAble: false
        }
      }
      if (!this.curItem.str) {
        this.curItem.str = ''
      }
      this.showDialog = true
      if (this.$refs.curItemForm) {
        this.$refs.curItemForm.clearValidate()
      }
    },
    delItem (item, index) {
      this.datas.splice(index, 1)
      this.notifyChanged()
    },
    addItem () {
      this.actDialog = -1
      this.showDialog = true

      let item = {
        value: '',
        str: '',
        color: 'rgba(0, 79, 231, 0.6)',
        shineAble: false
      }
      this.curItem = item
      this.$nextTick(() => {
        if (this.$refs.curItemForm) {
          this.$refs.curItemForm.clearValidate()
        }
      })
    },
    cancelClick () {
      this.showDialog = false
      this.$refs.curItemForm.clearValidate()
    },
    okClick () {
      this.$refs.curItemForm.validate(valid => {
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
    }
  }
}
</script>

<style lang="scss" scoped>
.formula-panel {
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
    ::v-deep .el-form-item__content {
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

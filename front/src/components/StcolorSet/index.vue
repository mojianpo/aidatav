<template>
  <div class="stcolorset-panel">

    <table class="table">

      <tr v-for="(item,index) in datas"
          :key="index">
        <td v-text="item.value"
            :title="item.value"
            style="padding: 0 5px;overflow:hidden;text-overflow:ellipsis;"></td>
        <td :style="`width: 20px;background-image:linear-gradient(to right,${item.startColor} 30%,${item.endColor} 100%);`"></td>
        <td style="text-align: right;padding: 0 2px;width:40px;">
          <i class="el-icon-edit btn"
             style="margin-right: 4px;"
             @click="editItem(item,index)"></i><i class="el-icon-delete btn"
             @click="delItem(item,index)"></i>
        </td>
      </tr>
    </table>
               <el-row style="text-align: center;" >
                      <el-button @click="addItem()"
                      size="mini"
                      v-html="$t('common.plus')"></el-button>
              </el-row>
    <el-dialog class="dialog"
               :visible.sync="showDialog"
               :close-on-click-modal="false"
               width="450px">
      <el-form :model="curItem"
               ref="curItemForm"
               :rules="rules"
               size="mini"
               label-width="120px"
               @submit.native.prevent="okClick"
               label-position="left">
        <el-form-item :label="$t('cardsset.value')"
                      prop="value">
          <el-input v-model="curItem.value"
                    style="width: 200px"
                    v-focus />
        </el-form-item>
        <br style="height: 10px" />
      <el-form-item :label="$t('cardsset.bgcolor')+':'">
          <el-color-picker show-alpha
                           v-model="curItem.startColor"
                           size="mini">
          </el-color-picker>
          <div class="gradient"
               :style="'background-image:linear-gradient(to right,'+curItem.startColor+','+curItem.endColor+')'">
          </div>
          <el-color-picker show-alpha
                           v-model="curItem.endColor"
                           size="mini">
          </el-color-picker>
        </el-form-item>
        <br style="height: 10px" />
        <el-form-item :label="$t('cardsset.shineAble')"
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
  name: 'stcolorset',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'stcolorset', value: '' }
      }
    }
  },
  data () {
    const valueMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('cardsset.value')
    )
    const valueExistsMsg = msgFormat(
      this.$t('validator.exists'),
      this.$t('cardsset.value')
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

    return {
      showDialog: false,
      datas: [],
      curItem: {},
      actDialog: 0,
      labels: ['KEY', '颜色', '闪烁'],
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
        ]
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
  created () {},
  computed: {},
  mounted () {},
  beforeDestroy () {},
  methods: {
    notifyChanged () {
      let item = { key: this.item.key, value: JSON.stringify(this.datas) }
      this.$emit('stcolorsetChanged', item)
    },
    init () {
      if (this.item && this.item.value && this.item.value !== '') {
        this.datas = JSON.parse(this.item.value)
      }
    },
    editItem (item, index) {
      this.actDialog = index
      this.curItem = JSON.parse(JSON.stringify(item))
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
        startColor: 'rgba(36, 203, 255,1)',
        endColor: 'rgba(144, 0, 255,1)',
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
.stcolorset-panel {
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
  .gradient {
  width: 100px;
  height: 20px;
  display: inline-block;
  margin: 2px 10px;
  border: #d7d7d7 1px solid;
}
}
</style>

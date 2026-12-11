<template>
  <el-dialog class="clolordialog"
             width="550px"
             :close-on-click-modal="false"
             :append-to-body="true"
             :visible.sync="isShowDialog"
             :title="colordialogtitle"
             :before-close="handleClose">
    <template v-if="type==='string'|| type==='date'">
      <!-- <el-table :data="stringsetting"
                max-height="300"
                border
                style="width:401px;margin: 0 auto">
        <el-table-column prop="fieldvalue"
                         :label="$t('colorDialog.fieldValue')"
                         width="200px"
                         align="center">
        </el-table-column>
        <el-table-column prop="color"
                         :label="$t('colorDialog.color')"
                         width="200px"
                         align="center">
          <template slot-scope="scope">
            <el-color-picker show-alpha
                             :predefine="predefineColor"
                             v-model="scope.row.color"
                             size="mini">
            </el-color-picker>
          </template>
        </el-table-column>
      </el-table> -->
      <div>
        <div v-for="(col,index) in stringsetting"
             :key="index">
          <el-color-picker show-alpha
                           :predefine="predefineColor"
                           v-model="col.color"
                           @change="(val)=>stringDataChange(val,index)"
                           size="mini">
          </el-color-picker>
          <span class="filedvalue"
                :title="col.fieldvalue">{{col.fieldvalue}}</span>
        </div>
      </div>
    </template>
    <template v-else>
      <el-form label-position="right"
               :model="numbersetting"
               label-width="80px">
        <el-form-item :label="$t('colorDialog.polyModels')+':'">
          <el-select v-model="
                      numbersetting.polyModel">
            <el-option v-for="item in polyModelOption"
                       :key="item.value"
                       :label="item.name"
                       :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('colorDialog.color')+':'">
          <el-color-picker show-alpha
                           :predefine="predefineColor"
                           v-model="numbersetting.startColor"
                           @change="startChange"
                           size="mini">
          </el-color-picker>
          <div class="gradient"
               :style="'background-image:linear-gradient(to right,'+numbersetting.startColor+','+numbersetting.endColor+')'">
          </div>
          <el-color-picker show-alpha
                           :predefine="predefineColor"
                           v-model="numbersetting.endColor"
                           @change="endChange"
                           size="mini">
          </el-color-picker>
        </el-form-item>
      </el-form>
    </template>
    <div slot="footer"
         class="dialog-footer">
      <el-button type="primary"
                 @click="onSubmit()">{{$t('common.confirm')}}</el-button>
      <el-button @click="handleClose">{{$t('common.cancel')}}</el-button>
    </div>
  </el-dialog>
</template>
<script>
import service from '@/api/data'
import _ from 'lodash'
export default {
  name: 'ColorChoose',
  props: {
    isShowDialog: Boolean,
    isFirstAdd: Boolean
  },
  methods: {
    endChange (val) {
      if (!val) {
        this.numbersetting.endColor = 'rgba(31, 115, 213, 1)'
      }
    },
    startChange (val) {
      if (!val) {
        this.numbersetting.startColor = 'rgba(255, 255, 255, 1)'
      }
    },
    stringDataChange (val, index) {
      if (!val) {
        this.stringsetting[index].color = 'rgba(31, 115, 213, 1)'
      }
    },
    handleValue (color) {
      this.type = color.type
      if (this.type === 'string') {
        this.colordialogtitle = this.$t('colorDialog.stringTitle')
      } else if (this.type === 'number') {
        this.colordialogtitle = this.$t('colorDialog.numberTitle')
      } else if (this.type === 'date') {
        this.colordialogtitle = this.$t('colorDialog.dateTitle')
      }
      this.fieldName = color.fieldName
      this.stringsetting = _.cloneDeep(color.stringsetting)
      this.numbersetting = _.cloneDeep(color.numbersetting)
    },
    handleClose () {
      this.$emit('cclose')
      if (this.isFirstAdd) {
        this.$emit('delColByName', this.fieldName)
      }
    },
    onSubmit () {
      if (this.type === 'string' || this.type === 'date') {
        this.$emit('dataJsonColor', {
          type: this.type,
          fieldName: this.fieldName,
          stringsetting: this.stringsetting
        })
      } else if (this.type === 'number') {
        this.$emit('dataJsonColor', {
          type: this.type,
          fieldName: this.fieldName,
          numbersetting: this.numbersetting
        })
      }

      this.$emit('cclose')
    }
  },
  data () {
    return {
      type: '',
      fieldName: '',
      stringsetting: [],
      numbersetting: { polyModel: '总和' },
      polyModelOption: [],
      colordialogtitle: '',
      predefineColor: ['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1']
    }
  },
  created () {
    service
      ._getScalesFn()
      .then(res => {
        this.polyModelOption = res.data.items
      })
      .catch(() => {})
  }
}
</script>

<style lang="scss" scoped>
.filedvalue {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gradient {
  width: 298px;
  height: 30px;
  display: inline-block;
  margin: 0 10px;
  border: #d7d7d7 1px solid;
}
::v-deep .el-dialog__header {
  padding: 16px 16px 23px 16px;
}
::v-deep .el-dialog__body {
  padding: 0px 16px;
}
::v-deep .el-dialog__body > form > div > label {
  text-align: left;
}
::v-deep .el-dialog__body > div {
  overflow: auto;
  height: 200px;
  margin: 16px 0px;
}
::v-deep .el-dialog__body > div > div {
  display: inline-flex;
  width: 50%;
  align-items: center;
  height: 40px;
}
::v-deep .el-dialog__body > div > div > span {
  display: inline-block;
  margin-left: 8px;
}
</style>

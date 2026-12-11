<template>
  <div class="editchart-field">
    <div class="add-field">
      <span>{{ $t('common.field') }}</span>
      <div @click="addfield()">
        <el-tooltip placement="top">
          <div slot="content">{{ $t('common.addfield') }}</div>
          <img :src="require('@/assets/icons/add.svg')" alt="" />
        </el-tooltip>
      </div>
    </div>
    <div class="search-field">
      <el-input
        :placeholder="$t('common.searchKey')"
        size="small"
        v-model="aa"
        class="searchinput"
        @input="findField"
      >
        <template #suffix>
          <img :src="require('@/assets/icons/search.svg')" alt="" />
        </template>
      </el-input>
    </div>
    <el-collapse v-model="activeNames" class="right-collapse">
      <el-collapse-item
        :title="$t('common.dimention')"
        name="1"
        class="dimention"
      >
        <dragable
          v-model="dimention"
          :group="{ name: 'col', pull: 'clone', put: false }"
          :move="handelMove"
        >
          <span
            v-for="col in dimention"
            class="editchart-dragcol"
            :key="col.id"
          >
            <!-- <i :class="calcCol(col)"></i> -->
            <span
              class="fieldname"
              :style="col.addfield ? '' : 'width: 100%'"
              >{{ col.fieldName || '' }}</span
            >
            <i
              v-if="col.addfield"
              class="iconfont bes-chart-icon-shanchu shanchu"
              @click="deletefield(col, 'dimention')"
            ></i>
            <i
              v-if="col.addfield"
              class="iconfont bes-edit editfield"
              @click="editfield(col, 'dimention')"
            ></i>
          </span>
        </dragable>
      </el-collapse-item>
      <el-collapse-item :title="$t('common.measure')" name="2" class="measure">
        <dragable
          v-model="measure"
          :group="{ name: 'col', pull: 'clone', put: false }"
          :move="handelMove"
        >
          <span v-for="col in measure" class="editchart-dragcol" :key="col.id">
            <!-- <i :class="calcCol(col)"></i> -->
            <span
              class="fieldname"
              :style="col.addfield ? '' : 'width: 100%'"
              >{{ col.fieldName || '' }}</span
            >
            <i
              v-if="col.addfield"
              class="iconfont bes-chart-icon-shanchu shanchu"
              @click="deletefield(col, 'measure')"
            ></i>
            <i
              v-if="col.addfield"
              class="iconfont bes-edit editfield"
              @click="editfield(col, 'measure')"
            ></i>
          </span>
        </dragable>
      </el-collapse-item>
    </el-collapse>
    <el-dialog
      :title="dialogTitle"
      :visible.sync="showDialog"
      width="800px"
      :close-on-press-escape="false"
      :close-on-click-modal="false"
    >
      <el-form
        :model="addFieldForm"
        ref="addFieldForm"
        size="mini"
        :rules="rules"
        label-width="120px"
        label-position="left"
      >
        <el-form-item :label="$t('common.fieldname')" prop="fieldName">
          <el-input v-model="addFieldForm.fieldName" />
        </el-form-item>
        <el-form-item :label="$t('common.expression')" prop="expression">
          <at-ta :ats="ats" :members="members" name-key="auto">
            <template slot="item" slot-scope="s">
              <span v-text="s.item.name"></span>
            </template>
            <el-input
              v-model="addFieldForm.expression"
              type="textarea"
              ref="expression"
              @dragover.native="allowDrag"
              @drop.native="drop"
              :rows="5"
            />
          </at-ta>
        </el-form-item>
      </el-form>
      <div class="selectArea">
        <el-input
          :placeholder="$t('common.field')"
          size="small"
          v-model="dialogfieldname"
          @input="finddialogfield"
          suffix-icon="el-icon-search"
        >
        </el-input>
        <div class="list">
          <el-select
            v-model="fieldtype"
            class="typeselect"
            @change="fieldtypechange"
          >
            <el-option
              v-for="(item, index) in fieldTypeoptions"
              :label="item.label"
              :value="item.value"
              :key="index"
            >
            </el-option>
          </el-select>
          <div class="listitem">
            <span
              v-for="col in field"
              class="editchart-dragcol"
              :draggable="true"
              @dragstart="dragfield"
              :key="col.id"
            >
              <!-- <i :class="calcCol(col)"></i> -->
              {{ col.fieldName || '' }}
            </span>
          </div>
        </div>
      </div>
      <div class="selectArea">
        <el-input
          :placeholder="$t('common.fun')"
          size="small"
          v-model="funName"
          @input="findfun"
          suffix-icon="el-icon-search"
        >
        </el-input>
        <div class="list">
          <el-select
            v-model="funtype"
            class="typeselect"
            @change="funtypechange"
          >
            <el-option
              v-for="(item, index) in fieldTypeoptions"
              :label="item.label"
              :value="item.value"
              :key="index"
            >
            </el-option>
          </el-select>
          <div class="listitem">
            <span
              v-for="(fun, index) in functions"
              class="fun-dragcol"
              :draggable="true"
              @dragstart="dragfun"
              :key="index"
            >
              <div class="funname">
                <span
                  ><i
                    class="el-icon-plus"
                    style="color: blue; font-weight: 500"
                  ></i
                ></span>
                <span> {{ fun.name || '' }}</span>
                <span>{{ '(' + (fun.parameter || '') + ')' }}</span>
                <span>-></span>
                <span style="font-weight: 700">{{ fun.returnType || '' }}</span>
              </div>
              <div class="descex">
                <div class="fundesc">{{ fun.desc || '' }}</div>
                <div class="funex">{{ fun.ex || '' }}</div>
              </div>
            </span>
          </div>
        </div>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="saveField">{{
          $t('common.confirm')
        }}</el-button>
        <el-button @click="cancel">{{ $t('common.cancel') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'
import dragable from 'vuedraggable'
import functionList from '../functionRun/functionList/index.js'
import functionfacade from '../functionRun/functionfacade.js'
import { preivewDsData } from '@/views/controller/pickdata.js'
import { fieldNameIsOk } from '@/utils/index'
import AtTa from 'vue-at/dist/vue-at-textarea'

export default {
  name: 'Field',
  components: {
    dragable,
    AtTa,
  },
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      },
    },
  },
  data() {
    const validatenameMsg = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback(new Error(this.$t('common.nameRequired')))
      } else {
        callback()
      }
    }
    const validatenameMsgExists = (rule, value, callback) => {
      if (!value || value.trim().length === 0) {
        callback()
      } else {
        if (this.saveType === 'edit' && this.editcol.fieldName === value) {
          callback()
        } else {
          if (!fieldNameIsOk(value)) {
            callback(new Error(this.$t('common.nameInvalid')))
            return
          } else {
            this.init()
            for (let item of [...this.measure, ...this.dimention]) {
              if (item.fieldName === value) {
                callback(new Error(this.$t('common.nameDumplicated')))
                return
              }
            }
          }
          callback()
        }
      }
    }
    const validateexpressionMsg = (rule, value, callback) => {
      if (value && value.length > 0) {
        let fieldName = this.addFieldForm.fieldName
        let arr = [{ fieldName: fieldName, expression: value }]
        let v = functionfacade.exec(arr, this.dataList, true)
        if (v.flag) {
          callback()
        } else {
          callback(new Error(v.msg))
        }
      } else {
        callback(new Error(this.$t('common.biaodashiRequired')))
      }
    }
    return {
      aa: '',
      activeNames: ['1', '2'],
      dimention: [],
      measure: [],
      srcdimention: [],
      srcmeasure: [],
      srcfunctions: [],
      srcfield: [],
      dataid: '',
      showDialog: false,
      addFieldForm: {
        fieldName: '',
        expression: '',
      },
      fieldTypeoptions: [
        { label: this.$t('common.all'), value: 'all' },
        { label: this.$t('common.number'), value: 'number' },
        { label: this.$t('common.string'), value: 'string' },
        { label: this.$t('common.date'), value: 'date' },
        { label: 'QT', value: 'other' },
      ],
      funName: '',
      dialogfieldname: '',
      fieldName: '',
      funtype: 'all',
      fieldtype: 'all',
      field: [],
      functions: [],
      dataList: [],
      addFields: [],
      usedfield: [],
      saveType: 'add',
      editcol: '',
      members: [],
      ats: [' '],
      dialogTitle: this.$t('common.adddiyfield'),
      rules: {
        fieldName: [
          {
            required: true,
            validator: validatenameMsg,
            trigger: 'blur',
          },
          {
            required: true,
            validator: validatenameMsgExists,
            trigger: 'blur',
          },
        ],
        expression: [
          {
            required: true,
            validator: validateexpressionMsg,
            trigger: 'blur',
          },
        ],
      },
    }
  },
  watch: {
    'dataJson.ds': {
      handler(val, oldVal) {
        if (this.dataJson.ds.addFields) {
          this.addFields = this.dataJson.ds.addFields
        }
        this.usedfield = [
          ...this.dataJson.ds.m,
          ...this.dataJson.ds.c,
          ...this.dataJson.ds.d,
        ]
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
    calcCol() {
      return function (col) {
        return 'iconfont bes-f-' + col.type
      }
    },
  },
  methods: {
    init() {
      this.dimention = this.srcdimention
      this.measure = this.srcmeasure
      this.functions = this.srcfunctions
      this.field = this.srcfield
    },
    dragfun(e) {
      window.getSelection().removeAllRanges()
      e.dataTransfer.setData(
        'text',
        e.target.children[0].children[1].innerText + '()'
      )
    },
    dragfield(e) {
      window.getSelection().removeAllRanges()
      e.dataTransfer.setData('text', e.target.innerText)
    },
    drop(e) {},
    allowDrag(e) {},
    addfield() {
      this.addFieldForm.fieldName = ''
      this.addFieldForm.expression = ''
      this.saveType = 'add'
      this.funName = ''
      this.findfun(this.funName)
      this.dialogTitle = this.$t('common.adddiyfield')
      this.showDialog = true
    },
    editfield(col, type) {
      this.saveType = 'edit'
      this.dialogTitle = this.$t('common.editdiyfield')
      this.addFieldForm.fieldName = col.fieldName
      this.addFieldForm.expression = col.expression
      this.editcol = col
      this.showDialog = true
    },
    deletefield(col, type) {
      let index = this.usedfield.findIndex(
        (item) => item.fieldName === col.fieldName
      )
      if (index >= 0) {
        this.$alert(
          this.$t('common.cannotdeletefield'),
          this.$t('title.alert'),
          {
            confirmButtonText: this.$t('common.ok'),
            type: 'warning',
          }
        )
          .then(() => {
            this.$message({
              type: 'info',
              message: this.$t('action.cancelDelete'),
            })
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: this.$t('action.cancelDelete'),
            })
          })
      } else {
        this.$confirm(this.$t('common.confimdelete'), this.$t('title.alert'), {
          confirmButtonText: this.$t('common.ok'),
          cancelButtonText: this.$t('common.cancel'),
          type: 'warning',
        })
          .then(() => {
            if (type === 'measure') {
              this.measure.splice(
                this.measure.findIndex(
                  (item) => item.fieldName === col.fieldName
                ),
                1
              )
            } else {
              this.dimention.splice(
                this.dimention.findIndex(
                  (item) => item.fieldName === col.fieldName
                ),
                1
              )
            }
            this.addFields.splice(
              this.addFields.findIndex(
                (item) => item.fieldName === col.fieldName
              ),
              1
            )
            bus.$emit('dataJson', { addFields: this.addFields })
            this.$message({
              type: 'success',
              message: this.$t('action.deleteSuccess'),
            })
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: this.$t('action.cancelDelete'),
            })
          })
      }
    },
    saveField() {
      let self = this
      this.$refs.addFieldForm.validate((valid) => {
        if (valid) {
          let arr = [
            {
              fieldName: self.addFieldForm.fieldName,
              expression: self.addFieldForm.expression,
            },
          ]
          functionfacade.exec(arr, self.dataList, false)
          let fieldName = self.addFieldForm.fieldName
          let type = 'string'
          let value = ''
          if (self.dataList && self.dataList.length > 0) {
            value = self.dataList[0][fieldName]
          }
          if (typeof value === 'string') {
            type = 'string'
            value = new Date(value)

            if (value.toString() === 'Invalid Date') {
              value = new Date(Number(value))
              if (value.toString() === 'Invalid Date') {
                type = 'string'
              } else {
                type = 'date'
              }
            }
          } else if (typeof value === 'number') {
            if ((value + '').length === 10 || (value + '').length === 13) {
              value = new Date(value)
              if (
                value.toString() === 'Invalid Date' ||
                value.getTime() <= 0 ||
                value.getYear() === 1970
              ) {
                type = 'number'
              } else {
                type = 'date'
              }
            } else {
              type = 'number'
            }
          }
          let field = {
            fieldName: fieldName,
            type: type,
            dataid: self.dataid,
            expression: self.addFieldForm.expression,
            addfield: true,
          }
          if (self.saveType === 'add') {
            self.addFields.push(field)
            if (type === 'number') {
              self.measure.push(field)
            } else {
              self.dimention.push(field)
            }
            bus.$emit('dataJson', { addFields: self.addFields })
          } else {
            self.addFields.splice(
              self.addFields.findIndex(
                (item) => item.fieldName === self.editcol.fieldName
              ),
              1,
              field
            )
            if (field.type === 'number') {
              if (self.editcol.type === 'number') {
                self.measure.splice(
                  self.measure.findIndex(
                    (item) => item.fieldName === self.editcol.fieldName
                  ),
                  1,
                  field
                )
              } else {
                self.dimention.splice(
                  self.dimention.findIndex(
                    (item) => item.fieldName === self.editcol.fieldName
                  ),
                  1
                )
                self.measure.push(field)
              }
            } else {
              if (
                self.editcol.type === 'string' ||
                self.editcol.type === 'date'
              ) {
                self.dimention.splice(
                  self.dimention.findIndex(
                    (item) => item.fieldName === self.editcol.fieldName
                  ),
                  1,
                  field
                )
              } else {
                self.measure.splice(
                  self.measure.findIndex(
                    (item) => item.fieldName === self.editcol.fieldName
                  ),
                  1
                )
                self.dimention.push(field)
              }
            }
            bus.$emit('dataJson', { addFields: self.addFields })
          }
          self.showDialog = false
        }
      })
    },
    cancel() {
      this.showDialog = false
    },
    findfun(val) {
      val = val.trim()
      if (val === '') {
        this.init()
      } else {
        let tem1 = this.srcfunctions.filter((v) => {
          if (v.name) {
            return v.name === val || v.name.includes(val)
          } else {
            return false
          }
        })
        this.functions = tem1
      }
    },
    finddialogfield(val) {
      val = val.trim()
      if (val === '') {
        this.init()
      } else {
        let tem1 = this.srcfield.filter((v) => {
          if (v.fieldName) {
            return v.fieldName === val || v.fieldName.includes(val)
          } else {
            return false
          }
        })
        this.field = tem1
      }
    },
    findField(val) {
      val = val.trim()
      if (val === '') {
        this.init()
      } else {
        let tem1 = this.srcdimention.filter((v) => {
          if (v.fieldName) {
            return v.fieldName === val || v.fieldName.includes(val)
          } else {
            return false
          }
        })
        let tem2 = this.srcmeasure.filter((v) => {
          if (v.fieldName) {
            return v.fieldName === val || v.fieldName.includes(val)
          } else {
            return false
          }
        })
        this.dimention = tem1
        this.measure = tem2
      }
    },
    fieldtypechange(val) {
      val = val.trim()
      let tem1 = this.srcfield.filter((v) => {
        if (val === 'all') {
          return true
        }
        if (v.type) {
          return v.type === val || v.type.includes(val)
        } else {
          return false
        }
      })
      this.field = tem1
    },
    funtypechange(val) {
      val = val.trim()
      let tem1 = this.srcfunctions.filter((v) => {
        if (val === 'all') {
          return true
        }
        if (v.type) {
          return v.type === val || v.type.includes(val)
        } else {
          return false
        }
      })
      this.functions = tem1
    },
    handelMove(evt, originalEvent) {},
  },
  created() {
    this.members = functionList.functions
    bus.$on('paddingDM', (data) => {
      this.dataid = data[2]
      let param = {}
      param.id = this.dataid
      if (data.length > 3) {
        param.srcdata = data[3] || []
      }
      this.dataList = []
      const tem1 = data[0].map((e) => {
        return Object.assign(e, { dataid: this.dataid })
      })
      const tem2 = data[1].map((e) => {
        return Object.assign(e, { dataid: this.dataid })
      })
      this.dimention = this.srcdimention = tem1
      this.measure = this.srcmeasure = tem2
      this.srcfield = [...tem1, ...tem2]
      for (let addField of this.addFields) {
        if (addField.type === 'number') {
          this.measure.push(addField)
        } else {
          this.dimention.push(addField)
        }
      }

      this.field = this.srcfield
      this.functions = this.srcfunctions = functionList.functions
      preivewDsData(param, this.dataJson).then(res => {
        this.dataList = res[0]
      })
    })
  },
  mounted() {},
  beforeDestroy() {
    bus.$off('paddingDM')
  },
}
</script>
<style lang="scss" scoped>
.editchart-field {
  padding: 0 10px;
  .add-field {
    height: 40px;
    margin-left: 4px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > span {
      font-size: 12px;
      color: #262626;
      height: 16px;
      display: flex;
      align-items: flex-end;
    }
    > div {
      width: 16px;
      height: 16px;
      cursor: pointer;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .search-field {
    margin-left: 4px;
    img {
      width: 14px;
      height: 14px;
      vertical-align: -0.15em;
      margin-right: 5px;
    }
  }
  .searchinput.el-input {
    ::v-deep .el-input__inner {
      border-radius: 4px;
      transition: all 0.5s;
      margin-bottom: 8px;
      padding-left: 10px;
    }
    ::v-deep input::-webkit-search-decoration,
    input::-webkit-search-cancel-button {
      display: none;
    }
    ::v-deep .el-input__suffix-inner {
      line-height: 32px;
    }
  }
  .editchart-dragcol {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    padding-left: 18px;
    border: 1px solid rgba(0, 0, 0, 0);
    cursor: pointer;
    .fieldname {
      line-height: 26px;
      display: inline-block;
      width: 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  .editchart-dragcol:hover {
    border: 1px solid #4b6eef;
    border-radius: 2px;
    .fieldname {
      width: calc(100% - 36px);
    }
  }
  .fun-dragcol {
    display: block;
    line-height: 1.8;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .fun-dragcol:hover {
    background: #fff5dc;
    .descex {
      display: inline;
    }
  }
  .iconfont {
    font-size: 16px;
    margin-right: 2px;
    cursor: pointer;
  }
  .selectArea {
    width: 46%;
    display: inline-block;
    margin-left: 4%;
  }
  .list {
    border: #dcdfe6 1px solid;
    height: 300px;
    text-align: center;
  }
  .listitem {
    text-align: left;
    padding-left: 10px;
    margin-right: 10px;
    overflow: auto;
    height: 250px;
  }
  .typeselect {
    width: 95%;
    padding-top: 10px;
  }
  .funname {
    font-weight: 400;
    font-size: 14px;
    color: rgb(51, 51, 51);
    padding-left: 10px;
  }
  .fundesc {
    font-weight: 400;
    font-size: 12px;
    color: rgb(153, 153, 153);
    margin-top: 5px;
    margin-left: 5px;
  }
  .funex {
    font-weight: 400;
    font-size: 11px;
    color: rgb(51, 51, 51);
    margin-top: 5px;
    margin-left: 5px;
    white-space: pre-line;
  }
  .descex {
    display: none;
  }
  .shanchu,
  .editfield {
    float: right;
    font-size: 14px;
    height: 24px;
    margin-right: 4px;
  }
  .shanchu:hover,
  .editfield:hover {
    color: #4b6eef;
  }
  .expression {
    text-align: center;
  }
  .right-collapse {
    border: 0;
    ::v-deep {
      .el-collapse-item__wrap {
        border: 0;
        .el-collapse-item__content {
          padding-bottom: 0;
          > div > span {
            height: 26px;
            font-size: 12px;
          }
        }
      }
      .el-collapse-item__header {
        border: 0;
        height: 24px;
        font-size: 12px !important;
        color: #262626;
        line-height: 16px;
        position: relative;
        padding-left: 18px;
        margin-left: 5px;
        > i {
          position: absolute;
          left: 3px;
          color: rgba(0, 0, 0, 0.25);
        }
      }
    }
    .dimention.is-active {
      margin-bottom: 45px;
    }
    .dimention:hover,
    .measure:hover {
      ::v-deep > div:not(.el-collapse-item__wrap) {
        background-color: #f3f5fc;
        margin: 0 -10px 0;
        padding: 0 10px 0;
      }
    }
  }
}
.btn {
  font-size: 16px;
  cursor: pointer;
  color: #4b6eef;
}
</style>

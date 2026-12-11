<template>
  <div class="filter-main"
       style="border: 1px solid #DDE1E8;">
    <el-dialog :title="$t('dashboardPlate.conflict')"
               :visible.sync="showCfDialog"
               append-to-body
               :before-close="cancelCf"
               :close-on-click-modal="false"
               width="50%">
      <el-form :inline="true"
               ref="conditionFilterForm">
        <div>
          <header style="display: flex;
    justify-content: space-between;">
            <div style="width: 24%;
    display: flex;
    justify-content: space-around;">
              <div class="headname">组操作</div>
              <div class="headname">颜色</div>
            </div>
            <div style="width: 75%;
    display: flex;justify-content: space-between;">
              <div class="headname mini">字段</div>
              <div class="headname mini">条件</div>
              <div class="headname mini">值</div>
              <div class="headname mini">条件操作</div>
            </div>
          </header>
          <article style="max-height: 450px;
    overflow: auto;padding-bottom: 10px;"
                   ref="divparam">
            <section v-for="(item,index) in conditionFilter"
                     :key="index"
                     style="display: inline-flex;width: 100%;justify-content: space-between;">
              <aside style="width: 25%;
    display: flex;
    justify-content: space-around;">
                <el-form-item>
                  <i :class="secshowadd(item,index)"
                     style="cursor:pointer;padding-right:10px;font-size:18px;color:#409fff;line-height:30px"
                     @click="secaddParamsRow(item,index)"></i>
                  <i class="iconfont bes-caozuo-shanchu"
                     style="cursor:pointer;line-height:30px"
                     @click="secdeleteParamsRow(index)"
                     :disabled="item.disableDelete"></i>
                </el-form-item>
                <el-form-item>
                  <el-color-picker v-model="item.color"
                                   size="mini"
                                   show-alpha
                                   @change="colordefault(item)">
                  </el-color-picker>
                </el-form-item>
              </aside>
              <main style="width: 75%;
    display: flex;
    flex-direction: column;">
                <section style="display: inline-flex;justify-content: space-between;"
                         v-for="(im,ix) in item.conf"
                         :key="ix">
                  <el-form-item>
                    <el-select v-model="im.fieldName"
                               value-key="fieldName"
                               size="mini"
                               style="line-height: 18px;width: 95%;">
                      <el-option v-for="
                                      (imfn, imfninx)
                                      in
                                      fieldNames"
                                 :key="imfninx + imfn"
                                 :label="!fieldNames[imfninx].aliasName?fieldNames[imfninx].fieldName:fieldNames[imfninx].aliasName"
                                 :title="!fieldNames[imfninx].aliasName?fieldNames[imfninx].fieldName:fieldNames[imfninx].aliasName"
                                 :value="fieldNames[imfninx]">
                      </el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item>
                    <el-select v-model="im.op"
                               size="mini"
                               style="line-height: 18px;width: 95%;">
                      <el-option v-for="
                                      imop
                                      in
                                      operators"
                                 :key="imop"
                                 :label="imop"
                                 :value="imop">
                      </el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="opstatus(im)">
                    <el-input type="number"
                              v-model="im.value"
                              size="mini"
                              :disabled="opnull(im)"
                              style="line-height: 18px;width: 95%;"> </el-input>
                  </el-form-item>
                  <el-form-item v-else
                                class="twonumber ">
                    <el-input-number v-model="im.mulvalue[0]"
                                     size="mini"
                                     @change="mulvaluechange(im)"
                                     :controls="false"></el-input-number>
                    <div class="twonumbercb">&nbsp;-&nbsp;</div>
                    <el-input-number v-model="im.mulvalue[1]"
                                     size="mini"
                                     @change="mulvaluechange(im)"
                                     :controls="false"></el-input-number>
                  </el-form-item>
                  <el-form-item size="mini"
                                class="conicon">
                    <i :class="showadd(im,ix)"
                       style="cursor:pointer;padding-right:10px;font-size:18px;color:#409fff;line-height:30px"
                       @click="addParamsRow(im,index,ix)"></i>
                    <i class="iconfont bes-caozuo-shanchu"
                       style="cursor:pointer;line-height:30px"
                       @click="deleteParamsRow(index,ix)"
                       :disabled="im.disableDelete"></i>
                  </el-form-item>
                </section>
              </main>
            </section>
          </article>
        </div>
      </el-form>
      <div slot="footer"
           class="dialog-footer">
        <el-button type="primary"
                   @click="creatCf">{{ $t("common.confirm") }}</el-button>
        <el-button @click="cancelCf">{{ $t("dashboardPlate.cancelShare") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { _uodatesheetInfo, _worksheetInfo } from '@/api/worksheet.js'
import { cloneDeep, isEqual } from 'lodash'
import getFieldNames from './getFieldNames.js'

export default {
  name: 'conflictForm',
  props: {
    content: {
      type: Object,
      default: function () {
        return {}
      }
    },
    index: Number
  },
  computed: {
    opstatus () {
      return function (scope) {
        if (scope.op === '介于') {
          if (scope.value.toString().includes(',')) {
            if (!isEqual(scope.value.split(','), scope.mulvalue)) {
              scope.mulvalue = scope.value.split(',')
            }
          } else {
            if (!isEqual(scope.mulvalue, [0, 0])) {
              scope.mulvalue = [0, 0]
            }
          }
        }
        return scope.op !== '介于'
      }
    },
    opnull () {
      return function (scope) {
        if (scope.op === '为空' || scope.op === '不为空') {
          return true
        } else {
          return false
        }
      }
    }
  },
  data () {
    return {
      changedop: '',
      fieldNames: [],
      conditionFilter: [
        {
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [
            {
              fieldName: null,
              op: '等于',
              value: 0,
              disableDelete: true,
              disableAdd: false
            }
          ]
        }
      ],
      showCfDialog: false,
      operators: [
        '等于',
        '不等于',
        '大于',
        '小于',
        '大于等于',
        '小于等于',
        '介于',
        '为空',
        '不为空'
      ],
      cflen: 0
    }
  },
  methods: {
    filteCf () {
      let context = this.content
      let newcf = []
      for (let a of context.extra.cf) {
        let conf = a.conf
        a.disableAdd = true
        for (let h = conf.length - 1; h >= 0; h--) {
          let b = conf[h]
          b.disableAdd = true
          b.disableDelete = false
          if (
            !b.fieldName ||
            typeof b.fieldName === 'string' ||
            Object.keys(b.fieldName).length === 0
          ) {
            conf.splice(h, 1)
          }
        }
        if (conf.length > 0) {
          newcf.push(a)
        }
      }
      if (newcf.length === 0) {
        newcf.push({
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [
            {
              fieldName: null,
              op: '等于',
              value: 0,
              disableDelete: true,
              disableAdd: false
            }
          ]
        })
      } else {
        newcf[newcf.length - 1].disableAdd = false
        newcf.forEach((e, index) => {
          let conf = e.conf

          conf[conf.length - 1].disableDelete = true
          conf[conf.length - 1].disableAdd = false
        })
      }
      context.extra.cf = newcf
    },
    colordefault (item) {
      if (item.color === null) {
        item.color = '#409fff'
      }
    },
    mulvaluechange (scope) {
      if (scope && scope.value !== undefined) {
        scope.value = scope.mulvalue[0] + ',' + scope.mulvalue[1]
      }
    },
    conflictOptionDialog () {
      this.fieldNames = getFieldNames(this.content)
      this.filteCf()
      let cflag = false
      if (
        this.content.extra &&
        this.content.extra.cf &&
        this.content.extra.cf.length > 0
      ) {
        cflag = true
        if (!this.content.extra.cf[0].conf) {
          cflag = false
        }
      }

      this.conditionFilter = [
        {
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [
            {
              fieldName: {},
              aliasName: '',
              op: '等于',
              value: 0,
              disableDelete: true,
              disableAdd: false
            }
          ]
        }
      ]
      if (cflag) {
        let tem = cloneDeep(this.content.extra.cf)
        this.conditionFilter = tem
      }

      if (this.content.extra.cf) {
        this.cflen = this.content.extra.cf.length
      }
      this.showCfDialog = true
    },
    secshowadd (im, ix) {
      if (im.disableAdd) {
        return 'el-icon-circle-plus none'
      } else {
        return 'el-icon-circle-plus'
      }
    },
    showadd (im, ix) {
      if (im.disableAdd) {
        return 'el-icon-circle-plus none'
      } else {
        return 'el-icon-circle-plus'
      }
    },
    secdeleteParamsRow (index) {
      if (index + 1 === this.conditionFilter.length) {
        this.conditionFilter.splice(index, 1)
        let length = this.conditionFilter.length
        if (length > 0) {
          this.conditionFilter[length - 1].disableAdd = false
        }
      } else {
        this.conditionFilter.splice(index, 1)
      }
      if (this.conditionFilter.length === 0) {
        this.conditionFilter.push({
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [
            {
              fieldName: {},
              aliasName: '',
              op: '等于',
              value: 0,
              disableDelete: true,
              disableAdd: false
            }
          ]
        })
      }
    },
    deleteParamsRow (index, ix) {
      if (ix + 1 === this.conditionFilter[index].conf.length) {
        this.conditionFilter[index].conf.splice(ix, 1)
        let length = this.conditionFilter[index].conf.length
        if (length > 0) {
          this.conditionFilter[index].conf[length - 1].disableAdd = false
        }
      } else {
        this.conditionFilter[index].conf.splice(ix, 1)
      }
      if (this.conditionFilter[index].conf.length === 0) {
        this.conditionFilter[index].conf.push({
          fieldName: {},
          aliasName: '',
          op: '等于',
          value: 0,
          disableDelete: true,
          disableAdd: false
        })
      }
    },
    secaddParamsRow (im, ix) {
      im.disableDelete = false
      if (ix === this.conditionFilter.length - 1) {
        im.disableAdd = true
        this.secaddConditionItem()
        this.$nextTick(() => {
          this.$refs.divparam.scrollTop = this.$refs.divparam.scrollHeight
        })
      }
    },
    addParamsRow (im, index, ix) {
      im.disableDelete = false
      if (ix === this.conditionFilter[index].conf.length - 1) {
        im.disableAdd = true
        this.addConditionItem(im, index, ix)
      }
    },
    secaddConditionItem () {
      if (!this.conditionFilter) {
        this.conditionFilter = []
      }
      this.conditionFilter.push({
        color: '#409fff',
        disableDelete: true,
        disableAdd: false,
        conf: [
          {
            fieldName: {},
            aliasName: '',
            op: '等于',
            value: 0,
            disableDelete: true,
            disableAdd: false
          }
        ]
      })
    },
    addConditionItem (im, index, ix) {
      if (!this.conditionFilter[index].conf) {
        this.conditionFilter[index].conf = []
      }
      this.conditionFilter[index].conf.push({
        fieldName: {},
        aliasName: '',
        op: '等于',
        value: 0,
        disableDelete: true,
        disableAdd: false
      })
    },
    creatCf () {
      let rt = false
      if (this.conditionFilter.length > 0) {
        this.conditionFilter.forEach(e => {
          if (e.conf.length > 0) {
            e.conf.forEach(e2 => {
              if (e2.op === '介于') {
                if (parseFloat(e2.mulvalue[0]) > parseFloat(e2.mulvalue[1])) {
                  this.$message({
                    type: 'error',
                    duration: 2 * 1000,
                    message: this.$t('dashboardPlate.conflictdataerror')
                  })
                  rt = true
                }
              }
            })
          }
        })
      }
      if (rt) {
        return
      }
      let content = this.content
      content.extra.cf = this.conditionFilter
      this.updateInfo(content)
      this.showCfDialog = false
      let data = { index: this.index, id: content.id, content: content }
      this.$emit('changeConflictForm', data)
    },
    updateInfo (content) {
      let param = {
        id: this.content.id,
        dashboardId: this.content.dashboardId
      }
      if (content.id && content.id !== '') {
        _worksheetInfo(param).then(res => {
          let cc = res.data.item.content
          if (typeof cc === 'string') {
            cc = JSON.parse(cc)
          }
          cc.extra.cf = this.conditionFilter
          let temUpdate = {
            id: content.id,
            dashboardId: content.dashboardId,
            content: JSON.stringify(cc)
          }
          _uodatesheetInfo(temUpdate).then(res => {})
        })
      }
    },
    cancelCf () {
      this.conditionFilter = cloneDeep(this.content.extra.cf) || [
        {
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [
            {
              fieldName: {},
              aliasName: '',
              op: '等于',
              value: 0,
              disableDelete: true,
              disableAdd: false
            }
          ]
        }
      ]
      this.conditionFilter.push([])
      this.conditionFilter.pop()
      this.showCfDialog = false
    }
  }
}
</script>

<style lang="scss" scoped>
.none {
  visibility: hidden;
}
.filter-main > form > div:nth-child(2) > div > label {
  position: absolute;
  left: -126%;
}
.filter-main > form > div:nth-child(2) > div > div.el-checkbox-group {
  position: absolute;
  left: -126%;
  top: 73px;
}
.filter-main > form > div:nth-child(2) > div > div.el-checkbox-group > label {
  display: block;
  line-height: 16px;
}
.filter-main > form > div:nth-child(2) > div,
.filter-main
  > form
  > div:nth-child(2)
  > div
  > div.el-input.el-input--medium.el-input--suffix {
  width: 100%;
}
.filter-main > table > tr > td > div {
  width: 100%;
}
::v-deep .filter-main > div.el-input.el-input--small.el-input--prefix > span {
  height: 0;
}
::v-deep .el-form-item__content {
  display: flex;
}
::v-deep .twonumber .el-form-item__content {
  flex-direction: row;
  align-items: center;
  .twonumbercb {
    width: 20px;
    text-align: center;
    height: 6px;
    line-height: 6px;
    flex: 0.2;
  }
  ::v-deep .el-input--mini {
    line-height: inherit !important;
    flex: 1;
    width: 80%;
    margin: 0 auto;
  }
}
::v-deep .el-select--mini,
.el-number--mini,
.el-input--mini,
.el-input-number--mini {
  line-height: inherit !important;
  width: 95%;
}
.headname {
  display: inline-block;
}
.mini {
  width: 100px;
  text-align: center;
}
::v-deep .el-form-item--mini {
  width: 100px;
}
::v-deep .el-dialog {
  width: 60%;
}
::v-deep .el-form-item,
.el-form--inline {
  margin-right: 0px;
  margin-bottom: 0px !important;
}
.conicon {
  display: flex;
  justify-content: center;
}
</style>

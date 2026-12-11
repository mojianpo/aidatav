<template>
  <el-dialog :title="title"
             :close-on-click-modal="false"
             :append-to-body="true"
             :visible.sync="isShowDialog"
             :before-close="handleClose"
             width="584px"
             custom-class="filterdialog">
    <div>
      <div class="filterradiogroup">
        <span style="margin-right: 30px;">{{$t('filterChoose.Filtertype')}}:&nbsp;&nbsp;&nbsp;</span>
        <el-radio-group v-model="filterType"
                        @change="beforeChange">
          <el-radio label="commonFilter"
                    v-if="type === 'string'">{{$t('filterChoose.commonFilter')}}</el-radio>
          <el-radio label="rangeFilter"
                    v-if="type === 'number'">{{$t('filterChoose.rangeFilter')}}</el-radio>
          <el-radio label="dateFilter"
                    v-if="type === 'date'">{{$t('filterChoose.dateFilter')}}</el-radio>
          <el-radio label="rangeFilter"
                    v-if="type === 'date'">{{$t('filterChoose.rangeFilter')}}</el-radio>
          <el-radio label="conditionFilter"
                    v-if="type !== 'date'">{{$t('filterChoose.conditionFilter')}}</el-radio>
          <el-radio label="nullFilter">{{$t('filterChoose.nullFilter')}}</el-radio>
        </el-radio-group>
      </div>
      <div class="filter-main"
           v-if="filterType === 'commonFilter' && type === 'string'">
        <el-input :placeholder="$t('common.searchKey')"
                  size="small"
                  v-model="aa"
                  @input="findCommonField"
                  prefix-icon="el-icon-search">
        </el-input>
        <el-checkbox :indeterminate="isIndeterminate"
                     v-model="checkAll"
                     @change="handleCheckAllChange">{{ $t("filterChoose.selectAll") }}</el-checkbox>
        <el-checkbox-group v-model="commonFilter.values"
                           @change="handleCheckedCommonDataChange">
          <el-checkbox v-for="item in commonFilterData"
                       :label="item"
                       :key="item">{{ item }}</el-checkbox>
        </el-checkbox-group>
      </div>
      <div class="filter-main"
           v-if="filterType === 'rangeFilter' && type === 'number'">
        <table style="width: 100%;">
          <tr>
            <td style="text-align:left">
              <span style="display: inline-block;margin-bottom:5px;">{{ $t("filterChoose.min") }}</span>
            </td>
            <td>
              &nbsp;&nbsp;&nbsp;&nbsp;
            </td>
            <td style="text-align:left">
              <span style="display: inline-block;margin-bottom:5px;">{{ $t("filterChoose.max") }}</span>
            </td>
          </tr>
          <tr>
            <td>
              <el-input-number v-model="rangeFilter.min"
                               :controls="false"></el-input-number>
            </td>
            <td style="vertical-align: middle;">
              <hr style="height: 1px;border: none;border-top: 1px solid #606266;margin: 0px 8px 0px 8px;">
            </td>
            <td>
              <el-input-number v-model="rangeFilter.max"
                               :controls="false"></el-input-number>
            </td>
          </tr>
        </table>
      </div>
      <div class="filter-main datetype"
           v-if="filterType === 'dateFilter' && type === 'date'">
        <el-form :model="dateFilter"
                 :inline="true"
                 label-width="140px">
          <el-form-item prop="dateFormat">
            <el-select :placeholder="$t('filterChoose.dateType')"
                       v-model="dateFilter.dateFormat"
                       @change="changeDateType">
              <el-option v-for="item in dateTypes"
                         :key="item.value"
                         :value="item.value"
                         :label="item.name"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-input :placeholder="$t('common.searchKey')"
                      size="medium"
                      v-model="bb"
                      @input="findDateField"
                      suffix-icon="el-icon-search"> </el-input>
          </el-form-item>
          <el-checkbox :indeterminate="isIndeterminate"
                       v-model="checkAll"
                       @change="handleCheckAllChange">{{ $t("filterChoose.selectAll") }}</el-checkbox>
          <el-checkbox-group v-model="dateFilter.values"
                             @change="handleCheckedCommonDataChange">
            <el-checkbox v-for="item in dateFilterData"
                         :label="item"
                         :key="item">{{ item }}</el-checkbox>
          </el-checkbox-group>
        </el-form>
      </div>
      <div class="filter-main"
           v-if="filterType === 'rangeFilter' && type === 'date'">
        <el-date-picker v-model="dateRangeValue"
                        type="daterange"
                        unlink-panels
                        range-separator="-"
                        :start-placeholder="$t('filterChoose.startDate')"
                        :end-placeholder="$t('filterChoose.endDate')">
        </el-date-picker>
      </div>
      <div class="filter-main"
           v-if="filterType === 'conditionFilter'">
        <el-form :rules="conditionrules"
                 ref="conditionFilterForm">
          <el-table :data="conditionFilter">
            <el-table-column :label="$t('filterChoose.fieldName')"  >
              <template>
                <el-form-item>
                  <span style="line-height: 18px">{{fieldName}}</span>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column prop="condition"
                             :label="$t('filterChoose.condition')">
              <template slot-scope="scope">
                <el-form-item>
                  <el-select v-model="scope.row.condition"
                             size="mini"
                             style="line-height: 18px">
                    <el-option v-for="
                             item
                             in
                             operators"
                               :key="item.value"
                               :label="item.name"
                               :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column prop="value"
                             :label="$t('filterChoose.value')">
              <template slot-scope="scope">
                <el-form-item :prop="'conditionFilter.' + scope.$index + '.value'"
                              :rules="conditionrules.value">
                  <el-input-number v-if="type === 'number'" style="line-height: 18px" size="mini" v-model="scope.row.value" controls-position="right"></el-input-number>
                  <el-input v-else
                            v-model="scope.row.value"
                            size="mini"
                            style="line-height: 18px"
                            :placeholder="$t('filterChoose.value')"> </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column :label="$t('common.operate')" width="100">
              <template slot-scope="scope">
                <div class="caozuo">    <div class="shanchu"
                   style="padding-right:10px;line-height:40px"
                   @click="deleteParamsRow(scope.$index)"
                   :disabled="scope.row.disableDelete"></div>
                <div :style="showadd(scope)"
                   style="font-size:18px;color:#409fff;line-height:40px;width: 16px;height: 16px;"
                   @click="addParamsRow(scope)"></div></div>
            
              </template>
            </el-table-column>
          </el-table>
        </el-form>
      </div>
      <div class="
                   filter-main"
           v-if="filterType === 'nullFilter'">
        <el-radio-group v-model="nullFilter">
          <el-radio :label="true">{{ $t("filterChoose.null") }}</el-radio><br>
          <el-radio :label="false">{{ $t("filterChoose.notnull") }}</el-radio>
        </el-radio-group>
      </div>
    </div>

    <div slot="footer">
      <el-button type="primary"
                 @click="save">{{ $t("common.confirm") }}</el-button>
      <el-button @click="cancel">{{ $t("common.cancel") }}</el-button>
    </div>
  </el-dialog>
</template>

<script>
import service from '@/api/data'
import { msgFormat } from '@/utils/validate'
import _ from 'lodash'

export default {
  name: 'besfilterChoose',
  props: {
    srcdata: Array,
    filter: {
      type: Object,
      default: function () {
        return {
          type: '',
          dataid: '',
          fieldName: '',
          filterType: '',
          commonFilter: {},
          conditionFilter: [],
          nullFilter: null,
          rangeFilter: {},
          dateFilter: {}
        }
      }
    },
    isShowDialog: Boolean,
    isFirstAdd: Boolean
  },
  data () {
    const valueMsg = msgFormat(
      this.$t('validator.required'),
      this.$t('dsdata.valueName')
    )
    return {
      aa: '',
      bb: '',
      title: '',
      isIndeterminate: false,
      checkAll: false,
      type: '',
      dataid: '',
      fieldName: '',
      filterType: '',
      oldFilterType: '',
      operators: [],
      dateTypes: [],
      commonFilterData: [],
      srccommonFilterData: [],
      commonFilter: {
        values: []
      },
      rangeFilter: {
        min: null,
        max: null
      },
      dateRangeValue: [],
      nullFilter: '',
      dateFilterData: [],
      dateFilter: {
        dateFormat: ' ',
        values: []
      },
      conditionFilter: [
        {
          condition: '',
          value: null
        }
      ],
      conditionrules: {
        value: [{ required: true, message: valueMsg, trigger: 'manual' }]
      }
    }
  },
  created () {},
  watch: {
    filter: {
      handler (val, oldVal) {
        this.mainChange()
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    showadd (scope) {
      let style = {}
      if (scope.row.disableAdd || scope.row.disableAdd === undefined) {
        style['background-image'] = 'url()'
        return style
      } else {
        style['background-image'] = 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABYklEQVQ4T6VTwVHDQAyU4grcgakA6MBPJnkQConjVIBTATZpgBLCA4anSzAVkA6OBuxjpdw555uEGYZ7JOO71Wq1kpiic1eaLOlpbZlyJrqRZ0vUsaW2T6j5qNNDGALM6cwLU+NirTeWPkGiYARnxHTt7uu3XbrxUSPBYmU6ASHb6zCjMs4kymYDSYJ7UfT+nN4qufz4zHjY4qGKy4pUVgh6BLYBtmSteaAvyYyLZVySfAswut+Lkn5GV+yzy0cse74yrRLs0jwkCJI2rLXjwBh1fJLpAoFgJA4mW14UxobyVZF1jvOxjeiIJsHpfAeA0zLOEiDAqbHun48ErO6rHycCJ8W35S8lKOe/TRwdtbSH2w+hAvjzAn++f22jq0dHGOAK4G3cjUlZhZkOkn8cRxlKhoQ2Z0e5pydmWsqe+LZfXCaZdwAPzv0s2EwdYZ94QiCXbmlKzEIebKBsZoslq2NlPwHl3UivbdyGAAAAAElFTkSuQmCC)'
        return style
      }
    },
    findCommonField (val) {
      val = val.trim()
      if (val === '') {
        this.getCommonFilterData()
      } else {
        let tem1 = this.srccommonFilterData.filter(v => {
          if (v) {
            return v.includes(val)
          } else {
            return false
          }
        })
        this.commonFilterData = tem1
      }
      this.handleCheckedCommonDataChange(this.commonFilter.values)
    },
    findDateField (val) {
      val = val.trim()
      if (val === '') {
        this.getDateFilterData()
      } else {
        this.getDateFilterData().then(() => {
          let tem1 = this.dateFilterData.filter(v => {
            if (v) {
              return v.includes(val)
            } else {
              return false
            }
          })
          this.dateFilterData = tem1
        })
      }
      this.handleCheckedCommonDataChange(this.dateFilter.values)
    },
    beforeChange (newname) {
      if (newname === 'dateFilter') {
        this.getDateFilterData()
      }
      if (newname === 'commonFilter') {
        this.getCommonFilterData()
      }
      let old = this.oldFilterType
      if (old === 'commonFilter' && this.commonFilter.values.length === 0) {
        this.aa = ''
        this.bb = ''
        this.oldFilterType = newname
        return true
      } else if (
        old === 'conditionFilter' &&
        this.conditionFilter.length === 1 &&
        this.conditionFilter[0].condition === ''
      ) {
        this.oldFilterType = newname
        return true
      } else if (
        old === 'nullFilter' &&
        (this.nullFilter === undefined || this.nullFilter === '')
      ) {
        this.oldFilterType = newname
        return true
      } else if (
        old === 'rangeFilter' &&
        this.type === 'date' &&
        (this.dateRangeValue.length === 0 ||
          (this.dateRangeValue[0] === undefined &&
            this.dateRangeValue[1] === undefined) ||
          (this.dateRangeValue[0] === null &&
            this.dateRangeValue[1] === null) ||
          (this.dateRangeValue[0] === 0 && this.dateRangeValue[1] === 0))
      ) {
        this.oldFilterType = newname
        return true
      } else if (
        old === 'rangeFilter' &&
        this.type === 'number' &&
        ((this.rangeFilter.min === undefined &&
          this.rangeFilter.max === undefined) ||
          (this.rangeFilter.min === null && this.rangeFilter.max === null))
      ) {
        this.oldFilterType = newname
        return true
      } else if (old === 'dateFilter' && this.dateFilter.values.length === 0) {
        this.oldFilterType = newname
        this.aa = ''
        this.bb = ''
        return true
      }
      return this.$confirm(
        this.$t('filterChoose.confirmChangeFilter'),
        this.$t('action.comfirm'),
        {
          confirmButtonText: this.$t('common.confirm'),
          cancelButtonText: this.$t('common.cancel'),
          type: 'warning'
        }
      )
        .then(() => {
          this.$emit('cleanfilter', newname)
          this.isIndeterminate = false
          this.checkAll = false
          this.aa = ''
          this.bb = ''
          return true
        })
        .catch(() => {
          this.filterType = old
          return false
        })
    },
    handleClick (tab) {},
    handleClose (done) {
      this.aa = ''
      this.bb = ''
      this.$emit('tclose')
    },
    mainChange () {
      if (JSON.stringify(this.filter) === '{}') {
        this.conditionFilter = []
        this.conditionFilter.push({
          condition: '',
          value: '',
          disableDelete: true,
          disableAdd: false
        })
        this.filter.rangeFilter = {}
        this.nullFilter = ''
      }
      if (this.filter.type) {
        this.type = this.filter.type
      }
      this.dataid = this.filter.dataid || ''
      this.fieldName = this.filter.fieldName
      let cc = this.filter.filterType || ''
      // if (this.dataid === '') {
      //   return
      // }
      this.filterType = cc
      if (this.type === 'string') {
        this.title =
          this.$t('filterChoose.filter') + this.$t('filterChoose.string')
      } else if (this.type === 'number') {
        this.title =
          this.$t('filterChoose.filter') + this.$t('filterChoose.number')
      } else if (this.type === 'date') {
        this.title =
          this.$t('filterChoose.filter') + this.$t('filterChoose.date')
      }
      if (this.filterType === undefined || this.filterType === '') {
        if (this.type === 'string') {
          this.filterType = 'commonFilter'
        } else if (this.type === 'number') {
          this.filterType = 'rangeFilter'
        } else if (this.type === 'date') {
          this.filterType = 'dateFilter'
        }
      }
      if (this.oldFilterType !== undefined && this.oldFilterType !== '') {
        if (this.oldFilterType === 'commonFilter') {
          this.commonFilter.values = []
        } else if (
          this.oldFilterType === 'rangeFilter' &&
          this.type === 'number'
        ) {
          this.rangeFilter.min = undefined
          this.rangeFilter.max = undefined
        } else if (this.oldFilterType === 'dateFilter') {
          this.dateFilter.values = []
        } else if (this.oldFilterType === 'conditionFilter') {
          this.conditionFilter = [
            {
              condition: '',
              value: '',
              disableDelete: true,
              disableAdd: false
            }
          ]
        } else if (
          this.oldFilterType === 'rangeFilter' &&
          this.type === 'date'
        ) {
          this.dateRangeValue = [undefined, undefined]
        } else if (this.oldFilterType === 'nullFilter') {
          this.nullFilter = undefined
        }
      } else if (
        this.oldFilterType === undefined ||
        this.oldFilterType === ''
      ) {
        this.oldFilterType = this.filterType
      }

      if (this.filterType === 'commonFilter') {
        this.commonFilter = _.cloneDeep(this.filter.commonFilter) || {
          values: []
        }
        this.getCommonFilterData()
      } else if (this.filterType === 'rangeFilter' && this.type === 'number') {
        this.rangeFilter = _.cloneDeep(this.filter.rangeFilter) || {
          min: undefined,
          max: undefined
        }
        this.getDateFilterData()
      } else if (this.filterType === 'dateFilter') {
        this.dateFilter = _.cloneDeep(this.filter.dateFilter) || { values: [] }
        this.getDateFilterData()
      } else if (this.filterType === 'conditionFilter') {
        this.conditionFilter = _.cloneDeep(this.filter.conditionFilter) || []
        if (!this.conditionFilter || this.conditionFilter.length === 0) {
          this.conditionFilter.push({
            condition: '',
            value: '',
            disableDelete: true,
            disableAdd: false
          })
        }
        this.conditionFilter[0].disableDelete = false
        let length = this.conditionFilter.length
        if (length > 0) {
          this.conditionFilter[length - 1].disableAdd = false
        }
      } else if (this.filterType === 'rangeFilter' && this.type === 'date') {
        if (!this.filter.rangeFilter) {
          this.filter.rangeFilter = {}
        }
        this.dateRangeValue = [
          this.filter.rangeFilter.min || undefined,
          this.filter.rangeFilter.max || undefined
        ]
      } else if (this.filterType === 'nullFilter') {
        this.nullFilter = this.filter.nullFilter
      }
      this.oldFilterType = this.filterType
      this.getDateTypes()
      this.getOperators()
    },
    getCommonFilterData () {
      service
        ._getCommonfilter({ dataid: this.dataid, fieldName: this.fieldName, srcdata: JSON.stringify(this.srcdata) })
        .then(response => {
          const items = response.data.items || []
          this.commonFilterData = items
          this.srccommonFilterData = items
          this.handleCheckedCommonDataChange(this.commonFilter.values)
        })
    },
    getDateFilterData () {
      let dateFormat = ''
      if (this.dateFilter && this.dateFilter.dateFormat) {
        dateFormat = this.dateFilter.dateFormat || ' '
      }
      this.dateFilterData = []
      this.dateFilter.dateFormat = dateFormat
      return service
        ._getDatefilter({
          dataid: this.dataid,
          fieldName: this.fieldName,
          dateFormat: dateFormat,
          srcdata: JSON.stringify(this.srcdata)
        })
        .then(response => {
          let items = response.data.items || []
          this.dateFilterData = items
          this.handleCheckedCommonDataChange(this.dateFilter.values)
        })
    },
    getOperators () {
      if (this.type === 'number') {
        service._getNumberOperators().then(response => {
          this.operators = response.data.items
        })
      } else {
        service._getOperators().then(response => {
          this.operators = response.data.items
        })
      }
    },
    getDateTypes () {
      service._getDateTypes().then(response => {
        let items = response.data.items
        this.dateTypes = items
      })
    },
    changeDateType (id) {
      this.dateFilter.dateFormat = id
      this.getDateFilterData()
    },
    deleteParamsRow (index) {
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
          condition: '',
          value: '',
          disableDelete: true,
          disableAdd: false
        })
      }
    },
    addParamsRow (scope) {
      scope.row.disableDelete = false
      if (scope.$index === this.conditionFilter.length - 1) {
        scope.row.disableAdd = true
        this.addConditionItem()
      }
    },
    addConditionItem () {
      if (!this.conditionFilter) {
        this.conditionFilter = []
      }
      this.conditionFilter.push({
        condition: '',
        value: '',
        disableDelete: false,
        disableAdd: false
      })
    },
    cancel () {
      this.aa = ''
      this.bb = ''
      this.$emit('tclose')
      if (this.isFirstAdd) {
        this.$emit('delColByName', this.filter.fieldName)
      }
    },
    save () {
      if (this.filterType === 'commonFilter') {
        this.$emit('filterbean', {
          dataid: this.dataid,
          type: this.type,
          fieldName: this.fieldName,
          filterType: this.filterType,
          commonFilter: this.commonFilter
        })
        this.$emit('tclose')
      } else if (this.filterType === 'rangeFilter') {
        if (this.type === 'number') {
          if (this.rangeFilter.min > this.rangeFilter.max) {
            this.$message({
              message: this.$t('common.wrongcompare'),
              duration: 3 * 1000,
              type: 'warning'
            })
          } else {
            this.$emit('filterbean', {
              dataid: this.dataid,
              type: this.type,
              fieldName: this.fieldName,
              filterType: this.filterType,
              rangeFilter: this.rangeFilter
            })
            this.$emit('tclose')
          }
        } else if (this.type === 'date') {
          if (this.dateRangeValue && this.dateRangeValue.length > 0) {
            try {
              this.rangeFilter.min = this.dateRangeValue[0].getTime() || null
              this.rangeFilter.max = this.dateRangeValue[1].getTime() || null
            } catch (error) {
              this.rangeFilter.min = this.dateRangeValue[0] || null
              this.rangeFilter.max = this.dateRangeValue[1] || null
            }
          } else {
            this.rangeFilter.min = null
            this.rangeFilter.max = null
          }

          this.$emit('filterbean', {
            dataid: this.dataid,
            type: this.type,
            fieldName: this.fieldName,
            filterType: this.filterType,
            rangeFilter: this.rangeFilter
          })
          this.$emit('tclose')
        }
      } else if (this.filterType === 'dateFilter') {
        this.$emit('filterbean', {
          dataid: this.dataid,
          type: this.type,
          fieldName: this.fieldName,
          filterType: this.filterType,
          dateFilter: this.dateFilter
        })
        this.$emit('tclose')
      } else if (this.filterType === 'conditionFilter') {
        if (this.conditionFilter.length > 0) {
          let t = this.conditionFilter.filter(item => {
            if (item.condition === '') {
              return false
            } else {
              return item
            }
          })
          this.conditionFilter = t
          this.$nextTick(this.conditionSaveOk)
        } else {
          this.conditionSaveOk()
        }
      } else if (this.filterType === 'nullFilter') {
        this.$emit('filterbean', {
          dataid: this.dataid,
          type: this.type,
          fieldName: this.fieldName,
          filterType: this.filterType,
          nullFilter: this.nullFilter
        })
        this.$emit('tclose')
      }
      this.aa = ''
      this.bb = ''
    },
    conditionSaveOk () {
      let checkok = true
      if (this.$refs.conditionFilterForm) {
        this.$refs.conditionFilterForm.validate(valid => {
          if (!valid) {
            checkok = false
          }
        })
      }
      if (!checkok) {
        this.addConditionItem()
        return
      }
      this.conditionFilter.forEach((item, index) => {
        delete item.disableDelete
        delete item.disableAdd
      })
      this.$emit('filterbean', {
        dataid: this.dataid,
        type: this.type,
        fieldName: this.fieldName,
        filterType: this.filterType,
        conditionFilter: this.conditionFilter
      })

      this.$emit('tclose')
    },
    handleCheckAllChange (val) {
      if (this.filterType === 'commonFilter') {
        this.commonFilter.values = val ? this.commonFilterData || [] : []
      } else if (this.filterType === 'dateFilter') {
        this.dateFilter.values = val ? this.dateFilterData || [] : []
      }
      this.isIndeterminate = false
    },
    handleCheckedCommonDataChange (value) {
      if (this.filterType === 'commonFilter') {
        let tmp = []
        value.forEach(v => {
          if (this.commonFilterData.indexOf(v) !== -1) {
            tmp.push(v)
          }
        })
        let checkedCount = tmp.length
        this.checkAll = checkedCount === this.commonFilterData.length
        this.isIndeterminate =
          checkedCount > 0 && checkedCount < this.commonFilterData.length
      } else if (this.filterType === 'dateFilter') {
        let tmp = []
        value.forEach(v => {
          if (this.dateFilterData.indexOf(v) !== -1) {
            tmp.push(v)
          }
        })
        let checkedCount = tmp.length
        this.checkAll = checkedCount === this.dateFilterData.length
        this.isIndeterminate =
          checkedCount > 0 && checkedCount < this.dateFilterData.length
      }
    }
  },
  mounted () {}
}
</script>
<style scoped lang="scss">
.filter-main {
  width: 100%;
  height: 300px;
  margin: 16px 0px 0px 0px;
  overflow: auto;
}
.filterdialog {
  height: 360px;
}
.none {
  display: none;
}
.filterradiogroup {
  height: 40px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding-left: 10px;
}
.shanchu{
  height: 16px;
  width: 16px;
  margin-right: 14px;
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABMUlEQVQ4T6VT7Q2CMBS0gUFwAnUDNlAnUQL8Fn5DAm6CGziCTKCDQPCu6SOlEYOxCZTH692791G1clZVVUHXdSf8DpVSW7qHYXhgu/u+f42i6GVDlG2UZVnDJpirBVAfBlGAbWPI6jRNI8GNBAAzygagGyKd3UhGWQ2yPRWBZKfJ+ZLIcORwZG5atl0URQaSC/5dkyQ5KzL3ff9kZIAP38DiA0lDJZ7nrZVEp+HKniOToFRBAua+ghxd8aWLOKgeSMB9lG8U6Yq7yxRPd0DS+EiAgx/VIO8HC+cSaCnSll9S0G38u4hWRRvIOy5RMGmjPUjIMYvjOP9pkOSwjDLsBjOBkZheGqO0gp/D1krbZy8TWwZFLwbAdyA3k8MjndBFdOWaSGxViEfmocX3HcpqV9kb9ZDTPTP4tCcAAAAASUVORK5CYII=);
}
.caozuo{
  display: flex;
  align-items: center;
  height: 40px;
}
::v-deep .el-dialog__header {
  padding: 16px;
  height: 54px;
}
::v-deep .el-dialog__title {
  font-size: 16px;
  color: #333435;
  letter-spacing: 0;
}
::v-deep .el-dialog__body {
  padding: 0px 16px;
  color: #606266;
  font-size: 14px;
  word-break: break-all;
}
::v-deep .el-input--small {
  padding-bottom: 15px;
}
::v-deep .el-checkbox {
  margin-top: 10px;
}
::v-deep .el-table thead tr th {
  background: rgba(243,245,252,1);
  height: 40px;
  min-height: 40px !important;
}
::v-deep .el-table thead tr th .cell {
  line-height: 18px;
  font-size: 14px;
  letter-spacing: 0;
  font-weight: 600;
  color: #262626;
}
::v-deep .el-table td {
  padding: 0 0;
}
::v-deep .el-table td .cell {
  height: 40px;
}
::v-deep .el-radio {
  height: 28px;
  line-height: 28px;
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
.datetype > form > div:nth-child(2) {
  width: 50%;
  margin-right: 0px;
}

.datetype > form > div:nth-child(1) {
  width: 45%;
}
.filter-main > table > tr > td > div {
  width: 100%;
}
::v-deep .filter-main > div.el-input.el-input--small.el-input--prefix > span {
  height: 0;
}
::v-deep .el-checkbox {
  margin-right: 20px;
}
</style>

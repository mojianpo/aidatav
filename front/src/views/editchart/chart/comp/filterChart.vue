<template>
  <div :ref="ref" class="filter">
    <div v-if="fieldtype === 'string'">
      <template v-if="!showtype || showtype === '' || showtype === '0'">
        <el-select
          v-model="choosedata"
          @change="sellectAll(choosedata, stringarr)"
          multiple
          size="mini"
        >
          <el-option
            v-for="(option, index) in stringarr"
            :key="option.value + index"
            :label="option.name"
            :value="option.value"
          ></el-option>
        </el-select>
      </template>
      <template v-else>
        <el-checkbox-group
          v-model="choosedata"
          @change="sellectAll(choosedata, stringarr)"
        >
          <el-checkbox
            v-for="(option, index) in stringarr"
            :key="option.value + index"
            :label="option.value"
            >{{ option.name }}</el-checkbox
          >
        </el-checkbox-group>
      </template>
    </div>

    <div v-if="fieldtype === 'number'">
      <div class="flexnumber">
        <div class="left">{{ conditionLabel }}</div>
        <div class="right">
          <el-input-number
            size="small"
            v-if="!showrange"
            v-model="rangeNum"
            :controls="false"
            @change="notifyChange"
            style="width: 100%"
            v-focus
          />
          <div class="inright" v-if="showrange">
            <el-input-number
              style="width: 49%"
              size="small"
              @change="notifyChange"
              v-model="rangeFilter.min"
              :controls="false"
            ></el-input-number>
            <span style="vertical-align: middle">~</span>
            <el-input-number
              style="width: 49%"
              size="small"
              @change="notifyChange"
              v-model="rangeFilter.max"
              :controls="false"
            ></el-input-number>
          </div>
        </div>
      </div>
    </div>

    <div v-if="fieldtype === 'date'">
      <template v-if="!showtype || showtype === '' || showtype === '0'">
        <el-select
          v-if="!showrange"
          v-model="choosedata"
          @change="sellectAll(choosedata, datearr)"
          multiple
          size="mini"
        >
          <el-option
            v-for="(option, index) in datearr"
            :key="option.value + index"
            :label="option.name"
            :value="option.value"
          >
          </el-option>
        </el-select>
      </template>
      <template v-else>
        <el-checkbox-group
          v-if="!showrange"
          v-model="choosedata"
          @change="sellectAll(choosedata, datearr)"
        >
          <el-checkbox
            v-for="(option, index) in datearr"
            :key="option.value + index"
            :label="option.value"
            >{{ option.name }}</el-checkbox
          >
        </el-checkbox-group>
      </template>

      <el-date-picker
        v-if="showrange"
        v-model="dateRangeValue"
        type="daterange"
        unlink-panels
        format="yyyy-MM-dd"
        value-format="yyyy-MM-dd"
        @change="notifyChange"
        range-separator="-"
        :start-placeholder="$t('filterChoose.startDate')"
        :end-placeholder="$t('filterChoose.endDate')"
        size="mini"
      >
      </el-date-picker>
    </div>
  </div>
</template>

<script>
import { _uodatesheetInfo } from '@/api/worksheet.js'
import service from '@/api/data'
import bus from '@/utils/bus.js'
import storage from '@/utils/storage.js'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'filterChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      id: '',
      typebean: {},
      commonFilter: {
        values: [],
      },
      rangeFilter: {
        min: null,
        max: null,
      },
      dateFilter: {
        dateFormat: ' ',
        values: [],
      },
      conditionFilter: {
        condition: '',
        value: '',
        disableDelete: true,
        disableAdd: false,
      },
      filterType: '',
      dateRangeValue: [],
      showtype: '',
      numtype: '',
      datetype: '',
      showrange: false,
      rangeNum: null,
      dataParam: {},
      fieldtype: '',
      dataid: '',
      fieldName: '',
      ref: 'filterChart',
      datearr: [],
      stringarr: [],
      choosedata: [],
      oldChooseData: [],
      operators: [],
    }
  },
  created: function () {
    this.getOperators()
  },
  computed: {
    conditionLabel() {
      let label = ''
      if (this.numtype === 'jieyu') {
        return this.$t('charts.attrs.jieyu')
      }
      if (this.operators) {
        this.operators.forEach((e) => {
          if (e.value === this.numtype) {
            label = e.name
          }
        })
      }
      return label
    },
  },
  methods: {
    getOperators() {
      service._getNumberOperators().then((response) => {
        this.operators = response.data.items || []
      })
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.id = this.dataParam.id
      let conf = null
      if (!dataParam.config || !dataParam.config.filterConfig) {
        return
      }
      if (typeof dataParam.config.filterConfig === 'string') {
        conf = JSON.parse(dataParam.config.filterConfig)
      } else {
        conf = dataParam.config.filterConfig
      }
      let filterValue = this.dataParam.filterValue || {}
      let conflength = Object.keys(conf).length
      if (
        (this.id && this.id !== '' && Object.keys(filterValue).length === 0) ||
        dataParam.cols.length === 0 ||
        storage.getItem(storage.FILTERCC) === 'true'
      ) {
        storage.setItem(storage.FILTERCC, 'false')
        let temgfs = storage.getItemObj(storage.GFS)
        if (!temgfs) {
          temgfs = []
        }
        temgfs = temgfs.filter((e) => e.id !== this.id)
        storage.setItem(storage.GFS, temgfs)

        this.dateRangeValue = []
        this.datearr = []
        this.stringarr = []
        this.choosedata = []
        this.rangeFilter = {
          min: null,
          max: null,
        }
        this.rangeNum = null
        if (dataParam.cols.length === 0) {
          conf.option = ''
          conf.judgeway = ''
          this.numtype = ''
          this.showtype = ''
          this.datetype = ''
        }
      }

      if (dataParam.cols.length > 0) {
        this.fieldtype = dataParam.cols[0].type
        this.dataid = dataParam.cols[0].dataid
        this.fieldName = dataParam.cols[0].fieldName

        dataParam.title = dataParam.cols[0].fieldName
        if (this.fieldtype === 'string') {
          this.getCommonFilterData()
          this.filterType = 'commonFilter'
          this.showtype = conf.showtype
        } else if (this.fieldtype === 'date' && conflength > 0) {
          this.datetype = conf.option
          this.showrange = conf.judgeway
          this.showtype = conf.showtype
          if (this.showrange) {
            this.filterType = 'rangeFilter'
          } else {
            this.filterType = 'dateFilter'
          }
          this.getDateFilterData()
        } else if (this.fieldtype === 'number' && conflength > 0) {
          this.numtype = conf.option
          if (this.numtype === 'jieyu') {
            this.showrange = true
            this.filterType = 'rangeFilter'
          } else {
            this.showrange = false
            this.filterType = 'conditionFilter'
          }
        }
      }
      if (!this.id || this.id === '') {
        return
      }
      this.fillData()
    },
    fillData() {
      let temgfs = storage.getItemObj(storage.GFS)
      if (!temgfs) {
        temgfs = []
      }
      if (this.id && this.id !== '') {
        let tmp = temgfs.find((e) => e.id === this.id)
        if (tmp) {
          tmp.bean = this.dataParam.filterValue
        } else {
          temgfs.push({ id: this.id, bean: this.dataParam.filterValue })
        }
      }

      let bean = temgfs.find((e) => e.id === this.id).bean
      // this.dataParam.filterValue
      if (bean) {
        let filterType = bean.filterType
        let filvalue = bean[filterType]

        if (filvalue) {
          if (this.dataParam.cols.length === 0) {
            filvalue = { values: [], value: '', min: 0, max: 0 }
          }

          if (filterType === 'commonFilter') {
            this.choosedata = filvalue.values
            this.oldChooseData = this.choosedata
          } else if (filterType === 'rangeFilter') {
            this.rangeFilter = filvalue
            if (bean.type === 'date') {
              let min = this.rangeFilter.min || 0
              let max = this.rangeFilter.max || 0
              if (min > 0) {
                this.dateRangeValue[0] = min
              } else {
                this.dateRangeValue[0] = null
              }
              if (max > 0) {
                this.dateRangeValue[1] = max
              } else {
                this.dateRangeValue[1] = null
              }
              if (
                this.dateRangeValue[0] === null &&
                this.dateRangeValue[1] === null
              ) {
                this.dateRangeValue = []
              }
            }
          } else if (filterType === 'dateFilter') {
            this.dateFilter = filvalue
            this.choosedata = filvalue.values
            this.oldChooseData = this.choosedata
          } else if (filterType === 'conditionFilter') {
            this.conditionFilter = filvalue
            this.rangeNum = filvalue.value
          }
        }
      }
      this.makeType()
    },
    getCommonFilterData() {
      let filters = {}
      if (
        this.dataParam &&
        this.dataParam.dataJson &&
        this.dataParam.dataJson.ds
      ) {
        filters = this.dataParam.dataJson.ds.filters
      }
      service
        ._getCommonfilter({
          dataid: this.dataid,
          fieldName: this.fieldName,
          filters: filters,
          srcdata: JSON.stringify(this.dataParam.dataJson.ds.srcdata || []),
        })
        .then((response) => {
          const items = response.data.items || []
          let newitems = []
          let quanxuan = {
            name: this.$t('common.selectall'),
            value: '_bes_selectall_',
          }
          newitems.push(quanxuan)
          items.forEach((e) => {
            newitems.push({ name: e, value: e })
          })

          this.stringarr = newitems
        })
    },
    sellectAll(val, options) {
      const allValues = options.map((item) => {
        return item.value
      })

      const oldVal = this.oldChooseData.length > 0 ? this.oldChooseData : []

      if (val === '_bes_selectall_' || val.includes('_bes_selectall_')) {
        if (oldVal.includes('_bes_selectall_')) {
          let index = this.choosedata.findIndex((e) => {
            return e === '_bes_selectall_'
          })
          if (index >= 0) {
            this.choosedata.splice(index, 1)
          }
        } else {
          this.choosedata = allValues
        }
      } else {
        if (oldVal.includes('_bes_selectall_')) {
          this.choosedata = []
        }
      }

      this.oldChooseData = this.choosedata
      this.makeType()
    },
    makeType() {
      if (this.filterType === 'commonFilter') {
        this.commonFilter.values = this.choosedata
        this.typebean = { name: 'commonFilter', value: this.commonFilter }
      } else if (this.filterType === 'rangeFilter') {
        this.typebean = { name: 'rangeFilter', value: this.rangeFilter }
      } else if (this.filterType === 'dateFilter') {
        this.dateFilter.dateFormat = this.datetype
        this.dateFilter.values = this.choosedata
        this.typebean = { name: 'dateFilter', value: this.dateFilter }
      } else if (this.filterType === 'conditionFilter') {
        this.conditionFilter.condition = this.numtype
        this.conditionFilter.value = this.rangeNum
        this.conditionFilter.disableDelete = true
        this.conditionFilter.disableAdd = false
        this.typebean = { name: 'conditionFilter', value: this.conditionFilter }
      }
      this.filterbean()
    },
    notifyChange(val) {
      if (this.dateRangeValue && this.dateRangeValue.length > 0) {
        try {
          this.rangeFilter.min = this.dateRangeValue[0].getTime() || null
          this.rangeFilter.max = this.dateRangeValue[1].getTime() || null
        } catch (error) {
          this.rangeFilter.min = this.dateRangeValue[0] || null
          this.rangeFilter.max = this.dateRangeValue[1] || null
        }
      }
      this.makeType()
    },
    getDateFilterData() {
      let dateFormat = ''
      if (this.datetype) {
        dateFormat = this.datetype || ' '
      }
      let filters = {}
      let srcdata = ''
      if (
        this.dataParam &&
        this.dataParam.dataJson &&
        this.dataParam.dataJson.ds
      ) {
        filters = this.dataParam.dataJson.ds.filters
        srcdata = JSON.stringify(this.dataParam.dataJson.ds.srcdata || [])
      }
      service
        ._getDatefilter({
          dataid: this.dataid,
          fieldName: this.fieldName,
          dateFormat: dateFormat,
          filters: filters,
          srcdata: srcdata,
        })
        .then((response) => {
          let items = response.data.items || []
          let newitems = []
          let quanxuan = {
            name: this.$t('common.selectall'),
            value: '_bes_selectall_',
          }
          newitems.push(quanxuan)
          items.forEach((e) => {
            newitems.push({ name: e, value: e })
          })

          this.datearr = newitems
        })
    },
    filterbean() {
      let filname = this.typebean.name
      let filvalue = this.typebean.value
      let filterbean = {
        dataid: this.dataid,
        type: this.fieldtype,
        fieldName: this.fieldName,
        filterType: this.filterType,
        [filname]: filvalue,
      }
      if (this.id && this.id !== '') {
        let gfs = storage.getItemObj(storage.GFS) || []
        let data = { id: this.id, bean: filterbean }

        let ishas = gfs.some((e) => e.id === data.id)

        if (ishas) {
          let oldindex = gfs.findIndex((e) => e.id === data.id)
          gfs[oldindex] = data
        } else {
          gfs.push(data)
        }

        storage.setItem(storage.GFS, gfs)
      }

      let dataJson = this.dataParam.dataJson

      dataJson.attrs.forEach((e) => {
        if (e.key === 'filterValue') {
          e.value = JSON.stringify(filterbean)
        }
      })

      if (this.mode === 'preview') {
        if (this.dataParam.config && this.dataParam.config.autoattach) {
          bus.$emit('changecomponentsfilter', {
            dashboardId: dataJson.dashboardId,
          })
        }
      } else {
        let temUpdate = {
          id: dataJson.id,
          dashboardId: dataJson.dashboardId,
          content: JSON.stringify(dataJson),
        }
        let path = this.$route.path

        if (
          path.indexOf('/sharepage') >= 0 ||
          path.indexOf('/dbpage') >= 0 ||
          path.indexOf('/rbpage') >= 0 ||
          path.indexOf('/story') >= 0 ||
          path.indexOf('/gushiban') >= 0
        ) {
          return
        }
        if (dataJson.id && dataJson.id !== '') {
          _uodatesheetInfo(temUpdate).then((res) => {})
        }
      }
    },
    onResize() {},
  },
  beforeDestroy() {},
}
</script>

<style lang="scss" scoped>
.filter {
  margin: 10px 15px;
  z-index: 1;
}
.flexnumber {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  .left {
    width: 30%;
    text-overflow: ellipsis;
    overflow: hidden;
    text-align: right;
    padding: 0px 20px;
  }
  .right {
    width: 70%;
    overflow: hidden;
    .inright {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>

<template>
  <div class="varfilter-chart" ref="varfilterElement" :key="filterKey">
    <el-autocomplete
      v-if="
        (valueType === 'string' || valueType === 'number') && optionValueAble
      "
      size="mini"
      :type="valueType"
      :fetch-suggestions="searchData"
      @input="changed"
      :style="style"
      :placeholder="placeholder"
      :disabled="mode !== 'preview'"
      :title="value"
      v-model="value"
    >
      <i
        class="el-icon-circle-close el-input__icon iconhover"
        slot="suffix"
        @click="handleIconClick"
      >
      </i>
    </el-autocomplete>
    <el-input
      v-if="
        (valueType === 'string' || valueType === 'number') && !optionValueAble
      "
      size="mini"
      :type="valueType"
      @input="changed"
      :style="style"
      :disabled="mode !== 'preview'"
      :placeholder="placeholder"
      :title="value"
      v-model="value"
    >
    </el-input>

    <el-time-picker
      :unlink-panels="unlinkpanels"
      v-if="valueType === 'date' && dateType === $t('datatype.time')"
      size="mini"
      key="time"
      :picker-options="{ start: '00:00:00', step: '00:00:01', end: '23:59:59' }"
      @change="changed"
      v-model="value"
      value-format="HH:mm:ss"
      :placeholder="placeholder"
      :clearable="dateclearable"
    ></el-time-picker>

    <el-date-picker
      :unlink-panels="unlinkpanels"
      v-if="valueType === 'date' && dateType === $t('datatype.date')"
      size="mini"
      key="date"
      @change="changed"
      v-model="value"
      :format="dateformateself"
      :value-format="dateformateself"
      :placeholder="placeholder"
      type="date"
      :clearable="dateclearable"
    ></el-date-picker>

    <el-date-picker
      :unlink-panels="unlinkpanels"
      v-if="valueType === 'date' && dateType === $t('datatype.datetime')"
      size="mini"
      key="datetime"
      @change="changed"
      v-model="value"
      value-format="yyyy-MM-dd HH:mm:ss"
      :placeholder="placeholder"
      type="datetime"
      :clearable="dateclearable"
    ></el-date-picker>

    <el-date-picker
      :unlink-panels="unlinkpanels"
      v-if="valueType === 'date' && dateType === $t('datatype.daterange')"
      size="mini"
      key="daterange"
      @change="changed"
      v-model="value"
      :picker-options="pickerOptions"
      value-format="yyyy-MM-dd"
      :start-placeholder="$t('common.selectDateStart')"
      :end-placeholder="$t('common.selectDateEnd')"
      type="daterange"
      :clearable="dateclearable"
    ></el-date-picker>

    <el-date-picker
      :unlink-panels="unlinkpanels"
      v-if="valueType === 'date' && dateType === $t('datatype.datetimerange')"
      size="mini"
      key="datetimerange"
      @change="changed"
      :picker-options="pickerOptions"
      v-model="value"
      value-format="yyyy-MM-dd HH:mm:ss"
      :start-placeholder="$t('common.selectDateTimeStart')"
      :end-placeholder="$t('common.selectDateTimeEnd')"
      type="datetimerange"
      :clearable="dateclearable"
    ></el-date-picker>

    <el-date-picker
      :unlink-panels="unlinkpanels"
      v-if="
        valueType === 'date' && dateType === $t('datatype.datetimenumrange')
      "
      size="mini"
      key="datetimenumrange"
      @change="changed"
      v-model="value"
      :picker-options="pickerOptions"
      value-format="timestamp"
      :start-placeholder="$t('common.selectDateTimeStart')"
      :end-placeholder="$t('common.selectDateTimeEnd')"
      type="datetimerange"
      :clearable="dateclearable"
    ></el-date-picker>

    <el-radio-group
      v-if="valueType === 'radio'"
      @change="changed"
      :style="style"
      :disabled="mode !== 'preview'"
      :title="value"
      v-model="value"
    >
      <el-radio
        v-for="(option, index) in optionValues"
        style="line-height: 35px"
        :key="option + index"
        :label="option"
        >{{ option }}</el-radio
      >
    </el-radio-group>

    <el-select
      v-if="valueType === 'select' && selectType === false"
      size="mini"
      v-model="value"
      @change="changed"
      :disabled="mode !== 'preview'"
      :style="style"
      :placeholder="placeholder"
      :clearable="dateclearable"
    >
      <el-option
        v-for="(option, index) in optionSelectValues"
        :key="option.value + index"
        :label="option.label"
        :value="option.value"
        >{{ option.label }}</el-option
      >
    </el-select>
    <el-select
      v-if="valueType === 'select' && selectType === true"
      size="mini"
      v-model="selectValue"
      @change="changed"
      multiple
      :disabled="mode !== 'preview'"
      :style="style"
      :placeholder="placeholder"
      :clearable="dateclearable"
    >
      <el-option
        v-for="(option, index) in optionSelectValues"
        :key="option.value + index"
        :label="option.label"
        :value="option.value"
        >{{ option.label }}</el-option
      >
    </el-select>
  </div>
</template>

<script>
/*eslint-disable*/
import bus from '@/utils/bus'
import storage from '@/utils/storage.js'
import $ from 'jquery'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'varfilterChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  watch: {
    valueType: {
      handler(val, oldVal) {
        if (val !== oldVal && oldVal !== '') {
          this.value = ''
        }
      },
    },
    dateType: {
      handler(val, oldVal) {
        if (val !== oldVal && oldVal !== '') {
          this.value = ''
        }
      },
    },
    value: {
      handler(val, oldVal) {
        if (val !== oldVal && oldVal !== '') {
          if (this.valueType === 'select' && this.selectType) {
            this.selectValue = val.split(',')
          }
        }
      },
    },
    // selectType: {
    //   handler (val, oldVal) {
    //     if (val !== oldVal && oldVal !== '') {
    //       if (val === false) {
    //         this.value = ''
    //       } else {
    //         this.selectValue = []
    //       }
    //     }
    //   }
    // }
  },
  data() {
    return {
      unlinkpanels: false,
      valueType: '',
      selectType: '',
      dateType: '',
      value: '',
      selectValue: [],
      id: '',
      flag: 0,
      pickerOptions: {},
      filterKey: new Date().getDate(),
      placeholder: '',
      placeholders: '',
      dataParam: {},
      dateformateself: 'yyyy-MM-dd',
      dateclearable: true,
    }
  },
  computed: {
    style() {
      let style = {}

      return style
    },
    optionValueAble() {
      if (this.dataParam && this.dataParam.config) {
        let optionValue = this.dataParam.config.optionValue || ''
        if (optionValue && optionValue.length > 0) {
          return true
        }
        return false
      }
    },
    optionValues() {
      let arr = []
      if (this.dataParam && this.dataParam.config) {
        let optionValue = this.dataParam.config.optionValue || ''
        if (optionValue && optionValue.length > 0) {
          arr = optionValue.split(',')
        }
      }
      return arr
    },
    optionSelectValues() {
      let arr = []
      let optionValues = []
      let optionLabels = []
      if (this.dataParam && this.dataParam.config) {
        let optionValue = this.dataParam.config.optionValue || ''
        let optionLabel = this.dataParam.config.optionLabel || ''
        if (optionValue && optionValue.length > 0) {
          optionValues = optionValue.split(',')
        }
        if (optionLabel && optionLabel.length > 0) {
          optionLabels = optionLabel.split(',')
        }
        optionValues.forEach((item) => {
          arr.push({
            value: item,
            label: item,
          })
        })
        optionLabels.forEach((item, index) => {
          arr[index].label = item
        })
      }
      return arr
    },
  },
  components: {},
  created() {
    window.addEventListener('resize', this.resizeWin, false)
  },
  mounted() {
    this.flag = 0
    this.calcCollect()
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs.varfilterElement) {
      this.$refs.varfilterElement.innerHTML = ''
    }
    window.removeEventListener('resize', this.resizeWin, false)
  },
  methods: {
    calcCollect() {
      // let result = ''
      if (this.dataParam.config) {
        let initJs = this.dataParam.config.initJs || ''
        if (initJs) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('self', '$', initJs)
            func(this, $)
          } catch (e) {
            // console.log(e)
          }
        }
      }
      // this.templateHtml = result
    },
    handleIconClick(v) {
      this.value = ''
    },
    searchData(queryString, cb) {
      let arr = []
      if (this.dataParam && this.dataParam.config) {
        let optionValue = this.dataParam.config.optionValue || ''
        let opts = optionValue.split(',')
        opts.forEach((e) => {
          if (queryString) {
            if (
              queryString === e ||
              e.toLowerCase().indexOf(queryString.toLowerCase()) >= 0
            ) {
              arr.push({ value: e })
            }
          } else {
            arr.push({ value: e })
          }
        })
      }
      // eslint-disable-next-line standard/no-callback-literal
      cb(arr)
    },
    changed(val) {
      this.emitDefaultValue()
    },
    emitDefaultValue() {
      if (this.id && this.id !== '') {
        let temgfs = storage.getItemObj(storage.VGFS) || []
        temgfs = temgfs.filter((e) => e.id !== this.id)
        let v = this.value
        if (this.valueType === 'select' && this.selectType) {
          v = this.selectValue
        }
        let keys = this.dataParam.config.key.split(',')
        if (
          Array.isArray(v) &&
          this.valueType !== 'select' &&
          !this.selectType
        ) {
          v.forEach((e, i) => {
            temgfs.push({ id: this.id, key: keys[i], value: e })
          })
        }
        if (this.valueType === 'select' && this.selectType) {
          let tem = ''
          let arr = []
          if (this.selectValue && this.selectValue.length > 0) {
            tem = this.selectValue.join()
          }
          this.selectValue.toString()
          temgfs.push({
            id: this.id,
            key: this.dataParam.config.key,
            value: tem,
          })
          this.optionSelectValues.forEach((e) => {
            if (this.selectValue && this.selectValue.indexOf(e['value']) >= 0) {
              arr.push(e['label'])
            }
          })
          temgfs.push({
            id: this.id,
            key: this.dataParam.config.key + '_name',
            value: arr.join(),
          })
        } else {
          temgfs.push({
            id: this.id,
            key: this.dataParam.config.key,
            value: this.value,
          })
          if (this.valueType === 'select') {
            let arr = ''
            this.optionSelectValues.forEach((e) => {
              if (this.value && this.value === e['value']) {
                arr = e['label']
              }
            })
            temgfs.push({
              id: this.id,
              key: this.dataParam.config.key + '_name',
              value: arr,
            })
          }
        }
        storage.setItem(storage.VGFS, temgfs)
      }

      let dataJson = this.dataParam.dataJson || {}
      dataJson.attrs.forEach((e) => {
        if (e.key === 'defaultValue') {
          e.value = this.value
        }
      })
      if (this.mode === 'preview') {
        if (this.dataParam.config && this.dataParam.config.autoattach) {
          bus.$emit('changecomponentsfilter', {
            dashboardId: dataJson.dashboardId,
          })
        } else {
          if (this.dataParam.config && this.dataParam.config.changeJs) {
            let fun = null
            let js = this.dataParam.config.changeJs
            try {
              fun = new Function('self', 'value', js)
              fun(this, this.selectValue)
            } catch (error) {
              // console.log(error)
            }
          }
        }
      }
    },
    disposeDom() {
      this.resizeListener = null
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init()
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.id = this.dataParam.dataJson.id
      if (this.dataParam && this.dataParam.config) {
        this.valueType = this.dataParam.config.type

        this.value = this.dataParam.config.defaultValue || ''
        this.unlinkpanels = this.dataParam.config.unlinkpanels || false

        this.dateType = this.dataParam.config.dateType
        this.selectType = this.dataParam.config.selectType
        this.placeholder = this.dataParam.config.placeholder || ''
        this.dateformateself =
          this.dataParam.config.dateformateself || 'yyyy-MM-dd'
        this.dateclearable = this.dataParam.config.dateclearable
        const diyRange = this.dataParam.config.diyRange
        if (diyRange) {
          let js = this.dataParam.config.diyRangeJs

          if (js) {
            if (js.indexOf('return ') == -1) {
              js = 'return ' + js
            }
            let fun = null
            try {
              fun = new Function(js)
              if (fun) {
                this.pickerOptions = fun()
              }
            } catch (e) {
              console.log(e)
            }
          }
        } else {
          this.pickerOptions = null
          this.filterKey = new Date().getTime()
        }

        this.$nextTick(() => {
          this.emitDefaultValue()
        })
      }
    },
    onResize() {},
  },
}
</script>

<style lang="scss" scoped>
.varfilter-chart {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  vertical-align: middle;
  z-index: 1;
  ::v-deep .el-autocomplete {
    width: 100%;
  }
  ::v-deep .el-input__inner {
    width: 100%;
    outline: none;
  }
  &:focus {
    outline: none;
  }
  &::-moz-focus-inner {
    border: none;
  }
}
.iconhover:hover {
  cursor: pointer;
}
</style>

<template>
  <div>
    <el-form-item v-if="filtertype === 'string' || filtertype === 'date'" :label="$t('charts.attrs.showtype' )">
    <el-select v-model="showtype" size="mini" @change="notifyChange" :placeholder="$t('charts.attrs.showtype')">
        <el-option v-for="(option, index) in showtypes" :key="option + index" :label="option.label" :value="option.value"> </el-option>
      </el-select>
    </el-form-item>

    <el-form-item v-if="filtertype === 'date'" :label="$t('charts.attrs.judgeway')">
      <el-select v-model="judgeway" size="mini" @change="notifyDateChange('',true)" :placeholder="$t('charts.attrs.judgeway')">
        <el-option v-for="(option, index) in judgestyle" :key="option + index" :label="option.label" :value="option.value"> </el-option>
      </el-select>
    </el-form-item>
    <el-form-item v-if="filtertype === 'date'" :label="$t('charts.attrs.datetype')">
      <el-select v-model="option" size="mini" @change="notifyChange('',true)" :disabled="optionDisabled" :placeholder="$t('charts.attrs.datetype')">
        <el-option v-for="(option, index) in options" :key="option + index" :label="option.label" :value="option.value"> </el-option>
      </el-select>
    </el-form-item>
    <el-form-item v-if="filtertype !== 'string' && filtertype !== 'date'" :label="$t('charts.attrs.numberType')">
      <el-select v-model="option" size="mini" @change="notifyChange('',true)" :disabled="optionDisabled" :placeholder="$t('charts.attrs.datetype')">
        <el-option v-for="(option, index) in options" :key="option + index" :label="option.label" :value="option.value"> </el-option>
      </el-select>
    </el-form-item>
  </div>
</template>

<script>
import service from '@/api/data'
import storage from '@/utils/storage.js'
export default {
  name: 'filterConfig',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  data () {
    return {
      optionDisabled: false,
      typename: '',
      judgeway: false,
      filtertype: '',
      option: '',
      showtype: '0',
      options: [],
      showtypes: [],
      judgestyle: [{ label: this.$t('charts.attrs.fixdate'), value: false }, { label: this.$t('charts.attrs.rangedate'), value: true }]
    }
  },
  watch: {
    'dataJson.ds': {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created: function () {},
  methods: {
    getShowstyleOptions () {
      let opts = []
      opts.push({ label: this.$t('charts.attrs.xialaStyle'), value: '0' })
      opts.push({ label: this.$t('charts.attrs.hengxiangStyle'), value: '1' })
      this.showtypes = opts

      if (this.showtypes.length > 0 && !this.showtype) {
        this.showtype = this.showtypes[0].value
        this.notifyChange('false')
      }
    },
    init () {
      if (this.dataJson.ds.c && this.dataJson.ds.c.length > 0) {
        this.filtertype = this.dataJson.ds.c[this.dataJson.ds.c.length - 1].type
        if (this.filtertype === 'string') {
          this.getdataJsonAttrs()
          this.getShowstyleOptions()
        } else if (this.filtertype === 'number') {
          ;(async () => {
            await this.getdataJsonAttrs()
            await this.getOperators()
          })()
        } else if (this.filtertype === 'date') {
          this.getShowstyleOptions()
          ;(async () => {
            await this.getdataJsonAttrs()
            await this.getDateTypes()
          })()
        }
      } else {
        this.filtertype = ''
      }

      if (this.judgeway === true) {
        this.optionDisabled = true
      } else {
        this.optionDisabled = false
      }
    },
    getdataJsonAttrs () {
      let attrs = this.dataJson.attrs || []
      attrs.forEach((e) => {
        if (e.key === 'filterConfig') {
          try {
            let filterConfig = e.value
            if (!filterConfig) {
              filterConfig = {}
            }
            if (typeof filterConfig === 'string') {
              try {
                filterConfig = JSON.parse(filterConfig) || {}
              } catch (e) {}
            }
            if (filterConfig.option) {
              this.option = filterConfig.option
            }
            if (filterConfig.showtype) {
              this.showtype = filterConfig.showtype
            }
            if (filterConfig.judgeway) {
              this.judgeway = filterConfig.judgeway
            }
          } catch (e) {
            // console.log(e)
          }
        }
      })
    },
    getDateTypes () {
      service._getDateTypes().then((response) => {
        this.options = []
        let items = response.data.items
        let dateTypes = items
        if (dateTypes.length > 0) {
          dateTypes.forEach((e) => {
            let tem = {
              label: e.name,
              value: e.value,
              key: e.value
            }
            this.options.push(tem)
          })
          if (!this.option || this.option === '') {
            if (this.options.length > 0) {
              this.option = this.options[0].value
              this.notifyChange('false')
            }
          }
        }
      })
    },
    getOperators () {
      service._getNumberOperators().then((response) => {
        this.options = []
        let operators = response.data.items
        let numTypes = operators
        if (numTypes.length > 0) {
          numTypes.forEach((e) => {
            let tem = {
              label: e.name,
              value: e.value,
              key: e.value
            }
            this.options.push(tem)
          })

          let tem = {
            label: this.$t('charts.attrs.jieyu'),
            value: 'jieyu',
            key: 'jieyu'
          }
          this.options.push(tem)

          if (!this.option || this.option === '') {
            if (this.options.length > 0) {
              this.option = this.options[0].value
              this.notifyChange('false')
            }
          }
        }
      })
    },
    notifyChange (change, clearValue) {
      this.$emit('filterConfigChanged', {
        key: 'filterConfig',
        value: {
          filtertype: this.filtertype,
          showtype: this.showtype,
          option: this.option,
          judgeway: this.judgeway,
          clearValue: clearValue
        }
      })
      if (change !== 'false') {
        storage.setItem(storage.FILTERCC, 'true')
      }
    },
    notifyDateChange (change, clearValue) {
      this.$emit('filterConfigChanged', {
        key: 'filterConfig',
        value: {
          filtertype: this.filtertype,
          option: this.option,
          judgeway: this.judgeway,
          clearValue: clearValue
        }
      })
      if (change !== 'false') {
        storage.setItem(storage.FILTERCC, 'true')
      }
      if (this.judgeway === true) {
        this.optionDisabled = true
      } else {
        this.optionDisabled = false
      }
    }
  }
}
</script>

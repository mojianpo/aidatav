<template>
  <div class="numf-panel">
    <el-switch v-model="flag"
               size="mini"
               :disabled="item.disabled === true"
               @change="notifyChange()"
               :placeholder="$t('charts.attrs.' + item.label)">
    </el-switch>
    <el-select v-model="value"
               size="mini"
               allow-create
               filterable
               :disabled="flag=== false || item.disabled === true"
               @change="notifyChange()">
      <el-option :key="-10"
                 label=",.2f"
                 value=",.2f">
      </el-option>
      <el-option :key="-9"
                 label=".2f"
                 value=".2f">
      </el-option>
      <el-option :key="-8"
                 label="1024KM"
                 value="1024KM">
      </el-option>
      <el-option :key="-7"
                 label="1000KM"
                 value="1000KM">
      </el-option>
      <el-option :key="-6"
                 label="1024KMI"
                 value="1024KMI">
      </el-option>
      <el-option :key="-5"
                 label="1000KMI"
                 value="1000KMI">
      </el-option>
      <el-option v-for="(option,index) in (item.options || [])"
                 :key="index"
                 :label="bundleLabel(item,option.label)"
                 :value="option.value">
      </el-option>
    </el-select>
  </div>
</template>

<script>
export default {
  name: 'numf',
  props: {
    item: Object
  },
  data () {
    return {
      flag: false,
      value: ''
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
    init () {
      let v = this.item.value
      if (v === false) {
        this.flag = false
        this.value = ''
      } else {
        this.flag = true
        if (typeof v === 'string') {
          this.value = v
        } else {
          this.value = ',.2f'
        }
      }
    },
    bundleLabel (item, label) {
      if (item.bundleAble) {
        return this.$t('charts.attr.' + label)
      } else {
        return label
      }
    },
    notifyChange () {
      let v = false
      if (this.flag === false) {
        v = false
      } else {
        if (this.value === '') {
          v = true
        } else {
          v = this.value
        }
      }
      this.item.value = v
      this.$emit('numfChanged', this.item)
    }
  }
}
</script>

<style lang="scss" scoped>
.numf-panel {
  margin: 0;
  padding: 0;
  display: block;
}
</style>

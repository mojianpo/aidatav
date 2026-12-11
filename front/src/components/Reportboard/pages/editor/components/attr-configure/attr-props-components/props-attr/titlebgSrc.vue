<template>
  <el-form label-position="left" label-width="88px">
    <el-form-item label="标题背景：">
      <el-select
        v-model="tempValue"
        placeholder="请选择标题背景"
        :allow-create="true"
        :filterable="true"
        :clearable="true"
        size="small"
      >
        <el-option
          v-for="(option, index) in bgs"
          :key="index"
          :label="option.label"
          :value="option.value"
        >
        </el-option>
      </el-select>
    </el-form-item>
  </el-form>
</template>

<script>
/*eslint-disable */
export default {
  name: 'attr-qk-titlebgSrc',
  props: {
    titlebgSrc: String
  },
  data() {
    return {
      tempValue: '0.svg',
      bgs: [
        { label: '0.svg', value: '0.svg' },
        { label: '1.png', value: '1.png' },
        { label: '2.png', value: '2.png' },
        { label: '3.png', value: '3.png' },
        { label: '7.svg', value: '7.svg' },
        { label: '8.png', value: '8.png' },
        { label: '10.png', value: '10.png' },
        { label: '11.png', value: '11.png' },
        { label: '12.png', value: '12.png' },
        { label: '13.svg', value: '13.svg' },
        { label: '14.png', value: '14.png' },
        { label: '15.png', value: '15.png' }
      ]
    }
  },
  mounted() {
    this.tempValue = this.titlebgSrc
  },
  watch: {
    svgSrc(val) {
      this.tempValue = val
    },
    tempValue() {
      this.$emit('update:titlebgSrc', this.tempValue)
    }
  }
}
</script>

<style scoped>
::v-deep .el-form-item__label {
  font-size: 13px;
}
</style>

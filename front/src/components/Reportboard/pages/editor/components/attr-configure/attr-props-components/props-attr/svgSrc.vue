<template>
  <el-form-item label="svg：">
    <el-input
            type="textarea"
            :rows="3"
            placeholder="请输入svg"
            v-model="tempValue">
    </el-input>
  </el-form-item>
</template>

<script>
export default {
  name: 'attr-qk-svgSrc',
  props: {
    svgSrc: String
  },
  data () {
    return {
      tempValue: '<svg width="" height=""></svg>'
    }
  },
  mounted () {
    this.tempValue = this.svgSrc
  },
  watch: {
    svgSrc (val) {
      this.tempValue = val
    },
    tempValue () {
      this.$emit('update:svgSrc', this.tempValue)
    }
  }
}
</script>

<style scoped>

</style>

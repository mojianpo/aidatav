<template>
  <el-form-item label="图片：">
    <imageSelect :componentType="'componentAttr'" :url.sync="tempValue" />
  </el-form-item>
</template>

<script>
/*eslint-disable */
import imageSelect from '../../../../../../image-select'
export default {
  name: 'attr-qk-imageSrc',
  props: {
    imageSrc: String,
    imageGroup: String
  },
  components: {
    imageSelect
  },
  data() {
    return {
      tempValue: ''
    }
  },
  mounted() {
    this.tempValue = this.imageSrc
  },
  watch: {
    imageSrc(val) {
      this.tempValue = val
    },
    tempValue() {
      this.$emit('update:imageSrc', this.tempValue)
    }
  }
}
</script>

<style scoped></style>

<template>
  <el-form label-position="left" label-width="83px" :model="form">
    <el-form-item label="结束日期：">
      <el-date-picker
        v-model="form.endDate"
        type="datetime"
        placeholder=""
        size="small"
        style="width:100%;"
      >
      </el-date-picker>
    </el-form-item>
    <el-form-item label="风格：">
      <el-select
        v-model="form.style"
        placeholder="请选择"
        style="width:100%;"
        size="small"
      >
        <el-option label="时分秒" value="时分秒"></el-option>
        <el-option label="冒号" value="冒号"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item v-if="form.style == '冒号'" label="冒号颜色：">
      <el-color-picker size="mini" v-model="form.clonColor"></el-color-picker>
    </el-form-item>
    <el-form-item v-if="form.style == '冒号'" label="冒号大小：">
      <el-input-number size="mini" v-model="form.clonFontSize" :min="10" />
    </el-form-item>
    <el-form-item label="宽度：">
      <el-input-number size="mini" v-model="form.flipperWidth" :min="0" />
    </el-form-item>
    <el-form-item label="高度：">
      <el-input-number size="mini" v-model="form.flipperHeight" :min="0" />
    </el-form-item>
    <el-form-item label="显示天：">
      <el-switch v-model="form.showDay"> </el-switch>
    </el-form-item>

    <el-form-item label="背景色：">
      <el-color-picker
        size="mini"
        v-model="form.flipperBgColor"
      ></el-color-picker>
    </el-form-item>
    <el-form-item label="字体色：">
      <el-color-picker
        size="mini"
        v-model="form.flipperTextColor"
      ></el-color-picker>
    </el-form-item>
  </el-form>
</template>

<script>
/*eslint-disable */
export default {
  name: 'attr-qk-daojishi',
  props: {
    daojishi: Object
  },
  data() {
    return {
      form: {
        clonColor: 'rgba(0,0,0,1)',
        clonFontSize: 16
      }
    }
  },
  mounted() {
    this.form = this.daojishi
  },
  watch: {
    daojishi() {
      this.form = this.daojishi
    },
    form() {
      this.$emit('update:daojishi', this.form)
    }
  }
}
</script>

<style scoped>
::v-deep .el-form-item {
  margin-bottom: 10px !important;
}
</style>

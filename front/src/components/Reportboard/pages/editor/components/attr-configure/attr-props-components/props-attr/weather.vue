<template>
  <el-form label-position="left" label-width="110px" :model="form">
    <el-form-item label="URL：">
      <el-input
        type="textarea"
        placeholder="请输入URL"
        size="small"
        v-model="form.url"
      >
      </el-input>
    </el-form-item>
    <el-form-item label="图片前缀URL：">
      <el-input
        type="textarea"
        size="small"
        placeholder="请输入URL"
        v-model="form.imgprefix"
      >
      </el-input>
    </el-form-item>
    <el-form-item label="图片字段：">
      <el-input
        type="input"
        size="small"
        placeholder="请输入图片字段"
        v-model="form.imgField"
      >
      </el-input>
    </el-form-item>
    <el-form-item label="水平对齐方式：">
      <el-select v-model="form.hdirect" placeholder="请选择" size="small">
        <el-option label="居左" value="flex-start"></el-option>
        <el-option label="居中" value="center"></el-option>
        <el-option label="居右" value="flex-end"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="响应编码：">
      <el-select v-model="form.resEncoding" placeholder="请选择" size="small">
        <el-option label="UTF-8" value="UTF-8"></el-option>
        <el-option label="GBK" value="GBK"></el-option>
      </el-select>
    </el-form-item>

    <el-form-item label="请求方法：">
      <el-select v-model="form.method" placeholder="请选择" size="small">
        <el-option label="GET" value="GET"></el-option>
        <el-option label="POST" value="POST"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="请求头：">
      <el-input
        v-model="form.requestheader"
        type="textarea"
        :rows="5"
        size="small"
      />
    </el-form-item>
    <el-form-item label="请求体：">
      <el-input
        v-model="form.requestbody"
        placeholder="请求前Js代码段"
        type="textarea"
        :rows="5"
        size="small"
      />
    </el-form-item>

    <el-form-item label="标签大小：">
      <el-input-number size="mini" v-model="form.labelfontSize" :min="0" />
    </el-form-item>
    <el-form-item label="标签颜色：">
      <el-color-picker size="mini" v-model="form.labelcolor"></el-color-picker>
    </el-form-item>

    <el-form-item label="显示文本：">
      <el-switch v-model="form.opentext" size="small"> </el-switch>
    </el-form-item>
    <el-form-item label="显示城市：">
      <el-switch v-model="form.opencity" size="small"> </el-switch>
    </el-form-item>
    <el-form-item label="显示图片：">
      <el-switch v-model="form.openimg" size="small"> </el-switch>
    </el-form-item>
    <el-form-item label="显示℃：">
      <el-switch v-model="form.opendu" size="small"> </el-switch>
    </el-form-item>
  </el-form>
</template>

<script>
/*eslint-disable */
export default {
  name: 'attr-qk-weather',
  components: {},
  props: {
    weather: Object
  },
  data() {
    return {
      form: {
        url: '/weather.json',
        imgprefix: '',
        method: 'GET',
        requestheader: '{}',
        requestbody: '',
        resEncoding: 'UTF-8',
        labelfontSize: 16,
        labelcolor: 'rgba(0,0,0,1)',
        hdirect: 'center',
        opentext: true,
        opencity: false,
        openimg: true,
        opendu: true,
        customJs: '',
        imgField: ''
      }
    }
  },
  mounted() {
    this.form = this.weather
  },
  watch: {
    weather() {
      this.form = this.weather
    },
    form() {
      this.$emit('update:weather', this.form)
    }
  }
}
</script>

<style scoped>
::v-deep .el-form-item {
  margin-bottom: 10px !important;
}
</style>

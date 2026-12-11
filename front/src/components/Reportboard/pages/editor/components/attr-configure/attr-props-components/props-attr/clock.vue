<template>
  <el-form
    class="clock-wrapper"
    label-placement="left"
    label-width="110px"
    label-position="left"
    label-align="left"
    layout="horizontal"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14, offset: 1 }"
  >
    <!-- <el-form-item :label="'标签大小'">
            <el-input-number size="mini" v-model="form.fontsize" :min="0" />
        </el-form-item>
        <el-form-item :label="'标签颜色'">
            <el-color-picker placement="left" :show-alpha="true" :show-preview="true" default-value="rgba(0, 0, 0, 0)"
                v-model="form.color" />
        </el-form-item>
        <el-form-item label="水平对齐方式：">
            <el-select v-model="form.hdirect" placeholder="请选择">
                <el-option label="居左" value="flex-start"></el-option>
                <el-option label="居中" value="center"></el-option>
                <el-option label="居右" value="flex-end"></el-option>
            </el-select>
        </el-form-item> -->
    <el-form-item :label="'显示ICON：'">
      <el-switch v-model="form.showicon" />
    </el-form-item>
    <template v-if="form.showicon">
      <el-form-item :label="'ICON大小：'">
        <el-input-number
          size="mini"
          :max="100"
          :min="0"
          :step="1"
          v-model="form.iconfontsize"
        />
      </el-form-item>
      <el-form-item :label="'ICON颜色：'">
        <el-color-picker
          size="mini"
          placement="left"
          :show-alpha="true"
          :show-preview="true"
          default-value="rgba(0, 0, 0, 0)"
          v-model="form.iconfontcolor"
        />
      </el-form-item>
      <el-form-item label="ICON上下位置：">
        <el-input-number
          v-model="form.icontop"
          placeholder="可输入10，-10等值"
          size="mini"
        />
      </el-form-item>
    </template>
    <el-form-item :label="'格式化：'">
      <el-select v-model="form.clockformat" placeholder="请选择" size="mini">
        <el-option
          label="YYYY/MM/DD HH:mm:ss"
          value="YYYY/MM/DD HH:mm:ss"
        ></el-option>
        <el-option
          label="YYYY-MM-DD HH:mm:ss"
          value="YYYY-MM-DD HH:mm:ss"
        ></el-option>
        <el-option label="YYYY-MM-DD" value="YYYY-MM-DD"></el-option>
        <el-option label="YYYY-MM" value="YYYY-MM"></el-option>
        <el-option label="MM-DD" value="MM-DD"></el-option>
        <el-option label="HH:mm:ss" value="HH:mm:ss"></el-option>
        <el-option label="HH:mm" value="HH:mm"></el-option>
        <el-option label="" value=""></el-option>
      </el-select>
    </el-form-item>
    <el-form-item :label="'显示星期：'">
      <el-switch v-model="form.showWeek" />
    </el-form-item>
    <template v-if="form.showWeek">
      <el-form-item :label="'星期位置：'">
        <el-select v-model="form.weekpos" placeholder="请选择" size="mini">
          <el-option label="同行" value="0"></el-option>
          <el-option label="下一行" value="1"></el-option>
        </el-select>
      </el-form-item>
    </template>
  </el-form>
</template>

<script>
/*eslint-disable*/
export default {
  name: 'attr-qk-clock',
  props: {
    clock: Object
  },
  data() {
    return {
      form: {}
    }
  },
  mounted() {
    this.form = this.clock
  },
  watch: {
    clock() {
      this.form = this.clock
    },
    form() {
      this.$emit('update:clock', this.form)
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-form-item__label {
  font-size: 14px;
}
:v-deep .el-form-item .el-form-item--medium {
  margin-bottom: 0 !important;
}
</style>
<style></style>

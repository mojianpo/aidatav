<template>
  <div class="clock-wrapper">
    <el-form-item>
      <el-form-item label="文本内容:">
        <el-input
          type="textarea"
          placeholder="请输入文本内容"
          v-model="from.text"
          size="small"
        >
        </el-input>
      </el-form-item>
      <el-form-item :label="'类型:'">
        <el-select
          v-model="from.subAttr.type"
          placeholder="请选择"
          :allow-create="true"
          :filterable="true"
          :clearable="true"
          size="small"
        >
          <el-option label="" value=""></el-option>
          <el-option label="装饰0" value="Decorates00"></el-option>
          <el-option label="装饰1" value="Decorates01"></el-option>
          <el-option label="装饰2" value="Decorates02"></el-option>
          <el-option label="装饰3" value="Decorates03"></el-option>
          <el-option label="装饰4" value="Decorates04"></el-option>
          <el-option label="装饰5" value="Decorates05"></el-option>
          <el-option label="装饰6" value="Decorates06"></el-option>
        </el-select>
      </el-form-item>
      <!-- <el-form-item :label="'距右'">
            <el-input-number size="mini" :step="1" v-model="from.paddingRight" />
        </el-form-item> -->
      <el-form-item :label="'距左:'">
        <el-input-number size="mini" :step="1" v-model="from.paddingLeft" />
      </el-form-item>
    </el-form-item>
  </div>
</template>

<script>
/*eslint-disable */
export default {
  name: 'attr-qk-frameimg',
  props: {
    frameimg: Object
  },
  components: {},
  data() {
    return {
      from: {
        subAttr: {}
      }
    }
  },
  mounted() {
    this.from = this.frameimg
  },
  watch: {
    frameimg() {
      this.from = this.frameimg
    },
    from() {
      this.$emit('update:frameimg', this.from)
    }
  }
}
</script>

<style scoped>
.clock-wrapper .el-form-item {
  margin-bottom: 10px !important;
}

.clock-wrapper .el-form-item {
  display: flex;
}
</style>
<style>
.clock-wrapper .el-form-item__label {
  min-width: 64px !important;
  text-align: left;
}
</style>

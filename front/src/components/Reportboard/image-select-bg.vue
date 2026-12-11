/** 切换图片，提供图片选择，图片上传等功能 */
<template>
  <div class="image-select-wrapper">
    <div class="image-select-r">
      <el-input
        type="textarea"
        :rows="4"
        placeholder="请输入图片地址"
        v-model="tempValue"
        @blur="changeIamge(selectId, tempValue)"
      >
      </el-input>
    </div>
    <div class="image-select-l">
      <div class="component-image-select" @click="handleClick">
        <img :src="url" alt="" v-if="url" />
        <div class="image-preview-null" v-else>
          <!-- <p><i class="el-icon-plus"></i></p> -->
          <p></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import $bus from './eventBus'
import { formatBg } from '@/utils/index'
export default {
  name: 'image-select-bg',
  props: {
    url: String
  },
  data () {
    return {
      // 唯一得id用于选择图片后事件通知
      selectId: +new Date(),
      tempValue: this.url
    }
  },
  created () {
    // $bus.$on('select-image', this.changeIamge)
  },
  mounted () {
    // this.tempValue = this.url
  },
  watch: {
    url (val) {
      this.tempValue = val
    },
    tempValue (val) {
      // this.changeIamge(this.selectId, val)
    }
  },
  methods: {
    changeIamge (id, url) {
      const temurl = formatBg(url)
      if (id !== this.selectId) {
        return
      }

      this.$emit('update:url', temurl)
      this.$emit('change', temurl)
      // this.$store.dispatch('addHistoryCache')
    },
    // /**
    // * 点击弹出选择图片弹窗
    // /
    handleClick () {
      // $bus.$emit('show-select-image', this.selectId)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.component-image-select {
  width: 80px;
  height: 80px;
  border: 1px dashed $primary;
  border-radius: 3px;
  margin-bottom: 18px;
  text-align: center;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.28s;
  position: relative;
  background: #eee 50% / contain no-repeat;
  justify-content: center;
  align-items: center;
  display: flex;
  &:hover {
    color: $primary;
  }
  img {
    display: inline-block;
    max-width: 100%;
    max-height: 100%;
  }
  p {
    line-height: 1;
    padding-bottom: 10px;
  }
}
.image-preview-null {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  padding-top: 25px;
  background: rgba(0, 0, 0, 0.2);
}
.image-select-wrapper {
  display: flex;
  flex-direction: column;
  // justify-content: space-around;
  width: 100%;
  .image-select-l {
    width: 80px;
    height: 80px;
  }
  .image-select-r {
    margin-bottom: 10px;
  }
}
</style>

<!--test.vue-->
<template>
  <div class="qk-titlebg">
    <img :src="imageSrc1" alt="" />
  </div>
</template>

<script>
import { formatTitleBg } from '@/utils/index'
export default {
  name: 'QkTitlebg', // 这个名字很重要，它就是未来的标签名<qk-text></qk-text>
  props: {
    titlebgSrc: {
      type: String,
      default: '0.svg'
    }
  },
  computed: {
    imageSrc1 () {
      return formatTitleBg(this.titlebgSrc)
    }
  }
}
</script>

<style lang="scss" scoped>
.qk-titlebg {
  width: 100%;
  height: 100%;
}
img {
  display: block;
  width: 100%;
  height: 100%;
}
</style>

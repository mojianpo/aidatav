<!--test.vue-->
<template>
  <div class="qk-image">
    <img :src="imageSrc1" alt="">
  </div>
</template>

<script>
import { formatBg } from '@/utils/index'
export default {
  name: 'QkImage', // 这个名字很重要，它就是未来的标签名<qk-text></qk-text>
  props: {
    imageSrc: {
      type: String,
      default: ''
    }
  },
  computed: {
    imageSrc1 () {
      return formatBg(this.imageSrc)
    }
  }
}
</script>

<style lang="scss" scoped>
  .qk-image{
    width: 100%;
    height: 100%;
  }
  img{
    display: block;
    width: 100%;
    height: 100%;
  }
</style>

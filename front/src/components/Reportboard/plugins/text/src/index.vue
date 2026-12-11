<!--test.vue-->
<template>
  <div class="qk-text"  v-html="replaceUrlVars2(text)">
  </div>
</template>

<script>

import { replaceUrlVars, transferString } from '@/utils/index.js'
export default {
  name: 'QkText', // 这个名字很重要，它就是未来的标签名<qk-text></qk-text>
  props: {
    text: {
      type: String,
      default: '这是一段文字'
    }
  },
  data () {
    return {
      defaultStyle: {
        height: 40
      }
    }
  },
  methods: {
    replaceUrlVars2 (val) {
      val = transferString(val)
      return replaceUrlVars(val)
    }
  }
}
</script>

<style lang="scss" scoped>
.qk-text {
  word-break: break-all;
}
</style>

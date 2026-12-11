<!--test.vue-->
<template>
<div style="width: 100%;height: 100%;">
  <div class="qk-iframe" style="background-color:transparent;width: 100%; height: 100%;position: absolute;">
    <iframe  :src="url" frameborder="0" allowTransparency="true" style="background-color:transparent;width: 100%; height: 100%;"></iframe>

  </div>
  <div v-if="pathin" style="background-color:transparent;width: 100%; min-height: 100%;position: absolute;"></div>
</div>
</template>

<script>
export default {
  name: 'QkIframe', // 这个名字很重要，它就是未来的标签名
  props: {
    url: {
      type: String,
      default: ''
    }
  },
  computed: {
    pathin () {
      let path = this.$route.path

      if (path.indexOf('/sharepage') >= 0 || path.indexOf('/rbpage') >= 0) {
        return false
      } else {
        return true
      }
    }
  },
  data () {
    return {

    }
  },
  methods: {

  }
}
</script>

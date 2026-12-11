<template>
  <div class="blank-widget"></div>
</template>

<script>
export default {
  name: 'blankWidget',
  props: {},
  data () {
    return {}
  },
  watch: {},
  components: {},
  mounted () {},
  methods: {
    disposeDom () {},
    loadChart () {}
  }
}
</script>

<style lang="scss" scoped>
.blank-widget {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  text-align: center;
  vertical-align: middle;
}
</style>

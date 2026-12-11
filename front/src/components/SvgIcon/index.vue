<template>
  <i :class="svgClass" />
</template>

<script>
export default {
  name: 'SvgIcon',
  props: {
    iconClass: {
      type: String,
      required: true
    }
  },
  computed: {
    svgClass () {
      return 'iconfont ' + this.iconClass
    }
  }
}
</script>

<style lang="scss" scoped>
.iconfont {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
  cursor: pointer;
}
.ft18 {
  font-size: 18px;
}
.ftcolor {
  color: #3cceff;
}
</style>

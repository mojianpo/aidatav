<template>
  <div id="wrapper" class="graph-container" :style="wrapperStyle">
  </div>
</template>
<script>
  import { toNumber } from 'lodash'

  export default {
    props: {
      height: {
        type: [String, Number],
      },
    },
    computed: {
      wrapperStyle () {
        return {
          height: `${toNumber(this.height)}px`
        }
      }
    }
  }
</script>
<style lang="scss" scoped>
  #wrapper {
    position: relative;
  }
</style>

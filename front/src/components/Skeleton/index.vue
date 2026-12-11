<template>
  <div class="skeleton page">
    <ul class="skeleton-tabs">
      <li v-for="i in count" class="skeleton-tabs-item" :key="i"></li>
    </ul>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'

export default {
  name: 'skeleton',
  props: {
  },
  mixins: [autoResize],
  data () {
    return {
      count: 10
    }
  },
  watch: {},
  created () {
  },
  computed: {},
  mounted () {},
  beforeDestroy () {},
  methods: {
    onResize () {
      let w = this.width
      if (!w) {
        w = 200
      }
      this.count = parseInt(w / 35) + 2
    }
  }
}
</script>
<style lang="scss" scoped>
.skeleton {
  position: relative;

  width: 100%;
  overflow: hidden;
  padding: 15px;
  box-sizing: border-box;
}

.skeleton-tabs {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  height: 100%;
}
.skeleton-tabs-item {
   width: 100%;
   height: 18px;
   list-style: none;
   border-radius: 4px;
   margin-bottom: 15px;
   background: linear-gradient(90deg,hsla(0,0%,74.5%,.2) 25%,hsla(0,0%,50.6%,.24) 37%,hsla(0,0%,74.5%,.2) 63%);
   background-size: 400% 100%;
   animation: skeleton-loading 1.4s ease infinite;
}
.skeleton-tabs-item:first-child {
   width: 41%;
}
.skeleton-tabs-item:last-child {
   width: 61%;
}

</style>

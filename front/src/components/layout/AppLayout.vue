<template>
  <div class="app-layout">
    <el-container class="app-layout_container">
      <el-main class="app-layout_content">
        <router-view :key="$route.fullPath" />
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { getUrlParam } from '@/utils/index.js'
export default {
  name: 'AppLayout',
  data () {
    return {
      redirect: ''
    }
  },
  created () {
    if (location.href.indexOf('#') === -1 || location.href.endsWith('#/')) {
      this.redirect = getUrlParam('redirect') || ''
    }
  },
  mounted () {
    if (this.redirect && this.redirect.length > 0) {
      let redirect = decodeURIComponent(this.redirect)
      this.$router.push(redirect)
    }
  }
}
</script>

<style lang="scss" scoped>
.app-layout {
  height: 100%;
  .app-layout_container {
    height: 100%;
    display: flex;
    flex-direction: column;
    .app-layout_content {
      flex: 1 0 auto;
      height: 100%;
      padding: 0;
    }
  }
}
.el-popover {
  min-width: 80px;
}
</style>

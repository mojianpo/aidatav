<template>
  <div class="app-layout">
    <el-container class="app-layout_container" v-if="pjid && pjid != ''">
      <el-header class="app-layout_header" style="height: 50px; z-index: 2">
        <app-header />
      </el-header>
      <el-main class="app-layout_content">
        <router-view :key="$route.fullPath" />
      </el-main>
    </el-container>
  </div>
</template>

<script>
import AppHeader from './AppHeader.vue'
import { getUrlParam } from '@/utils/index.js'
export default {
  name: 'AppLayout',
  components: {
    AppHeader
  },
  data () {
    return {
      pjid: '',
      redirect: ''
    }
  },
  created () {
    this.pjid = this.$route.query.pjid || getUrlParam('pjid')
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
    .app-layout_header {
      padding: 0;
      background-color: #fff;
    }
    .app-layout_content {
      flex: 1 0 auto;
      height: calc(100% - 50px);
      padding: 0;
    }
  }
}
.el-popover {
  min-width: 80px;
}
</style>

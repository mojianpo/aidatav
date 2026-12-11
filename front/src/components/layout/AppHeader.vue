<template>
  <div class="applayout-header">
    <div class="applayout-header-left">
      <span class="projects">
        <projects></projects>
      </span>
      <el-button
        size="mini"
        @click="clickFoldBtn"
        type="text"
        :icon="showAside ? 'el-icon-s-fold' : 'el-icon-s-unfold'"
        class="fold-button"
      >
      </el-button>
    </div>
    <el-menu
      ref="elMenu"
      unique-opened
      class="header-nav-menu"
      :default-active="activeIndex"
      :router="true"
      background-color="transparent"
      text-color="black"
      active-text-color="#4B6EEF"
      mode="horizontal"
      @select="selectMenu"
    >
      <span
        class="el-menu-item"
        :class="activeClazz0"
        style="height: 50px"
        index="/"
        @click="openMenu('/')"
      >
        <i class="iconfont ii bes-yibiaoban"></i>
        {{ $t('layout.dashboard') }}</span
      >
    </el-menu>
  </div>
</template>

<script>
import Projects from '@/components/Projects'
import { MessageBox } from 'element-ui'

export default {
  name: 'AppHeader',
  data() {
    return {
      activeIndex: '/',
      showAside: this.$store.state.dashboard.showAside,
    }
  },
  components: {
    Projects,
  },
  watch: {
    '$route.path': {
      handler(val, oldVal) {
        this.activeIndex = val
      },
    },
    activeIndex: {
      handler(val, oldVal) {
        this.$router.push({
          path: this.activeIndex,
          query: {},
        })
      },
      deep: true,
    },
  },
  computed: {
    activeClazz0() {
      if (this.activeIndex === '/' || this.activeIndex === '/dashboard') {
        return 'is-active'
      } else {
        return ''
      }
    },
  },
  created() {},
  mounted() {
    let route = this.$route.fullPath || '/'
    const index = route.indexOf('?')
    if (index > 0) {
      route = route.substr(0, index)
    }
    this.activeIndex = route
  },
  methods: {
    clickFoldBtn() {
      this.showAside = !this.showAside
      sessionStorage.setItem('showAside', this.showAside)
      this.$store.commit(
        'SET_SHOWASIDE',
        JSON.parse(sessionStorage.getItem('showAside'))
      )
    },
    buildPath() {
      let route = this.$route.fullPath || '/'
      const index = route.indexOf('?')
      if (index > 0) {
        route = route.substr(0, index)
      }
      return route
    },
    selectMenu(index, indexPath) {},
    openMenu(path) {
      let dataChanged = this.$store.state.dashboard.dataChanged
      if (dataChanged) {
        this.menuItemClickConfirm(path)
      } else {
        this.activeIndex = path
      }
    },
    menuItemClickConfirm(index) {
      let self = this
      MessageBox.confirm(
        this.$t('action.leavePageDataNoSave'),
        this.$t('action.comfirm'),
        {
          confirmButtonText: this.$t('common.confirm'),
          cancelButtonText: this.$t('common.cancel'),
          type: 'warning',
          callback: (action) => {
            if (action === 'confirm') {
              self.$store.commit('SET_DATACHANGED', false)
              self.activeIndex = index
            }
          },
        }
      )
    },
  },
}
</script>

<style lang="scss" scoped>
.applayout-header {
  font-weight: bold;
  position: relative;
  color: #333435;
  .applayout-header-left {
    display: flex;
    width: 350px;
    height: 50px;
    margin: 0;
    padding: 0;
    position: absolute;
    top: 0;
    left: 0;
    align-items: center;
    text-align: left;
    font-size: 15px;
    .logo {
      width: 200px;
      height: 100%;
    }
    .fold-button {
      border: none;
      font-size: 28px;
      position: absolute;
      right: 110px;
      z-index: 999;
    }
    .projects {
      top: 0;
      width: 200px;
      margin-left: 0px;
      padding-left: 10px;
      position: absolute;
      left: 0px;
      z-index: 1;
      color: #fff;
      background-color: #304156 !important;
    }
  }
  .header-nav-menu {
    display: flex;
    justify-content: center;
    width: 100%;
  }
  .el-menu-item {
    font-size: 15px;
  }
  .ii {
    font-size: 18px;
  }
}
::v-deep .el-menu--horizontal > .el-menu-item:hover {
  color: #4b6eef !important;
}
::v-deep .el-menu--horizontal > .el-menu-item.is-active {
  color: #4b6eef !important;
}
::v-deep .el-menu--horizontal > .el-menu-item {
  color: rgba(0, 0, 0, 0.65) !important;
  font-weight: 400;
  letter-spacing: 0;
}
.fold-button {
  color: rgba(0, 0, 0, 0.65);
}
</style>

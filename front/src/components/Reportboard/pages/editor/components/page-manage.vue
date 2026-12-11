<template>
  <div class="components-page-manage scrollbar-wrapper">
    <!-- <p class="page-title text-center">页面管理</p> -->
    <el-scrollbar
      style="height: 800px; overflow-y: auto"
      class="components-main-conten"
    >
      <!--加载页面设置-->
      <!--<div class="page-item clearfix">-->
      <!--<div class="inline-block">-->
      <!--<span class="page-item-index"><i class="iconfont iconloading"></i></span>-->
      <!--加载页-->
      <!--</div>-->
      <!--<div class="pull-right custom-loading-btn">-->
      <!--<el-button size="mini">自定义设置</el-button>-->
      <!--</div>-->
      <!--</div>-->
      <div
        class="page-item clearfix"
        v-for="(item, index) in projectData.pages"
        :key="item.uuid"
        @click="changeActivePage(item)"
        :class="{ active: activePageUUID === item.uuid }"
      >
        <div class="inline-block">
          <!-- <span class="page-item-index">{{index + 1}}</span> -->
          第{{ index + 1 }}页
        </div>
        <div class="page-item-btn-wrapper pull-right width20">
          <el-dropdown placement="bottom" style="height: 70%">
            <span class="el-dropdown-link">
              <i style="transform: rotate(0deg)" class="el-icon-more"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>
                <div class="btn-item" @click="copyPage(item)">复制页面</div>
              </el-dropdown-item>
              <el-dropdown-item>
                <div class="btn-item" @click="addPage(item)">新增页面</div>
              </el-dropdown-item>
              <el-dropdown-item>
                <div class="btn-item" @click="deletePage(item)">删除页面</div>
              </el-dropdown-item>
              <el-dropdown-item>
                <div class="btn-item" @click="upPage(item)">上移</div>
              </el-dropdown-item>
              <el-dropdown-item>
                <div class="btn-item" @click="downPage(item)">下移</div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </div>
    </el-scrollbar>
    <!-- <div class="bottom-btn-wrapper">
      <el-button
        type="primary"
        size="small"
        @click="addPage()"
        :style="btnStyle"
        >新增空页面</el-button
      >
    </div> -->
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { getHashUrlParam1 } from '@/utils/index'
export default {
  computed: {
    ...mapState({
      projectData: (state) => state.editor.projectData,
      activePageUUID: (state) => state.editor.activePageUUID,
      activeElementUUID: (state) => state.editor.activeElementUUID
    }),
    btnStyle () {
      let style = {}
      if (
        getHashUrlParam1('datacoolTheme') &&
        getHashUrlParam1('datacoolTheme') === 'cMobile'
      ) {
        style['background'] = '#19bbff'
        style['border-color'] = '#19bbff'
      }
      return style
    }
  },
  methods: {
    // /**
    //* 切换选中页面
    //* @param item
    //* /
    changeActivePage (item) {
      this.$store.dispatch('setActivePageUUID', item.uuid)
    },
    copyPage (item) {
      this.$store.dispatch('copyPage', item.uuid)
    },
    addPage (item) {
      this.$store.dispatch('addPage', item ? item.uuid : '')
    },
    deletePage (item) {
      this.$store.dispatch('deletePage', item.uuid)
    },
    upPage (item) {
      this.$store.dispatch('upPage', item.uuid)
    },

    downPage (item) {
      this.$store.dispatch('downPage', item.uuid)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.components-page-manage {
  height: 100%;
  // padding-top: 60px;
  padding-bottom: 60px;
  position: relative;
}
.page-title {
  position: absolute;
  top: 16px;
  left: 0;
  width: 100%;
}
.page-item {
  height: 40px;
  line-height: 40px;
  width: 100%;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.28s;
  border-bottom: 1px solid #e6ebed;
  background: white;
  color: #666666;
  padding: 0 20px;
  display: flex;
  & > .pull-right {
    width: 20px;
    &.custom-loading-btn {
      width: 84px;
    }
  }
  & > .inline-block {
    flex: 1;
  }
  &:hover {
    background-color: #4b6eef11;
    .inline-block {
      color: #4b6eef;
    }
    .page-item-btn-wrapper {
      .el-icon-more {
        color: #4b6eef;
      }
      display: block;
      opacity: 1;
    }
  }
  &.active {
    background-color: #4b6eef11;
    .inline-block {
      color: #4b6eef;
    }
    .page-item-index {
      background: $primary;
    }
    .el-icon-more {
      color: #4b6eef;
    }
  }
  .page-item-index {
    display: inline-block;
    width: 24px;
    height: 24px;
    line-height: 24px;
    text-align: center;
    border-radius: 12px;
    background-color: #ccc;
    color: #fff;
    margin-right: 8px;
  }
  .page-item-btn-wrapper {
    .btn-item {
      display: inline-block;
      padding: 4px 4px;
      font-size: 18px;
      transition: all 0.28s;
      &:hover {
        color: $primary;
        transform: scale(1.05);
      }
    }
  }
}
.bottom-btn-wrapper {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 60px;
  text-align: center;
  width: 100%;
  padding-top: 12px;
}
</style>

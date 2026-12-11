<template>
  <transition :name="transitionName">
    <el-popover placement="bottom"
                width="200"
                trigger="click">
      <div class="project-group">
        <div class="project-group-title">{{$t('projects.title')}}</div>
        <div class="project-group-container">
          <el-collapse v-model="projectItem.projectgroupid"
                       accordion>
            <el-collapse-item v-for=" item of items"
                              :key="item.id"
                              :name="item.id">
              <template slot="title">
                <i class="iconfont groupicon bes-mulu"></i><span :title="item.name" style="display: inline-block;width: 70px;white-space: nowrap;padding: 0 5px;overflow:hidden;text-overflow:ellipsis;">{{item.name}}</span>
              </template>
              <div class="item"
                   v-for="project of item.projects"
                   :key="project.id"
                   :title="project.name"
                   @click="selectedProject(project)">
                {{project.name}}
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>
      <div slot="reference"
           class="project-title">
        <span class="text"
              @click="projectsOpen"><span class="inner-text"><img :src="logo" style="width: 25px;vertical-align: middle;margin-right: 5px;" />{{projectItem.name}}</span><i class="iconfont right bes-xiasanjiao"></i></span>
      </div>
    </el-popover>
  </transition>
</template>

<script>
import projectService from '@/api/project.js'
import { MessageBox } from 'element-ui'
import storage from '@/utils/storage.js'

export default {
  name: 'Projects',
  props: {
    transitionName: {
      type: String,
      default: 'fade'
    }
  },
  data () {
    return {
      logo: '',
      activeNames: '',
      projectItem: { name: '' },
      items: []
    }
  },
  watch: {},
  created () {
    let logo = window.g.dlogo || '/dlogo.svg'
    if (logo.indexOf('/') === 0) {
      logo = window.g.vue_app_media_api + logo
    }
    this.logo = logo
    this.refresh()
    this.getGroups()
  },
  computed: {},
  mounted () {},
  beforeDestroy () {},
  methods: {
    selectedProjectOk (project) {
      let pjid = project.id
      let url = window.location.href
      let index = url.indexOf('pjid=')
      let pre = url.substr(0, index)
      let tmp = url.substr(index)
      let sufindex = tmp.indexOf('#/')
      let suf = ''
      if (sufindex > 0) {
        suf = tmp.substr(sufindex)
      }
      this.$store.commit('SET_ACTIVE_DASHBOARD_ITEM', null)
      // sessionStorage.clear()
      storage.removeItem(storage.VGFS)
      storage.removeItem(storage.GFS)
      storage.removeItem('activeDashboardIndex')
      let newurl = pre + 'pjid=' + pjid + suf
      window.open(newurl, '_self')
    },
    selectedProject (project) {
      let self = this
      let dataChanged = this.$store.state.dashboard.dataChanged
      if (dataChanged) {
        MessageBox.confirm(this.$t('action.leavePageDataNoSave'), this.$t('action.comfirm'), {
          confirmButtonText: this.$t('common.confirm'),
          cancelButtonText: this.$t('common.cancel'),
          type: 'warning',
          callback: action => {
            if (action === 'confirm') {
              self.$store.commit('SET_DATACHANGED', false)
              self.selectedProjectOk(project)
            }
          }
        })
      } else {
        this.selectedProjectOk(project)
      }
    },
    getGroups () {
      projectService._getGroups().then(res => {
        this.items = res.data.items || []
        if (this.items && this.items.length > 0) {
          this.activeNames = this.items[0].id
        }
      })
    },
    refresh () {
      projectService._getInfo().then(res => {
        let item = res.data.item
        this.projectItem = item
      })
    },
    projectsOpen () {}
  }
}
</script>
<style lang="scss" scoped>
.project-title {
  .text {
    color: #fff;
    border: 0;
    width: 100%;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    vertical-align: middle;
    line-height: 50px;
    cursor: pointer;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    .inner-text {
      white-space: nowrap;
      text-overflow: ellipsis;
      display: inline-block;
      overflow: hidden;
    }

    .right {
      font-size: 14px;
      padding-right: 10px;
    }
  }
}
.project-group-title {
  line-height: 30px;
  font-size: 14px;
  border-bottom: 1px solid #e6e6e6;
}
.project-group-container {
  max-height: 300px;
  overflow: auto;
  ::v-deep .el-collapse {
    border-top: none !important;
    border-bottom: 1px solid transparent !important;
  }
  ::v-deep .el-collapse-item__header {
    border-bottom: none !important;
    line-height: 40px !important;
    height: 40px !important;
    &:hover {
      color: #4B6EEF !important;
    }
  }
  .groupicon {
    font-size: 16px;
    margin-right: 5px;
  }
  .item {
    line-height: 30px;
    height: 30px;
    overflow: hidden;
    padding-left: 20px;
    font-size: 12px;
    cursor: pointer;
    white-space: nowrap;
    text-overflow:ellipsis;
    &:hover {
      background-color: #f1f3f6;
      color: #4B6EEF !important;
    }
  }
}
</style>

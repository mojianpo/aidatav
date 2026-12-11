<template>
  <div>
    <!-- <el-popover placement="bottom"
                width="300"
                v-model="visible"
                trigger="click"> -->
    <el-tabs v-model="activename" @tab-click="handleClick">
      <el-tab-pane
        :label="$t('chartlist.dashboard')"
        name="dashboard"
        :lazy="true"
        class="tabpanel"
      >
        <div
          v-for="item in dashlist"
          :key="item.id"
          @click="add(item, 1)"
          class="item"
        >
          <i class="iconfont bes-story-dashboard"></i>
          <span class="tabtitle" :title="item.title">
            {{ item.title }}
          </span>
          <i
            :class="item.iconClass"
            style="float: right; line-height: 32px; color: #4b6eef"
          ></i>
        </div>
      </el-tab-pane>

      <el-tab-pane
        :label="$t('chartlist.widget')"
        name="widgets"
        :lazy="true"
        class="tabpanel"
      >
        <div class="widget-container">
          <el-collapse accordion>
            <el-collapse-item
              v-for="item of dashlist"
              :key="item.id"
              :name="item.id"
            >
              <template slot="title">
                <i class="iconfont groupicon bes-story-dashboard"></i
                ><span class="tabtitle">{{ item.title }}</span>
              </template>
              <el-row :gutter="24">
                <el-col
                  :span="12"
                  class="col"
                  v-for="(widget, index) in item.content"
                  :key="index"
                >
                  <el-card
                    :body-style="{ padding: '0px' }"
                    shadow="hover"
                    class="resultCard"
                  >
                    <div
                      style="height: 100px; z-index: 1; position: relative"
                      @click="add(widget, 0)"
                    >
                      <el-image
                        :src="urlImg(widget.workSheetId, item.projectId)"
                        style="height: 100%; width: 100%; overflow: hidden"
                        fit="fill"
                      >
                        <div slot="error" class="el-image__error">
                          {{ $t('story.donthavasnapshot') }}
                        </div>
                      </el-image>
                      <i
                        :class="widget.iconClass"
                        style="float: right; line-height: 32px"
                      ></i>
                      <span class="bottomtitle">{{ widgetTitle(widget) }}</span>
                    </div>
                  </el-card>
                </el-col>
              </el-row>
            </el-collapse-item>
          </el-collapse>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- <div slot="reference"
           class="tubiao">
        <el-button class="btn iconfont bes-tianjiatubiao"></el-button>
      </div> -->
    <!-- </el-popover> -->
  </div>
</template>

<script>
import { _storyFulldashboard } from '@/api/story'

import bus from '@/utils/bus'

export default {
  name: 'chartlist',
  props: {
    icon: String
  },
  data () {
    return {
      activename: 'dashboard',
      visible: true,
      dashlist: [],
      items: []
    }
  },
  created () {
    this.getDashlist()
  },
  beforeDestroy () {},
  mounted () {},
  watch: {},
  methods: {
    widgetTitle (item) {
      return item.content.title || ''
    },
    handleClick (tab, e) {
      this.activename = tab.name
    },
    getDashlist () {
      new Promise(function (resolve, reject) {
        _storyFulldashboard().then((res) => {
          resolve(res.data.items)
        })
      }).then((res) => {
        this.dashlist = res || []
        this.dashlist.forEach((e) => {
          if (e.content && e.content !== '') {
            e.content = JSON.parse(e.content) || []
          } else {
            e.content = []
          }
          e.content.forEach((sube) => {
            if (sube.content && sube.content !== '') {
              sube.content = JSON.parse(sube.content)
            }
          })
        })
      })
    },
    add (item, compType) {
      let content = ''
      let id = item.id
      if (compType === 0 || compType === 1) {
        content = JSON.stringify(item.content)
      }
      if (compType === 0) {
        id = item.workSheetId
      }
      let data = {
        compId: id,
        compType: compType,
        content: content,
        jsfragment: item.jsfragment || '',
        projectId: item.projectId || '',
        themeId: item.themeId || 'white'
      }
      bus.$emit('reportpageaddwidget', data)
    }
  },
  computed: {
    urlImg () {
      return function (compId, projectId) {
        return (
          window.g.vue_app_base_api +
          '/api/v1/snapshot/' +
          compId +
          '/base64Image?synckey=' +
          window.g.synckey +
          '&pjid=' +
          projectId
        )
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.tubiao {
  display: flex;
  white-space: nowrap;
  cursor: pointer;
  color: #333;
  -webkit-appearance: none;
  text-align: center;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  outline: 0;
  margin: 0;
  font-size: 14px;
  height: 30px;
}
.tubiao-chart {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  fill: currentColor;
  overflow: hidden;
  margin-right: 2px;
  color: #4b6eef;
}
.tabpanel {
  max-height: 300px;
  overflow: auto;
  .item {
    line-height: 32px;
    &:hover {
      color: #409fef;
    }
    .tabtitle {
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      cursor: pointer;
      width: 220px;
      vertical-align: top;
      display: inline-block;
    }
    .iconfont {
      font-size: 16px;
      margin-right: 4px;
    }
  }
  .widget-container {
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
        color: #4b6eef !important;
      }
    }
    .tabtitle {
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      cursor: pointer;
      width: 240px;
      vertical-align: top;
      display: inline-block;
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

      &:hover {
        background-color: #f1f3f6;
        color: #4b6eef !important;
      }
    }
  }
}
.resultCard {
  border: 1px solid #e6e6e6;
  margin-bottom: 5px;
  cursor: pointer;
  .bottomtitle {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    display: inline-block;
    height: 25px;
    color: #fff;
    font-size: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 25px;
    background-color: rgba(0, 0, 0, 0.3);
  }
}
.btn {
  height: 32px;
  font-size: 14px;
}
.iconselect {
  font-size: 25px;
  position: absolute;
  right: 2px;
  top: 2px;
  color: #4b6eef;
  z-index: 1;
  cursor: pointer;
}
</style>

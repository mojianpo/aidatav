<template>
  <div class="components-libs-wrapper scrollbar-wrapper">
    <!-- <p class="page-title text-center">组件库</p>
    <el-scrollbar style="height: 100%;">
      <ul class="scrollbar-wrapper">
        <li v-for="(item, index) in componentsList" :key="index" class="clearfix paddingB30">
          <div class="components-libs-title">
            <p>{{item.title}}</p>
          </div>
          <div v-if="item.components && item.components.length">
            <div class="components-lib-item" v-for="(element,i) in item.components" :key="i"
                 @click="handleClick(element)">
              <div class="lib-item-img"><i :class="[element.icon]"></i></div>
              <p class="lib-item-title">{{element.title}}</p>
            </div>
          </div>
          <div v-else>
            <p class="gray text-center paddingT20">待完善...</p>
          </div>
        </li>
      </ul>
    </el-scrollbar> -->
    <el-collapse v-model="activeNames" accordion>
      <el-collapse-item v-for="item of items" :key="item.id" :name="item.id">
        <template slot="title">
          <span
            :title="item.title"
            style="
              display: inline-block;
              width: 70px;
              white-space: nowrap;
              padding: 0 5px;
              overflow: hidden;
              text-overflow: ellipsis;
            "
            >{{ item.title }}</span
          >
        </template>
        <ul class="scrollbar-wrapper" v-if="item.name === 'zhuangshi'">
          <li
            v-for="(item, index) in componentsList"
            :key="index"
            class="clearfix paddingB30"
          >
            <div
              v-if="item.components && item.components.length"
              style="
                display: flex;
                flex-direction: row;
                flex-wrap: wrap;
                padding-left: 10px;
              "
            >
              <div
                class="components-lib-item"
                v-for="(element, i) in item.components.filter(
                  (it) => it.elName !== 'qk-yibiaoban'
                )"
                @dragstart="onDragStart(element, $event, i)"
                draggable="true"
                :key="i"
              >
                <div class="lib-item-img">
                  <div style="flex: 1"><i :class="[element.icon]"></i></div>
                  <div
                    style="
                      display: flex;
                      justify-content: flex-start;
                      align-items: center;
                      flex: 2;
                    "
                  >
                    <span class="lib-item-title" :title="element.title">{{
                      element.title
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div v-else>
              <p class="gray text-center paddingT20">待完善...</p>
            </div>
          </li>
        </ul>
        <tree-view
          v-if="item.name === 'yibiaoban'"
          :data="panelsList"
          :renderPanelList="renderPanelList"
        />
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
/* eslint-disable camelcase */
import dragable from 'vuedraggable'
import { camelCase } from 'lodash'
import bus from '@/utils/bus.js'
import eleConfig from '../../ele-config'
import { _reportFulldashboard } from '@/api/story'
import TreeView from './TreeView.vue'
import { _qk_register_components_object } from '../../../../plugins/index'
window._qk_register_components_object = _qk_register_components_object

export default {
  name: 'component-libs',
  components: {
    dragable,
    TreeView,
  },
  data() {
    return {
      componentsList: eleConfig,
      panelsList: [],
      renderPanelList: [],
      activeNames: 'zhuangshi',
      items: [
        { id: 'zhuangshi', title: '装饰', name: 'zhuangshi' },
        { id: 'yibiaoban', title: '仪表板', name: 'yibiaoban' },
      ],
    }
  },
  created() {
    this.getDashlist()
  },
  methods: {
    getDashlist() {
      new Promise(function (resolve, reject) {
        _reportFulldashboard().then((res) => {
          resolve(res.data.items)
        })
      }).then((res) => {
        const tem = []
        const tem2 = []

        tem.push({
          id: '000',
          name: '000',
          childList: res || [],
          isExpanded: false,
          depth: 0,
        })
        tem2.push({
          compId: '000',
          name: '000',
          childList: res || [],
          isExpanded: false,
          depth: 0,
        })

        tem.forEach((e) => {
          if (e.childList && e.childList.length > 0) {
            const tem = []
            e.childList.forEach((ee) => {
              // "content": ""
              // editDate: 1687848130143
              // id: "a7a3fb6f6a244ddbafd6deaa79e2b872"
              // projectId: "1bddfec6fd7d4725994580158b9dec1c"
              // themeId: "blue"
              // title: "sdsd"

              ee = {
                previewId: ee.id || '',
                id: ee.id || '',
                name: ee.title || '',
                isExpanded: false,
                depth: 1,
                childList:
                  JSON.parse(ee.content).map((chart) => {
                    const tem = JSON.parse(chart.content) || []
                    return {
                      previewId: chart.workSheetId || '',
                      id: tem.id || '',
                      name: tem.title || '无名',
                      depth: 2,
                      gridpos: chart.gridPos || {},
                    }
                  }) || [],
              }
              tem.push(ee)
            })
            e.childList = tem
          }
        })

        tem2.forEach((e) => {
          if (e.childList && e.childList.length > 0) {
            const tem = []
            e.childList.forEach((ee) => {
              //   compId: id,
              //   compType: compType,
              //   content: content,
              //   jsfragment: item.jsfragment || '',
              //   projectId: item.projectId || '',
              //   themeId: item.themeId || 'white',
              const parseContent = JSON.parse(ee.content) || []
              ee = {
                previewId: ee.id || '',
                compId: ee.id || '',
                compType: 1,
                content: parseContent,
                jsfragment: ee.jsfragment || '',
                projectId: ee.projectId || '',
                themeId: ee.themeId || 'white',
                depth: 1,
                childList:
                  parseContent.map((chart) => {
                    const tem = JSON.parse(chart.content) || []
                    return {
                      previewId: chart.workSheetId || '',
                      compId: tem.id || '',
                      compType: 0,
                      content: tem,
                      jsfragment: tem.jsfragment || '',
                      projectId: tem.projectId || '',
                      themeId: tem.themeId || 'white',
                      depth: 2,
                      gridpos: chart.gridPos || {},
                    }
                  }) || [],
              }
              tem.push(ee)
            })
            e.childList = tem
          }
        })
        this.panelsList = tem[0].childList.map((e) => {
          e.depth = 0
          e.childList.forEach((ee) => {
            ee.depth = 1
          })
          return e
        })

        this.renderPanelList.push(
          ...tem2[0].childList.map((e) => {
            e.depth = 0
            e.childList.forEach((ee) => {
              ee.depth = 1
            })
            return e
          })
        )
      })
    },
    onDragStart(item, event, key) {
      // this.$store.dispatch('addHistoryCache')
      bus.$emit('itemDragging', { item, event })
      event.dataTransfer.setData('type', `${key}`)
      event.dataTransfer.effectAllowed = 'move'
    },
    handelMove() {
      //
    },
    onadd() {
      //
    },
    handleColChange() {
      //
    },
    datadragEnd() {
      //
    },
    handlend(e) {
      //
    },
    // /**
    // * 点击事件, 向父组件派发add-element事件，参数： 当前组件对象
    // * @param item
    // */
    handleClick(item) {
      let props = this.getComponentProps(item.elName)

      this.$store.dispatch('addElement', { ...item, needProps: props })
    },
    // /**
    // * 根据elname获取组件默认props数据
    // * @param elName
    // */
    getComponentProps(elName) {
      let elComponentData
      for (let key in _qk_register_components_object) {
        if (key.toLowerCase() === camelCase(elName).toLowerCase()) {
          elComponentData = _qk_register_components_object[key]
          break
        }
      }
      if (!elComponentData) return {}

      let props = {}
      for (let key in elComponentData.props) {
        props[key] = [Object, Array].includes(elComponentData.props[key].type)
          ? elComponentData.props[key].default()
          : elComponentData.props[key].default
      }
      return props
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.components-libs-wrapper {
  user-select: none;
  height: 100%;
  padding-top: 0px;
  position: relative;
  & ul {
    padding: 0px;
  }
}

.page-title {
  position: absolute;
  top: 16px;
  left: 0;
  width: 100%;
}

.components-libs-title {
  margin-bottom: 16px;
}

.components-lib-item {
  color: #424242;
  text-align: center;
  background: #f4f4f4;
  margin-right: 9px;
  margin-bottom: 10px;
  max-width: 98px;
  max-height: 32px;
  // float: left;
  // padding: 6px 0;
  // margin: 5px;
  border: 1px solid #dddddd;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: All 0.3s ease-in-out;
  flex: 0 0 50%;
  &:hover {
    background: #fff;
    border: 1px solid $primary;
    color: $primary;
  }
  .lib-item-img {
    display: flex;
  }
  .lib-item-title {
    text-align: left;
    width: 65px;
    display: inline-block;
    white-space: nowrap; /* 不换行 */
    overflow: hidden; /* 超出容器范围的部分隐藏 */
    text-overflow: ellipsis; /* 使用省略号表示截断的文本 */
  }
}
</style>

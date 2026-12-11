<template>
  <div
    ref="drag"
    :draggable="item.depth >= 0 ? true : false"
    @dragstart="onDragStart(item, $event, id)"
    @mouseover="isHover = true"
    @mouseout="isHover = false"
    style="
      width: 100%;
      display: flex;
      justify-content: space-between;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    "
  >
    <div
      style="width: 120px; overflow: hidden; text-overflow: ellipsis"
      :title="item.name"
    >
      {{ item.name }}
    </div>
    <span class="el-tree-node-icon right-icon" v-if="item.depth >= 0">
      <i
        class="iconfont ii bes-xianshi"
        :style="{ color: isHover ? '#4B6EEF' : 'white' }"
      ></i>
    </span>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'
export default {
  props: {
    id: String,
    item: Object,
    renderPanelList: Array,
  },
  data() {
    return {
      isHover: false,
      panelIns: {},
    }
  },
  created() {
    this.panelIns = this.findObjectById(this.item.id, this.renderPanelList)
  },
  mounted() {},
  watch: {
    // 'item.isExpanded': function (newval, oldval) {
    //   if (newval && this.isHover) {
    //     this.createFixedDiv(this.$refs['drag'])
    //   }
    // },
    isHover: function (newval, oldval) {
      if (this.item.depth >= 0) {
        if (newval) {
          this.createFixedDiv(this.$refs['drag'], this.item)
        } else {
          document.body.removeChild(
            document.body.querySelector('#reportBoardImagePanel')
          )
        }
      }
    },
  },
  computed: {
    urlImg() {
      return function () {
        if (this.panelIns && this.panelIns.compType === 1) {
          return (
            window.g.vue_app_base_api +
            '/api/v1/snapshot/' +
            this.panelIns.compId +
            '/base64Image?synckey=' +
            window.g.synckey +
            '&pjid=' +
            this.panelIns.projectId
          )
        } else {
          if (!this.panelIns) {
            return
          }
          return (
            window.g.vue_app_base_api +
            '/api/v1/snapshot/' +
            this.panelIns.compId +
            '/base64Image?synckey=' +
            window.g.synckey +
            '&pjid=' +
            this.panelIns.projectId
          )
        }
      }
    },
  },
  methods: {
    createFixedDiv(element, item) {
      if (!element) {
        return
      }
      // 获取元素的位置和尺寸信息
      const rect = element.getBoundingClientRect()

      // 创建一个 div 元素
      const div = document.createElement('div')

      // 设置 div 元素的样式
      div.style.position = 'fixed'
      div.style.top = `${rect.top}px`
      div.style.left = `${rect.right + 20}px`
      div.style.width = '290px'
      div.style.height = '200px'
      div.style.backgroundColor = '#ffffff'

      // div.style.backgroundImage = `url(${this.urlImg()})`
      const iframe = document.createElement('iframe')
      iframe.style.width = '100%'
      iframe.style.height = '100%'
      let type = 'dbpage' // dbpage
      if (item && item.depth === 0) {
        div.style.backgroundImage = `url(${this.urlImg()})`
      } else if (item && item.depth && item.depth === 1) {
        type = 'dbpage'
        const url =
          window.g.vue_app_url +
          `/index.html#/${type}?t=bes&d=${item.previewId || ''}`
        iframe.setAttribute('src', url)
        div.appendChild(iframe)
      } else {
        return
      }

      div.style.boxShadow =
        '0 3px 6px -4px rgba(0,0,0,0.12), 0 6px 16px 0 rgba(0,0,0,0.08), 0 9px 28px 8px rgba(0,0,0,0.08)'

      div.style.backgroundSize = '100% 100%'
      div.style.zIndex = 99999
      div.id = 'reportBoardImagePanel'

      // 将 div 元素添加到页面中
      document.body.appendChild(div)
    },
    // handleDragStart(event) {
    //   event.dataTransfer.setData(
    //     'text/plain',
    //     JSON.stringify({ id: this.id, name: this.item.name })
    //   )
    // },
    findObjectById(id, data) {
      for (let i = 0; i < data.length; i++) {
        const item = data[i]
        if (item.compId === id) {
          return item
        }
        if (item.childList) {
          const result = this.findObjectById(id, item.childList)
          if (result) {
            return result
          }
        }
      }
      return null
    },
    onDragStart(item, event, key) {
      if (item.depth === -1) {
        return
      }
      // this.$store.dispatch('addHistoryCache')
      // defaultStyle
      // : Object
      // elName
      // :
      // "qk-text"
      // icon
      // :
      // "iconfont iconwenben"
      // name
      // :
      // "文字"
      // title
      // :
      // "文字-旧"
      // valueType: ""
      this.isHover = false
      this.panelIns = this.findObjectById(this.item.id, this.renderPanelList)
      bus.$emit('itemDragging', {
        item: {
          defaultStyle: {
            height: 270,
            paddingBottom: 10,
            paddingTop: 10,
            width: 595,
          },
          elName: 'qk-yibiaoban',
          icon: 'iconfont iconshipin',
          title: '仪表板-旧',
          valueType: '',
          isPanel: true,
          panelItem: this.panelIns,
          name: item.name,
        },
        event,
      })
      event.dataTransfer.setData('type', `${key}`)
      event.dataTransfer.effectAllowed = 'move'
    },
  },
}
</script>

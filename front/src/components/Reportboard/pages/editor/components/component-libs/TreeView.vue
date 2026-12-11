<template>
  <ul class="el-tree-view">
    <li
      v-for="item in data"
      :key="item.id"
      :class="{ 'no-indent': item.depth === 0 }"
    >
      <!-- 将箭头、logo 和 icon 添加到每一层 -->
      <div class="node-header el-tree-node-header">
        <span
          v-if="item.depth < 1"
          @click.prevent="toggle(item.id)"
          class="el-tree-node-toggle"
          :style="{
            transform: `rotate(${item.isExpanded ? '180deg' : '90deg'})`,
          }"
        >
          <i class="iconfont ii bes-icon-shouqi"></i>
        </span>

        <span v-else class="el-tree-node-toggle">&nbsp;</span>
        <span class="el-tree-node-logo" v-if="item.depth === 0">
          <i class="iconfont ii bes-yibiaoban1"></i>
        </span>
        <span
          style="display: inline-block; width: 30px"
          v-if="item.depth === 1"
        ></span>

        <DraggableNode
          :id="item.id"
          :item="item"
          :renderPanelList="renderPanelList"
          :class="{ DraggableNode: item.depth >= 0 ? true : false }"
        />
      </div>
      <!-- 使用 v-show 而不是 v-if 确保子列表始终存在于 DOM 中 -->
      <TreeView
        v-show="item.isExpanded"
        :data="item.childList"
        :renderPanelList="renderPanelList"
      />
    </li>
  </ul>
</template>

<script>
import DraggableNode from './DraggableNode.vue'

export default {
  name: 'TreeView',
  props: {
    data: Array,
    renderPanelList: Array,
  },
  components: {
    DraggableNode,
  },

  methods: {
    toggle(id) {
      // 找到点击的项目并切换它的 isExpanded 属性
      const item = this.findItem(this.data, id)
      if (item) {
        item.isExpanded = !item.isExpanded
      }
    },
    findItem(data, id) {
      for (const item of data) {
        if (item.id === id) {
          return item
        } else if (item.childList) {
          const result = this.findItem(item.childList, id)
          if (result) return result
        }
      }
      return null
    },
  },
}
</script>

<style lang="scss" scoped>
.node-header {
  display: flex;
  align-items: center;
}

.right-icon {
  margin-left: auto; /* 将图标推到右边 */
}

.el-tree-view:first-child {
  padding-left: 10px; /* 控制缩进 */
  max-height: 600px;
  overflow-y: scroll;
}

.el-tree-view li {
  padding-left: 10px;
}

.el-tree-view li.no-indent {
  padding-left: 0px;
}

.el-tree-node-header {
  display: flex;
  align-items: center;
  padding: 5px;
  background-color: #ffffff; /* 背景颜色 */
  border-radius: 4px;
  &:hover {
    background-color: #4b6eef11;
    // opacity: 0.1;
    span {
      color: #4b6eef;
    }
    .DraggableNode {
      color: #4b6eef;
      cursor: pointer;
    }
  }
}

.el-tree-node-toggle {
  margin-right: 5px;
  border: none;
  background-color: transparent;
  cursor: pointer;
}

.el-tree-node-logo {
  margin-right: 5px;
}

.right-icon {
  margin-left: auto;
}

ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>

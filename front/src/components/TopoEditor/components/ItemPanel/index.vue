<template>
  <div class="itempannel">
    <div class="title">
      <span>图元</span>
      <div class="icon" @click="changeCollapse"><d2-icon-svg class-name="asideCollapseIcon" name="zhankaishouqi" /></div>
    </div>
    <el-scrollbar :style="scrollbarStyle" class="itempannel-scrollbar">
      <item :open-able="openAble" />
    </el-scrollbar>
  </div>
</template>

<script>
import Item from './item'
import eventBus from '@/utils/bus'
export default {
  components: { Item },
  data () {
    return {
      page: null,
      command: null,
      openAble: true,
      scrollbarStyle: {
        overflowX: 'hidden',
        height: 'calc(100% - 40px)'
      }
    }
  },
  created () {
    this.bindEvent()
  },
  methods: {
    bindEvent () {
      eventBus.$on('afterAddPage', page => {
        this.page = page
      })
    },
    changeCollapse () {
      if (this.openAble) {
        this.openAble = false
      } else {
        this.openAble = true
      }
      setTimeout(() => {
        eventBus.$emit('changeTopoEditorSize')
      }, 1000)
    }
  }
}
</script>

<style lang="scss" scoped>
.itempannel {
    background: #eef0f6;
    border-radius: 5px;
    margin: 15px;
    .title{
      line-height: 36px;
      box-sizing: border-box;
      margin-top: 1px;
      color: #333333;
      position: relative;
      padding-left: 15px;
    }
  .icon{
    position: absolute;
    top: 0px;
    right: 10px;
    cursor: pointer;
  }
  .asideCollapseIcon{
    width: 1em;
    height: 1em;
  }
}

</style>
<style lang="scss">
.itempannel-scrollbar{
  .el-scrollbar__wrap{
    overflow-x: hidden;
  }
}

</style>

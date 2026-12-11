<template>
  <div class="container"
       ref="containerRef"
       @mousemove="reiszeMove"
       @mouseup="resizeUp">
    <div class="space"
         @click.stop="cancelActive">
      <img ref="chart"
           :src="image"
           alt="" />
      <div ref="action"
           class="mask"
           v-if="isEditor">
        <div class="action-wrapper"
             v-show="showAction"
             :style="showActionStyle"></div>
        <div class="actionList">
          <div class="item"
               ref="areaListRef"
               v-for="(item, index) in itemCompList"
               :key="item.id"
               :style="item.style"
               @click.stop="areaActive(item, index, $event)"
               @mousemove="areaItemMouseOver(item, index, $event)"
               @mouseleave="areaItemMouseLeave"
               @mousedown.stop="areaItemMouseDown">
            <div class="item-content"
                 v-html="item.html"></div>
            <div class="active-status"
                 v-if="item.active">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
            </div>
          </div>
        </div>
      </div>
      <div class="mask"
           v-else>
        <div class="action-wrapper"
             v-show="showAction"
             :style="showActionStyle"></div>
        <div class="actionList">
          <div ref="areaListRef"
               v-for="(item, index) in itemCompList"
               :key="item.id"
               :style="item.style"
               @mousemove.stop="areaItemMouseOver(item, index, $event)"
               @mouseleave="areaItemMouseLeave">
            <div class="item-content"
                 v-html="item.html"></div>
          </div>
        </div>
      </div>
      <!-- ContextMenu -->
      <div class="menu-wrapper"
           v-if="showContextMenu"
           :style="ContextPositionStyle"
           @click.stop="menuClick">
        <span style="width: 132px">
          <el-select ref="selectRef"
                     v-model="activeDsdata"
                     placeholder="请选择"
                     size="mini"
                     :popper-append-to-body="false"
                     @change="selectChange"
                     clearable>
            <el-option v-for="item in dsDataOptions"
                       :key="item[datakey]"
                       :label="item[datakey]"
                       :value="item[datakey]">
            </el-option>
          </el-select>
        </span>
        <span @click="deleteItem">
          <i class="iconfont bes-chart-icon-shanchu"></i>
        </span>
      </div>

      <!-- <ContextMenu :visiable="showContextMenu" :pos="ContextMenuPos" /> -->
    </div>
    <div v-if="showTooltip"
         ref="toolTipRef"
         class="tooltip"
         :style="toolTipStyle"
         v-html="toolTipHtml"></div>
  </div>
</template>

<script>
/*eslint-disable */
import { formatBg } from '@/utils/index'
// import { formatDate } from '@/utils/commonDate'
import autoResize from '@/mixin/autoResize'
// import { numberGolbalFormat } from '@/utils/index.js'
// import { Base64 } from 'js-base64'
// import $ from 'jquery'
import { v4 as uuidv4 } from 'uuid'
import bus from '@/utils/bus'
import { deepClone } from '../../../../components/Reportboard/utils'
import { isEqual } from 'lodash'

export default {
  name: 'areaImageChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  mixins: [autoResize],
  data() {
    return {
      ref: 'areaImageElement',
      defaultConfig: {},
      dataParam: {},
      mergedConfig: {},
      clickable: false,
      // ----------------
      areaList: null,
      dsData: [],
      showAction: false,
      showContextMenu: false,
      image: '',
      currentItemId: 0,
      activeDsdata: '',
      dsDataOptions: [],
      resizeStart: false,
      toolTipHtml: '',
      activeItem: null,
      toolTipStyle: {
        left: 0,
        top: 0,
        opacity: 0,
      },
      showActionStyle: {
        left: 0,
        top: 0,
        width: 0,
        height: 0,
        right: '',
        bottom: '',
        transform: '',
      },
      downActivePos: {
        posX: 0,
        posY: 0,
      },
      ContextMenuPos: {
        posX: 0,
        posY: 0,
      },
    }
  },
  components: {},
  computed: {
    isEditor() {
      return this.mode === 'edit'
    },
    ContextPositionStyle() {
      const itemRefList = this.$refs['areaListRef'] || []
      const currentItemIndex = this.areaList.findIndex(
        (item) => item.id && item.id === this.currentItemId
      )
      if (itemRefList.length > 0 && currentItemIndex >= 0) {
        const rect = itemRefList[currentItemIndex].getBoundingClientRect()
        return {
          left: rect.left + 'px',
          top: rect.top - 37 + 'px',
        }
      }
      return {
        display: 'none',
      }
    },
    itemCompList() {
      let lst = deepClone(this.areaList) || []
      let style = {}
      if (this.mergedConfig) {
        if (!this.mergedConfig.enableBlockLine) {
          style = {
            border: 'none',
          }
        } else {
          style = {
            border: '1px dashed #eee',
          }
        }
      }
      for (let i in lst) {
        Object.assign(lst[i].style, style)
      }
      return lst
    },
    datakey() {
      if (this.mergedConfig && this.mergedConfig.dataKey) {
        return this.mergedConfig.dataKey.trim()
      }
      return ''
    },
    showTooltip() {
      if (this.mergedConfig && this.mergedConfig.enableToolTip) {
        return this.mergedConfig.enableToolTip
      }
      return false
    },
  },
  watch: {},
  created() {},
  mounted() {
    const action = this.$refs['action']
    if (action) {
      action.addEventListener('mousedown', this.actionDown)
      action.addEventListener('mouseup', this.actionUp)
    }
    bus.$on('editSave', (data) => {
      this.setSelectorStyle('')
      this.onEditChange()
    })
  },
  methods: {
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.mergedConfig = dataParam.mergedConfig
      this.isDark = dataParam.theme === 'blue'
      if (dataParam.extra && dataParam.extra.content) {
        const content = dataParam.extra.content
        const drawLst = deepClone(content.drawList)

        if (content) {
          // 深度对比两个对象，如果数据有变化，则不再重新加载list
          if (Array.isArray(this.areaList)) {
            if (isEqual(drawLst, this.areaList)) {
              this.areaList = drawLst
            }
          } else {
            this.areaList = deepClone(content.drawList) || []
          }
          // this.areaList = drawLst
        }
      }
      this.dsData = dataParam.dsData || []
      this.dsDataOptions = deepClone(this.dsData)
      this.$forceUpdate()
      this.mergConfig()
    },
    resizeDown(item) {
      this.resizeStart = true
    },
    reiszeMove(e) {
      if (this.resizeStart) {
        // console.log('resize')
        const index = this.currentItemIndex
        const itemRef = this.$refs['areaListRef']
        const action = this.$refs['action']
        const containerWidth = action.offsetWidth
        const containerheight = action.offsetHeight
        if (itemRef && Array.isArray(itemRef) && itemRef.length > 0) {
          const rect = itemRef[index].getBoundingClientRect()
          this.areaList[index].style.width =
            ((e.clientX - rect.left) / containerWidth) * 100 + '%'
          this.areaList[index].style.height =
            ((e.clientY - rect.top) / containerheight) * 100 + '%'
        }
      }
    },
    resizeUp() {
      this.resizeStart = false
    },
    updateContentData() {
      let itemHtml = this.mergedConfig.itemHtml || ''
      const lst = this.areaList || []
      if (itemHtml) {
        let fun = null
        if (itemHtml.indexOf('return ') === -1) {
          itemHtml = 'retrun ' + itemHtml
        }
        try {
          fun = new Function('data', itemHtml)
          for (let i = 0; i < lst.length; i++) {
            lst[i].html = fun(lst[i].dsData)
          }
        } catch (error) {
          // console.log(error)
        }
      } else {
        for (let i = 0; i < lst.length; i++) {
          lst[i].html = ''
        }
      }
    },
    areaItemMouseDown() {},
    selectChange(val) {
      // console.log(id)

      const currentItemIndex = this.areaList.findIndex(
        (item) => item.id && item.id === this.currentItemId
      )
      const dsData = this.dsDataOptions.find(
        (item) => item[this.datakey] && item[this.datakey] === val
      )
      this.areaList[currentItemIndex].dsData = dsData
      this.updateContentData()
    },
    mergConfig() {
      if (this.mergedConfig && JSON.stringify(this.mergedConfig) !== '{}') {
        const sourceImage = this.mergedConfig.sourceImage || {}
        const imgUrl = this.mergedConfig.imgUrl || ''
        if (imgUrl) {
          this.image = formatBg(imgUrl)
        } else {
          this.image = sourceImage.url
        }
        this.updateContentData()
      }
    },
    actionDown(e) {
      this.clearEventBubble(e)
      const action = this.$refs['action']
      // const containerRef = this.$refs['containerRef']

      const left = action.getBoundingClientRect().left
      const top = action.getBoundingClientRect().top
      this.downActivePos.posX = e.clientX - left
      this.downActivePos.posY = e.clientY - top
      action.addEventListener('mousemove', this.actionMove)
      this.showAction = true
    },
    actionUp() {
      const action = this.$refs['action']

      const width = action.offsetWidth
      const height = action.offsetHeight
      const areaItem = {
        id: uuidv4(),
        dsData: [],
        pos: {
          posX: this.downActivePos.posX,
          posY: this.downActivePos.posY,
        },
        active: false,
        style: {
          position: 'absolute',
          left: (parseFloat(this.showActionStyle.left) / width) * 100 + '%',
          top: (parseFloat(this.showActionStyle.top) / height) * 100 + '%',
          width: (parseFloat(this.showActionStyle.width) / width) * 100 + '%',
          height:
            (parseFloat(this.showActionStyle.height) / height) * 100 + '%',
          bottom:
            (parseFloat(this.showActionStyle.bottom) / height) * 100 + '%',
          right: (parseFloat(this.showActionStyle.right) / width) * 100 + '%',
          // backgroundColor: 'pink',
          // border: '',
        },
      }
      const w = this.showActionStyle.width
      const h = this.showActionStyle.height
      if (parseFloat(w) > 10 && parseFloat(h) > 10) {
        if (this.areaList == null) {
          this.areaList = []
        }
        this.areaList.push(areaItem)
        this.updateContentData()
      }
      action.removeEventListener('mousemove', this.actionMove)
      this.downActivePos.posX = 0
      this.downActivePos.posY = 0
      this.showActionStyle.width = 0
      this.showActionStyle.height = 0
      this.showAction = false
    },
    emitExtra() {
      let extra = {
        content: {
          drawList: this.areaList,
        },
      }
      bus.$emit('dataJson', { extra: extra })
    },
    onEditChange() {
      this.emitExtra()
    },
    actionMove(e) {
      this.clearEventBubble(e)
      const action = this.$refs['action']
      const offsetWidth = action.offsetWidth || 0
      const offsetHeight = action.offsetHeight || 0
      if (this.showAction) {
        const actionValue = action
        if (actionValue) {
          const actionRect = actionValue.getBoundingClientRect()
          let width = e.clientX - this.downActivePos.posX - actionRect.left
          let height = e.clientY - this.downActivePos.posY - actionRect.top
          if (width < 0) {
            this.showActionStyle.left = ''
            this.showActionStyle.right =
              offsetWidth - this.downActivePos.posX + 'px'
          } else {
            this.showActionStyle.left = this.downActivePos.posX + 'px'
          }
          if (height < 0) {
            this.showActionStyle.top = ''
            this.showActionStyle.bottom =
              offsetHeight - this.downActivePos.posY + 'px'
          } else {
            this.showActionStyle.top = this.downActivePos.posY + 'px'
          }
          this.showActionStyle.width = Math.abs(width) + 'px'
          this.showActionStyle.height = Math.abs(height) + 'px'
        }
      }
    },
    areaActive(item, index, e) {
      const selectRef = this.$refs['selectRef']
      if (selectRef) {
        selectRef.visible = false
      }

      // console.log('item', item)
      if (item.dsData) {
        this.activeDsdata = item.dsData[this.datakey]
      }

      this.clearEventBubble(e)
      this.showContextMenu = true
      this.currentItemIndex = index
      this.currentItemId = item.id
      const areaListRef = this.$refs['areaListRef']
      const action = this.$refs['action']
      this.setSelectorStyle(item.id)
      if (Array.isArray(areaListRef) && areaListRef.length > 0) {
        const areaLeft = areaListRef[index].getBoundingClientRect().left
        const areaTop = areaListRef[index].getBoundingClientRect().top

        const maskLeft = action.getBoundingClientRect().left
        const maskRight = action.getBoundingClientRect().top

        this.ContextMenuPos.posX = areaLeft - maskLeft
        this.ContextMenuPos.posY = areaTop - maskRight
        this.showContextMenu = true
      }
    },
    cancelActive() {
      this.setSelectorStyle('')
      this.showContextMenu = false
    },
    setSelectorStyle(id) {
      if (this.areaList && this.areaList.length > 0) {
        const lst = this.areaList
        for (let lstElement of lst) {
          lstElement.active = false
        }
        if (!id) return
        const itemIndex = lst.findIndex((item) => item.id === id)
        this.areaList[itemIndex].active = true
      }
    },
    menuClick() {},
    deleteItem() {
      const index = this.areaList.findIndex(
        (item) => item.id && item.id === this.currentItemId
      )
      this.areaList.splice(index, 1)
      this.$nextTick(() => {
        this.showContextMenu = false
      })
    },
    areaItemMouseOver(item, index, e) {
      const areaListRef = this.$refs['areaListRef']
      const action = this.$refs['containerRef']
      const toolTipRef = this.$refs['toolTipRef']

      if (Array.isArray(areaListRef) && areaListRef.length > 0) {
        const rect = areaListRef[index].getBoundingClientRect()
        const actionRect = action.getBoundingClientRect()
        let left = e.clientX - actionRect.left + 10
        let top = e.clientY - actionRect.top + 10
        // console.log(action, areaLeft, areaTop)

        // 临界条件判断
        if (toolTipRef) {
          const toolTipWidth = toolTipRef.getBoundingClientRect().width
          const toolTipHeight = toolTipRef.getBoundingClientRect().height
          if (left + toolTipWidth > actionRect.width) {
            const offsetX = left + toolTipWidth - actionRect.width
            left -= offsetX
          }
          if (top + toolTipHeight > actionRect.height) {
            const offsetY = top + toolTipHeight - actionRect.height
            top -= offsetY
          }
        }

        this.toolTipStyle.left = left + 'px'
        this.toolTipStyle.top = top + 'px'

        // 自定义tooltip
        let toolTipHtml = this.mergedConfig.toolTipHtml || ''

        if (toolTipHtml) {
          let fun = null
          if (toolTipHtml.indexOf('return ') === -1) {
            toolTipHtml = 'return ' + toolTipHtml
          }
          try {
            fun = new Function('data', 'index', toolTipHtml)
            this.toolTipHtml = fun(item, index)
          } catch (error) {
            // console.log(error)
          }
        }

        this.toolTipStyle.opacity = 1
      }
    },
    areaItemMouseLeave() {
      this.toolTipStyle.opacity = 0
      this.toolTipStyle.left = -9999 + 'px'
      this.toolTipStyle.top = -9999 + 'px'
    },
    clearEventBubble(evt) {
      if (evt.stopPropagation) evt.stopPropagation()
      else evt.cancelBubble = true
      if (evt.preventDefault) evt.preventDefault()
      else evt.returnValue = false
    },
    emitClick(item, index, event) {
      let label = item.t_t
      let value = item.event
      let data = {
        label: label,
        value: value,
        row: item,
      }
      try {
        if (!event) {
          event = window.event
        }
      } catch (e) {}
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
      }

      this.rightMenu(label, value, pos, data)
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize() {},
    resizeWin() {},
  },
  beforeDestroy() {
    const action = this.$refs['action']
    if (action) {
      action.removeEventListener('mousedown', this.actionDown)
      action.removeEventListener('mouseup', this.actionUp)
    }
  },
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  height: 100%;
  position: relative;
}

.tooltip {
  position: absolute;
  // width: 100px;
  // height: 100px;
  // background-color: aqua;
  transition: opacity 0.3s;
}

.space {
  width: 100%;
  height: 100%;
  position: relative;

  .mask {
    width: 100%;
    height: 100%;
    // position: absolute;
    // left: 0;
    // top: 0;
    // z-index: 999;
  }
  .actionList {
    .item-content {
      width: 100%;
      height: 100%;
    }

    .active-status {
      width: 100%;
      height: 100%;
      position: absolute;
      left: 0;
      top: 0;
      border: 1px dashed skyblue;
      > li {
        position: absolute;
        list-style: none;
        width: 5px;
        height: 5px;
        background-color: rgba($color: skyblue, $alpha: 0.6);

        &:nth-child(1) {
          left: 0;
          top: 0;
          transform: translate(-100%, -100%);
        }
        &:nth-child(2) {
          left: 50%;
          top: 0;
          transform: translate(-50%, -100%);
        }
        &:nth-child(3) {
          right: 0;
          top: 0;
          transform: translate(100%, -100%);
        }
        &:nth-child(4) {
          left: 0;
          top: 50%;
          transform: translate(-100%, -50%);
        }
        &:nth-child(5) {
          left: 0;
          bottom: 0;
          transform: translate(-100%, 100%);
        }
        &:nth-child(6) {
          left: 50%;
          bottom: 0;
          transform: translate(-50%, 100%);
        }
        &:nth-child(7) {
          right: 0;
          top: 50%;
          transform: translate(100%, -50%);
        }
        &:nth-child(8) {
          right: 0;
          bottom: 0;
          transform: translate(100%, 100%);
        }
      }
    }
  }

  .action-wrapper {
    //background-color: skyblue;
    position: absolute;
    border: 1px solid skyblue;
    border-style: dotted;
  }
  img {
    width: 100%;
    height: 100%;
    position: absolute;
    left: 0;
    top: 0;
    z-index: -1;
  }
}

.menu-wrapper {
  position: fixed;
  width: 170px;
  height: 33px;
  border-radius: 5px;
  border: 1px solid rgb(201, 201, 201);
  transition: 0.3s;
  background-color: #fff;
  display: flex;

  span {
    width: 33px;
    line-height: 32px;
    text-align: center;
    i {
      font-size: 20px;
      color: rgb(121, 121, 121);
      cursor: pointer;
    }
  }
}
</style>

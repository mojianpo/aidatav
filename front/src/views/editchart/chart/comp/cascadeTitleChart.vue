<template>
  <div class="titlechart"
       :ref="ref"
       :key="functionJsisnull">
    <!-- :style="style()" -->
    <!-- @click.stop="interaction(title,$event)" -->
    <el-select v-model="selectOrg"
               ref="cascadeSelectRef"
               width="160"
               :clearable="false"
               class="leftClass"
               popper-class="cascadeFirstPopperClass"
               :popper-append-to-body="true">
      <el-option hidden
                 :value="selectOrg"
                 :label="orgLabel" />
      <el-tree ref="treeRef"
               class="cascadeTreeClass"
               :data="titleDatas"
               :props="{ children: 'children', hasChildren: 'hasChildren'}"
               @node-click="nodeclick">
        <span class="treeSpanClass"
              slot-scope="{ node, data }">
          <span>{{ data.name }}</span>
        </span>
      </el-tree>
    </el-select>
    <el-select v-model="selectArea"
               ref="areaRef"
               width="140"
               class="rightClass"
               :popper-append-to-body="true"
               popper-class="cascadeSecondPopperClass"
               @change="selectAreaChanged">
      <el-option v-for="(option, index) in areaDatas"
                 :key="new Date().getTime() + index"
                 :label="option.name"
                 :value="option.value" />
    </el-select>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'
import autoResize from '@/mixin/autoResize'
import { setTimeout } from 'timers'

export default {
  name: 'cascdeTitleChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      functionJsisnull: '21',
      ref: 'cascdeTitleElement',
      title: '',
      dataParam: {},
      srcdata: [],
      titlePopoverAble: false,
      selectOrg: '',
      orgLabel: '',
      selectArea: '1',
      titleDatas: [],
      areaDatas: [{
        value: '1',
        name: '辖区总览'
      }, {
        value: '2',
        name: '本部总览'
      }],
      themeId: 'white'
    }
  },
  beforeDestroy () {
    if (this.$timer) {
      window.clearInterval(this.$timer)
      this.$timer = null
    }
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
    bus.$off('changeCascadeTitle')
    bus.$off('getVGFSDataAndPostMessage')
  },
  watch: {},
  created () { },
  mounted () {
    bus.$on('changeCascadeTitle', (data) => {
      this.orgLabel = data.name
      this.selectArea = data.area + ''
      this.addVGFSData('org', 'org', data.org)
      this.addVGFSData('area', 'area', data.area - 0)
      this.busBroadcast()
    })
    bus.$on('getVGFSDataAndPostMessage', (data) => {
      let dataVar = data
      dataVar.org = this.getVGFSData('org', 'org')
      dataVar.area = this.getVGFSData('area', 'area')
      dataVar.name = this.orgLabel
      window.parent.postMessage(dataVar, '*')
    })
  },
  methods: {
    nodeclick (data) {
      this.orgLabel = data.name
      this.addVGFSData('org', 'org', data.code)
      this.busBroadcast()
      this.$refs.cascadeSelectRef.blur()
    },
    selectAreaChanged (val) {
      if (this.titleDatas && this.titleDatas.length) {
        this.addVGFSData('area', 'area', val - 0)
        this.busBroadcast()
      }
    },
    setTitleParam () {
      if (this.dataParam && this.dataParam.srcdata.length) {
        this.titleDatas = this.dataParam.srcdata.map(e => {
          e.lable = e.name
          return e
        })
        this.selectOrg = this.dataParam.srcdata[0].code
        this.orgLabel = this.dataParam.srcdata[0].name
        this.addVGFSData('org', 'org', this.dataParam.srcdata[0].code)
        this.addVGFSData('area', 'area', 1)
        setTimeout(() => {
          this.busBroadcast()
        }, 500)
      }
      // let ps = this.buildUrlParams()
      // if (ps && ps.length > 0) {
      //   let psItems = ps[0].items || []
      //   if (psItems.length > 0) {
      //     for (let psItem of psItems) {
      //       let name = psItem.name
      //       let value = psItem.value
      //       if (param[name] === undefined || param[name] === null) {
      //         param[name] = value
      //       }
      //     }
      //   }
      // }
    },
    // interaction (title, event) {
    //   let label = ''
    //   let value = title
    //   let pos = { x: 0, y: 0 }
    //   if (event) {
    //     pos = {
    //       x:
    //         event.clientX -
    //         this.$refs[this.ref].getBoundingClientRect().left +
    //         10,
    //       y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
    //     }
    //   }
    //   this.rightMenu(label, value, pos, { value: value })
    // },
    // rightMenu (label, value, pos, data) {
    //   this.$emit('rightmenuevent', { label, value, pos, data })
    // },
    loadChart (dataParam) {
      this.dataParam = dataParam || {}
      this.themeId = this.dataParam.themeId || 'white'
      this.setTitleParam()
      if (this.dataParam && this.dataParam.dataJson) {
        if (this.dataParam.init) {
          this.dataParam.init(
            this.$refs.titleElement,
            this.mode,
            dataParam.themeId,
            this
          )
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.el-select .el-input.is-focus .el-input__inner {
  border: none !important;
}
.titlechart {
  width: 100%;
  display: flex;
  align-items: center;
  z-index: 1;
  overflow: hidden;
}
.el-select {
  border: none;
  border-bottom: 1px solid rgba(0, 224, 228, 1);
}
.el-select:hover {
  border: none;
  border-bottom: 1px solid rgba(0, 224, 228, 1);
}
.leftClass {
  width: 20%;
  left: 33%;
}
.rightClass {
  width: 13%;
  left: 34%;
}
.treeSpanClass {
  span {
    font-size: 14px;
    color: #fff;
    font-weight: 400;
  }
}
::v-deep .el-tree-node__content {
  background: #081641 !important;
}
::v-deep .el-tree-node__content:hover {
  background: #081641 !important;
}
::v-deep .el-scrollbar {
  background-color: #081641 !important;
}
::v-deep .el-select-dropdown__wrap {
  margin-bottom: -10px;
}
::v-deep .el-popper {
  background: #081641 !important;
  border: 1px solid rgba(0, 225, 228, 0.2);
}
.cascadeFirstPopperClass {
  .el-select-dropdown__list {
    background: #081641 !important;
  }
  .el-select-dropdown__item {
    background: #081641 !important;
    color: #ffffff !important;
  }
  .el-select-dropdown__item:hover {
    background-color: #081641 !important;
  }
  .el-tree {
    background: #081641;
    color: #ffffff;
  }
  .el-tree__empty-text {
    color: #ffffff;
  }
}
</style>
<style scoped>
.el-tree-node {
  background-color: #081641;
  color: #fff;
}
.leftClass >>> .el-input__inner {
  background-color: rgba(0, 0, 0, 0) !important;
  color: #fff !important;
  border-radius: 0px !important;
  border: none !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
  font-size: 24px;
}
.rightClass >>> .el-input__inner {
  background-color: rgba(0, 0, 0, 0) !important;
  color: #fff !important;
  border-radius: 0px !important;
  border: none !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
  font-size: 24px;
}
</style>
<style lang="scss">
.cascadeFirstPopperClass {
  .popper__arrow {
    display: none !important;
  }
}
.cascadeSecondPopperClass {
  .el-select-dropdown__item {
    font-size: 14px;
    color: #ffffff;
    font-weight: 400;
  }
  .el-select-dropdown__item.hover {
    background: #081641 !important;
    color: #fff;
  }
  .el-select-dropdown__item.selected {
    color: #fff;
  }
  .popper__arrow {
    display: none !important;
  }
}
</style>
<style>
.cascadeFirstPopperClass {
  background: #081641 !important;
  border: 1px solid rgba(0, 225, 228, 0.2);
}
.cascadeSecondPopperClass {
  background: #081641 !important;
  border: 1px solid rgba(0, 225, 228, 0.2);
}
.el-scrollbar__wrap {
  margin-bottom: -10px !important;
}
</style>

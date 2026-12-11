<template>
  <div class="drilldown"
       v-if="enable"
       :style="style"
       ref="drilldown">
    <i class="iconfont bes-x close"
       @click="closerightmenu"></i>
    <el-menu mode="vertical"
             :collapse="true"
             :default-active="act"
             background-color="#fff">
      <el-submenu index="0"
                  v-if="drillable">
        <template slot="title"
                  style="white-space: nowrap;">
          <i class="iconfont bes-xiazuan"></i>
          <span :title="rightlv.label + ':' + rightlv.value">{{ $t("common.drilldown") }}&nbsp;&nbsp;{{ rightlv.label + ":" + rightlv.value }}</span>
        </template>
        <el-menu-item class="rightmenulst"
                      v-for="(item, inx) in drillLst"
                      :key="item.fieldName"
                      :index="0 + '-' + inx"
                      @click="drillrightmenu(item)">{{ item.fieldName }}</el-menu-item>
      </el-submenu>
      <el-submenu index="1"
                  v-if="jumpable">
        <template slot="title"
                  style="white-space: nowrap;">
          <i class="iconfont bes-tiaozhuan"></i>
          <span :title="rightlv.label + ':' + rightlv.value">{{ rightlv.label + ":" + rightlv.value }}</span>
        </template>
        <el-menu-item class="rightmenulst"
                      v-for="(item, inx) in jumpLst"
                      :key="item.name"
                      :index="1 + '-' + inx"
                      @click="jumprightmenu(item)">{{ item.name }}</el-menu-item>
      </el-submenu>
      <el-submenu index="2"
                  v-if="linkageable">
        <template slot="title"
                  style="white-space: nowrap;">
          <i class="iconfont bes-liandong"></i>
          <span :title="rightlv.label + ':' + rightlv.value">{{ rightlv.label + ":" + rightlv.value }}</span>
        </template>
        <el-menu-item class="rightmenulst"
                      @click="linkrightmenu">{{ $t('charts.attrs.linkage') }}</el-menu-item>
      </el-submenu>
    </el-menu>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'

export default {
  name: 'drilldown',
  props: {
    drillLst: {
      type: Array,
      default: function () {
        return []
      }
    },
    jumpLst: {
      type: Array,
      default: function () {
        return []
      }
    },
    pos: {
      type: Object,
      default: function () {
        return { x: 0, y: 0 }
      }
    },
    rightlv: {
      type: Object,
      default: function () {
        return {}
      }
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  data () {
    return {
      act: '0'
    }
  },
  computed: {
    enable: function () {
      let enable = this.drillable || this.jumpable || this.linkageable
      return enable
    },
    drillable: function () {
      let drillable = false
      if (this.dataJson.attrs) {
        this.dataJson.attrs.forEach(e => {
          if (e.key === 'drillable') {
            drillable = e.value
          }
        })
      }
      drillable = drillable && this.drillLst && this.drillLst.length > 0
      return drillable
    },
    jumpable: function () {
      let jumpable = false
      if (this.dataJson.attrs) {
        this.dataJson.attrs.forEach(e => {
          if (e.key === 'jumpable') {
            jumpable = e.value
          }
        })
      }
      jumpable = jumpable && this.jumpLst && this.jumpLst.length > 0
      return jumpable
    },
    linkageable: function () {
      let linkageable = false
      if (this.dataJson.attrs) {
        this.dataJson.attrs.forEach(e => {
          if (e.key === 'linkageable') {
            linkageable = e.value
          }
        })
      }
      return linkageable
    },
    style: function () {
      let style = {}
      style.left = this.pos.x + 'px'
      style.top = this.pos.y + 'px'
      return style
    }
  },
  mounted () {
    // 3D图BUG修补
    if (this.$refs.drilldown && document.querySelector('.three-chart .tooltip')) {
      this.$refs.drilldown.addEventListener('mouseover', (e) => {
        document.querySelector('.three-chart .tooltip').style.opacity = 0
      })
      this.$refs.drilldown.addEventListener('mousemove', (e) => {
        document.querySelector('.three-chart .tooltip').style.opacity = 0
      })
    }
  },
  methods: {
    linkrightmenu () {
      let item = null
      if (this.dataJson.ds.d && this.dataJson.ds.d.length > 0) {
        item = this.dataJson.ds.d[0]
      }
      if (!item) {
        item = {}
      }
      let value = []
      if (this.dataJson.attrs) {
        this.dataJson.attrs.forEach(e => {
          if (e.key === 'linkageConfigs') {
            value = e.value || []
          }
        })
      }
      if (value.length > 0) {
        let newdata = { fieldValue: Array.isArray(this.rightlv.value) ? this.rightlv.value[0] : this.rightlv.value, type: item.type, format: item.format, id: this.dataJson.id, items: value, param: this.rightlv.data }
        newdata.dashboardId = this.dataJson.dashboardId
        bus.$emit('linkagefilter', newdata)
      }
      this.closerightmenu()
    },
    drillrightmenu (item) {
      if (item.type === 'date') {
        item.format = 'YMDHMS0'
      }
      this.$emit('drillrightmenu', item)
    },
    jumprightmenu (item) {
      this.$emit('jumprightmenu', item)
    },
    closerightmenu () {
      this.$emit('closerightmenu')
    }
  }
}
</script>

<style lang="scss" scoped>
.drilldown {
  padding: 0px 10px;
  position: fixed;
  z-index: 2001;
}
.iconfont {
  font-size: 30px;
  cursor: pointer;
}
.close {
  font-size: 16px;
  position: absolute;
  top: 0;
  left: 10px;
  z-index: 1;
  color: #666;
}

</style>

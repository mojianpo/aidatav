<template>
  <div class="itemmenu">
    <el-popover placement="bottom"
                width="80"
                @show="showdragtool"
                @hide="hidedragtool"
                trigger="hover">
      <div class="buttongroup">
        <div v-if="conflictFormatEnable(item)">
          <el-button type="text"
                     @click="conflictChart(index, item)">{{ $t("dashboardPlate.conflict") }}</el-button>
        </div>
        <div>
          <el-button type="text"
                     @click="copyChart">{{ $t("dashboardPlate.copy") }}</el-button>
        </div>
        <div>
          <el-button type="text"
                     @click="copyToChart">{{ $t("common.copyto") }}</el-button>
        </div>
        <div v-if="itemCanShare">
          <el-button type="text"
                     @click="shareChart">{{ $t("dashboardPlate.shareurl") }}</el-button>
        </div>

        <div>
          <el-button type="text"
                     @click="expImage">{{ $t("dashboardPlate.expimage") }}</el-button>
        </div>

        <div>
          <el-button type="text"
                     @click="animateChart">{{ $t("dashboardPlate.animate") }}</el-button>
        </div>

      </div>
      <span slot="reference">
        <el-tooltip placement="top">
          <div slot="content">{{$t('common.more')}}</div>
          <el-button type="text"
                     class="el-icon-more"
                     style="color: #979797;transform: rotate(90deg);font-size: 14px;"></el-button>
        </el-tooltip>
      </span>

    </el-popover>
  </div>
</template>

<script>
import chartSrv from '@/components/ChartList/charts.js'

export default {
  name: 'ItemMenu',
  props: {
    index: Number,
    item: Object
  },
  data () {
    return {}
  },
  watch: {},
  computed: {
    conflictFormatEnable () {
      return function (item) {
        return chartSrv.conflictFormatEnable(item.content.type)
      }
    },
    showViewTableAble () {
      let dataJson = this.item.content
      if (typeof dataJson === 'string') {
        dataJson = JSON.parse(dataJson)
      }
      if (dataJson && dataJson.ds.dataid && dataJson.ds.dataid !== '') {
        return true
      }
      return false
    },
    itemCanShare () {
      if (this.item) {
        let json = this.item.content
        if (typeof json === 'string') {
          json = JSON.parse(json)
        }
        let type = json.type || ''
        return !chartSrv.hideToolEnable(type)
      }
      return true
    }
  },
  mounted () {},
  methods: {
    showdragtool () {
      this.$emit('showdragtool', { item: this.item, index: this.index })
    },
    hidedragtool () {
      this.$emit('hidedragtool', { item: this.item, index: this.index })
    },
    copyChart () {
      this.$emit('copyChart', this.index)
    },
    copyToChart () {
      this.$emit('copyToChart', { item: this.item, index: this.index })
    },
    deleteChart () {
      this.$emit('deleteChart', this.index)
    },
    viewChart () {
      this.$emit('viewChart', this.index)
    },
    shareChart () {
      this.$emit('shareChart', this.index)
    },
    expImage () {
      this.$emit('expImage', this.index)
    },
    animateChart () {
      this.$emit('animateChart', this.index)
    },
    conflictChart () {
      this.$emit('conflictChart', this.index)
    }
  },
  components: {}
}
</script>

<style lang="scss" scoped>
.itemmenu {
  display: inline-block;
  z-index: 100;
}
.el-popover {
  .el-button--text {
    color: #666;
    background-color: transparent;
    border-color: transparent;
    &:hover {
      color: #4b6eef;
      background-color: transparent;
      border-color: transparent;
    }
  }
}
</style>

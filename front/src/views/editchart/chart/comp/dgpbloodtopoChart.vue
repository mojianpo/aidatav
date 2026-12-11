<template>
  <div class="bloodtopo-chart"
       :ref="ref">
    <topo-editor v-if="dataParam && dataParam.json"
                 ref="topoEditor"
                 :data="topoData"
                 :hiddenDetail="true"
                 :tableId="tableId"
                 :datamapOrgId="datamap_orgId"
                 :datamapXsid="datamap_xsid"
                 :datamapAuth="datamap_auth"
                 :height="500"
                 :dataParam="dataParam"
                 :dataSourceType="dataSourceType"
                 @rightmenuevent="rightMenu" />
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import TopoEditor from '@/components/bloodtopo/index'

export default {
  name: 'dgpbloodtopo',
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
      ref: 'bloodtopo',
      defaultConfig: {
        topoDataId: '',
      },
      options: [],
      mergedConfig: null,
      itemWidth: 100,
      rowheight: 300,
      dataParam: {},
      curPos: 0,
      tableId: '10b237cec4edce9d619fbfc32bd03251',
      datamap_orgId: '',
      datamap_xsid: '',
      datamap_auth: '',
      dataSourceType: '',
      height: 0,
      topoData: {},
    }
  },
  computed: {},
  watch: {},
  components: {
    TopoEditor,
  },
  created() {
    if (this.urlParam('tableId')) {
      this.tableId = this.urlParam('tableId')
    }
    if (this.getVGFSData('tableId', 'tableId')) {
      this.tableId = this.getVGFSData('tableId', 'tableId')
    }
    if (this.urlParam('datamap_orgId')) {
      this.datamap_orgId = this.urlParam('datamap_orgId')
    }
    if (this.urlParam('datamap_xsid')) {
      this.datamap_xsid = this.urlParam('datamap_xsid')
    }
    if (this.urlParam('datamap_auth')) {
      this.datamap_auth = this.urlParam('datamap_auth')
    }
    if (this.urlParam('dataSourceType')) {
      this.dataSourceType = this.urlParam('dataSourceType')
    }
  },
  mounted() {
  },
  methods: {
    getCustomCavansSize() {
      // console.log('执行了getCustomCavansSize')
      const wrapper = this.$refs[this.ref]
      return {
        width: wrapper.offsetWidth,
        height: wrapper.offsetHeight,
      }
    },
    interaction(item) {
      let data = item.d || {}
      let label = item.label
      let value = item.value
      let pos = item.pos || {}
      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu(item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu({ label, value, pos, data }) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    calcWidths() {},
    loadChart(dataParam) {
      this.dataParam = dataParam
      const data =
        this.dataParam.srcdata && this.dataParam.srcdata.length > 0
          ? this.dataParam.srcdata[0]
          : ''
      this.calcData()
      if (data) {
        this.$nextTick(() => {
          // const g6TopoData = formatTopoDataToG6ForContainer(data)
          this.topoData = data
          setTimeout(() => {
            // this.$refs.topoEditor.getData() // 刷新拓扑图
          }, 1000)
        })
      }
    },
    onResize() {
      const { mergedConfig } = this
      if (!mergedConfig) return
      this.loadChart(this.dataParam)
    },
    calcData() {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig() {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      // let themeId = dataParam.themeId || 'white'
      // setTimeout(() => {
      //   this.$nextTick(() => {
      //     let ec = this.$refs['topo']
      //     if (ec) {
      //       if (!(ec instanceof Array)) {
      //         ec = [ec]
      //       }
      //       for (let i = 0; i < ec.length; i++) {
      //         if (ec[i] && ec[i].loadChart) {
      //           let datavo = this.options[i].dataVo
      //           datavo.layoutMode = this.mergedConfig.layoutMode
      //           ec[i].loadChart({
      //             option: datavo,
      //             name: this.options[i].name,
      //             themeId: themeId,
      //             mode: this.mode,
      //             config: this.mergedConfig
      //           })
      //         }
      //       }
      //     }
      //   })
      // }, 10)
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
  },
  beforeDestroy() {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
}
</script>

<style lang="scss" scoped>
.bloodtopo-chart {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: hidden;
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 1;
  .topoitem {
    align-self: stretch;
  }
  .editorMainClass {
    display: flex;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
    padding: 0;
  }
}
.topoEditorMain {
  display: flex;
  flex-direction: column;
  height: calc(100% - 102px);
  padding: 0px !important;
  // border-radius: 4px;
  .topoEditorDiv {
    height: 100%;
    position: relative;
    .legendTopDiv {
      position: absolute;
      z-index: 99;
      width: 100%;
      text-align: center;
    }
    .legendBottomDiv {
      position: absolute;
      z-index: 99;
      bottom: 0;
    }
  }
}
</style>
<style lang="scss" scoped>
.tuli {
  z-index: 10000;
  position: absolute;
  top: 8px;
  left: 8px;
  text-align: left;
  width: 100%;
  span {
    vertical-align: top;
    line-height: 26px;
    padding-left: 8px;
    font-size: 12px;
  }
  img {
    width: 24px;
    height: 24px;
  }
}
</style>

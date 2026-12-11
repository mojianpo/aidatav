<template>
  <div class="panjiSelect-chart" :style="chartstyle" :ref="ref">
    <div style="position: relative;height: 100%;width: 100%;display: flex;justify-content: center;align-items: center;">
      <div class="searchform" :style="searchformStyle">
        <el-form inline style="padding-left: 20px;" :model="formdata">
          <el-form-item style="width: 160px;margin-right: 16px;"
            v-show="dataParam && dataParam.srcdata && dataParam.srcdata.length > 0 && dataParam.srcdata[0].isContainerAdmin">
            <el-select
              v-model="tenant"
              placeholder="选择租户"
              :allow-create="false"
              :filterable="false"
              clearable
              size="mini"
              @change="tenantChanged"
              value-key="value" 
              label-key="name"
              :datas="tenantarr" 
            />
          </el-form-item>
          <el-form-item style="width: 160px;margin-right: 16px;">
            <el-select
              v-model="clusterId"
              placeholder="选择集群"
              :allow-create="false"
              :filterable="false"
              clearable
              size="mini"
              @change="clusterChanged"
              value-key="value" 
              label-key="name"
              :datas="clusterarr" 
            />
          </el-form-item>
          <el-form-item style="width: 160px;margin-right: 16px;">
            <el-select
              v-model="namespaceId"
              placeholder="选择Namespace"
              :allow-create="false"
              :filterable="false"
              clearable
              size="mini"
              @change="namespaceChanged"
              value-key="value" 
              label-key="name"
              :datas="namespacearr" 
            />
          </el-form-item>
          <el-form-item :style="timeStyle">
            <el-date-picker :unlink-panels="unlinkpanels" key="datetimenumrange" size="mini" @change="timechange"
              v-model="startendTime" popper-class="panji_datepicker" value-format="timestamp"
              :start-placeholder="$t('common.selectDateTimeStart')" :end-placeholder="$t('common.selectDateTimeEnd')"
              :picker-options="pickerOptions" type="datetimerange"></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="mini" class="panjichaxun" @click="searchdata(true)">查询</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="panjiSelect-shadow"></div>
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import treeSelect from '@riophae/vue-treeselect'
import '@/styles/vue-treeselect.css'
import $ from 'jquery'

export default {
  name: 'panjiSelectChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data() {
    return {
      pickerOptions: {
        shortcuts: [
          {
            text: '最近十分钟',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(end.getTime() - 10*60 * 1000)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近三十分钟',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(end.getTime() - 30*60 * 1000)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近一小时',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(end.getTime() - 3600 * 1000)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '今天',
            onClick(picker) {
              const end = new Date()
              const start = new Date(new Date().toDateString())
              // end.setTime(start.getTime() + 3600 * 1000 * 24)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '昨天',
            onClick(picker) {
              const end = new Date(new Date().toDateString())
              const start = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date(new Date().toDateString())
              const start = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date(new Date().toDateString())
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date(new Date().toDateString())
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      },
      showTenant: true,
      tenant: '',
      startendTime: [
        Date.parse(new Date()) - 1 * 60 * 60 * 1000,
        Date.parse(new Date())
      ],
      bizSystemId: null,
      applicationId: '',
      assemblydataId: '',
      clusterId: '',
      namespaceId: '',
      bizSystem: { id: '', name: '' },
      tenantarr: [],
      bizSystemIdarr: [],
      applicationarr: [],
      clusterarr: [],
      namespacearr: [],
      assemblyarr: [],
      title: '总览',
      showTitle: true,
      titlewidth: '100%',
      hidebutton: true,
      searchformwidth: '100%',
      ref: 'cloudformElement',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: null
    }
  },
  computed: {
    bgstyle() {
      let style = {}
      style['position'] = 'relative'
      style['width'] = '100%'
      style['height'] = '33%'
      if (this.mergedConfig) {
        style['border'] = '1px solid transparent'
        let bg = formatBg(this.mergedConfig.bgimage)
        if (bg.indexOf('http:') === 0) {
          bg = urlImageToBase64(bg)
        }
        style['border-image'] = 'url(' + bg + ') 1 fill'
      }
      return style
    },
    timeStyle() {
      let style = {}
      if (
        this.mergedConfig &&
        this.mergedConfig.assemblydataid &&
        this.mergedConfig.assemblydataid.length > 0
      ) {
        style['width'] = '40%'
      } else {
        style['width'] = '320px'
      }
      style['margin-right'] = '16px'
      return style
    },
    chartstyle() {
      let style = {}
      style['position'] = 'relative'
      style['width'] = '100%'
      style['height'] = '100%'
      return style
    },
    searchformStyle() {
      let style = {}
      style['width'] = this.searchformwidth
      style['opacity'] = this.searchformwidth === 0 ? 0 : 1
      style['height'] = '50px'
      style['display'] = 'flex'
      style['justify-content'] = 'space-between'
      style['align-items'] = 'center'
      style['position'] = 'relative'
      return style
    }
  },
  beforeDestroy() {
    this.dataParam = {}
  },
  watch: {},
  components: { treeSelect },
  created() { },
  mounted() { },
  methods: {
    openmenu() {
      setTimeout(() => {
        $('.vue-treeselect__label').attr('title', function (e) {
          return $(this)[0].textContent
        })
      }, 1000)
    },
    normalizer(node) {
      let tem = node.children
      if (!tem || tem.length === 0) {
        return {
          id: node.tagk,
          label: node.tagv,
          children: undefined
        }
      } else {
        return {
          id: node.tagk,
          label: node.tagv,
          children: tem
        }
      }
    },
    timechange(val) {
      // if (val.length === 2) {
      //   if (val[1] - val[0] < 3600000) {
      //     this.$message({
      //       type: 'error',
      //       duration: 2 * 1000,
      //       message: '时间范围不可小于一小时！'
      //     })
      //     this.startendTime = [
      //       Date.parse(new Date()) - 1 * 60 * 60 * 1000,
      //       Date.parse(new Date())
      //     ]
      //   }
      // }
    },
    tenantChanged() {
      let items = [
        { name: 'tenant', value: this.tenant || '' }
      ]
      if (this.mergedConfig && this.mergedConfig.clusterid) {
        this.clusterarr = []
        this.clusterId = ''
        this.namespacearr = []
        this.namespaceId = ''
        if (!this.tenant) {
          this.clusterarr = []
          this.clusterId = ''
          this.namespacearr = []
          this.namespaceId = ''
        } else {
          let option = {
            dataid: this.mergedConfig.clusterid || '',
            params: [{ varname: '_', items: items }]
          }
          this.dataFilter(option).then((res, rej) => {
            this.clusterarr = res.data.items || []
          })
        }
      }
    },
    clusterChanged() {
      if (this.mergedConfig && this.mergedConfig.namespaceid) {
        let items = [{ name: 'clusterId', value: this.clusterId || '' }, { name: 'tenant', value: this.tenant || '' }]
        let option = {
          dataid: this.mergedConfig.namespaceid || '',
          params: [{ varname: '_', items: items }]
        }
        this.namespacearr = []
        this.namespaceId = ''
        if (!this.clusterId) {
          this.namespacearr = []
          this.namespaceId = ''
        } else {
          this.dataFilter(option).then((res, rej) => {
            this.namespacearr = res.data.items || []
          })
        }
      }
    },
    namespaceChanged() {
    },
    searchdata() {
      this.addVGFSData('tenant', 'tenant', this.tenant)
      if (
        this.mergedConfig.namespaceid &&
        this.mergedConfig.namespaceid.length > 0
      ) {
        if (!this.namespaceId) {
          // let namespaceId = ''
          // let _namespaceId = ''
          // this.namespacearr.forEach((item, index) => {
          //   if (index < (this.namespacearr.length - 1)) {
          //     namespaceId += `${item.value}|`
          //     _namespaceId += `${item.name}|`
          //   } else {
          //     namespaceId += `${item.value}`
          //     _namespaceId += `${item.name}`
          //   }
          // })
          // this.addVGFSData('namespaceId', 'namespaceId', `(${namespaceId})`)
          // this.addVGFSData('_namespaceId', '_namespaceId', `(${_namespaceId})`)
          this.addVGFSData('namespaceId', 'namespaceId', '')
          this.addVGFSData('_namespaceId', '_namespaceId', '')
          this.addVGFSData('_namespace_Id', '_namespace_Id', '')
        } else {
          this.addVGFSData('namespaceId', 'namespaceId', this.namespaceId)
          let namespaceItem = this.namespacearr.find(item => {
            return item.value === this.namespaceId
          })
          this.addVGFSData('_namespaceId', '_namespaceId', (namespaceItem ? namespaceItem.name : ''))
          this.addVGFSData('_namespace_Id', '_namespace_Id', (namespaceItem ? namespaceItem.id : ''))
        }
      }
      if (
        this.mergedConfig.clusterid &&
        this.mergedConfig.clusterid.length > 0
      ) {
        if (!this.clusterId) {
          // let clusterId = ''
          // let _clusterId = ''
          // this.clusterarr.forEach((item, index) => {
          //   if (index < (this.clusterarr.length - 1)) {
          //     clusterId += `${item.value}|`
          //     _clusterId += `${item.name}|`
          //   } else {
          //     clusterId += `${item.value}`
          //     _clusterId += `${item.name}`
          //   }
          // })
          // this.addVGFSData('clusterId', 'clusterId', `(${clusterId})`)
          // this.addVGFSData('_clusterId', '_clusterId', `(${_clusterId})`)\
          this.addVGFSData('clusterId', 'clusterId', '')
          this.addVGFSData('_clusterId', '_clusterId', '')
          this.addVGFSData('_cluster_Id', '_cluster_Id', '')
        } else {
          this.addVGFSData('clusterId', 'clusterId', this.clusterId)
          let clusterItem = this.clusterarr.find(item => {
            return item.value === this.clusterId
          })
          this.addVGFSData('_clusterId', '_clusterId', (clusterItem ? clusterItem.name : ''))
          this.addVGFSData('_cluster_Id', '_cluster_Id', (clusterItem ? clusterItem.id : ''))
        }
      }
      if (this.startendTime && this.startendTime.length > 1) {
        this.addVGFSData('startTime', 'startTime', this.startendTime[0])
        this.addVGFSData('endTime', 'endTime', this.startendTime[1])
      } else {
        this.addVGFSData(
          'startTime',
          'startTime',
          new Date().getTime() - 3600 * 24 * 1000
        )
        this.addVGFSData('endTime', 'endTime', new Date().getTime())
      }
      let data = {
        forcerefresh: true,
        ignoreself: true
      }
      this.busBroadcast(data)
    },
    hideSearch() {
      this.hidebutton = true
      this.showTitle = true
      this.searchformwidth = 0
    },
    showSearch() {
      this.hidebutton = false
      this.showTitle = false
      this.searchformwidth = '100%'
    },
    interaction(item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {}
      this.rightMenu(label, value, pos, item)
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },

    onResize() {
      this.resetImage = false
      this.loadChart(this.dataParam)
    },
    calcData() {
      this.initMergeConfig()
    },
    initMergeConfig() {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
    },
    disposeDom() { },
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.tenant = this.getVGFSData('tenant', 'tenant') || ''
      // this.clusterId = this.getVGFSData('clusterId', 'clusterId') || null
      // this.namespaceId = this.getVGFSData('namespaceId', 'namespaceId') || ''

      let st = this.getVGFSData('startTime', 'startTime') || 0
      if (st) {
        this.startendTime[0] = st
      } else {
        this.addVGFSData(
          'startTime',
          'startTime',
          new Date().getTime() - 3600 * 24 * 1000
        )
      }
      let et = this.getVGFSData('endTime', 'endTime') || 0
      if (et) {
        this.startendTime[1] = et
      } else {
        this.addVGFSData('endTime', 'endTime', new Date().getTime())
      }
      this.calcData()
      if (
        this.dataParam &&
        this.dataParam.srcdata &&
        this.dataParam.srcdata.length > 0
      ) {
        this.tenantarr = this.dataParam.srcdata[0].tenantList || []
        if (!this.dataParam.srcdata[0].isContainerAdmin) {
          this.tenant = this.tenantarr[0].value || ''
          this.addVGFSData('tenant', 'tenant', this.tenant)
          this.tenantChanged()
        }
      }
      if (!st && !et) {
        this.addVGFSData('startTime', 'startTime', this.startendTime[0])
        this.addVGFSData('endTime', 'endTime', this.startendTime[1])
      }
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.panjiSelect-shadow {
  position: absolute;
  bottom: 8px;
  left: 0;
  height: 100%;
  width: 100%;
  box-shadow: 0px 0px 8px 0px #24515d19;
  z-index: -999;
  border-bottom: 1px solid #EAEEEF;
}

.panjiSelect-chart {}

.searchform {
  width: 0;
  opacity: 0;
  height: 0;
  overflow: hidden;
  transition: width 0.4s ease-in-out, opacity 0.1s ease-in-out;
}

.panjichaxun {
  border-color: rgb(25, 188, 255) !important;
  background-color: rgb(25, 188, 255) !important;
  color: #fff !important;
  width: 60px;
  height: 32px;
}

::v-deep .panjichaxun span {
  margin-left: 0px !important;
}

::v-deep .el-input--mini .el-input__inner {
  height: 32px;
  line-height: 32px;
}

::v-deep .el-range-editor--mini.el-input__inner {
  height: 32px;
  line-height: 32px;
}

::v-deep .el-select .el-input.is-focus .el-input__inner {
  border-color: #19bbff;
}

::v-deep .el-select .el-input__inner:focus {
  border-color: #19bbff;
}

::v-deep .el-range-editor.is-active {
  border-color: #19bbff;
}

.el-select-dropdown__item.hover {
  background-color: #ecf8fb;
  color: #19bbff;
}

::v-deep .el-select-dropdown__item .hover,
.el-select-dropdown__item:hover {
  background-color: #ecf8fb;
  color: #19bbff;
}

.el-select-dropdown__item.selected {
  background-color: #ecf8fb;
  color: #19bbff;
  font-weight: 100;
}

::v-deep .el-icon-search {
  color: #34fcff;
}

::v-deep .searchform .el-icon-search {
  color: #fff;
}

::v-deep .el-icon-close {
  color: #34fcff;
}

::v-deep .el-date-editor {
  width: 100%;
}

::v-deep .el-form-item {
  margin-bottom: 0px !important;
}

::v-deep .vue-treeselect__control {
  background-color: rgba(0, 0, 0, 0.5);
  color: #fff;
  border-radius: 4px;
  border: 1px solid rgb(42, 174, 255);
  box-shadow: rgba(42, 174, 255, 0.6) 0px 0px 16px inset,
    rgba(255, 255, 255, 0) 0px 0px 0px;
  height: 0px;
  line-height: 0px;
}

::v-deep .vue-treeselect__input-container input {
  height: 26px;
}

::v-deep .vue-treeselect__single-value {
  color: #fff;
  line-height: 28px;
}

::v-deep .vue-treeselect__placeholder {
  line-height: 28px;
}

::v-deep .vue-treeselect__input {
  color: #fff;
}
</style>

<template>
  <div
    class="cloudappform-chart"
    :style="chartstyle"
    :theme="mergedConfig && mergedConfig.compTheme"
    :ref="ref"
  >
    <div
      style="
        position: relative;
        height: 67%;
        width: 100%;
        display: flex;
        justify-content: flex-end;
        align-items: flex-end;
      "
    >
      <div class="searchform" :style="searchformStyle">
        <el-form inline style="padding-left: 20px" :model="formdata">
          <el-form-item style="width: 18%" v-if="showTenant">
            <!-- :clearable="true" -->
            <el-select
              v-model="tenant"
              placeholder="选择租户"
              :allow-create="false"
              :filterable="false"
              :popper-class="selectPoperClass"
              @change="tenantChanged"
              value-key="value" 
              label-key="name"
              :datas="tenantarr" 
            />
          </el-form-item>
          <el-form-item style="width: 17%">
            <div style="height: 36px; display: flex; align-items: center">
              <!-- <tree-select :normalizer="normalizer"
                           v-model="bizSystemId"
                           placeholder="选择系统"
                           :multiple="false"
                           @open="openmenu"
                           noOptionsText="无数据"
                           :appendToBody="true"
                           :options="bizSystemIdarr"
                           @input="bizSystemIdChanged1" /> -->
              <el-cascader
                v-model="bizSystemId"
                size="mini"
                :popper-class="selectPoperClass"
                placeholder="选择系统"
                clearable
                filterable
                :options="bizSystemIdarr"
                :props="{
                  emitPath: false,
                  expandTrigger: 'hover',
                  value: 'tagk',
                  label: 'tagv',
                }"
                @change="bizSystemIdChanged"
              />
            </div>
          </el-form-item>
          <el-form-item style="width: 17%">
            <el-select
              v-model="applicationId"
              placeholder="选择应用类型"
              :filterable="false"
              clearable
              size="mini"
              remote
              :remote-method="filterApplicationList"  
              :popper-class="selectPoperClass"
              @change="applicationChanged"
              value-key="value" 
              label-key="name"
              :datas="currentApplicationList" 
            />
          </el-form-item>
          <el-form-item style="width: 17%">
            <el-date-picker
              :unlink-panels="unlinkpanels"
              key="datetimenumrange"
              size="mini"
              @change="timechange"
              v-model="startendTime"
              :popper-class="selectPoperClass1"
              value-format="timestamp"
              :picker-options="pickerOptions"
              :start-placeholder="$t('common.selectDateTimeStart')"
              :end-placeholder="$t('common.selectDateTimeEnd')"
              type="datetimerange"
            ></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              icon="el-icon-search"
              size="mini"
              class="wg-search-btn"
              @click="searchdata(true)"
              >查询</el-button
            >
          </el-form-item>
        </el-form>
        <el-button
          type="text"
          icon="el-icon-close"
          style="cancel-btn"
          :class="dataParam.themeId === 'white' ? '' : 'blue-cancel-btn'"
          @click="hideSearch"
          >取消</el-button
        >
      </div>
      <div v-if="showTitle" :style="titlestyle">
        <p>{{ title }}</p>
      </div>
      <el-button
        type="text"
        icon="el-icon-search"
        v-if="hidebutton"
        class="wg-search-btn-hide"
        @click="showSearch"
        >查询</el-button
      >
    </div>
    <div :style="bgstyle"></div>
  </div>
</template>

<script>
import {
  deepMerge,
  deepClone,
  formatBg,
  urlImageToBase64,
  getHashUrlParam1,
} from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import treeSelect from '@riophae/vue-treeselect'
import '@/styles/vue-treeselect.css'
import $ from 'jquery'

export default {
  name: 'cloudappformChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      pickerOptions: {
        isCollect: true, // 是否开启颗粒度查询时间
        minuteStep: 5, // 分钟的颗粒度
        disabledDate(time) {
          // 如果没有后面的-8.64e7就是不可以选择今天的
          return time.getTime() > Date.now()
        },
      },
      showTenant: true,
      tenant: '',
      startendTime: [
        Date.parse(new Date()) - 1 * 60 * 60 * 1000,
        Date.parse(new Date()),
      ],
      bizSystemId: null,
      applicationId: '',
      applicationName: '',
      bizSystem: { id: '', name: '' },
      tenantarr: [],
      bizSystemIdarr: [],
      applicationarr: [],
      currentApplicationList: [],
      title: '',
      showTitle: true,
      titlewidth: '100%',
      hidebutton: true,
      searchformwidth: 0,
      ref: 'cloudformElement',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: null,
      selectPoperClass: 'white popoverblue1',
      selectPoperClass1: '',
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
    chartstyle() {
      let style = {}
      style['position'] = 'relative'
      style['width'] = '100%'
      style['height'] = '100%'
      return style
    },
    titlestyle() {
      let style = {}
      style['width'] = this.titlewidth
      style['height'] = '100%'
      style['text-align'] = 'center'
      if (this.mergedConfig) {
        style['font-size'] = this.mergedConfig.fontSize + 'px'
        style['font-weight'] = this.mergedConfig.fontweight ? 'bold' : 'normal'
        style['color'] = this.mergedConfig.fontcolor
      }
      style['position'] = 'absolute'
      style['display'] = 'flex'
      style['justify-content'] = 'center'
      // style['top'] = '88px'
      style['pointer-events'] = 'none'
      style['align-items'] = 'center'
      // style['color'] = this.dataParam.themeId === 'white' ? '#24515D' : '#fff'
      return style
    },
    searchformStyle() {
      let style = {}
      style['width'] = this.searchformwidth
      style['opacity'] = this.searchformwidth === 0 ? 0 : 1
      style['height'] = '50px'
      style['display'] = 'flex'
      style['justify-content'] = 'center'
      style['align-items'] = 'flex-end'
      style['position'] = 'relative'
      return style
    },
  },
  beforeDestroy() {
    this.dataParam = {}
  },
  watch: {},
  components: { treeSelect },
  created() {},
  mounted() {},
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
          children: undefined,
        }
      } else {
        return {
          id: node.tagk,
          label: node.tagv,
          children: tem,
        }
      }
    },
    timechange(val) {
      if (val.length === 2) {
        // if (val[1] - val[0] < 3600000) {
        //   this.$message({
        //     type: 'error',
        //     duration: 2 * 1000,
        //     message: '时间范围不可小于一小时！',
        //   })
        //   this.startendTime = [
        //     Date.parse(new Date()) - 1 * 60 * 60 * 1000,
        //     Date.parse(new Date()),
        //   ]
        // }
      }
    },
    filterApplicationList(query) {
      if (!this.applicationarr || !this.applicationarr.length) return
      this.applicationarr = this.applicationarr || []
      if (!query) {
        this.currentApplicationList = this.applicationarr.slice(0, 200)
      } else {
        this.currentApplicationList = this.applicationarr
          .filter((item) => {
            return item.name.toLowerCase().indexOf(query.toLowerCase()) > -1
          })
          .slice(0, 200)
      }
    },
    applicationChanged(item) {
      this.applicationName = item.name
    },
    tenantChanged() {
      if (this.mergedConfig && this.mergedConfig.systemdataid) {
        let items = [
          { name: 'endTime', value: this.startendTime[1] || 0 },
          { name: 'tenant', value: this.tenant || '' },
        ]
        if (getHashUrlParam1('webgate_token') || getHashUrlParam1('wgToken')) {
          getHashUrlParam1('webgate_token')
            ? this.addVGFSData(
                'webgate_token',
                'webgate_token',
                getHashUrlParam1('webgate_token')
              )
            : this.addVGFSData(
                'wgToken',
                'wgToken',
                getHashUrlParam1('wgToken')
              )
          items.push({
            name: 'webgate_token',
            value: getHashUrlParam1('webgate_token'),
          })
        }
        if (this.startendTime && this.startendTime.length > 1) {
          if (this.startendTime[0]) {
            items.push({
              name: 'startTime',
              value:
                this.startendTime[0] || new Date().getTime() - 3600 * 24 * 1000,
            })
          }
          if (this.startendTime[1]) {
            items.push({
              name: 'endTime',
              value: this.startendTime[1] || new Date().getTime(),
            })
          }
        }
        let option = {
          dataid: this.mergedConfig.systemdataid || '',
          params: [{ varname: '_', items: items }],
        }
        this.dataFilter(option).then((res, rej) => {
          let arr = res.data.items
          this.bizSystemIdarr = []
          this.bizSystemIdarr.push(...arr.slice(0, 1000))
          if (arr.length > 1000) {
            setTimeout(() => {
              this.bizSystemIdarr.push(...arr.slice(1000))
            }, 1000)
          }
          // this.bizSystemIdarr = res.data.items || []
        })
      }
    },
    bizSystemIdChanged1() {},
    bizSystemIdChanged() {
      if (this.mergedConfig && this.mergedConfig.applicationdataid) {
        let items = [{ name: 'bizSystemId', value: this.bizSystemId || '' }]
        let option = {
          dataid: this.mergedConfig.applicationdataid || '',
          params: [{ varname: '_', items: items }],
        }
        this.dataFilter(option).then((res, rej) => {
          this.applicationarr = res.data.items || []
          this.currentApplicationList = this.applicationarr.slice(0, 200)
        })
      }
    },
    searchdata() {
      let obj = getTreeState(this.bizSystemIdarr, this.bizSystemId)
      function getTreeState(tree, tagk) {
        if (tree) {
          for (let item of tree) {
            if (item.tagk === tagk) {
              return item
            }
            let children = item.children || []
            let subtree = getTreeState(children, tagk)
            if (subtree) {
              return subtree
            }
          }
        }
        return null
      }

      if (!obj) {
        obj = {}
      }
      if (!(getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '')) {
        this.addVGFSData('tenant', 'tenant', this.tenant)
      }
      this.bizSystem = { id: this.bizSystemId, name: obj.tagv || '' }
      this.addVGFSData('bizSystemId', 'bizSystemId', this.bizSystem.id)
      this.addVGFSData('bizSystemName', 'bizSystemName', this.bizSystem.name)
      this.addVGFSData('appType', 'appType', this.applicationId)
      // this.addVGFSData('applicationName', 'applicationName', this.applicationName)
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
        id: this.dataParam.json.id,
        dashboardid: this.dataParam.json.dashboardId,
        forcerefresh: true,
        ignoreself: true,
      }
      this.hideSearch()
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
      this.title = this.mergedConfig.title || ''
      if (this.mergedConfig.compTheme && this.mergedConfig.compTheme !== '') {
        this.selectPoperClass = `${this.mergedConfig.compTheme} popoverblue1`
        this.selectPoperClass1 = `${this.mergedConfig.compTheme} popoverblue1date`
      }
      this.tenantChanged()
      this.bizSystemIdChanged()
    },
    disposeDom() {},
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.bizSystemId = this.getVGFSData('bizSystemId', 'bizSystemId') || null
      this.applicationId =
        this.getVGFSData('applicationId', 'applicationId') || ''
      this.bizSystem.id = this.getVGFSData('bizSystemId', 'bizSystemId') || ''
      this.bizSystem.name =
        this.getVGFSData('bizSystemName', 'bizSystemName') || ''
      this.gobacksysarr =
        this.getVGFSData('bizSystemIdarr', 'bizSystemIdarr') || []

      let st = this.getVGFSData('startTime', 'startTime') || 0
      if (st) {
        this.startendTime[0] = st
      }
      let et = this.getVGFSData('endTime', 'endTime') || 0
      if (et) {
        this.startendTime[1] = et
      }
      if (
        this.dataParam &&
        this.dataParam.srcdata &&
        this.dataParam.srcdata.length > 0
      ) {
        this.tenantarr = this.dataParam.srcdata[0].tenantList || []
        if (getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '') {
          this.showTenant = false
          this.tenant = getHashUrlParam1('tenant')
        } else {
          if (
            this.tenantarr.length > 0 &&
            this.tenantarr.every((e) => e.value !== this.tenant)
          ) {
            this.tenant = this.tenantarr[0].value
          }
        }
        this.tenantChanged()
        this.searchdata()
        // this.isContainerAdmin =
        //   this.dataParam.srcdata[0].isContainerAdmin || false
        // if (
        //   !this.isContainerAdmin &&
        //   this.tenantarr.length > 0 &&
        //   !this.tenant
        // ) {
        //   this.tenant = this.tenantarr[0].value
        //   this.tenantChanged()
        // }
      }
      this.calcData()
      if (!st && !et) {
        this.addVGFSData('startTime', 'startTime', this.startendTime[0])
        this.addVGFSData('endTime', 'endTime', this.startendTime[1])
      }
      this.$nextTick(() => {
        let option = {
          dataid: '0448132dda7d4ec8aedad9b7bd877d92', // 租户开关业务数据
        }
        let id = ''
        let dashboardid = ''
        if (this.dataParam && this.dataParam.json) {
          id = this.dataParam.json.id
          dashboardid = this.dataParam.json.dashboardid
        }
        let data = {
          id: id,
          dashboardid: dashboardid,
          forcerefresh: true,
          ignoreself: true,
        }
        this.dataFilter(option).then((res, rej) => {
          if (
            res.data &&
            res.data.items &&
            res.data.items[0] &&
            res.data.items[0].showTenant
          ) {
            this.showTenant = res.data.items[0].showTenant || true
          }
          if (!this.showTenant) {
            this.tenant = ''
          }
          this.busBroadcast(data)
        })
        setTimeout(() => {
          let id = ''
          let dashboardid = ''
          if (this.dataParam && this.dataParam.json) {
            id = this.dataParam.json.id
            dashboardid = this.dataParam.json.dashboardid
          }
          let data = {
            id: id,
            dashboardid: dashboardid,
            forcerefresh: true,
            ignoreself: true,
          }
          this.busBroadcast(data)
          // this.handleSelectClassByTheme()
        }, 5000)
      })
    },
    updateStyle(themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin() {
      this.initWH(true)
    },
  },
}
</script>

<style lang="scss" scoped>
body[theme='blue'] ::v-deep .big-input {
  border: none !important;
}
.searchform {
  width: 0;
  opacity: 0;
  height: 0;
  overflow: hidden;
  transition: width 0.4s ease-in-out, opacity 0.1s ease-in-out;
}
div[theme='blue'] ::v-deep .el-icon-search {
  color: #34fcff;
}
::v-deep .searchform .el-icon-search {
  color: #fff !important;
}

div[theme='blue'] ::v-deep .el-icon-close {
  color: #34fcff;
}
div[theme='blue'] {
  background-color: transparent !important;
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
div[theme='blue'] {
  .wg-search-btn {
    border-color: #4b6eef !important;
    background-color: #4b6eef !important;
    color: #fff !important;
  }
  .wg-search-btn-hide {
    height: 37px;
    border-color: transparent !important;
    background-color: transparent !important;
    color: #fff;
    margin-right: 30px;
  }
  .cancel-btn {
    border-color: transparent !important;
    background-color: transparent !important;
    color: #fff;
    position: absolute;
    right: 0;
    margin-right: 30px;
  }
}
.el-icon-s-home {
  color: #34fcff;
}
div[theme='white'] {
  .el-button--text {
    border: none !important;
  }
  .el-icon-s-home {
    color: #17bbff;
  }
}
::v-deep .el-input--mini .el-input__inner {
  height: 32px;
  line-height: 32px;
}
::v-deep .el-range-editor--mini.el-input__inner {
  height: 32px;
  line-height: 32px;
}
::v-deep .el-form-item {
  vertical-align: bottom;
  margin-right: 20px;
}
</style>
<style>
.popoverblue1 .el-cascader-node__label {
  color: #fff !important;
}
.popoverblue1 .el-cascader-menu__wrap.el-scrollbar__wrap, .el-scrollbar__wrap {
  margin-bottom: -10px !important;
}
.white.popoverblue1 .el-cascader-node__label {
  color: #25515d !important;
}
.popoverblue1 .el-cascader-node:hover {
  background: rgba(255, 255, 255, 0.1) !important;
}
.popoverblue1 .el-cascader__suggestion-item {
  &:hover {
    background: rgba(255, 255, 255, 0.1) !important;
  }
  & > span {
    color: #fff !important;
  }
}
.popoverblue1 .el-cascader__suggestion-panel {
  .el-scrollbar__bar.is-vertical {
    ::-webkit-scrollbar-track {
      background-color: #f1f1f1;
    }
  }
}
.default.popoverblue1 .el-cascader-node__label {
  color: #25515d !important;
}

.popoverblue1date .el-cascader-node__label {
  color: #fff !important;
}
.popoverblue1date .el-cascader-menu__wrap.el-scrollbar__wrap {
  margin-bottom: -10px !important;
}
.white.popoverblue1date .el-cascader-node__label {
  color: #25515d !important;
}
.popoverblue1date .el-cascader-node:hover {
  background: rgba(255, 255, 255, 0.1) !important;
}

.default.popoverblue1date .el-cascader-node__label {
  color: #25515d !important;
}
</style>

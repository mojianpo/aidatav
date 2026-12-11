<template>
  <div
    class="cloudform-chart"
    :theme="mergedConfig && mergedConfig.compTheme"
    :style="chartstyle"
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
          <el-form-item style="width: 20%" v-if="showTenant">
            <el-select
              v-model="tenant"
              placeholder="选择租户"
              :allow-create="false"
              :filterable="false"
              :clearable="isContainerAdmin"
              size="mini"
              :popper-class="selectPoperClass"
              @change="tenantChanged"
              value-key="value" 
              label-key="value"
              :datas="tenantarr" 
            />
          </el-form-item>
          <el-form-item style="width: 20%">
            <div style="height: 36px; display: flex; align-items: center">
              <!-- <tree-select :normalizer="normalizer"
                           noOptionsText="无数据"
                           @open="openmenu"
                           :defaultOptions="false"
                           v-model="bizSystemId"
                           placeholder="选择系统"
                           :multiple="false"
                           :appendToBody="true"
                           :options="bizSystemIdarr"
                           @input="bizSystemIdChanged" /> -->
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
          <el-form-item style="width: 25%">
            <el-date-picker
              :unlink-panels="false"
              key="datetimenumrange"
              size="mini"
              @change="timechange"
              :popper-class="selectPoperClass1"
              v-model="startendTime"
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
      <!-- <div v-if="hidebutton"
           style="
          width: 100%;
          height: 100%;
          margin-left: 20px;
          display: flex;
          font-size: 16px;
          cursor: pointer;
          align-items: center;
        ">
        <p class=""
           v-if="showTitle && gobacksysarr.length > 0"
           style="margin-right: 20px"
           :style="dataParam.themeId == 'white' ? '#24515D' : '#fff'"
           @click="goup">
          <i class="el-icon-arrow-left"
             style="color: rgba(36, 81, 93, 1); margin-right: 10px"></i>返回上层
        </p>
        <p class=""
           :style="dataParam.themeId == 'white' ? '#24515D' : '#fff'"
           v-if="(showTitle && gobacksysarr.length > 0) || bizSystemId"
           @click="gohome">
          <i class="el-icon-s-home"></i>系统总览
        </p>
      </div> -->
      <div v-if="showTitle" :title="bizSystem.name + title" :style="titlestyle">
        <p
          style="
            display: block;
            max-width: 60%;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          "
          :style="titlepstyle"
          :title="bizSystem.name + title"
        >
          {{ bizSystem.name }}{{ title }}
        </p>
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
  getTreeState,
  urlImageToBase64,
  getHashUrlParam1,
} from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import treeSelect from '@riophae/vue-treeselect'
import '@/styles/vue-treeselect.css'
import $ from 'jquery'

export default {
  name: 'cloudformChart',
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
      bizSystemName: '',
      showTenant: true,
      isContainerAdmin: false,
      fd: '',
      gobacksysarr: [],
      tenant: '',
      startendTime: [
        Date.parse(new Date()) - 1 * 60 * 60 * 1000,
        Date.parse(new Date()),
      ],
      // startendTime: [
      // ],
      bizSystemId: null,
      bizSystem: { id: '', name: '' },
      tenantarr: [],
      bizSystemIdarr: [],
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
    titlepstyle() {
      let style = {}
      if (this.mergedConfig) {
        style['height'] = this.mergedConfig.fontSize + 5 + 'px'
        style['color'] = this.mergedConfig.fontcolor
        // style['color'] = this.dataParam.themeId === 'white' ? '#24515D' : '#fff'
      }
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
      }
      style['position'] = 'absolute'
      style['display'] = 'flex'
      style['justify-content'] = 'center'
      // style['top'] = '88px'
      style['pointer-events'] = 'none'
      style['align-items'] = 'center'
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
  watch: {
    bizSystemId: {
      handler(val, oldVal) {
        this.initgobackarr()
      },
      deep: true,
    },
  },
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
    initgobackarr() {
      let arr = []
      getTreeState(this.bizSystemIdarr, 'tagk', this.bizSystemId, arr)
      let gobacksysarr = []
      arr.forEach((e, i) => {
        if (i < arr.length - 1) {
          gobacksysarr.push({ bizSystemId: e.tagk, bizSystemName: e.tagv })
        }
      })
      this.gobacksysarr = gobacksysarr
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
    goparent(homeflag) {
      // var bizSystemId = this.bizSystem.id
      // var bizSystemName = this.bizSystem.name
      if (this.mergedConfig.pageid) {
        var startTime = this.startendTime[0] || 0
        var endTime = this.startendTime[1] || 0
        var tenant = this.tenant
        var bizSystemIdarr = encodeURIComponent(
          escape(JSON.stringify(this.gobacksysarr))
        )
        let url =
          window.g.vue_app_url +
          '/index.html?a=' +
          new Date().getTime() +
          '#/dbpage?t=bes&d=' +
          this.mergedConfig.pageid +
          '&hideChartBtn=true'
        if (getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '') {
          url =
            window.g.vue_app_url +
            '/index.html?a=' +
            new Date().getTime() +
            '#/dbpage?t=bes&d=' +
            this.mergedConfig.pageid +
            '&hideChartBtn=true' +
            '&tenant=' +
            getHashUrlParam1('tenant')
        }
        if (!homeflag) {
          let tem = {
            bizSystemId: this.gobacksysarr[1].bizSystemId,
            bizSystemName: this.gobacksysarr[1].bizSystemName,
            startTime: startTime,
            endTime: endTime,
            tenant: tenant,
            bizSystemIdarr: bizSystemIdarr,
          }
          this.addTMPVARData('goparentparam', 'goparentparam', tem)
        }
        window.open(url, '_self')
      }
    },
    goup() {
      if (this.fd) {
        this.goparent(false)
        return
      }
      if (this.gobacksysarr.length > 0) {
        let item = this.gobacksysarr.pop()
        this.bizSystemId = item.bizSystemId
        this.bizSystem.id = item.bizSystemId
        this.bizSystem.name = item.bizSystemName
        this.addVGFSData('bizSystemIdarr', 'bizSystemIdarr', this.gobacksysarr)
        this.searchdata(true)
      } else {
        this.gobacksysarr = []
        this.gohome()
      }
    },
    gohome() {
      if (
        this.fd ||
        (this.showTitle && this.gobacksysarr.length > 0) ||
        this.bizSystemId
      ) {
        this.goparent(true)
        return
      }
      this.bizSystemId = null
      this.bizSystem.id = ''
      this.bizSystem.name = ''
      this.tenant = ''
      this.startendTime = [
        this.getTMPVARData('startTime', 'startTime'),
        this.getTMPVARData('endTime', 'endTime'),
      ]
      this.searchdata(false)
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
        // this.addTMPVARData('startTime', 'startTime', val[0])
        // this.addTMPVARData('endTime', 'endTime', val[1])
        this.addVGFSData('startTime', 'startTime', val[0])
        this.addVGFSData('endTime', 'endTime', val[1])
      }
    },
    tenantChanged() {
      if (this.mergedConfig && this.mergedConfig.dataid) {
        this.addVGFSData('tenant', 'tenant', this.tenant)
        this.addTMPVARData('tenant', 'tenant', this.tenant)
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
            items.push({ name: 'startTime', value: this.startendTime[0] || 0 })
          }
          if (this.startendTime[1]) {
            items.push({ name: 'startTime', value: this.startendTime[1] || 0 })
          }
        }
        let option = {
          dataid: this.mergedConfig.dataid || '',
          params: [{ varname: '_', items: items }],
        }
        this.dataFilter(option)
          .then((res, rej) => {
            // display: 0
            // id: "12c8e74e-a12d-4ac8-95bf-73c99dc5758a"
            // name: "test2-system"
            // subRank: 0
            let arr = res.data.items
            this.bizSystemIdarr = []
            this.bizSystemIdarr.push(...arr.slice(0, 1000))
            if (arr.length > 1000) {
              setTimeout(() => {
                this.bizSystemIdarr.push(...arr.slice(1000))
              }, 1000)
            }
            this.initgobackarr()
          })
          .then((res, rej) => {
            let tem = window.location.href
            // http://192.168.0.247:8888/datacool-dvc/dvi/index.html?a=2#/dbpage?t=bes&d=f693a89e7fce4312adb2e01eeaf0ec62&hideChartBtn=1&bizSystemId=90adb637-f4a8-48a5-959d-8f6cdcbf8f45&bizSystemName=%E4%B8%9A%E5%8A%A1%E7%B3%BB%E7%BB%9F_crm&startTime=NaN&endTime=NaN
            if (
              tem.indexOf('bizSystemName') > 0 ||
              tem.indexOf('startTime') > 0
            ) {
              let index1 = tem.indexOf('?')
              let tem2 = tem.substring(tem.indexOf('?', index1 + 1), tem.length)
              if (tem2) {
                tem2 = tem2.split('&')
              }
              // ["?t=bes", "d=f693a89e7fce4312adb2e01eeaf0ec62", "hideChartBtn=1", "bizSystemId=90adb637-f4a8-48a5-959d-8f6cdcbf8f45", "bizSystemName=%E4%B8%9A%E5%8A%A1%E7%B3%BB%E7%BB%9F_crm", "startTime=NaN", "endTime=NaN"]
              if (tem2.length > 0) {
                tem2.forEach((e) => {
                  if (e.indexOf('bizSystemId') >= 0) {
                    let tem = e.substring(e.indexOf('=') + 1, e.length)
                    this.bizSystemId = tem
                    this.bizSystem.id = tem
                    if (tem) {
                      this.addVGFSData('bizSystemId', 'bizSystemId', tem)
                    }
                  } else if (e.indexOf('bizSystemName') >= 0) {
                    let tem = decodeURI(
                      e.substring(e.indexOf('=') + 1, e.length)
                    )
                    if (tem) {
                      this.bizSystem.name = tem
                      this.addVGFSData('bizSystemName', 'bizSystemName', tem)
                    }
                  } else if (e.indexOf('startTime') >= 0) {
                    let tem = e.substring(e.indexOf('=') + 1, e.length)
                    if (tem && tem === 'NaN') {
                      tem = ''
                    }
                    if (tem) {
                      // this.startendTime[0] = tem || ''
                      this.$set(this.startendTime, 0, tem)
                      this.addVGFSData('startTime', 'startTime', tem)
                    }
                  } else if (e.indexOf('endTime') >= 0) {
                    let tem = e.substring(e.indexOf('=') + 1, e.length)
                    if (tem && tem === 'NaN') {
                      tem = ''
                    }

                    if (tem) {
                      this.startendTime[1] = tem || ''
                      this.$set(this.startendTime, 1, tem)
                      this.addVGFSData('endTime', 'endTime', tem)
                    }
                  }
                })
              }
              // let data = {
              //   id: this.dataParam.json.id,
              //   dashboardid: this.dataParam.json.dashboardId,
              //   forcerefresh: true,
              //   ignoreself: true,
              // }
              const { json = {} } = this.dataParam
              let data = {
                id: json.id,
                dashboardid: json.dashboardId,
                forcerefresh: true,
                ignoreself: true,
              }
              this.busBroadcast(data)
            }
          })
      }
    },
    bizSystemIdChanged() {
      if (this.mergedConfig) {
        let getTreeState = (tree, tagk) => {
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
        let obj = getTreeState(this.bizSystemIdarr, this.bizSystemId)
        if (!obj) {
          obj = {}
        }
        this.bizSystem = { id: this.bizSystemId, name: obj.tagv || '' }
        this.addVGFSData('bizSystemName', 'bizSystemName', this.bizSystem.name)
        this.addVGFSData('bizSystemId', 'bizSystemId', this.bizSystem.id)
      }
    },
    searchdata(flag = false) {
      this.addVGFSData('bizSystemIdarr', 'bizSystemIdarr', this.gobacksysarr)
      if (!flag) {
        this.addVGFSData('bizSystemIdarr', 'bizSystemIdarr', [])
        this.gobacksysarr = []
      }

      if (!(getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '')) {
        this.addVGFSData('tenant', 'tenant', this.tenant)
      }
      // let obj = this.bizSystemIdarr.find((e) => {
      //   return e['tagv'] === this.bizSystemId
      // })
      let obj = getTreeState(this.gobacksysarr, this.bizSystemId)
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
      // this.bizSystem = { id: this.bizSystemId, name: obj.tagv || '' }
      // this.addVGFSData('bizSystemId', 'bizSystemId', this.bizSystem.id)
      // this.addVGFSData('bizSystemName', 'bizSystemName', this.bizSystem.name)
      if (this.startendTime && this.startendTime.length > 1) {
        this.addVGFSData('startTime', 'startTime', this.startendTime[0])
        this.addVGFSData('endTime', 'endTime', this.startendTime[1])
      } else {
        this.addVGFSData('startTime', 'startTime', 0)
        this.addVGFSData('endTime', 'endTime', 0)
      }
      // let data = {
      //   id: this.dataParam.json.id,
      //   dashboardid: this.dataParam.json.dashboardId,
      //   forcerefresh: true,
      //   ignoreself: true
      // }
      // 在webgate的驾驶舱存在返回为白屏的问题
      const { json = {} } = this.dataParam
      let data = {
        id: json.id,
        dashboardid: json.dashboardId,
        forcerefresh: true,
        ignoreself: true,
      }
      this.hideSearch()
      if (!this.fd) {
        if (!this.bizSystemId || (obj.children && obj.children.length > 0)) {
          this.busBroadcast(data)
        } else {
          let bizSystemId = this.bizSystemId
          let bizSystemName =
            this.getVGFSData('bizSystemName', 'bizSystemName') || obj.tagv
          let startTime = this.startendTime[0] || 0
          let endTime = this.startendTime[1] || 0
          let tenant = this.tenant || ''
          let bizSystemIdarr = this.gobacksysarr
          // let d = this.mergedConfig.detailpageid // 'f693a89e7fce4312adb2e01eeaf0ec62'
          // let url =
          //   window.g.vue_app_url +
          //   '/index.html?a=' +
          //   new Date().getTime() +
          //   '#/dbpage?t=bes&d=' +
          //   d +
          //   '&fd=' +
          //   this.mergedConfig.pageid +
          //   '&hideChartBtn=true'
          if (getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '') {
            // url =
            //   window.g.vue_app_url +
            //   '/index.html?a=' +
            //   new Date().getTime() +
            //   '#/dbpage?t=bes&d=' +
            //   d +
            //   '&fd=' +
            //   this.mergedConfig.pageid +
            //   '&hideChartBtn=true' +
            //   '&tenant=' +
            //   getHashUrlParam1('tenant')
          }
          let tem = {
            bizSystemId: bizSystemId,
            bizSystemName:
              this.getVGFSData('bizSystemName', 'bizSystemName') ||
              bizSystemName,
            startTime: startTime,
            endTime: endTime,
            tenant: tenant,
            bizSystemIdarr: bizSystemIdarr,
          }
          this.addTMPVARData('goparentparam', 'goparentparam', tem)

          // let dataVar = {
          //   tenant,
          //   bizSystemId,
          //   bizSystemName,
          //   startTime,
          //   endTime,
          //   fullPath: `/container/system/detail?bizSystemId=${bizSystemId}&id=${bizSystemId}&bizSystemName=${bizSystemName}&startTime=${startTime}&endTime=${endTime}`,
          // }
          // window.parent.postMessage(dataVar, '*')
          this.busBroadcast(data)
        }
      } else {
        if (!this.bizSystemId || (obj.children && obj.children.length > 0)) {
          let bizSystemId = this.bizSystemId
          let bizSystemName =
            this.getVGFSData('bizSystemName', 'bizSystemName') || obj.tagv
          let startTime = this.startendTime[0] || 0
          let endTime = this.startendTime[1] || 0
          let tenant = this.tenant || ''
          let bizSystemIdarr = this.gobacksysarr

          let tem = {
            bizSystemId: bizSystemId,
            bizSystemName:
              this.getVGFSData('bizSystemName', 'bizSystemName') ||
              bizSystemName,
            startTime: startTime,
            endTime: endTime,
            tenant: tenant,
            bizSystemIdarr: bizSystemIdarr,
          }
          this.addTMPVARData('goparentparam', 'goparentparam', tem)

          // let dataVar = {
          //   tenant,
          //   bizSystemId,
          //   bizSystemName,
          //   startTime,
          //   endTime,
          //   fullPath: `/container/system/detail?bizSystemId=${bizSystemId}&id=${bizSystemId}&bizSystemName=${bizSystemName}&startTime=${startTime}&endTime=${endTime}`,
          // }
          // window.parent.postMessage(dataVar, '*')
          this.busBroadcast(data)
        } else {
          this.busBroadcast(data)
        }
      }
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
    },
    disposeDom() {},
    loadChart(dataParam) {
      this.dataParam = dataParam
      this.tenant = this.getTMPVARData('tenant', 'tenant') || ''
      this.bizSystemId = this.getVGFSData('bizSystemId', 'bizSystemId') || null
      this.bizSystem.id = this.getVGFSData('bizSystemId', 'bizSystemId') || ''
      this.bizSystem.name =
        this.getVGFSData('bizSystemName', 'bizSystemName') || ''
      this.gobacksysarr =
        this.getVGFSData('bizSystemIdarr', 'bizSystemIdarr') || []
      if (typeof this.gobacksysarr === 'string') {
        this.gobacksysarr = JSON.parse(
          unescape(decodeURIComponent(this.gobacksysarr))
        )
      }

      // let st = this.getVGFSData('startTime', 'startTime') || 0
      let st = this.getTMPVARData('startTime', 'startTime') || 0
      if (st) {
        this.$set(this.startendTime, 0, st)
      } else {
        let st = this.getVGFSData('startTime', 'startTime') || 0
        if (st) {
          this.$set(this.startendTime, 0, st)
        }
      }
      let et = this.getTMPVARData('endTime', 'endTime') || 0
      if (et) {
        this.$set(this.startendTime, 1, et)
      } else {
        let et = this.getVGFSData('endTime', 'endTime') || 0
        if (et) {
          this.$set(this.startendTime, 1, et)
        }
      }
      let tem = this.getTMPVARData('goparentparam', 'goparentparam')
      this.addTMPVARData('goparentparam', 'goparentparam', '')
      if (tem) {
        let tembizSystemId = tem['bizSystemId']

        if (tembizSystemId) {
          this.bizSystemId = tembizSystemId
          this.bizSystem.id = tembizSystemId
          this.addVGFSData('bizSystemId', 'bizSystemId', tembizSystemId)
        }

        let tembizSystemName =
          this.getVGFSData('bizSystemName', 'bizSystemName') ||
          tem['bizSystemName']
        if (tembizSystemName) {
          this.bizSystem.name = tembizSystemName
          this.addVGFSData('bizSystemName', 'bizSystemName', tembizSystemName)
        }

        let temgobacksysarr = tem['bizSystemIdarr']
        if (temgobacksysarr) {
          if (typeof temgobacksysarr === 'string') {
            this.gobacksysarr = JSON.parse(
              unescape(decodeURIComponent(temgobacksysarr))
            )
          } else {
            this.gobacksysarr = temgobacksysarr
          }

          this.addVGFSData(
            'bizSystemIdarr',
            'bizSystemIdarr',
            this.gobacksysarr
          )
        }

        let temtenant = tem['tenant']
        if (temtenant) {
          this.temtenant = temtenant
          if (
            !(getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '')
          ) {
            this.addVGFSData('tenant', 'tenant', this.tenant)
          }
        }

        let temstartTime = tem['startTime']
        if (temstartTime) {
          this.startendTime[0] = temstartTime
          this.addVGFSData('startTime', 'startTime', temstartTime)
        }

        let temendTime = tem['endTime']
        if (temendTime) {
          this.startendTime[1] = temendTime
          this.addVGFSData('endTime', 'endTime', temendTime)
        }
        if (this.dataParam && this.dataParam.json) {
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
        }
      }

      this.fd = this.$route.query['fd']
      this.bizSystemName = this.$route.query['bizSystemName']
      if (this.fd === 'undefined' || this.fd === 'null') {
        this.fd = ''
      }

      //       0:
      // plateManager: false
      // tenantList: Array(3)
      // 0:
      // name: "tenant1"
      // value: "1"
      if (
        this.dataParam &&
        this.dataParam.srcdata &&
        this.dataParam.srcdata.length >= 0
      ) {
        if (getHashUrlParam1('tenant') || getHashUrlParam1('tenant') === '') {
          this.showTenant = false
          this.tenant = getHashUrlParam1('tenant')
        } else {
          this.tenantarr = this.dataParam.srcdata[0].tenantList || []
          if (
            this.tenantarr.length > 0 &&
            this.tenantarr.every((e) => e.value !== this.tenant)
          ) {
            if (!this.getVGFSData('tenant', 'tenant')) {
              this.tenant = this.tenantarr[0].value
            }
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
      this.initgobackarr()
      this.$nextTick(() => {
        if (this.dataParam && this.dataParam.json) {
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

          let option = {
            dataid: '0448132dda7d4ec8aedad9b7bd877d92', // 租户开关业务数据
            params: [{ varname: '_', items: [] }],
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
            if (this.fd || this.bizSystemName) {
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
            }
          }, 5000)
        }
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
div[theme='blue'] ::v-deep .el-icon-close {
  color: #34fcff;
}
::v-deep .searchform .el-icon-search {
  color: #fff !important;
}
div[theme='blue'] {
  background-color: transparent !important;
}
::v-deep .el-date-editor {
  width: 100%;
}
::v-deep .el-form-item {
  margin-bottom: 0px !important;
  vertical-align: bottom;
  margin-right: 20px;
}
div[theme='blue'] ::v-deep .vue-treeselect__control {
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
</style>
<style>
.popoverblue1 .el-cascader-node__label {
  color: #fff !important;
}
.popoverblue1 .el-cascader-menu__wrap.el-scrollbar__wrap,
.el-scrollbar__wrap {
  margin-bottom: -10px !important;
}
.white.popoverblue1 .el-cascader-node__label {
  color: #25515d !important;
}
.popoverblue1 .el-cascader-node:hover {
  background: rgba(255, 255, 255, 0.1) !important;
}
.blue.popoverblue1 .el-cascader__suggestion-item {
  color: #fff !important;
}
.popoverblue1 .el-cascader__suggestion-item {
  color: #25515d !important;
}
.popoverblue1 .el-cascader__suggestion-item:hover {
  background: rgba(255, 255, 255, 0.1) !important;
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

<template>
  <div class="editchart theme"
       theme="white">
    <div class="editchart-top">
      <bes-header ref="header"
                  :dataJson="dataJson"
                  :newChart="newChart"
                  :srctype="srctype" />
    </div>
    <el-container>
      <el-aside class="dvi-assembly">
        <div class="iconContent">
          <span>图表</span>
          <el-input v-model.trim="searchdataLst" :placeholder="$t('chartlist.keywordtooltip')" @input="inputSearchdataLst"
                    size="small">
            <template slot="suffix">
              <img :src="require('@/assets/icons/search.svg')" style="cursor: pointer" @click="inputSearchdataLst">
            </template>
          </el-input>
        </div>
        <chart-list
            ref="chartListRef"
            :type="dataJson.type"
            :srctype="srctype"
            :d="dataJson.ds.d"
            :c="dataJson.ds.c"
            :m="dataJson.ds.m"
            :ds="dataJson.ds"
            :colors="dataJson.colors"
            title="charts.chart"
            :btnAble="true"
            :isTab="false"
            :searchdata-lst="searchdataLst"
        />
      </el-aside>

      <el-container>
        <el-main>
          <bes-chart :dataJson="dataJson"
                     ref="besChart" />
        </el-main>
      </el-container>

      <div class="data-style nest">
        <el-tabs v-model="activename" class="right-tabs">
          <el-tab-pane label="属性" name="list">
          </el-tab-pane>
          <el-tab-pane label="数据" name="home">
          </el-tab-pane>
        </el-tabs>

        <el-aside v-show="activename === 'home'" class="aside-data">
          <bes-data :editdsdataname="editdsdataname"
                    :editdataid="dataJson.ds.dataid"
                    :newChart="newChart"
                    :forbiddata="true"
                    :dataJson="dataJson">

          </bes-data>
          <div class="dvi-custom">
            <div class="custom-right">
              <bes-scales :dmc="dmc" :dataJson="dataJson" />
              <bes-filter v-if="isNeedData()" :dataJson="dataJson" />
              <bes-color v-show="dmc.colorMax !== 0"
                         :dataJson="dataJson"
                         :colorMax="colorMax"
                         :colorFieldTypes="colorFieldTypes" />
            </div>
            <bes-field :dataJson="dataJson" />
          </div>
        </el-aside>

        <el-aside v-show="activename === 'list'" class="aside-config">
          <el-collapse v-model="activeNames" accordion>
            <bes-style :dataJson="dataJson"
                       :ignoreNames="ignoreNames"
                       @chartAttrsChangedEvent="chartAttrsChangedEvent"
                       @chartCfChangedEvent="chartCfChangedEvent"
                       @chartAttrsTitleChangedEvent="chartAttrsTitleChangedEvent"
                       @chartAttrsBorderChangedEvent="chartAttrsBorderChangedEvent"
                       @chartAttrsfieldMapChangedEvent="chartAttrsfieldMapChangedEvent"
                       @chartAttrssortFieldsChangedEvent="chartAttrssortFieldsChangedEvent"
                       @chartAttrsrequestParamChangedEvent="chartAttrsrequestParamChangedEvent"
                       @chartAttrsPaddingChangedEvent="chartAttrsPaddingChangedEvent"
                       @chartAttrsTransformChangedEvent="chartAttrsTransformChangedEvent"
                       @chartAttrsTitleBoxChangedEvent="chartAttrsTitleBoxChangedEvent"
                       @chartAttrsAutorrChangedEvent="chartAttrsAutorrChangedEvent" />
          </el-collapse>
        </el-aside>
      </div>
    </el-container>
<!--
    <el-container>
      <el-aside style="width: 15%;height: calc(100% - 50px);"
                class="dvi-left">
        <bes-data :editdsdataname="editdsdataname"
                  :editdataid="dataJson.ds.dataid"
                  :newChart="newChart"
                  :forbiddata="true"
                  :dataJson="dataJson" />
        <bes-field :dataJson="dataJson" />
      </el-aside>
      <el-container>
        <el-header style="height: auto;"
                   v-if="dmc.dMax !== 0 || dmc.cMax !== 0 || dmc.mMax !== 0">
          <bes-scales :dmc="dmc"
                      :dataJson="dataJson" />
        </el-header>
        <el-container>
          <el-aside style="width: 18.2%;"
                    class="aside-config">
            <el-collapse v-model="activeNames"
                         accordion>
              <bes-filter v-if="isNeedData()"
                          :dataJson="dataJson" />
              <bes-color v-show="dmc.colorMax !== 0"
                         :dataJson="dataJson"
                         :colorMax="colorMax"
                         :colorFieldTypes="colorFieldTypes" />
              <bes-style :dataJson="dataJson"
                         :ignoreNames="ignoreNames"
                         @chartAttrsChangedEvent="chartAttrsChangedEvent"
                         @chartCfChangedEvent="chartCfChangedEvent"
                         @chartAttrsTitleChangedEvent="chartAttrsTitleChangedEvent"
                         @chartAttrsBorderChangedEvent="chartAttrsBorderChangedEvent"
                         @chartAttrsfieldMapChangedEvent="chartAttrsfieldMapChangedEvent"
                         @chartAttrssortFieldsChangedEvent="chartAttrssortFieldsChangedEvent"
                         @chartAttrsrequestParamChangedEvent="chartAttrsrequestParamChangedEvent"
                         @chartAttrsPaddingChangedEvent="chartAttrsPaddingChangedEvent"
                         @chartAttrsTransformChangedEvent="chartAttrsTransformChangedEvent"
                         @chartAttrsTitleBoxChangedEvent="chartAttrsTitleBoxChangedEvent"
                         @chartAttrsAutorrChangedEvent="chartAttrsAutorrChangedEvent" />
            </el-collapse>
          </el-aside>
          <el-main>
            <bes-chart :dataJson="dataJson"
                       ref="besChart" />
          </el-main>
        </el-container>
      </el-container>
    </el-container>
-->

    <bes-pick-dsdata :dataJson="dataJson" />
  </div>
</template>

<script>
import BesHeader from './Header.vue'
import ChartList from '@/components/ChartList/index.vue'
import BesData from '@/views/editchart/data/Data.vue'
import BesField from '@/views/editchart/data/Field.vue'
import BesFilter from '@/views/editchart/data/Filter.vue'
import BesColor from '@/views/editchart/color/Color.vue'
import BesScales from '@/views/editchart/scales/Scales.vue'
import BesChart from '@/views/editchart/EditChart.vue'
import BesStyle from '@/views/editchart/Style.vue'
import BesPickDsdata from '@/views/editchart/data/PickDsdata.vue'
import bus from '@/utils/bus.js'
import { postmessageCheck } from '@/utils/index.js'
import _ from 'lodash'
import chartSrv from '@/components/ChartList/charts.js'
import { Message } from 'element-ui'

export default {
  name: 'dataanalysis',
  components: {
    BesHeader,
    BesData,
    BesField,
    BesColor,
    BesScales,
    BesChart,
    BesFilter,
    ChartList,
    BesStyle,
    BesPickDsdata
  },
  props: {},
  data () {
    return {
      srctype: 'pie',
      searchdataLst: '',
      themeId: 'white',
      ignoreNames: ['auto', 'interaction'],
      activename: 'home',
      dataJson: {
        more: '',
        moreurl: '',
        moreEvents: '',
        title: '',
        titlebg: '',
        titleshadow: '',
        borderName: 'borderBoxNone',
        titleName: 'titleBoxNone',
        borderImage: '',
        bgVideoUrl: '',
        borderShadow: '',
        titleFontColor: '',
        titleBorderStartColor: '',
        titleBorderEndColor: '',
        bgColor: '',
        borderRadius: 0,
        titleFontSize: '',
        padding: '',
        transform: '',
        titleTop: 0,
        titleLeft: 0,
        titleRight: 0,
        titlefontweight: 0,
        autorr: false,
        autorrinterval: 5,
        animateOption: {
          animateName: 'animateName',
          isLoop: false,
          inAnimate: '',
          entryTime: 2,
          delayTime: 0,
          repetition: 0,
          functionJs: ''
        },
        version: '',
        id: '',
        type: 'pie',
        dashboardId: '',
        intervalResfreshTime: '',
        ds: { fieldMap: '{}', sortFields: '[]', beforeRequestJs: '', requestParam: '{}', dataid: '', srcdata: [], d: [], m: [], c: [], filters: [], dd: [], autom: false, autoc: false, forbidDateDisable: false, autoPolyModel: '', dsdata: '' },
        colors: [],
        attrs: [],
        extra: {
          cf: [{
            color: '#409fff',
            disableDelete: true,
            disableAdd: false,
            conf: [{
              fieldName: {},
              op: '等于',
              value: 0,
              disableDelete: true,
              disableAdd: false
            }]
          }]
        }
      },
      activeNames: 'chartstyle',
      dsdataid: '',
      dmc: {
        dMax: 1,
        mMax: 1,
        cMax: 0,
        scales: function () {
          let result = []
          result.push({
            label: 'd',
            type: 'd'
          })
          result.push({
            label: 'm',
            type: 'm'
          })
          return result
        }
      },
      colorMax: 0,
      colorFieldTypes: [],
      newChart: false,
      editdsdataname: ''
    }
  },
  created () {
    bus.$on('chartSelectedEvent', data => {
      if (data.type !== this.dataJson.type) {
        if (!chartSrv.conflictFormatEnable(data.type)) {
          if (this.dataJson.colors && this.dataJson.colors.length > 0) {
            this.dataJson.colors = []
          }
        }
        this.dataJson.type = data.type
        this.dataJson.attrs = chartSrv.convertAttr(data.attrs())
        this.dataJson.extra.cf = [{
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [{
            fieldName: {},
            aliasName: '',
            op: '等于',
            value: 0,
            disableDelete: true,
            disableAdd: false
          }]
        }]
      } else if (
        this.dataJson &&
        (!this.dataJson.attrs || this.dataJson.attrs.length === 0)
      ) {
        this.dataJson.type = data.type
        this.dataJson.attrs = chartSrv.convertAttr(data.attrs())
        this.dataJson.extra.cf = [{
          color: '#409fff',
          disableDelete: true,
          disableAdd: false,
          conf: [{
            fieldName: {},
            aliasName: '',
            op: '等于',
            value: 0,
            disableDelete: true,
            disableAdd: false
          }]
        }]
      }
      bus.$emit('initAttrTab', '0')
    })
    bus.$on('dataJson', dataObj => {
      _.throttle(() => {
        this.jointJson(dataObj)
      }, 100)()
    })
    this.themeId = this.$route.query.themeId || 'white'
    this.dataJson.type = this.$route.query.type || 'pie'
    this.dataJson.themeId = this.$route.query.themeId || 'white'
    this.dataJson.id = this.$route.query.sheetId
    this.dataJson.dashboardId = this.$route.query.dashboardId
    if (!this.dataJson.attrs || this.dataJson.attrs.length === 0) {
      const panelJson = chartSrv.paneByType(this.dataJson.type)
      if (panelJson) {
        this.dataJson.attrs = chartSrv.convertAttr(panelJson.attrs())
      }
    }
    let self = this
    let message = this.$t('virpage.unsafeurl')
    let message2 = this.$t('virpage.paraminvalid')

    window.addEventListener('message', async function (event) {
      let cango = await postmessageCheck(event)

      if (cango === -1) {
        Message({
          type: 'error',
          duration: 2 * 1000,
          message: message2
        })
        return
      } else if (!cango) {
        Message({
          type: 'error',
          duration: 2 * 1000,
          message: message
        })
        return
      }
      let data = null
      if (typeof event.data === 'string') {
        data = JSON.parse(event.data)
      } else {
        data = event.data
      }

      self.editdsdataname = data.name || ''
      if (!self.dataJson.ds) {
        self.dataJson.ds = {}
      }
      self.dataJson.ds.srcdata = data.items || []

      bus.$emit('pickDsdata', { id: '', name: self.editdsdataname, srcdata: self.dataJson.ds.srcdata })
    }, false)
  },
  mounted () {
    window.document.title = window.g.vue_app_title + ' ' + this.$t('common.dataanalysis')
    this.$refs.header.setIntance(this.$refs.besChart)
  },
  methods: {
    inputSearchdataLst(value) {
      this.$refs.chartListRef.inputSearchdataLst(this.searchdataLst)
    },

    isNeedData () {
      if (!this.dataJson || !this.dataJson.type) {
        return true
      }
      let cc = chartSrv.paneByType(this.dataJson.type)
      if (cc) {
        if (cc.dMax === 0 && cc.mMax === 0 && cc.cMax === 0) {
          if (cc.needdata) {
            return true
          }
          return false
        } else {
          return true
        }
      }
    },
    jointJson (dataObj) {
      if (dataObj.colors) {
        this.dataJson.colors = _.cloneDeep(dataObj.colors)
      } else if (dataObj.extra) {
        this.dataJson.extra = Object.assign(this.dataJson.extra, dataObj.extra)
      } else if (dataObj.attrs) {
        this.dataJson.attrs = _.cloneDeep(dataObj.attrs)
      } else {
        if (
          dataObj.dataid &&
          dataObj.dataid !== '' &&
          dataObj.dataid !== this.dataJson.ds.dataid
        ) {
          if (!dataObj.keepScales) {
            this.dataJson.ds.d = []
            this.dataJson.ds.m = []
            this.dataJson.ds.c = []
            this.dataJson.ds.filters = []
            this.dataJson.colors = []
            this.dataJson.ds.addFields = []
          } else {
            if (this.dataJson.ds.d) {
              this.dataJson.ds.d.forEach((e) => {
                e.dataid = dataObj.dataid
              })
            }
            if (this.dataJson.ds.m) {
              this.dataJson.ds.m.forEach((e) => {
                e.dataid = dataObj.dataid
              })
            }
            if (this.dataJson.ds.c) {
              this.dataJson.ds.c.forEach((e) => {
                e.dataid = dataObj.dataid
              })
            }
            if (this.dataJson.ds.addFields) {
              this.dataJson.ds.addFields.forEach((e) => {
                e.dataid = dataObj.dataid
              })
            }
          }
        }
        if (dataObj.srcdata) {
          this.dataJson.ds.srcdata = _.cloneDeep(dataObj.srcdata)
        }
        this.dataJson.ds[Object.keys(dataObj)[0]] = _.cloneDeep(
          dataObj[Object.keys(dataObj)[0]]
        )
      }
    },
    chartAttrsChangedEvent (styleForm) {
      let newattr = []
      let t = styleForm.attrs || []
      t.forEach((e) => {
        newattr.push({ value: e.value, key: e.key })
      })
      this.dataJson.attrs = newattr
    },
    chartCfChangedEvent (cf) {
      this.dataJson.extra.cf = cf || []
    },
    chartAttrsTitleChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(true)
      }
      if (!this.dataJson || !styleForm) {
        return
      }
      this.dataJson.title = styleForm.title || ''
      this.dataJson.more = styleForm.more || ''
      this.dataJson.moreurl = styleForm.moreurl || ''
      this.dataJson.moreEvents = styleForm.moreEvents || ''
      this.dataJson.titleFontColor = styleForm.titleFontColor || ''
      this.dataJson.titleFontSize = styleForm.titleFontSize || 12
      this.dataJson.titlefontweight = styleForm.titlefontweight || 0
      this.dataJson.titleTop = styleForm.titleTop || 0
      this.dataJson.titleLeft = styleForm.titleLeft || 0
      this.dataJson.titleRight = styleForm.titleRight || 0
      this.dataJson.titleBorderStartColor = styleForm.titleBorderStartColor || ''
      this.dataJson.titleBorderEndColor = styleForm.titleBorderEndColor || ''
    },
    chartAttrsBorderChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      /// //////////////////////////////////////
      this.dataJson.css = styleForm.css || ''
      this.dataJson.borderName = styleForm.borderName || 'borderBoxNone'
      this.dataJson.borderImage = styleForm.borderImage || ''
      this.dataJson.borderShadow = styleForm.borderShadow || ''
      this.dataJson.bgVideoUrl = styleForm.bgVideoUrl || ''

      this.dataJson.titleBorderStartColor = styleForm.titleBorderStartColor || ''
      this.dataJson.titleBorderEndColor = styleForm.titleBorderEndColor || ''
      this.dataJson.titleBorderEndColor = styleForm.titleBorderEndColor || ''
      this.dataJson.bgColor = styleForm.bgColor || ''
      this.dataJson.borderRadius = styleForm.borderRadius || 0
    },
    chartAttrsfieldMapChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      /// //////////////////////////////////////
      this.dataJson.ds.fieldMap = styleForm.fieldMap || '{}'
    },
    chartAttrssortFieldsChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      /// //////////////////////////////////////
      this.dataJson.ds.sortFields = styleForm.sortFields || '[]'
    },
    chartAttrsrequestParamChangedEvent (styleForm) {
      this.dataJson.ds.requestParam = styleForm.requestParam || '{}'
      this.dataJson.ds.beforeRequestJs = styleForm.beforeRequestJs || ''
      this.dataJson.ds.autoPolyModel = styleForm.autoPolyModel || ''
      if (styleForm.autom) {
        this.dataJson.ds.autom = true
      } else {
        this.dataJson.ds.autom = false
      }
      if (styleForm.autoc) {
        this.dataJson.ds.autoc = true
      } else {
        this.dataJson.ds.autoc = false
      }
    },
    chartAttrsPaddingChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      this.dataJson.padding = styleForm.padding || '' // || '30px 10px'
    },
    chartAttrsTransformChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      this.dataJson.transform = styleForm.transform || '' // || '30px 10px'
    },
    chartAttrsTitleBoxChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      this.dataJson.titleName = styleForm.titleName || 'titleBoxNone'
      this.dataJson.titlebg = styleForm.titlebg || ''
      this.dataJson.titleshadow = styleForm.titleshadow || ''
    },
    chartAttrsAutorrChangedEvent (styleForm) {
      if (this.$refs.besChart) {
        this.$refs.besChart.setForbidUpdate(false)
      }
      this.dataJson.autorr = styleForm.autorr || false
      this.dataJson.autorrinterval = styleForm.autorrinterval || 5
    }
  },
  computed: {
    type () {
      return this.dataJson.type
    }
  },
  watch: {
    'dataJson.type': {
      handler (val, oldVal) {
        const panelJson = chartSrv.paneByType(val)
        if (panelJson) {
          this.dmc = panelJson
          this.colorMax = panelJson.colorMax
          this.colorFieldTypes = panelJson.colorFieldTypes
        }
      },
      deep: true,
      immediate: true
    }
  },
  beforeDestroy () {
    bus.$off('chartSelectedEvent')
    bus.$off('dataJson')
  }
}
</script>
<style lang="scss" scoped>
.editchart {
  height: 100%;
  background-color: #fff;
  overflow: hidden;
  .editchart-top {
    width: 100%;
    height: 50px;
    padding: 0 20px;
    display: block;
    box-sizing: border-box;
    flex-shrink: 0;
    border-bottom: 1px solid #e6e6e6;
  }
  .aside-data,.aside-config {
    width: 340px !important;
    height: 100%;
  }
  .aside-config {
    padding: 20px 4px 40px 14px;
    ::v-deep .el-collapse {
      border: 0;
      height: 100%;
    }
  }
  > section {
    width: 100%;
    height: 100%;
    overflow: hidden;
    > section {
      width: 100%;
      height: calc(100% - 50px);
      ::v-deep .el-header {
        padding: 0;
        height: auto !important;
        border-bottom: 1px solid #e6e6e6;
      }
      > section {
        width: 100%;
        height: calc(100% - 105px);

        > main {
          border-left: 1px solid #e6e6e6;
        }
      }
    }
  }
}
::v-deep .el-main {
  background: #f1f3f5;
  padding: 10px;
}
div > section > section {
  background: #fff;
}

.dvi-assembly {
  width: 256px !important;
  height: 100%;
  overflow: hidden;
  border-right: 1px solid #EBEBEB;
}

.iconContent {
  display: flex;
  justify-content: space-between;
  padding-left: 10px;
  padding-right: 14px;
  height: 48px;
  line-height: 48px;
  font-size: 14px;
  color: #262626;
  border-bottom: 1px solid #EBEBEB;
  > div {
    display: inline-block;
    width: 168px;
  }
  ::v-deep .el-input__inner {
    padding-left: 10px;
  }
  img {
    width: 14px;
    height: 14px;
    vertical-align: -0.15em;
    margin-right: 5px;
  }
}

.data-style {
  border-left: 1px solid #e5e5e5;
  .style-tabs {
    ::v-deep {
      .el-tabs__content {
        height: calc(100% - 50px);
      }
    }
  }
}

.right-tabs {
  ::v-deep {
    .el-tabs__header {
      margin: 0;
    }
    .el-tabs__nav {
      width: 100%;
      .el-tabs__item {
        width: 50%;
        padding: 0;
        text-align: center;
        background-color: #f8f8f8;
        border-bottom: 1px solid #ebebeb;
      }
      .is-active {
        background: rgba(255,255,255,0.00);
        border-bottom: 0;
      }
      .el-tabs__active-bar {
        display: none;
      }
    }
    .el-tabs__nav :last-child {
      border-left: 1px solid #ebebeb;
    }
    .el-tabs__nav-wrap::after {
      display: none;
    }
  }
}

.dvi-custom {
  display: flex;;
  height: calc(100% - 80px);
  .editchart-field {
    width: 150px;
    border-left: 1px solid #ebebeb;
  }
  .custom-right {
    width: 190px;
    padding: 11px 10px 0;
  }
}
</style>

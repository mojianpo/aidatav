<template>
  <div class="editchart-data">
    <div class="data-title">
      <span>{{ $t('common.data') }}</span>
      <div class="data-icon">
        <div class="refreshicon" @click="refreshData">
          <el-tooltip placement="top">
            <div slot="content">{{ $t('common.refresh') }}</div>
            <img :src="require('@/assets/icons/refresh.svg')" alt="" />
          </el-tooltip>
        </div>
        <div class="showicon" @click="showDsDatas">
          <el-tooltip placement="top">
            <div slot="content">{{ $t('common.watch') }}</div>
            <img :src="require('@/assets/icons/xiangqing.svg')" alt="" />
          </el-tooltip>
        </div>
      </div>
      <!-- <div v-if="!forbiddata" style="width: 30px;" @click="searchDsData">
       <el-tooltip placement="top">
         <div slot="content">{{$t('common.data')}}</div>
         <i class="iconfont bes-btn-icon-zr"></i>
       </el-tooltip>
     </div> -->
    </div>
    <div>
      <div v-if="forbiddata" class="dsname">{{ dsname }}</div>
      <el-select
        v-else
        v-model="dsdata"
        :disabled="isDisabled"
        :placeholder="placeholder"
        value-key="id"
        filterable
        class="data-select"
        ref="mySelect"
        @change="handleSelectChange"
      >
        <el-option-group
          v-for="group in dsdataList"
          :key="group.id"
          :label="group.name"
        >
          <el-option
            v-for="item in group.dataLst"
            :key="item.id"
            :label="item.name"
            :value="item"
          >
          </el-option>
        </el-option-group>
      </el-select>
      <!-- <el-tooltip placement="bottom">
        <div slot="content">{{dsname}}</div>
        <span style="display: inline-block;width: 100%;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;line-height: 16px;">{{dsname}}</span>
      </el-tooltip> -->
    </div>
  </div>
</template>

<script>
import chartSrv from '@/components/ChartList/charts.js'
import bus from '@/utils/bus.js'
import { getDm, showDsData } from '@/views/controller/pickdata.js'
import { generateDM } from '@/utils/index'
import storage from '@/utils/storage.js'

export default {
  name: 'Data',
  props: {
    editdsdataname: {
      type: String,
      default: function () {
        return ''
      },
    },
    editdataid: {
      type: String,
      default: function () {
        return ''
      },
    },
    newChart: {
      type: Boolean,
      default: function () {
        return true
      },
    },
    forbiddata: {
      type: Boolean,
      default: function () {
        return false
      },
    },
    dataJson: Object,
  },
  computed: {
    unidataid: function () {
      if (this.dataid === '') {
        return this.editdataid
      } else {
        return this.dataid
      }
    },
    dsname: function () {
      if (!this.dsdataname) {
        this.getDm('', this.dataJson.ds.srcdata)
        return this.editdsdataname
      } else {
        return this.dsdataname
      }
    },
    dsdataItem: function () {
      let tem = {}
      this.dsdataList.forEach((item) => {
        if (item.dataLst) {
          item.dataLst.forEach((dataLstItem) => {
            if (dataLstItem.name === this.dsname) {
              tem = dataLstItem
            }
          })
        }
      })
      return tem
    },
  },
  data() {
    return {
      dataid: '',
      dsdataname: '',
      generateData: [],
      dsdata: '',
      dsdataList: [],
      isDisabled: true,
      placeholder: '加载中',
    }
  },
  watch: {
    editdataid: {
      handler(val, oldVal) {
        if (val) {
          this.dsdata = { id: this.editdataid }
          this.getDm(this.editdataid)
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    isNeedData() {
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
    searchDsData() {
      if (this.isNeedData()) {
        let param = { dataid: this.unidataid }
        bus.$emit('dsDataClick', param)
      }
    },
    showDsDatas() {
      if (this.isNeedData()) {
        let param = {
          dataid: this.unidataid,
          addFields: this.dataJson.ds.addFields,
          srcdata: this.dataJson.ds.srcdata || [],
        }
        bus.$emit('dsDataPreview', param)
      }
    },
    refreshData() {
      showDsData()
        .then((res) => {
          this.dsdataList = res
          this.$message.success('业务数据刷新成功')
        })
        .catch((error) => {
          console.error('业务数据刷新失败:', error)
          this.$message.error('业务数据刷新失败，请重试')
        })
    },
    pickDsdata(data) {
      bus.$emit('dataJson', data)
    },
    buildUrlParams() {
      let items = []

      try {
        let url = window.location.search.substring(1)
        let vars = url.split('&')
        for (let i = 0; i < vars.length; i++) {
          let pars = vars[i].split('=')
          if (pars.length === 2) {
            let item = { name: pars[0], value: pars[1] }
            items.push(item)
          }
        }
      } catch (e) {}

      try {
        let ps = this.$route.query || {}
        for (let k in ps) {
          let item = { name: k, value: this.$route.query[k] }
          items.push(item)
        }
      } catch (e) {}

      try {
        if (this.dataJson && this.dataJson.srcparam) {
          for (let k in this.dataJson.srcparam) {
            let item = { name: k, value: this.dataJson.srcparam[k] }
            items.push(item)
          }
        }
      } catch (e) {}

      try {
        if (this.dataJson.ds && this.dataJson.ds.requestParam) {
          let requestParam = JSON.parse(this.dataJson.ds.requestParam) || {}
          for (let key in requestParam) {
            let item = { name: key, value: requestParam[key] }
            items.push(item)
          }
        }
      } catch (e) {}

      let po = storage.getItemObj(Storage.CUR_PO)
      if (po && po.ssoToken) {
        let item = { name: 'dcSsoToken', value: po.ssoToken }
        items.push(item)
      }

      let params = { varname: '_', items: items }
      return params
    },
    getDm(dsid, srcdata) {
      if (dsid && dsid !== '' && dsid !== '-') {
        let param = this.buildUrlParams()
        getDm(dsid, param).then((res) => {
          const data = res
          bus.$emit('paddingDM', data)
        })
      } else {
        if (srcdata) {
          let dm = generateDM(srcdata)
          let data = [dm.dimensions, dm.measures, dsid, srcdata]
          bus.$emit('paddingDM', data)
        }
      }
    },
    handleSelectChange(data) {
      bus.$emit('dsEditchartData', data)
      this.$nextTick(() => {
        this.$refs.mySelect.blur()
      })
    },
  },
  created() {
    bus.$on('pickDsdata', (data) => {
      if (this.dataid === data.id) {
        return
      }
      this.dataid = data.id
      this.dsdataname = data.name || ''
      // this.getDm(this.dataid, data.srcdata || [])
      this.pickDsdata({
        dataid: this.dataid,
        keepScales: data.keepScales,
        srcdata: data.srcdata || [],
      })
    })

    showDsData()
      .then((res) => {
        this.dsdataList = res
        if (
          !this.editdataid &&
          this.dataJson &&
          this.dataJson.type &&
          this.dataJson.type === 'bar'
        ) {
          if (
            this.dsdataList.length > 0 &&
            this.dsdataList[0].dataLst &&
            this.dsdataList[0].dataLst.length > 0
          ) {
            this.dsdata = this.dsdataList[0].dataLst[0]
            this.handleSelectChange(this.dsdata)
          }
        }
      })
      .finally(() => {
        this.isDisabled = false
        this.placeholder = '请选择'
      })
  },
  beforeDestroy() {
    bus.$off('pickDsdata')
  },
  mounted() {
    if (this.newChart && this.isNeedData()) {
      this.$nextTick(() => this.searchDsData())
    }
  },
}
</script>
<style lang="scss" scoped>
.editchart-data {
  padding: 0 15px 0 14px;
  height: 80px;
  border-bottom: 1px solid #ebebeb;
  > span {
    display: flex;
    align-items: center;
    width: 100%;
    line-height: 40px;
    overflow: hidden;
    font-size: 14px;
  }
  div {
    box-sizing: border-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
  }
  .iconfont {
    font-size: 14px;
    margin-left: auto;
    cursor: pointer;
  }
  .data-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    > span {
      font-size: 14px;
      color: #262626;
      font-weight: 500;
    }
  }
  .data-icon {
    width: 40px !important;
    height: 100% !important;
    display: flex;
    justify-content: space-between;
    align-items: center;
    > div {
      width: 14.4px;
      height: 14.4px;
      cursor: pointer;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .data-select {
    ::v-deep .el-input__inner {
      height: 32px;
      line-height: 32px;
    }
    ::v-deep .is-disabled .el-input__inner {
      cursor: default;
    }
  }
}

.dsname {
  color: #4b6eef;
  height: 30px;
  line-height: 30px;
  text-align: center;
}
</style>

<template>
  <div>
    <div v-if="showDialog">
      <el-container class="eidtchart-dia-container">
        <el-aside style="width: 250px;padding-right: 5px;height: 400px;border: 1px solid #DDE1E8;padding: 16px;">
          <div>
            <span class="asidetitle">{{ $t("common.busdatalist") }}</span>
            <el-input :placeholder="$t('common.searchKey')"
                      size="small"
                      v-model="aa"
                      @input="findField"
                      suffix-icon="el-icon-search"> </el-input>
          </div>
          <el-collapse v-model="activeNames">
            <el-collapse-item v-for="(ds, index) in pdsdataList"
                              :key="index"
                              :name="ds.name || ''">
              <span class="coollapse-title"
                    slot="title"
                    :title="ds.name || ''">{{ ds.name || "" }}</span>
              <div v-for="(item, index) in ds.dataLst"
                   :key="index"
                   :title="item.name || ''"
                   @click="chooseData(item)"
                   :class="calcClazz(item)">{{ item.name || "" }}</div>
            </el-collapse-item>
          </el-collapse>
        </el-aside>
<!--        <div class="eidtchart-dia-container-data">-->
<!--          <div style="width: 676px;line-height: 40px;font-size: 14px;">{{ $t("common.datapreview") }}</div>-->
<!--          <bes-table :data="dataList"-->
<!--                     :height="340"-->
<!--                     :col-configs="colConfigs"> </bes-table>-->
<!--        </div>-->
      </el-container>
<!--      <div slot="footer"-->
<!--           class="dialog-footer">-->
<!--        <el-button type="primary"-->
<!--                   @click="onDsClick('group')">{{ $t("common.confirm") }}</el-button>-->
<!--        <el-button @click="onCancel">{{ $t("common.cancel") }}</el-button>-->
<!--      </div>-->
    </div>
    <el-dialog :visible.sync="previewDialog"
               class="pretablewidth"
               width="1000px"
               :append-to-body="true"
               :close-on-click-modal="true">
      <span slot="title"
            style="font-size: 16px;color: #333435;">
        {{ $t("common.previewData") }}<br />
        <span v-if="previewTime"
              style="display: inline-block;font-size:12px;color: #606266;margin-top: 16px;">{{ $t("common.recentuptime") }}{{ previewTime }}</span>
      </span>
      <bes-table :data="dataList"
                 :height="400"
                 :tableId="pickDsDataTableId"
                 :col-configs="colConfigs"> </bes-table>
      <div slot="footer"
           class="dialog-footer">
        <export-data :opt="previewTableOpt"></export-data>
        <el-button @click="previewDialog = false"
                   size="small"
                   class="el-icon-close"
                   style="font-size: 14px;">{{ $t("tagsView.close") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'
import BesTable from './BesTable.vue'

import {
  showDsData,
  preivewDsData,
  chooseData,
} from '@/views/controller/pickdata.js'

export default {
  name: 'PickDsdata',
  components: {
    BesTable,
  },
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      },
    },
  },
  data() {
    const TID = new Date().getTime() + (Math.random() * 100 + 1)
    return {
      aa: '',
      activeNames: [],
      pdsdataList: [],
      dsdataList: [],
      dataList: [],
      colConfigs: [],
      pickDsData: {},
      currectpickDsData: {},
      showDialog: false,
      previewDialog: false,
      previewTime: '',
      pickDsDataTableId: 'pickDsDataTableId' + TID,
      previewTableOpt: {
        objId: 'pickDsDataTableId' + TID,
        filename: 'export',
      },
      keypara: {},
    }
  },
  computed: {
    calcClazz() {
      return (item) => {
        if (this.pickDsData.id === item.id) {
          return 'active item itemargin'
        } else {
          return 'none item itemargin'
        }
      }
    },
  },
  created() {
    bus.$on('dsDataClick', (param) => {
      this.aa = ''
      this.pickDsData.id = param.dataid
      this.currectpickDsData.id = param.dataid
      this.showDsData()
      this.chooseData(this.pickDsData)
      this.showDialog = true
    })
    bus.$on('dsDataPreview', (param) => {
      this.preivewDsData(param, this.dataJson)
      this.previewDialog = true
    })
    bus.$on('setpickid', (dataid) => {
      this.pickDsData.id = dataid
      this.currectpickDsData.id = dataid
    })
    bus.$on('dsEditchartData', (param) => {
      debugger
      this.chooseData(param)
    })
    if (this.dataList && this.dataList.length > 0) {
      for (let item of this.dataList) {
        for (let key in item) {
          this.keypara[this.formatKey(key)] = key
        }
      }
    }
  },
  beforeDestroy() {
    bus.$off('dsDataClick')
    bus.$off('dsDataPreview')
    bus.$off('setpickid')
    bus.$off('dsEditchartData')
  },
  mounted() {},
  methods: {
    onCancel() {
      this.previewDialog = false
      this.pickDsData = this.currectpickDsData
    },
    onDsClick() {
      let keepScales = false
      let hasData = false
      if (
        this.dataJson.ds &&
        this.dataJson.ds.dataid &&
        this.dataJson.ds.dataid !== this.pickDsData.dataid
      ) {
        if((this.dataJson.ds.d && this.dataJson.ds.d.length>0) || (this.dataJson.ds.m && this.dataJson.ds.m.length>0) || (this.dataJson.ds.c && this.dataJson.ds.c.length>0))
        hasData = true
      }
      if (!hasData) {
        this.pickDsData.keepScales = keepScales
        bus.$emit('pickDsdata', this.pickDsData)
        this.currectpickDsData = this.pickDsData
      } else {
        this.$confirm(this.$t('dashboardPlate.keepScales'), '', {
          confirmButtonText: this.$t('common.confirm'),
          cancelButtonText: this.$t('common.cancel'),
          type: 'warning',
        })
          .then(() => {
            keepScales = true
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: this.$t('action.cancelKeep'),
            })
          })
          .then(() => {
            this.pickDsData.keepScales = keepScales
            bus.$emit('pickDsdata', this.pickDsData)
            this.currectpickDsData = this.pickDsData
            // this.showDialog = false
          })
      }
    },
    showDsData() {
      this.colConfigs = []
      this.dataList = []
      showDsData().then((res) => {
        this.dsdataList = res
        this.pdsdataList = JSON.parse(JSON.stringify(this.dsdataList))
        this.activeNames = this.dsdataList.map((e) => e.name)
      })
    },
    preivewDsData(param, dataJson) {
      this.colConfigs = []
      this.dataList = []
      if (param) {
        let fieldMap = JSON.parse(param.fieldMap || '{}')
        param.id = param.dataid
        preivewDsData(param, dataJson).then((res) => {
          this.dataList = res[0]
          this.previewTime = res[1]
          if (this.dataList && this.dataList.length > 0) {
            for (let row of this.dataList) {
              for (let name in row) {
                let index = this.colConfigs.findIndex((e) => {
                  return e.prop === name
                })

                if (index >= 0) {
                  continue
                }
                let tem = {}
                tem.prop = name
                tem.label = fieldMap[name] || name
                this.colConfigs.push(tem)
              }
            }
          }
        })
        if (param.sortFields) {
          let sortFields = JSON.parse(param.sortFields || '[]')
          if (sortFields && sortFields.length > 0) {
            let cc = []
            for (let s of sortFields) {
              let ccIndex = this.colConfigs.findIndex((n) => {
                if (n.label === s) {
                  return true
                } else {
                  return false
                }
              })
              if (ccIndex >= 0) {
                let tem = {}
                tem.prop = s
                tem.label = s
                cc.push(tem)
              }
            }
            for (let s of this.colConfigs) {
              let name = s.label
              let ccIndex = cc.findIndex((n) => {
                if (n.label === name) {
                  return true
                } else {
                  return false
                }
              })
              if (ccIndex === -1) {
                cc.push(s)
              }
            }
            this.colConfigs = cc
          }
        }
      }
    },
    formatKey(key) {
      return key.replace(/\./g, '_')
    },
    chooseData(data) {
      this.colConfigs = []
      this.dataList = []
      this.pickDsData = data
      chooseData(data).then((res) => {
        this.dataList = res
        if (this.dataList && this.dataList.length > 0) {
          let labelarr = []
          for (let a = 0; a < this.dataList.length; a++) {
            let row = this.dataList[a]
            for (let e in row) {
              let label = e
              let tem = labelarr.find((ele) => ele === label)
              let a = {}
              if (tem === undefined) {
                if (e !== 'columnTable') {
                  labelarr.push(label)
                  a.label = a.prop = label
                  this.colConfigs.push(a)
                }
              }
            }
          }
          this.onDsClick()
        }else {
          this.dataJson.ds.dataid = data.id
        }
      })
    },
    findField(val) {
      this.pdsdataList = JSON.parse(JSON.stringify(this.dsdataList))
      if (val.trim() === '') {
        return this.pdsdataList
      } else {
        this.pdsdataList = this.pdsdataList.map((v) => {
          if (v.dataLst) {
            let tem = v.dataLst.filter((item) => {
              if (item.name) {
                return item.name.toString().includes(val.trim().toString())
              } else {
                return false
              }
            })
            v.dataLst = tem
            return v
          } else {
            v.dataLst = []
            return v
          }
        })
        this.pdsdataList = this.pdsdataList.filter((v) => {
          return v.dataLst && v.dataLst.length > 0
        })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.eidtchart-dia-container {
  .active {
    color: #4b6eef;
  }
  .item {
    cursor: pointer;
  }
}
.el-input {
  ::v-deep .el-input__inner {
    border: 1px solid #d7d7d7;
    border-radius: 4px;
    transition: all 0.5s;
    margin: 4px 0;
  }
  ::v-deep input::-webkit-search-decoration,
  input::-webkit-search-cancel-button {
    display: none;
  }
}
.coollapse-title {
  flex: 1 0 90%;
  order: 1;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.itemargin {
  margin-left: 20px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
::v-deep .el-collapse {
  border: none;
}
::v-deep .el-collapse-item_header {
  flex: 1 0 auto;
  order: -1;
}
.asidetitle {
  display: inline-block;
  margin-bottom: 10px;
}
::v-deep .el-dialog__header {
  padding: 16px 16px 8px 16px;
}
::v-deep .el-dialog__body {
  padding: 0 16px;
}
::v-deep .el-dialog__body > section > div {
  width: 730px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid #dde1e8;
}
.pretablewidth > div > div.el-dialog__body > div {
  width: 100%;
}
</style>

<template>
    <div>
        <el-row style="text-align: center;" >
                      <el-button @click="addUrl()"
                      :disabled="item.disabled"
                      size="mini"
                      v-html="$t('common.config')"></el-button>
        </el-row>
        <el-dialog :title="$t('dashboardPlate.linkageForm')"
                    :visible.sync="showLinkageDialog"
                    append-to-body
                    :close-on-click-modal="false"
                    width="55%">
            <el-form ref="linkageForm" label-position="right" label-width="80px" size="mini" style="max-height: 400px;overflow:auto;">
              <el-form-item label-width="0" v-for="(item,index) in charttypes" :key="index+item">
                <el-col :span="6">
                  <el-form-item :label="$t('linkage.compname')">
                    <el-input v-model="item.title" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item :label="$t('linkage.fieldName')">
                   <el-select v-model="item.fieldName">
                     <el-option v-for="(option, index) in item.d" :key="option + index" :label="option.fieldName" :value="option.fieldName"> </el-option>
                   </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item :label="$t('linkage.linkOpt')" >
                   <el-select v-model="item.linkOpt">
                     <el-option v-for="(option, index) in linkOpts" :key="option + index" :label="option.name" :value="option.value"> </el-option>
                   </el-select>
                  </el-form-item>
                </el-col>
                 <el-col :span="5">
                  <el-form-item :label="$t('linkage.ignore')" >
                   <el-select v-model="item.ignore">
                     <el-option v-for="(option, index) in ignores" :key="option + index" :label="option.name" :value="option.value"> </el-option>
                   </el-select>
                  </el-form-item>
                </el-col>
              </el-form-item>
              <el-form-item >
                    <el-button type="primary" @click="submitForm('linkageForm')">{{$t('common.ok')}}</el-button>
                    <el-button  @click="cancel('linkageForm')">{{$t('common.cancel')}}</el-button>
              </el-form-item>
            </el-form>
        </el-dialog>
    </div>
</template>

<script>
import { _dashboardInfo } from '@/api/dashboard'
import service from '@/api/data'

export default {
  name: 'linkageForm',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    },
    item: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  computed: {
  },
  created () {
    this.getChartTypes()
    this.getlinkOpts()
  },
  data () {
    return {
      showLinkageDialog: false,
      charttypes: [],
      linkOpts: [],
      ignores: [{ name: '忽略', value: true }, { name: '不忽略', value: false }],
      reverses: [ { name: '正向', value: false }, { name: '逆向', value: true } ]
    }
  },
  watch: {
    item: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    addUrl () {
      this.showLinkageDialog = true
      this.init()
    },
    init () {
      let v = this.item.value || []
      this.charttypes.forEach(k => {
        let item = v.find(e => {
          return e.id === k.id
        })
        if (!item) {
          item = {}
        }
        k.fieldName = item.fieldName || ''
        k.linkOpt = item.linkOpt || ''
        if (item.reverse === true || item.reverse === false) {
          k.reverse = item.reverse
        } else {
          k.reverse = false
        }
        if (item.ignore === true || item.ignore === false) {
          k.ignore = item.ignore
        } else {
          k.ignore = true
        }
      })
    },
    getlinkOpts () {
      // 获取当前仪表板维度信息
      service._getLinkOperators().then(res => {
        this.linkOpts = res.data.items
      })
    },
    getChartTypes () {
      if (!this.dataJson || !this.dataJson.dashboardId) {
        return
      }

      let data = {
        id: this.dataJson.dashboardId
      }
      _dashboardInfo(data).then(res => {
        // 获取仪表板图表名称或类型
        this.charttypes = []
        let tem = JSON.parse(res.data.item.content)
        tem.forEach(e => {
          let json = JSON.parse(e.content)
          if (json.id !== this.dataJson.id && json.title && json.type !== 'filterChart' && json.type !== 'varfilterChart') {
            let d = json.ds.d || []
            let fieldName = ''
            if (d.length > 0) {
              fieldName = json.ds.d[0].fieldName
            }
            let item = { id: json.id, title: json.title, d: json.ds.d, linkOpt: '', fieldName: fieldName, reverse: false, ignore: true }
            this.charttypes.push(item)
          }
        })
      })
    },
    notifyChanged () {
      let values = []
      this.charttypes.forEach(e => {
        values.push({ id: e.id, fieldName: e.fieldName, linkOpt: e.linkOpt, reverse: e.reverse, ignore: e.ignore })
      })
      let newitem = this.item
      newitem.value = values
      this.$emit('linkageConfigChanged', newitem)
    },
    submitForm (refname) {
      this.showLinkageDialog = false
      this.notifyChanged()
    },
    cancel (refname) {
      this.showLinkageDialog = false
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-form-item {
  margin-bottom: 5px !important;
}
</style>

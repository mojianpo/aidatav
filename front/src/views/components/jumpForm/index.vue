<template>
    <div >
         <el-table :data="datas" size="mini" :header-row-style="{color: '#000'}" >
                <el-table-column :label="$t('jump.urlName')" >
                   <template slot-scope="scope">
                      <span style="overflow: hidden;text-overflow: ellipsis;white-space: nowrap;" :title="scope.row.name">{{scope.row.name}}</span>
                   </template>
                </el-table-column>
                <el-table-column :label="$t('jump.operator')" align="right" >
                  <template slot-scope="scope">
                       <i class="el-icon-edit btn"
                        style="cursor:pointer;"
                        @click="handleJumpEdit(scope.row)"></i>&nbsp;&nbsp;<i class="el-icon-delete btn" style="cursor:pointer;"
                        @click="handleJumpDelete(scope.row)"></i>
                  </template>
                </el-table-column>
         </el-table>
              <el-row style="text-align: center;" >
                      <el-button @click="addUrl()"
                      :disabled="item.disabled"
                      size="mini"
                      v-html="$t('common.plus')"></el-button>
              </el-row>
        <el-dialog :title="$t('dashboardPlate.jumpForm')"
                    :visible.sync="showJumpDialog"
                    append-to-body
                    :close-on-click-modal="false"
                    width="50%">
            <el-form v-if="jumpConfig" :model="jumpConfig" ref="jumpForm" label-position="left" label-width="100px" size="mini">
                <el-form-item prop="name" :label="$t('jump.name')" :rules="namerules()">
                   <el-input v-model="jumpConfig.name"></el-input>
                </el-form-item>
                <el-form-item prop="type" :label="$t('jump.type')" :rules="[{ required: true,message: $t('jump.selectType'),trigger: 'blur' }]">
                   <el-select v-model="jumpConfig.type">
                       <el-option label="URL" value="url"></el-option>
                   </el-select>
                </el-form-item>
                <el-form-item prop="url" label="URL" :rules="urlrules">
                   <el-input v-model="jumpConfig.url"></el-input>
                </el-form-item>
                <el-form-item prop="target" :label="$t('jump.target')" :rules="[{ required: true,message: $t('jump.inputTarget'),trigger: 'blur' }]">
                   <el-select v-model="jumpConfig.target">
                       <el-option :label="$t('jump._self')" value="_self"></el-option>
                       <el-option :label="$t('jump._blank')" value="_blank"></el-option>
                       <el-option :label="$t('jump.dialog')" value="dialog"></el-option>
                   </el-select>
                </el-form-item>
                <el-form-item :label="$t('jump.params')">
                    <el-container >
                            <el-header height="30px" style="display: flex;justify-content: space-between;padding: 0;"><div>{{$t('jump.paramsName')}}</div><div>{{$t('jump.paramsType')}}</div><div>{{$t('jump.dataName')}}</div><div>{{$t('jump.operator')}}</div></el-header>
                            <el-main style="max-height: 150px;overflow: auto;padding: 0;padding-bottom: 10px;" ref="divparam">
                                <div v-for="(param,index ) in jumpConfig.params" :key="index" style="display: flex;justify-content: space-between;margin-right: 10px;">
                                    <el-form-item style="display: inline-block;margin-right: 10px;" :prop="'params.'+index+'.varname'" label="">
                                        <el-input style="width: 120px;" v-model="param.varname"></el-input>
                                    </el-form-item>
                                    <el-form-item style="display: inline-block;margin-right: 10px;" :prop="'params.'+index+'.datatype'" label="">
                                        <el-select style="width: 120px;" v-model="param.datatype" >
                                            <el-option :label="$t('jump.data')" value="data"></el-option>
                                            <el-option :label="$t('jump.url')" value="url"></el-option>
                                        </el-select>
                                    </el-form-item>
                                    <el-form-item style="display: inline-block;margin-right: 10px;" :prop="'params.'+index+'.dataname'" label="">
                                      <el-input v-if="param.datatype==='url'" style="width: 120px;" v-model="param.dataname"></el-input>
                                      <el-autocomplete v-else :fetch-suggestions="searchData" @input="filteDataInput($event,index)" style="width: 120px;" v-model="param.dataname">
                                      </el-autocomplete>
                                    </el-form-item>
                                    <el-form-item style="display: inline-block;width: 60px;text-align:right;">
                                        <i class="el-icon-circle-plus"
                                        style="cursor:pointer;padding-right:10px;font-size:18px;color:#409fff;line-height:30px"
                                        @click="addDomain()"
                                        v-if="disableAdd(index)"></i>
                                        <i class="iconfont bes-caozuo-shanchu"
                                        style="cursor:pointer;line-height:30px"
                                        @click="removeParams(param,index)"
                                        ></i>
                                </el-form-item>
                                </div>
                            </el-main>
                    </el-container>
                </el-form-item>
                <el-form-item >
                    <el-button type="primary" @click="submitForm('jumpForm')">{{$t('jump.submit')}}</el-button>
                    <el-button type="primary" @click="cancel('jumpForm')">{{$t('jump.cancel')}}</el-button>
                </el-form-item>
            </el-form>
        </el-dialog>
    </div>
</template>

<script>

export default {
  name: 'jumpForm',
  props: {
    item: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  computed: {

    disableAdd: function () {
      return function (index) {
        if (this.jumpConfig.params.length - 1 === index) {
          return true
        } else {
          return false
        }
      }
    },
    deleteAble: function () {
      if (this.jumpConfig.params.length === 1) {
        return false
      } else {
        return true
      }
    }
  },
  data () {
    let urlrules = [{ required: true, message: '请输入URL', trigger: 'blur' }, { validator: (rule, val, callback) => {
      val = val.toLowerCase()
      if (val.startsWith('http://') || val.startsWith('https://') || val.startsWith('/')) {
        if (val === 'http://' || val === 'https://') {
          callback(new Error('URL不合法!'))
        } else {
          callback()
        }
      } else {
        callback(new Error('URL不合法!'))
      }
    },
    trigger: 'blur' }]
    return {
      modeedit: false,
      showJumpDialog: false,
      jumpConfig: null,
      datas: [],
      index: 0,
      urlrules: urlrules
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
    filteDataInput (e, index) {
      if (e === '维度名') {
        this.jumpConfig.params[index].dataname = 'label'
      } else if (e === '维度值') {
        this.jumpConfig.params[index].dataname = 'value'
      }
    },
    searchData (queryString, cb) {
      // eslint-disable-next-line standard/no-callback-literal
      cb([
        {
          'value': this.$t('jump.dimname')
        },
        {
          'value': this.$t('jump.dimvalue')
        }])
    },
    namerules () {
      let rules = [{ required: true, message: this.$t('jump.inputName'), trigger: 'blur' }]
      let t = { validator: (rule, val, callback) => {
        let index = this.datas.findIndex((e) => {
          if (e.name === val) {
            return true
          } else {
            return false
          }
        })
        if (index >= 0) {
          if (this.index === -1 || this.index !== index) {
            callback(new Error(this.$t('jump.nameExists')))
            return
          }
        }
        callback()
      },
      trigger: 'blur' }
      rules.push(t)
      return rules
    },
    init () {
      let v = this.item.value || []
      if (typeof v === 'string') {
        v = JSON.parse(v)
      }
      this.datas = v || []
    },
    notifyChanged () {
      let newitem = JSON.parse(JSON.stringify(this.item))
      // newitem.value = this.datas
      this.$set(newitem, 'value', this.datas)
      this.$emit('jumpConfigChanged', newitem)
    },
    handleJumpDelete (row) {
      this.index = this.datas.indexOf(row)
      if (this.index >= 0) {
        this.datas.splice(this.index, 1)
        this.notifyChanged()
      }
    },
    handleJumpEdit (row) {
      this.index = -1
      this.datas.some((e, i) => {
        if (JSON.stringify(e) === JSON.stringify(row)) {
          this.index = i
          return true
        }
      })
      if (this.index >= 0) {
        this.modeedit = true
        this.jumpConfig = JSON.parse(JSON.stringify(this.datas[this.index]))
        this.showJumpDialog = true
      }
    },
    jumpshow (show) {
      this.showJumpDialog = show
    },
    addUrl () {
      this.jumpConfig = {
        name: '',
        type: 'url',
        url: '',
        target: '_self',
        params: [{
          varname: '',
          datatype: 'data',
          dataname: ''
        }]
      }
      this.index = -1
      this.showJumpDialog = true
    },
    filteNullParam () {
      let tem = JSON.parse(JSON.stringify(this.jumpConfig))
      let tobeadd = []
      tem.params.forEach((e, i) => {
        if (!(i > 0 && (e.varname === '' || e.dataname === ''))) {
          tobeadd.push(e)
        }
      })
      tem.params = tobeadd
      return tem
    },
    submitForm (refname) {
      this.$refs[refname].validate((valid) => {
        if (valid) {
          let t = this.filteNullParam()
          this.$refs[refname].resetFields()
          if (this.index >= 0) {
            // this.datas[this.index] = t
            this.$set(this.datas, this.index, t)
          } else {
            this.datas.push(t)
          }

          this.jumpConfig = null
          this.showJumpDialog = false
          this.notifyChanged()
        } else {
          return false
        }
      })
    },
    cancel (refname) {
      this.$refs[refname].resetFields()
      this.showJumpDialog = false
    },
    removeParams (item, disable) {
      const index = this.jumpConfig.params.indexOf(item)
      if (this.deleteAble) {
        if (index !== -1) {
          this.jumpConfig.params.splice(index, 1)
        }
      } else {
        this.jumpConfig.params[index].varname = ''
        this.jumpConfig.params[index].dataname = ''
      }
    },
    addDomain (disableAdd) {
      this.jumpConfig.params.push({
        varname: '',
        datatype: 'data',
        dataname: ''
      })
      this.$nextTick(() => {
        this.$refs.divparam.$el.scrollTop = this.$refs.divparam.$el.scrollHeight
      })
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-table--scrollable-x .el-table__body-wrapper {
  overflow-x: auto;
}
</style>

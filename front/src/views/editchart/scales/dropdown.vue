<template>
  <div class="dropdownroot">
    <div class="hassubs">
      <i :class='calcSort'></i>
      <span class="dropdown-name">{{dropdownname}}</span>
      <ul class="dropdown"
          :class="{'dropshow': !dropshow}">
        <li class="subs"
            @click="onclickname()">
          {{$t('common.rename')}}
        </li>
        <li class="subs hassubs" v-if="chartType !=='filter'">
          <span>{{$t('common.sort')}}</span><i class="iconfont bes-flot-icon-zhankai"
             style="color: #999999;float: right;transform: scale(.5);"></i>
          <ul class="dropdown">
            <li class="subs"
                :class="calcSortType(0)"
                @click="sortFn(0)">{{$t('common.defaultsort')}}</li>
            <li class="subs"
                :class="calcSortType(-1)"
                @click="sortFn(-1)">{{$t('common.ascendsort')}}</li>
            <li class="subs"
                :class="calcSortType(1)"
                @click="sortFn(1)">{{$t('common.descendsort')}}</li>
            <li class="subs"
                :class="calcSortType(-2)"
                @click="sortFn(-2)">{{$t('common.varsort')}}</li>
            <li class="subs"
                :class="calcSortType(0)"
                v-if="type!=='measure'"
                @click="showDsortDialog">{{$t('common.customsort')}}</li>
          </ul>
        </li>
        <li class="subs hassubs"
            v-if="scale && scale.type === 'date' && chartType !=='filter'">
          {{$t('common.format')}}<i class="iconfont bes-flot-icon-zhankai" style="color: #999999;float: right;transform: scale(.5);"></i>
          <ul class="dropdown formats">
            <li class="subs"
                :class="calcTogether(item)"
                v-for="item in options"
                :key="item.key"
                :value="item.value"
                :title="item.label"
                @click="formatFn(item)"
                type="sumtogether">{{item.label}}</li>
          </ul>
        </li>
        <li class="subs hassubs"
            v-if="type==='measure' && chartType !=='filter' ">
          {{$t('common.together')}}<i class="iconfont bes-flot-icon-zhankai"
             style="color: #999999;float: right;transform: scale(.5);"></i>
          <ul class="dropdown">
            <li class="subs"
                :class="calcTogether(item)"
                v-for="item in scaleFn"
                :key="item.id"
                :value="item.value"
                :title="item.name"
                @click="calcsFn(item)"
                type="sumtogether">{{item.name}}</li>
          </ul>
        </li>
      </ul>
      <el-dialog :title="$t('common.aliasName')"
                 :visible.sync="showDialog"
                 :append-to-body="true"
                 width="500px"
                 :close-on-click-modal="false">
        <div class="aliasName">
          <div class="float-placeholder">
            <el-input id="editchart-scales-aliasName"
                      v-model="aliasName"
                      v-focus
                      type="text" />
          </div>
        </div>
        <div slot="footer"
             class="dialog-footer">
          <el-button type="primary"
                     @click="onAliaClick()">{{$t('common.save')}}</el-button>
          <el-button @click="onCancel"
                     >{{$t('common.cancel')}}</el-button>
        </div>
      </el-dialog>
      <el-dialog :title="$t('common.customsort')"
                 :visible.sync="showCustomSortDialog"
                 :append-to-body="true"
                 width="500px"
                 :close-on-click-modal="false">
        <draggable :list="customSortValues"
                   class="list-group"
                   ghost-class='ghost'>
          <el-tag type="info"
                  v-for="item in customSortValues"
                  :key="item"
                  style="cursor: move;margin: 3px">
            {{item}}
          </el-tag>
        </draggable>
        <div slot="footer"
             class="dialog-footer">
          <el-button type="primary"
                     @click="onSortClick()">{{$t('common.save')}}</el-button>
          <el-button @click="onCancel"
                     type="primary">{{$t('common.cancel')}}</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'
import dataService from '@/api/data'
import draggable from 'vuedraggable'
import { fieldNameIsOk } from '@/utils/index'
import { formatDate } from '@/utils/commonDate'
export default {
  name: 'dropdown',
  props: {
    scale: {
      type: Object
    },
    type: {
      type: String
    },
    chartType: {
      type: String
    },
    srcdata: Array
  },
  data () {
    return {
      showDialog: false,
      aliasName: '',
      scaleFn: [],
      dropshow: false,
      customSortValues: [],
      showCustomSortDialog: false,
      options: []
    }
  },
  components: {
    draggable
  },
  computed: {
    calcSortType: function () {
      return function (item) {
        if (item === this.scale.sort) {
          return 'active'
        }
        return ''
      }
    },
    calcTogether: function () {
      return function (item) {
        if (item.value === this.scale.polyModel) {
          return 'active'
        }
        return ''
      }
    },
    dropdownname: function () {
      let name = this.scale.fieldName
      if (this.scale.aliasName && this.scale.aliasName !== '') {
        name = this.scale.aliasName
      }
      if (this.scale.polyModel && this.scale.polyModel !== '') {
        name = name + '(' + this.scale.polyModel + ')'
      }
      return name
    },
    calcSort: function () {
      if (this.scale.sort === -1) {
        return 'iconfont bes-shengxu'
      } else if (this.scale.sort === 1) {
        return 'iconfont bes-jiangxu'
      } else if (this.scale.sort === -2) {
        return 'iconfont bes-paixu'
      } else {
        return ''
      }
    }

  },
  created () {
    bus.$on('dropdownhide', data => {
      this.dropshow = false
    })
  },
  mounted () {
    this.getScalesFn()
    if (!this.scale.sort) {
      this.scale.sort = 0
      this.scale.sortTime = 0
    }
    if (this.type === 'measure') {
      if (!this.scale.polyModel || !this.scale.polyModel === '') {
        this.scale.polyModel = '总和'
      }
    }
    if (this.scale.type === 'date') {
      if (!this.scale.format || !this.scale.format === '') {
        this.scale.format = 'YMDHMS0'
      }
    }
    this.dropdownjsondata()

    this.getDateFormatTypes()
  },
  watch: {
    scale: {
      handler (val, oldVal) {
        // this.dropdownjsondata()
      },
      deep: true
    }
  },
  methods: {
    showDsortDialog () {
      let dataid = this.scale.dataid
      dataService._getDSDATA({ id: dataid, srcdata: JSON.stringify(this.srcdata || []) }).then(response => {
        let tmp = response.data.items || []
        if (typeof tmp === 'string') {
          tmp = JSON.parse(tmp)
        }

        if (tmp && tmp.length > 0) {
          this.customSortValues = []
          tmp.forEach(element => {
            let value = element[this.scale.fieldName]
            if (this.scale.format) {
              value = formatDate(value, this.scale.format)
            }
            if (this.customSortValues.indexOf(value) === -1) {
              this.customSortValues.push(value)
            }
          })
          if (
            this.scale.customSortValues !== null &&
            this.scale.customSortValues !== undefined
          ) {
            this.customSortValues.sort((a, b) => {
              return (
                this.scale.customSortValues.indexOf(a) -
                this.scale.customSortValues.indexOf(b)
              )
            })
          }
          this.showCustomSortDialog = true
        }
      })
    },
    onSortClick () {
      this.scale.sort = 2
      this.scale.sortTime = new Date().getTime()
      this.scale.customSortValues = this.customSortValues || []
      this.generateJson(this.genJsonData())
      this.showCustomSortDialog = false
    },
    showmenu () {
      if (this.dropshow) {
        this.dropshow = false
      } else {
        this.dropshow = true
      }
    },
    genJsonData: function () {
      if (this.type === 'dimention') {
        return {
          type: this.type,
          data: {
            fieldName: this.scale.fieldName,
            aliasName: this.scale.aliasName,
            sort: this.scale.sort,
            sortTime: this.scale.sortTime,
            type: this.scale.type,
            dataid: this.scale.dataid,
            format: this.scale.format,
            customSortValues: this.scale.customSortValues
          }
        }
      } else if (this.type === 'measure') {
        return {
          type: this.type,
          data: {
            fieldName: this.scale.fieldName,
            aliasName: this.scale.aliasName,
            sort: this.scale.sort,
            sortTime: this.scale.sortTime,
            polyModel: this.scale.polyModel,
            type: this.scale.type,
            dataid: this.scale.dataid,
            customSortValues: this.scale.customSortValues
          }
        }
      } else if (this.type === 'column') {
        return {
          type: this.type,
          data: {
            fieldName: this.scale.fieldName,
            aliasName: this.scale.aliasName,
            sort: this.scale.sort,
            sortTime: this.scale.sortTime,
            type: this.scale.type,
            dataid: this.scale.dataid,
            format: this.scale.format,
            customSortValues: this.scale.customSortValues
          }
        }
      }
    },
    dropdownjsondata () {
      this.generateJson(this.genJsonData())
    },
    generateJson (data) {
      bus.$emit('dropdownjsondata', data)
    },
    getScalesFn () {
      dataService._getScalesFn().then(res => {
        this.scaleFn = res.data.items
      })
    },
    calcsFn (item) {
      this.scale.polyModel = item.value
      this.generateJson(this.genJsonData())
    },
    formatFn (item) {
      this.scale.format = item.value
      this.generateJson(this.genJsonData())
    },
    sortFn (type) {
      this.scale.customSortValues = null
      this.scale.sort = type
      this.scale.sortTime = new Date().getTime()
      this.generateJson(this.genJsonData())
    },
    onAliaClick () {
      let flag = fieldNameIsOk(this.aliasName)
      if (!flag) {
        this.$message({
          message: this.$t('common.fieldNameRenameSupport'),
          duration: 3 * 1000,
          type: 'warning'
        })
        return
      }
      this.showDialog = false
      this.scale.aliasName = this.aliasName || ''
      this.generateJson(this.genJsonData())
    },
    onCancel () {
      this.showDialog = false
      this.showCustomSortDialog = false
    },
    onclickname () {
      this.aliasName = this.scale.aliasName || ''
      this.showDialog = true
    },
    getDateFormatTypes () {
      dataService._getDateFormatTypes().then(response => {
        let items = response.data.items
        let dateTypes = items
        if (dateTypes.length > 0) {
          this.options.push({ key: 'default', label: '默认', value: 'default' })
          dateTypes.forEach(e => {
            let tem = {
              label: e.name,
              value: e.value,
              key: e.value
            }
            this.options.push(tem)
          })
          this.options.push({ key: 'dateformatvar', label: '变量', value: 'dateformatvar' })
        }
      })
    }
  }

}
</script>

<style lang="scss" scoped>
.dropdownroot {
  .iconfont {
    position: relative;
    font-size: 12px;
    color: #4B6EEF;
    top: -8px;
    right: -2px;
  }
}

.dropdown .iconfont {
  position: relative;
  font-size: 12px;
  color: #4B6EEF;
  right: 6px;
  top: 0px;
}

.ic {
  margin: 0px 4px;
  font-size: 12px;
  color: #666;
  &:hover {
    color: #4B6EEF;
  }
}
.active {
  // color: #4B6EEF;
}
.dropdownroot {
  height: 28px;
  width: calc(100% - 24px);
  display: inline-block;
}
.hassubs {
  height: 100%;
  position: relative;
  li {
    list-style: none;
  }
  .dropdown {
    z-index: 10002;
    position: absolute;
    top: 20px;
    right: -6px;
    width: 100px;
    transition: ease-out 0.35s;
    border: 1px solid #d7d7d7;
    box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.12);
    background: #fff;
    border-radius: 4px;
    cursor: pointer;
  }
  .subs {
    position: relative;
    top: 0px;
    // width: 130px;
    border-left: none !important;
    padding-left: 10px;
    line-height: 25px;
    white-space: nowrap;
    &:hover {
      // color: #4B6EEF;
      background: #e6edf9;
    }
    &:hover i {
      color: #4B6EEF;
    }
  }
  .hassubs:hover .dropdown {
    display: inline;
    transition: ease-in 0.35s;
  }
  .hassubs .dropdown {
    position: absolute;
    width: 180px;
    display: none;
    top: 0px;
    left: 98px;
    transition: ease-out 0.35s;
    line-height: 25px;
  }
  .aliasName {
    display: flex;
    align-items: center;
    justify-content: center;

    .floatplaceholderfloat input {
      line-height: 3.4em;
    }
  }
}
.dropshow {
  display: none;
  transition: ease-in 0.35s;
}
.formats{
  max-height: 400px;
  overflow-y: auto;
  text-overflow: ellipsis;
  overflow-x: hidden;
}
.dropdown-name {
  font-size: 12px;
  color: #595959;
  padding-left: 10px;
  display: inline-block;
  //width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

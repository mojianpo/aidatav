<template>
  <div>
    <el-button @click="showDialog=!showDialog" size="mini" type="primary">选择预览文件</el-button>
    <table class="table">
      <tr v-for="(item,index) in [selected]"
          :key="index">
        <td v-text="item.name"
            :title="item.name"
            style="padding: 0 5px;overflow:hidden;text-overflow:ellipsis;"></td>
      </tr>
    </table>
    <el-dialog :title="$t('description.pagemockInfoLook')"
               :visible.sync="showDialog"
               width="1000px"
               style=""
               :close-on-click-modal="false">
      <div class="app-container">
        <div class="filter-container">
          <el-select :placeholder="$t('resourcePreview.groupId')"
                     v-model="page.t.groupId"
                     style="width:130px">
            <el-option v-for="item in groupIds"
                       :key="item.name"
                       :value="item.id"
                       :label="item.name" />
          </el-select>
          <el-input :placeholder="$t('mock.matrialname')"
                    v-model="page.t.name"
                    style="margin-left:10px;width:200px"
                    @keyup.enter.native="getList" />
          <el-select :placeholder="$t('mock.typeid')"
                     v-model="page.t.typeid"
                     clearable
                     style="margin-left:10px;width:130px">
            <el-option v-for="item in types"
                       :key="item.value"
                       :value="item.value"
                       :label="item.value" />
          </el-select>
          <el-button v-waves
                     icon="iconfont bes-icon-query"
                     type="primary"
                     style="margin-left:10px;"
                     @click="getList">{{
            $t('common.search')
          }}</el-button>
        </div>
        <el-table :data="lst"
                  style="height: 300px;overflow: auto;"
                  id="resourceInfoLst">
          <el-table-column label="选择"
                           align="center"
                           width="65">
            <template slot-scope="scope">
              <el-radio :label="scope.$index+1"
                        v-model="radios[scope.$index]"
                        @change.native="getCurrentRow(scope.row)"></el-radio>
            </template>
          </el-table-column>
          <el-table-column header-align="center"
                           sortable
                           align="left"
                           prop="name"
                           :label="$t('mock.matrialname')"
                           show-overflow-tooltip></el-table-column>
          <el-table-column header-align="center"
                           sortable
                           align="left"
                           prop="id"
                           :label="$t('mock.id')"
                           show-overflow-tooltip></el-table-column>
          <el-table-column header-align="center"
                           sortable
                           align="left"
                           prop="typeid"
                           :label="$t('mock.typeid')"></el-table-column>
        </el-table>
        <el-pagination @size-change="handleSizeChange"
                       @current-change="handleCurrentChange"
                       :current-page="page.curPage"
                       :page-sizes="[10, 50, 100, 200, 500]"
                       :page-size="page.pageSize"
                       layout="total,sizes,prev,pager,next,jumper,slot"
                       :total="page.totalCount">
          <slot>
            <export-data :opt="{ objId: 'resourceInfoLst' }"
                         @exportAction="exportAction" />
          </slot>
        </el-pagination>
      </div>
      <div slot="footer"
           class="dialog-footer">
           <el-button @click="onCancel" type="error">{{ $t("common.cancel") }}</el-button>
        <el-button @click="confirmClick" type="primary">{{ $t("common.ok") }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import service from '@/api/data'
export default {
  name: 'dialoginput',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'chooseRes', value: '' }
      }
    }
  },
  data () {
    return {
      activeNames: '',
      pdsdataList: [],
      showDialog: false,
      searchname: '',
      choosedfile: '',
      pickDsData: {},
      contenturl: '',
      groupIds: [],
      groupId: '',
      page: {
        curPage: 1,
        pageSize: 10,
        totalCount: 0,
        t: {
          ids: [],
          name: '',
          typeid: '',
          groupId: ''
        }
      },
      types: [],
      lst: [],
      selected: '',
      radio: '',
      radios: []
    }
  },
  computed: {
    calcClazz () {
      return item => {
        if (this.pickDsData.id === item.id) {
          return 'active item itemargin'
        } else {
          return 'none item itemargin'
        }
      }
    }
  },
  created () {
    this.getGroups()
    this.getTypes()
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
  mounted () {},
  methods: {
    init () {
      if (this.item && this.item.value && this.item.value !== '') {
        this.selected = JSON.parse(this.item.value)
      }
    },
    getCurrentRow (row) {
      this.selected = row
      this.radios = this.lst.map((e, i) => {
        if (JSON.stringify(e) === JSON.stringify(this.selected)) {
          return i + 1
        } else {
          return false
        }
      })
      // editDate: 1614600576165
      // fullUrl: "http://localhost:8888/datacool-dvc/pagemock//bes/pm/image/1614600576116.png"
      // groupId: "default"
      // id: "c037c3b665204f8da1ef0a11c9c90bf2"
      // name: "_1611039821037"
      // tenantId: "bes"
      // typeid: "image"
      // url: "/bes/pm/image/1614600576116.png"
    },
    exportAction () {
      service._exportList()
    },
    handleCurrentChange (val) {
      this.page.curPage = val
      this.getList()
    },
    handleSizeChange (val) {
      this.page.pageSize = val
      this.getList()
    },
    getTypes () {
      service._types().then(response => {
        this.types = response.data.items || []
      })
    },
    getGroups () {
      service._getResGroupList().then(response => {
        this.groupIds = response.data.items || []
        if (this.groupIds.length > 0) {
          this.groupIds = this.groupIds.map(e => {
            return e
          })
          this.page.t.groupId = this.groupIds[0].id
        }
        this.getList()
      })
    },
    getList () {
      service._getResList(this.page).then(response => {
        this.lst = response.data.page.lst
        this.radios = this.lst.map((e, i) => {
          if (JSON.stringify(e) === JSON.stringify(this.selected)) {
            return i + 1
          } else {
            return false
          }
        })
        this.page.curPage = response.data.page.curPage
        this.page.pageSize = response.data.page.pageSize
        this.page.totalCount = response.data.page.totalCount
      })
    },
    findField (val) {
      if (val.trim() === '') {
        return this.pdsdataList
      } else {
        this.pdsdataList = this.pdsdataList.map(v => {
          if (v.dataLst) {
            let tem = v.dataLst.filter(item => {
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
      }
    },
    onCancel () {
      this.showDialog = false
    },
    confirmClick () {
      this.showDialog = false
      this.notifyChanged()
    },
    notifyChanged () {
      let item = { key: this.item.key, value: JSON.stringify(this.selected || '') }
      this.$emit('dialoginputChanged', item)
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 0px; // calc(100vh - 120px)
}
.active {
  color: #4B6EEF;
}
.item {
  cursor: pointer;
}
.itemargin {
  margin-left: 20px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}

::v-deep #resourceInfoLst  .el-table__body-wrapper table tbody tr td:first-child .el-radio__label{
  color: transparent !important;
}
::v-deep .el-table:before {
  height: 0px;
}
</style>

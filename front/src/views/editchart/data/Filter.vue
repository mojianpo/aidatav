<template>
  <div class="editchart-filter">
    <span class="filter-title">{{ $t('common.filter') }}</span>
    <dragable 
      v-model="filters"
      :group="{name: 'col',pull: true, put: true}"
      :class="filters.length === 0 ? 'editchart-scales--drag-null' : ''"
      class="editchart-scales--drag"
      @add="onadd"
      @change="handleColChange"
      @end="handlend">
      <div v-for="col in filters"
        class="editchart-scales--dimention act"
        :key="col.id">
          <span style="display: flex;">
            <!-- <i :class="`iconfont bes-f-${col.type}`" style="font-size: 12px;margin-top: 1px;"></i> -->
            <span style="padding-left: 10px;">{{ col.fieldName || '' }}</span>
          </span>
          <i class="iconfont bes-icon-shezhi filterbutton" @click="makeFilter(col)"></i>
      </div>
    </dragable>
    <bes-filter-choose
      :filter="filter"
      :srcdata="srcdata"
      :isShowDialog="isShowDialog"
      :isFirstAdd="isFirstAdd"
      @tclose="tclose"
      @delColByName="delColByName"
      @filterbean="filterbean"
      @cleanfilter="cleanfilter"
      ref="BesFilterChoose"
    />
  </div>
</template>

<script>
import dragable from 'vuedraggable'
import bus from '@/utils/bus.js'
import BesFilterChoose from './FilterChoose.vue'
import _ from 'lodash'
export default {
  name: 'Filters',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  computed: {
    srcdata () {
      if (this.dataJson && this.dataJson.ds) {
        return this.dataJson.ds.srcdata || []
      }
      return []
    }
  },
  watch: {
    /**
     * fieldname  type
     */
    filters: function (val) {
      this.handleRepeat(val, 'filters')
    },
    'dataJson.ds.filters': {
      handler (val, oldVal) {
        if (this.dataJson.ds.filters) {
          this.filters = this.dataJson.ds.filters
        }
      },
      deep: true,
      immediate: true
    }
  },
  data () {
    return {
      filter: {},
      filters: [],
      isShowDialog: false,
      isFirstAdd: true
    }
  },
  methods: {
    handlend (evt) {
      if (evt.oldIndex === evt.newIndex) {
        this.delCol(this.filters[evt.oldIndex])
      }
    },
    cleanfilter (filterType) {
      let cur = _.cloneDeep(this.filter)
      const tem = (({ dataid, fieldName, type }) => ({
        dataid,
        fieldName,
        type
      }))(cur)
      tem.filterType = filterType
      this.filter = tem
    },
    delCol (item) {
      let pos = this.filters.indexOf(item)
      if (pos > -1) {
        this.filters.splice(pos, 1)
        this.filter = {}
        let attrs = null
        if (this.dataJson.type === 'filter') {
          if (this.dataJson.attrs) {
            this.dataJson.attrs.forEach(e => {
              if (e.key === 'filterValue') {
                e.value = {}
              }
            })
            attrs = this.dataJson.attrs
          }
        }

        bus.$emit('dataJson', { filters: this.filters })
        bus.$emit('dataJson', { attrs: attrs })
      }
    },
    delColByName (name) {
      let pos = -1
      this.filters.forEach((item, index) => {
        if (item.fieldName === name) {
          pos = index
        }
      })
      if (pos > -1) {
        this.filters.splice(pos, 1)
        let attrs = null
        if (this.dataJson.type === 'filter') {
          if (this.dataJson.attrs) {
            this.dataJson.attrs.forEach(e => {
              if (e.key === 'filterValue') {
                e.value = {}
              }
            })
            attrs = this.dataJson.attrs
          }
        }

        bus.$emit('dataJson', { filters: this.filters })
        bus.$emit('dataJson', { attrs: attrs })
      }
    },
    filterbean (data) {
      let curin = 0
      let fsame = this.filters.find(function (e, index) {
        curin = index
        return e.fieldName === data.fieldName
      })
      if (fsame) {
        this.filters[curin] = _.cloneDeep(data)
      }

      let attrs = null
      if (this.dataJson.type === 'filter') {
        if (this.dataJson.attrs) {
          this.dataJson.attrs.forEach(e => {
            if (e.key === 'filterValue') {
              e.value = {}
            }
          })
          attrs = this.dataJson.attrs
        }
      }

      bus.$emit('dataJson', { filters: this.filters })
      bus.$emit('dataJson', { attrs: attrs })
    },
    tclose () {
      this.filter = {}
      this.isShowDialog = false
    },
    makeFilter (col) {
      this.filter = col
      this.isShowDialog = true
      this.isFirstAdd = false
    },
    onadd (e) {
      const col = this.filters[e.newIndex]
      if (this.dataJson.type === 'filter') {
        let c = this.dataJson.ds.c || []
        if (c.length > 0 && c[c.length - 1].type === 'number') {
          if (this.filters.length > 0) {
            this.filters = []
            return
          }
        }
      }

      const exCol = this.dataJson.ds.filters.find(e => {
        return e.fieldName === col.fieldName
      })
      if (!exCol) {
        this.filter = _.cloneDeep(this.filters[e.newIndex])
        this.isShowDialog = true
        this.isFirstAdd = true
      }
    },
    handleColChange () {},
    handleRepeat (val, name) {
      let tmp = []
      let arr = []
      for (let item of val) {
        if (tmp.indexOf(item.fieldName) >= 0) {
          continue
        } else {
          tmp.push(item.fieldName)
        }
        arr.push(item)
      }
      if (arr.length !== val.length) {
        this[name] = arr
        this.$message({
          message: this.$t('common.sameField'),
          duration: 3 * 1000,
          type: 'warning'
        })
        return false
      } else {
        return true
      }
    }
  },
  components: {
    dragable,
    BesFilterChoose
  }
}
</script>

<style lang="scss" scoped>
.editchart-filter {
  margin-bottom: 20px;
}
.filter-title {
  display: inline-block;
  font-size: 12px;
  color: #262626;
  line-height: 16px;
  margin-bottom: 10px;
}
.editchart-scales--drag {
  // padding: 10px 0;
}
.editchart-scales--drag .act {
  border: 1px solid rgba(0, 0, 0, 0);
  margin-bottom: 6px;
}
::v-deep .editchart-scales--drag .act:hover {
  border: 1px solid #4b6eef;
}
.editchart-scales--drag-null {
  padding: 0;
  height: 28px;
  background: rgba(0,0,0,0.04);
  border: 1px dashed rgba(0,0,0,0.15);
  border-radius: 2px;
}
.editchart-scales--drag-null::before  {
  content: '拖动字段至此处';
  font-size: 12px;
  line-height: 28px;
  color: #595959;
  display: flex;
  justify-content: center;
  align-items: center;
}
.act {
  cursor: pointer;
  height: 28px;
  line-height: 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .filterbutton {
    height: 28px;
    width: 24px;
    position: relative;
    &::before {
      content: url('../../../assets/icons/set.svg');
      position: absolute;
      top: 1px;
    }
  }
}
::v-deep .el-collapse-item__content {
  padding-bottom: 0px !important;
}
.editchart-scales--dimention {
  span {
    vertical-align: middle;
    height: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    color: #595959;
  }
  .bes-icon-shezhi {
    cursor: pointer;
  }
}
</style>

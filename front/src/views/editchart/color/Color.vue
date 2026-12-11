<template>
  <div class="editchart-color">
    <span class="color-title">{{ $t('common.color') }}</span>
    <dragable
      v-model="colors"
      :group="{name: 'col',pull: true, put: true}"
      :class="colors.length === 0 ? 'editchart-scales--drag-null' : ''"
      class="editchart-scales--drag"
      @add="onadd"
      @change="handleColChange"
      @end="handlend"
    >
      <div class="editchart-scales--dimention act" v-for="col in colors" :key="col.id">
        <span style="display: flex;">
          <!-- <i :class="`iconfont bes-f-${col.type}`" style="font-size: 12px;"></i> -->
          <span style="margin-left: 10px;">{{col.fieldName || ''}}{{showPolyModel(col)}}</span>
        </span>
        <i class="iconfont bes-icon-shezhi filterbutton" @click="makeFilter(col)"></i>
      </div>
    </dragable>
    <color-choose :isShowDialog="isShowDialog"
                  :color="colorChoose"
                  @dataJsonColor="dataJsonColor"
                  @cclose="cclose"
                  :isFirstAdd="isFirstAdd"
                  @delColByName="delColByName"
                  ref="colorchoose">
    </color-choose>
  </div>
</template>

<script>
import dragable from 'vuedraggable'
import colorChoose from './ColorChoose'
import service from '@/api/data'
import bus from '@/utils/bus.js'
import { formatTimestamp } from '@/utils/index'

export default {
  name: 'Colors',
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    },
    colorMax: {
      type: Number,
      default: function () {
        return 0
      }
    },
    colorFieldTypes: {
      type: Array,
      default: function () {
        return []
      }
    }
  },
  watch: {
    colors: {
      handler (val, oldVal) {
        this.handleRepeat(val, 'colors')
      },
      deep: true
    },
    'dataJson.colors': {
      handler (val, oldVal) {
        if (this.dataJson.colors) {
          this.colors = this.dataJson.colors
        }
      },
      deep: true,
      immediate: true
    }
  },
  data () {
    return {
      isShowDialog: false,
      colors: [],
      colorMode: {},
      colorChoose: {
        type: '',
        fieldName: '',
        _fieldName: '',
        stringsetting: [],
        numbersetting: {
          polyModel: '总和',
          startColor: '#fff',
          endColor: '#000'
        }
      },
      isFirstAdd: true
    }
  },
  methods: {
    handlend (evt) {
      if (evt.oldIndex === evt.newIndex) {
        this.delCol(this.colors[evt.oldIndex])
      }
    },
    dataJsonColor (val) {
      // {aliasName: undefined
      //   sort: 0
      //   sortTime: 0}
      const exCol = this.colors.find(e => {
        return e.fieldName === val.fieldName
      })
      if (exCol) {
        Object.assign(exCol, val)
        exCol._fieldName = exCol.fieldName
        bus.$emit('dataJson', { colors: this.colors })
      }
    },
    cclose () {
      this.isShowDialog = false
    },
    getStringData (col) {
      service
        ._getCommonfilter({
          dataid: this.dataJson.ds.dataid,
          fieldName: col.fieldName,
          srcdata: JSON.stringify(this.dataParam.dataJson.ds.srcdata || [])
        })
        .then(response => {
          this.commonFilterData = response.data.items
          const tem = this.commonFilterData.map(e => {
            if (col.type === 'date') {
              e = formatTimestamp(e)
            }
            return { fieldvalue: e, color: '#1F73D5' }
          })
          this.colorChoose.stringsetting = tem
          Object.assign(this.colorChoose, col)
          this.$refs.colorchoose.handleValue(this.colorChoose)
          this.isShowDialog = true
        })
    },
    getNumberData (col) {
      this.colorChoose.numbersetting = {
        polyModel: '总和',
        startColor: '#fff',
        endColor: '#1F73D5'
      }
      Object.assign(this.colorChoose, col)
      this.$refs.colorchoose.handleValue(this.colorChoose)
      this.isShowDialog = true
    },
    tclose () {
      this.isShowDialog = false
    },
    delCol (item) {
      let pos = this.colors.indexOf(item)
      if (pos > -1) {
        this.colors.splice(pos, 1)
        this.colorChoose = {}
        bus.$emit('dataJson', { colors: this.colors })
      }
    },
    delColByName (name) {
      let pos = -1
      this.colors.forEach((item, index) => {
        if (item.fieldName === name) {
          pos = index
        }
      })
      if (pos > -1) {
        this.colors.splice(pos, 1)
        this.colorChoose = {}
      }
    },
    makeFilter (col) {
      const exCol = this.colors.find(e => {
        return e.fieldName === col.fieldName
      })
      this.$refs.colorchoose.handleValue(exCol)
      this.showDialog(exCol)
      this.isShowDialog = true
      this.isFirstAdd = false
    },
    onadd (e) {
      const col = this.colors[e.newIndex]
      if (col.stringsetting) {
        delete col.stringsetting
      }
      if (col.numbersetting) {
        delete col.numbersetting
      }
      if (this.colorMax === 0) {
        this.$message({
          message: this.$t('common.colorNotSupport'),
          duration: 3 * 1000,
          type: 'warning'
        })
        return
      }

      if (col && this.colorFieldTypes.indexOf(col.type) === -1) {
        if (this.colors.length > 0) {
          this.colors.splice(e.newIndex, 1)
        }
        this.$message({
          message: this.$t('common.colorTypeNotSupport'),
          duration: 3 * 1000,
          type: 'warning'
        })
        return
      }
      if (this.colors.length - 1 >= this.colorMax && this.colorMax !== -1) {
        if (this.colorMax > 0) {
          if (this.colors.length > 0) {
            this.colors.splice(e.newIndex, 1)
          }
        }
        this.$message({
          message: this.$t('common.colorMax'),
          duration: 3 * 1000,
          type: 'warning'
        })
      } else {
        if (col) {
          const exCol = this.dataJson.colors.find(e => {
            return e.fieldName === col.fieldName
          })
          if (!exCol) {
            this.showDialog(col)
            this.isFirstAdd = true
          }
        }
      }
    },
    showDialog (col) {
      if (col.type === 'string' || col.type === 'date') {
        this.getStringData(col)
      } else if (col.type === 'number') {
        this.getNumberData(col)
      }
    },
    handleColChange (evt) {
      if (evt.removed) {
        bus.$emit('dataJson', { colors: this.colors })
      }
    },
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
      if (val.length !== arr.length) {
        this[name] = arr
        this.$message({
          message: this.$t('common.sameField'),
          duration: 3 * 1000,
          type: 'warning'
        })
      }
    }
  },
  computed: {
    showPolyModel () {
      return function (col) {
        if (col.numbersetting && col.numbersetting.polyModel && col.numbersetting.polyModel !== '') {
          return '(' + col.numbersetting.polyModel + ')'
        } else {
          return ''
        }
      }
    }
  },
  components: {
    dragable,
    colorChoose
  }
}
</script>

<style lang="scss" scoped>
.editchart-color {
  margin-bottom: 20px;
}
.color-title {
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
    color: #595959;
    vertical-align: middle;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
  }
  .bes-icon-shezhi {
    cursor: pointer;
  }
}
::v-deep .el-color-picker__trigger {
  padding: 7px;
}
::v-deep .el-color-picker--mini .el-color-picker__trigger {
  height: 32px;
  width: 60px;
}
::v-deep .el-color-picker__color {
  height: 16px;
  width: 16px;
  border-radius: 0px;
  border-color: #d7d7d7;
}
::v-deep .el-color-picker__icon {
  color: #999 !important;
  left: 80%;
  font-size: 17px;
  font-weight: bold;
}
</style>

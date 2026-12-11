<template>
  <div class="editchart-scales">
    <section v-if="dmc.dMax!==0">
      <template v-if="dmc.dMax!==0">
        <div :class="calcDC(dmc)">
          <dimention @onadd="onadd"
                     @handleColChange="handleColChange"
                     @deleteCol="deleteCol"
                     @updateCol="updateCol"
                     :title="calcTitle(dmc,'d')"
                     :dataJson="dataJson"
                     ref="dimention" />
        </div>
      </template>
    </section>
    <i class="hr"
       v-if="dmc.dMax!==0 && dmc.cMax!==0"></i>
    <section v-if="dmc.cMax!==0">
      <template v-if="dmc.cMax!==0">
        <div :class="calcDC(dmc)">
          <column @onadd="onadd"
                  @handleColChange="handleColChange"
                  @deleteCol="deleteCol"
                  @updateCol="updateCol"
                  :dataJson="dataJson"
                  :title="calcTitle(dmc,'c')"
                  ref="column" />
        </div>
      </template>
    </section>
    <i class="hr"
       v-if="dmc.dMax!==0 || dmc.cMax!==0"></i>
    <section v-if="dmc.mMax!==0">
      <template v-if="dmc.mMax!==0">
        <div class="flexbottom">
          <measure @onadd="onadd"
                   @handleColChange="handleColChange"
                   @deleteCol="deleteCol"
                   @updateCol="updateCol"
                   :title="calcTitle(dmc,'m')"
                   :dataJson="dataJson"
                   ref="measure" />
        </div>
      </template>
    </section>
  </div>
</template>

<script>
import column from './column.vue'
import dimention from './dimention.vue'
import measure from './measure.vue'
import bus from '@/utils/bus.js'
import _ from 'lodash'

export default {
  name: 'Scales',
  props: {
    dmc: {
      type: Object,
      default: function () {
        return {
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
        }
      }
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  components: {
    column,
    dimention,
    measure
  },
  data () {
    return {
      // 注意去重
      d: [],
      m: [],
      c: []
    }
  },
  computed: {
    calcDC () {
      return function (dmc) {
        // if (dmc.cMax !== 0) {
        //   return 'flex50'
        // } else {
        //   return 'flex100'
        // }
        return 'flex100'
      }
    },
    calcTitle () {
      return function (dmc, type) {
        var ss = dmc.scales()
        for (let item of ss) {
          if (item.type === type) {
            return this.$t('common.' + item.label)
          }
        }
      }
    }
  },
  // name  type   nullfilter
  methods: {
    getFieldJson (data) {
      if (data.type === 'dimention') {
        let same = this.d.find(function (e) {
          return e.fieldName === data.data.fieldName
        })
        if (same) {
          _.merge(same, data.data)
        } else {
          this.d.push(data.data)
        }
        this.dataJsonEmit({ d: this.d })
      } else if (data.type === 'measure') {
        let same = this.m.find(function (e) {
          return e.fieldName === data.data.fieldName
        })
        if (same) {
          _.merge(same, data.data)
        } else {
          this.m.push(data.data)
        }
        this.dataJsonEmit({ m: this.m })
      } else if (data.type === 'column') {
        let same = this.c.find(function (e) {
          return e.fieldName === data.data.fieldName
        })
        if (same) {
          _.merge(same, data.data)
        } else {
          this.c.push(data.data)
        }
        this.dataJsonEmit({ c: this.c })
      }
    },
    deleteCol (col, type, name) {
      let tem = []
      this.$refs[type][name].forEach(e => {
        if (e !== col) {
          tem.push(e)
        }
      })
      this.$refs[type][name] = tem
      if (type === 'measure') {
        this.dataJsonEmit({ m: tem })
      } else if (type === 'dimention') {
        this.dataJsonEmit({ d: tem })
      } else if (type === 'column') {
        this.dataJsonEmit({ c: tem })
      }
    },
    onadd (e) {},
    handleColChange (e) {},
    updateCol (data) {
      let type = data.type
      let tem = data.data
      if (type === 'measure') {
        this.dataJsonEmit({ m: tem })
      } else if (type === 'dimention') {
        this.dataJsonEmit({ d: tem })
      } else if (type === 'column') {
        this.dataJsonEmit({ c: tem })
      }
    },
    dataJsonEmit (data) {
      bus.$emit('dataJson', data)
    },
    handleRepeat (val, name, type) {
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
        this.$refs[type][name] = arr
        this.$message({
          message: this.$t('common.sameField'),
          duration: 3 * 1000,
          type: 'warning'
        })
      }
    }
  },
  mounted () {
    bus.$on('dropdownjsondata', data => {
      this.getFieldJson(data)
    })
    window.onclick = e => {
      if (!e.target.matches('.hideui') && !e.target.matches('.dropdown')) {
        bus.$emit('dropdownhide', false)
      }
    }
  },
  watch: {
    dataJson: {
      handler (val, oldVal) {
        if (this.dataJson.ds.d) {
          this.d = JSON.parse(JSON.stringify(this.dataJson.ds.d))
        }
        if (this.dataJson.ds.c) {
          this.c = JSON.parse(JSON.stringify(this.dataJson.ds.c))
        }
        if (this.dataJson.ds.m) {
          this.m = JSON.parse(JSON.stringify(this.dataJson.ds.m))
        }
      },
      deep: true,
      immediate: true
    }
  }
}
</script>

<style lang="scss" scoped>
.editchart-scales {
  hr {
    width: 100%;
    height: 1px;
    background-color: rgb(72, 72, 72);
  }
  .flex100 {
    flex: 0 0 100%;
  }
  .flex50 {
    flex: 0 0 50%;
  }
  .flexbottom {
    flex: 0 0 100%;
  }
}
.ghost-class {
  color: #fff;
  background: yellow;
}
::v-deep .drgadiv {
  margin-bottom: 20px;
}
::v-deep .title {
  display: inline-block;
  font-size: 12px;
  color: #262626;
  line-height: 16px;
  margin-bottom: 10px;
}
::v-deep .editchart-scales--drag {
  // margin-bottom: 6px;
}
::v-deep .editchart-scales--drag .dmc {
  cursor: pointer;
  height: 28px;
  line-height: 28px;
  border: 1px solid rgba(0, 0, 0, 0);
  border-radius: 2px;
  margin-bottom: 6px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
::v-deep .editchart-scales--drag .dmc:hover {
  border: 1px solid #4b6eef;
  // .dropdownroot {
  //   width: calc(100% - 24px);
  // }
  // .setbutton {
  //   display: block;
  // }
}
.hr {
  height: 1px;
  width: 100%;
  background-color: #e6e6e6;
}

::v-deep .setbutton {
  height: 28px;
  width: 24px;
  position: relative;
  &::before {
    content: url('../../../assets/icons/set.svg');
    position: absolute;
    top: 1px;
  }
}

::v-deep {
  .editchart-scales--drag-null {
    padding: 0;
    height: 28px;
    background: rgba(0, 0, 0, 0.04);
    border: 1px dashed rgba(0, 0, 0, 0.15);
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
}
</style>

<template>
  <div class="treemap-panel">
    <div class="treemap-panel-inner">
      <div>
        <el-select v-model="curp"
                   placeholder="Select"
                   size="mini"
                   @change="changeProvince(true)">
          <el-option v-for="item in ps"
                     :key="item.code"
                     :label="item.name"
                     :value="item.code">
          </el-option>
        </el-select>
      </div>
      <div>
        <el-select v-model="curc"
                   size="mini"
                   @change="changeCity(true)"
                   placeholder="">
          <el-option v-for="item in cs"
                     :key="item.code"
                     :label="item.name"
                     :value="item.code">
          </el-option>
        </el-select>
      </div>
      <div>
        <el-select v-model="curd"
                   size="mini"
                   placeholder="">
          <el-option v-for="item in ds"
                     :key="item.code"
                     :label="item.name"
                     :value="item.code">
          </el-option>
        </el-select>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: 'MapTree',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'maptree', value: '100000' }
      }
    }
  },
  data () {
    return {
      curp: '',
      curc: '',
      curd: '',
      ps: [],
      cs: [],
      ds: []
    }
  },
  watch: {
    item: {
      handler (val, oldVal) {
        this.pcChanged()
      },
      deep: true,
      immediate: true
    },
    curp: {
      handler (val, oldVal) {
        if (this.curp !== undefined) {
          this.notifyChanged()
        }
      },
      deep: true
    },
    curc: {
      handler (val, oldVal) {
        if (this.curc !== undefined) {
          this.notifyChanged()
        }
      },
      deep: true
    },
    curd: {
      handler (val, oldVal) {
        if (this.curd !== undefined) {
          this.notifyChanged()
        }
      },
      deep: true
    }
  },
  created () {
    this.ps = window.g.maps
    if (this.curp === '' && this.ps.length > 0) {
      this.curp = this.ps[0].code
      this.notifyChanged()
    }
  },
  computed: {},
  mounted () {},
  beforeDestroy () {},
  methods: {
    notifyChanged () {
      let newitem = JSON.parse(JSON.stringify(this.item))
      let v = this.curp + ',' + this.curc + ',' + this.curd
      newitem.value = v
      this.$emit('mapTreeChanged', newitem)
    },
    pcChanged () {
      if (this.item) {
        let vs = this.item.value.split(',')
        this.curp = vs[0]
        if (vs[0] === 'china') {
          this.cs = []
          this.ds = []
          this.curc = ''
          this.curd = ''
        } else if (vs.length > 2) {
          this.curc = vs[1]
          this.curd = vs[2]
        } else if (vs.length > 1) {
          this.curc = vs[1]
          this.curd = ''
        }
        this.changeProvince(false)
      }
    },
    changeProvince (force) {
      if (!this.ps || this.ps.length === 0) {
        this.ps = window.g.maps
      }
      for (let item of this.ps) {
        if (item.code === this.curp) {
          this.cs = item.children || []
          if (this.cs.length > 0 && this.cs[0].code !== '') {
            this.cs.unshift({ code: '', name: '', level: '' })
          }
          if (force) {
            this.curc = ''
            this.curd = ''
          }
          break
        }
      }
      this.changeCity(force)
    },
    changeCity (force) {
      for (let item of this.cs) {
        if (item.code === this.curc) {
          this.ds = item.children || []
          if (this.ds.length > 0 && this.ds[0].code !== '') {
            this.ds.unshift({ code: '', name: '', level: '' })
          }
          if (force) {
            this.curd = ''
          }
          break
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.treemap-panel {
  margin: 0;
  padding: 0;
  display: block;
  font-size: 12px;
}
</style>

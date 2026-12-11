<template>
  <div class="drgadiv">
    <label class="title">{{title}}</label>
    <dragable
      v-model="scales"
      :group="{name: 'col',pull: 'clone', put: true}"
      :class="scales.length === 0 ? 'editchart-scales--drag-null' : ''"
      handle=".editchart-scales--column"
      class="editchart-scales--drag column"
      @add="onadd"
      @change="handleColChange"
      @update="datadragEnd"
      @end="handlend"
    >
      <div
        class="editchart-scales--column dmc"
        v-for="(col,index) in scales"
        :key="col.id"
      >
        <dropdown
          :scale="col"
          ref="dropdownmenu"
          type="column"
          :srcdata="srcdata"
          :chartType="dataJson.type"
        />
        <i @click="showmenu(index)" class="iconfont bes-icon-shezhi hideui setbutton"></i>
      </div>
    </dragable>
  </div>
</template>

<script>
import dropdown from './dropdown.vue'
import dragable from 'vuedraggable'
import bus from '@/utils/bus.js'

export default {
  name: 'column',
  components: {
    dropdown,
    dragable
  },
  props: {
    title: {
      type: String,
      default: function () {
        return this.$t('common.column')
      }
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  watch: {
    scales: {
      handler (val, oldVal) {
        this.$parent.handleRepeat(val, 'scales', 'column')
      },
      deep: true
    },
    dataJson: {
      handler (val, oldVal) {
        this.scales = JSON.parse(JSON.stringify(this.dataJson.ds.c))
      },
      deep: true,
      immediate: true
    }
  },
  data () {
    return {
      scales: []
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
  methods: {
    handlend (evt) {
      if (
        evt.oldIndex === evt.newIndex ||
        evt.to.className !== evt.from.className
      ) {
        this.$emit('deleteCol', this.scales[evt.oldIndex], 'column', 'scales')
      }
    },
    showmenu (index) {
      bus.$emit('dropdownhide')
      this.$refs.dropdownmenu[index].showmenu()
    },
    onadd (e) {
      let data = { e: e, type: 'column', data: this.scales }
      this.$emit('onadd', data)
      if (this.dataJson.type === 'filter') {
        if (this.scales.length > 0 && this.scales[this.scales.length - 1].type === 'number') {
          if (this.dataJson.ds && this.dataJson.ds.filters && this.dataJson.ds.filters.length > 0) {
            this.dataJson.ds.filters = []
          }
        }
      }
    },
    handleColChange (e) {
      // let data = { e: e, type: 'column', data: this.scales }
      // this.$emit('handleColChange', data)
    },
    datadragEnd (e) {
      let data = { e: e, type: 'column', data: this.scales }
      this.$emit('updateCol', data)
    }
  }
}
</script>

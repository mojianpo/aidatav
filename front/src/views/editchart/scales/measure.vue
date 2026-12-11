<template>
  <div class="drgadiv">
    <span class="title">{{title}}</span>
    <dragable
      v-model="scales"
      :group="{name: 'col',pull: 'clone', put: true}"
      :class="scales.length === 0 ? 'editchart-scales--drag-null' : ''"
      handle=".editchart-scales--measure"
      class="editchart-scales--drag measure"
      @add="onadd"
      @update="datadragEnd"
      @change="handleColChange"
      @end="handlend"
    >
      <div
        class="editchart-scales--measure dmc"
        v-for="(col, index) in scales"
        :key="col.id"
      >
        <dropdown :scale="col" ref="dropdownmenu" type="measure" :chartType="dataJson.type" :srcdata="srcdata" />
        <i @click="showmenu(index)"  v-if="dataJson.type !== 'histogram'" class="iconfont bes-icon-shezhi hideui setbutton"></i>
      </div>
    </dragable>
  </div>
</template>

<script>
import dropdown from './dropdown.vue'
import dragable from 'vuedraggable'
import bus from '@/utils/bus.js'

export default {
  name: 'measure',
  components: {
    dropdown,
    dragable
  },
  props: {
    title: {
      type: String,
      default: function () {
        return this.$t('common.measure')
      }
    },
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
    scales: {
      handler (val, oldVal) {
        this.$parent.handleRepeat(val, 'scales', 'measure')
      },
      deep: true
    },
    dataJson: {
      handler (val, oldVal) {
        this.scales = JSON.parse(JSON.stringify(this.dataJson.ds.m))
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
  methods: {
    handlend (evt) {
      if (
        evt.oldIndex === evt.newIndex ||
        evt.to.className !== evt.from.className
      ) {
        this.$emit('deleteCol', this.scales[evt.oldIndex], 'measure', 'scales')
      }
    },
    showmenu (index) {
      bus.$emit('dropdownhide')
      this.$refs.dropdownmenu[index].showmenu()
    },
    onadd (e) {
      let data = { e: e, type: 'measure', data: this.scales }
      this.$emit('onadd', data)
    },
    handleColChange (e) {
      let data = { e: e, type: 'measure', data: this.scales }
      this.$emit('handleColChange', data)
    },
    datadragEnd (e) {
      let data = { e: e, type: 'measure', data: this.scales }
      this.$emit('updateCol', data)
    }
  }
}
</script>

<template>
  <div class="splittable-chart"
       :ref="ref">
           <infinite-split-table :tree_data="tree_data" :deep="0" :mergedConfig="mergedConfig"></infinite-split-table>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import InfiniteSplitTable from '@/components/InfiniteSplitTable/index.vue'

export default {
  name: 'splitTableChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'splittable',
      defaultConfig: {
        data: []
      },
      mergedConfig: null,
      dataParam: {},
      tree_data: {},
      deep: 0
    }
  },
  updated () {},
  computed: {
    for_data () {
      let type = this.tree_data.type
      let data = this.tree_data.data
      let result = []
      if (type === 'row') {
        result.push(data)
      } else if (type === 'column') {
        for (let i = 0; i < data.length; i++) {
          result.push([data[i]])
        }
      }
      return result
    }
  },
  watch: {},
  components: {
    InfiniteSplitTable
  },
  created () {},
  mounted () {},
  methods: {
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.tree_data = dataParam.data
    },
    emitEvent (ri, ci, row, ceil, event) {
      let label = ''
      let value = ceil
      let data = {
        row: row,
        value: ceil,
        rowIndex: ri,
        columnIndex: ci
      }

      try {
        if (!event) {
          event = window.event
        }
      } catch (e) {}
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }

      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
::-webkit-scrollbar {
  width: 8px;
  background: transparent;
}
.splittable-chart {
  overflow: auto;
  z-index: 1;
}
</style>

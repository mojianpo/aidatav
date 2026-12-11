<template>
  <div id="navigator">
    <div class="pannel-title">缩略图</div>
    <div :id="minimapId" ref="minimap" class="minimap" />
  </div>
</template>

<script>
import { Minimap } from '@antv/g6'
import eventBus from '@/utils/bus'
export default {
  props: {
    minimapId: {
      type: String,
      default: 'minimap'
    }
  },
  data () {
    return {
      minimap: null,
      graph: null
    }
  },
  created () {
    this.bindEvent()
    this.init()
  },
  mounted () {
    this.$nextTick(() => {
      this.initMinmap()
    })
  },
  methods: {
    init () {
      const { graphId } = this.$parent
      if (graphId) {
        this.minimapId = graphId + '_minimap'
      }
    },
    initMinmap () {
      const cfgs = {
        container: this.minimapId,
        size: [200, 144]
      }
      this.minimap = new Minimap({ ...cfgs })
    },
    bindEvent () {
      eventBus.$on('afterAddPage', page => {
        this.graph = page.graph
        this.bindPage()
      })
    },
    bindPage () {
      if (!this.minimap || !this.graph) {
        return
      }
      this.graph.addPlugin(this.minimap)
    }
  }
}
</script>

<style scoped>
#navigator {
  width: 200px;
  height:176px;
  position: absolute;
  bottom: 0px;
  right: 0px;
  z-index: 3;
  border: solid 1px #dae7ff;
  border-bottom: 0px;
}

.pannel-title {
  height: 32px;
  border-bottom: 1px solid #dce3e8;
  background: #ffffff;
  color: #000;
  line-height: 32px;
  padding-left: 12px;
}
.minimap{
  background:#ffffff;
  border-bottom-right-radius: 5px;
}
</style>

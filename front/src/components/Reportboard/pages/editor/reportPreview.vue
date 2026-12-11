<template>
  <div
    class="reportpageprivew page"
    :style="`width: ${width}px;`"
    ref="fs"
    theme="white"
  >
    <div
      v-for="activePage in pages"
      :key="activePage.uuid"
      :style="`height: ${height}px;width:100%;
      backgroundImage: url(${activePage.commonStyle.backgroundImage});
      backgroundSize:  100% 100%;
      backgroundColor: ${activePage.commonStyle.backgroundColor};
      `"
      class="eachpage"
    >
      <edit-shape
        v-for="item in activePage.elements"
        :key="item.uuid"
        :uuid="item.uuid"
        :defaultStyle="item.commonStyle"
        :style="
          getCommonStyle({
            width: item.commonStyle.width,
            height: item.commonStyle.height,
            left: item.commonStyle.left,
            top: item.commonStyle.top,
            position: item.commonStyle.position,
          })
        "
        :active="false"
      >
        <component
          :style="getCommonStyle({ ...item.commonStyle, top: 0, left: 0 })"
          :is="item.elName"
          :width="item.commonStyle.width"
          :height="item.commonStyle.height"
          class="element-on-edit-pane"
          v-bind="item.propsValue"
        />
      </edit-shape>
    </div>
  </div>
</template>

<script>
/* eslint-disable camelcase */
import screenfull from 'screenfull'
import { Message } from 'element-ui'
import { getHashUrlParam } from '@/utils/index'
import editShape from '../../edit-shape'
import editorProjectConfig from './DataModel'
import { _qk_register_components_object } from '../../plugins/index'
export default {
  name: 'reportPreview',
  props: {
    width: Number,
    height: Number,
    pages: Array,
    hideTip: {
      type: Boolean,
      default: function () {
        return false
      }
    }
  },
  data () {
    return {
      getCommonStyle: editorProjectConfig.getCommonStyle,
      gotoverscreen: false
    }
  },
  computed: {},
  watch: {},
  mounted () {
    let _verticalscreen_ = getHashUrlParam('_verticalscreen_') || ''

    if (_verticalscreen_.length > 0) {
      this.gotoverscreen = true
    } else {
      if (!this.hideTip) {
        let msg = this.$t('action.escExitFullScreen')
        Message({
          message: msg,
          type: 'info',
          duration: 3 * 1000
        })
      }

      if (screenfull.isEnabled) {
        screenfull.request()
      }

      this.reset()
    }
  },
  beforeDestroy () {},
  methods: {
    reset () {}
  },
  components: {
    editShape,
    ..._qk_register_components_object
  }
}
</script>

<style lang="scss" scoped>
.reportpageprivew {
  height: 100%;
  overflow: auto;
  background: #fff;
  // margin: 0 auto;
  overflow-x: hidden;
  display: inline-block;
}

.eachpage {
  position: relative;
  overflow: hidden;
}
</style>

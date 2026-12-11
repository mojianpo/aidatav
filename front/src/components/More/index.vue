<template>
  <span class="more"
        v-if="more"
        @click="moreopen">{{more}}</span>
</template>

<script>
import { deepClone } from '@/utils/index'
import $ from 'jquery'

export default {
  name: 'More',
  props: {
    more: {
      type: String,
      default: () => '',
    },
    moreurl: {
      type: String,
      default: () => '',
    },
    moreEvents: {
      type: String,
      default: () => '',
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  data () {
    return {
    }
  },
  mounted () {
  },
  beforeDestroy () {
  },
  methods: {
    moreopen() {
      let url = this.moreurl || ''
      if (url) {
        window.open(url, '_blank')
      } else {
        let js = this.moreEvents || ''
        if (js) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('dataJson', 'self', 'deepClone', '$', js)
            func(this.dataJson, this, deepClone, $)
          } catch (error) {
            console.log(error)
          }
        }
      }
    },
  }
}
</script>

<style scoped>
.more {
  position: absolute;
  right: 15px;
  height: 100%;
  z-index: 2001;
  cursor: pointer;
}
</style>

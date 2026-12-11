<template>
  <div id="app">
    <transition
      mode="out-in"
      enter-active-class="fadeIn"
      leave-active-class="fadeOut"
      appear
    >
      <router-view :key="$route.fullPath" />
    </transition>
  </div>
</template>

<script>
import Storage from '@/utils/storage'
import Watermark from 'watermark-bes'
import {getUrlParam} from '@/utils'

export default {
  name: 'app',
  data: () => {
    return { watermark: null }
  },
  created() {
    this.init()
  },
  methods: {
    init() {
      function generateUniqueString(length) {
        let result = ''
        const characters =
          'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        const charactersLength = characters.length
        for (let i = 0; i < length; i++) {
          result += characters.charAt(
            Math.floor(Math.random() * charactersLength)
          )
        }
        return result
      }
      let clientId = Storage.getItem(Storage.CLIENTID)

      if (!clientId || clientId === 'def') {
        Storage.setItem(Storage.CLIENTID, generateUniqueString(20))
      }
    },
  },
  watch: {},
  mounted() {
    let wm = getUrlParam('wm') || true
    if(wm){
      wm = JSON.parse(wm)
    }
    if (window.g && window.g.watermark_enable && wm) {
      const user = JSON.parse(Storage.getItem('CUR_PO'))
      let content = window.g.watermark_content || ''
      if (!content) {
        content = user ? user.username : ''
      }
      this.watermark =new Watermark({
        prefix: window.g.watermark_prefix || 'BES',
        content: content || '',
      })
    }
  },
  components: {},
}
</script>

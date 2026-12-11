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
import { _getRefreshToken } from './api/config'
import Watermark from 'watermark-bes'
import {getUrlParam} from '@/utils'

export default {
  name: 'app',
  data: () => {
    return { timer: null, watermark: null }
  },
  created() {
    this.init()
  },
  methods: {
    refreshToken() {
      let user = Storage.getItemObj(Storage.CUR_PO)
      let data = {}
      
      _getRefreshToken(data).then((res) => {
        let dd = res.data.data
        if (dd && (dd.access_token || dd.userToken)) {
          user.ssoToken = dd.access_token
          if (dd.ssoSid) {
            user.ssoSid = dd.ssoSid
          }
          user.userToken = dd.userToken
          user.id = dd.id
          user.username = dd.username
          user.displayname = dd.displayname
          Storage.setItem(Storage.CUR_PO, user)
        }
      })
    },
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
    let self = this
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
    setTimeout(() => {
      if (
        self.$route.path === '/' ||
        self.$route.path === '/yibiaoban' ||
        self.$route.path === '/baogaoban'
      ) {
        if (self.timer) {
          clearInterval(self.timer)
          self.timer = null
        }

        self.timer = setInterval(() => {
          self.refreshToken()
        }, 1000 * 60)
        self.refreshToken()
      } else {
        //
        console.info('--unrefreshtoken--')
      }
    }, 2000)
  },
  components: {},

  destroyed() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  },
}
</script>

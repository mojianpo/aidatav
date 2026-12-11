import Vue from 'vue'
import Element from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '../styles/index.scss'
import '../styles/iconfont.css'
import i18n from '../lang'
import Storage from '@/utils/storage'

Vue.use(Element, {
  size: Storage.getItem(Storage.SIZE) || 'medium', // set element-ui default size
  i18n: (key, value) => i18n.t(key, value)
})

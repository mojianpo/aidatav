import Vue from 'vue'
import App from './App.vue'
import router from './router/index'
import store from './store'
import './plugins/element.js'
import i18n from './lang'
import focus from '@/directive/focus'
import wave from '@/directive/waves'
import './icons'
import permissions from '@/directive/permission'
import preventReClicks from '@/directive/preventReClick'
import ExportData from '@/components/ExportData' // simulation data
import More from '@/components/More' // 标题更多
import './permission'
import './styles/reset.css'
import '@/styles/iconfont.js'
import '@/theme/theme/index.css'
import ElSelectV2 from 'el-select-v2'

Vue.use(ElSelectV2)

const install = function (Vue) {
  let waves = Vue.directive('waves', wave)
  let exportData = Vue.component('export-data', ExportData)
  let more = Vue.component('more', More)
  let focuss = Vue.directive('focus', focus)
  let permission = Vue.directive('permission', permissions)
  let preventReClick = Vue.directive('preventReClick', preventReClicks)
  return {
    waves,
    exportData,
    more,
    focuss,
    permission,
    preventReClick,
  }
}
// Vue.use(BElDatePicker)
// Vue.use(BElSelect)
// Vue.use(BElOption)
// Vue.use(BElCascader)
// Vue.use(BElCascaderPanel)
function handleHashToHisParam() {
  if (window.location.href.indexOf('__hashtohis__') === -1) return
  const currentUrl = new URL(window.location.href)
  const hashToHis = currentUrl.searchParams.get('__hashtohis__')

  if (hashToHis) {
    // 解码参数
    const decodedValue = decodeURIComponent(hashToHis)

    // 创建新的 URL，移除 __hashtohis__ 参数
    const newSearchParams = new URLSearchParams(currentUrl.search)
    newSearchParams.delete('__hashtohis__')

    // 构建新的 URL
    let newUrl = `${currentUrl.origin}${currentUrl.pathname}`
    if (newSearchParams.toString()) {
      newUrl += `?${newSearchParams.toString()}`
    }

    // 添加 hash 部分
    newUrl += `#/${decodedValue}`

    // 替换当前 URL
    window.history.replaceState(null, '', newUrl)

    // 如果需要触发路由变化
    // if (window.router) {
    //   const [hashPath, hashQueryString] = decodedValue.split('?')
    //   const hashParams = {}
    //   if (hashQueryString) {
    //     new URLSearchParams(hashQueryString).forEach((value, key) => {
    //       hashParams[key] = value
    //     })
    //   }

    //   window.router.push({
    //     path: `/${hashPath}`,
    //     query: hashParams,
    //   })
    // }
  }
}

// 在 Vue 应用创建之前调用
handleHashToHisParam()
Vue.use({
  install,
})
Vue.config.productionTip = false
new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount('#app')

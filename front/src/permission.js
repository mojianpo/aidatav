import router from './router'

import i18n from './lang'
import store from './store'
import { MessageBox } from 'element-ui'

router.beforeEach((to, from, next) => {
  window.document.title =
    window.g.vue_app_title + '  ' + (i18n.t('router.' + to.path) || '')
  let dataChanged = store.state.dashboard.dataChanged
  if (dataChanged) {
    if (from.fullPath === to.fullPath) {
      next()
    } else {
      MessageBox.confirm(
        i18n.t('action.leavePageDataNoSave'),
        i18n.t('action.comfirm'),
        {
          confirmButtonText: i18n.t('common.confirm'),
          cancelButtonText: i18n.t('common.cancel'),
          type: 'warning',
          callback: (action) => {
            if (action === 'confirm') {
              store.commit('SET_DATACHANGED', false)
              next()
            }
          },
        }
      )
    }
  } else {
    next()
  }
})

router.afterEach(() => {
  window.scrollTo(0, 0)
})

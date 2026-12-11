import router from './router'

import Storage from '@/utils/storage'
import login from '@/api/login'
import i18n from '@/lang'
import store from '@/store'
import { MessageBox } from 'element-ui'
import { getRouterinfo } from '@/api/menu'
const whiteList = [
  '/auth-redirect',
  '/500',
  '/404',
  '/sharepage',
  '/dbpage',
  '/rbpage',
  '/morepage',
  '/dataanalysis',
  '/previewpage',
  '/apppage',
  '/login',
]

const authList = [
  '/auth-redirect',
  '/500',
  '/404',
  '/sharepage',
  '/dbpage',
  '/rbpage',
  '/dataanalysis',
  '/previewpage',
] // no redirect whitelist

router.beforeEach((to, from, next) => {
  if (
    Storage.getItem(Storage.CUR_TOKEN) &&
    Storage.getItemObj(Storage.CUR_PO) !== null
  ) {
    if (authList.indexOf(to.path) === -1) {
      getRouterinfo()
        .then((res) => {
          const permissions = res.data.permissions || []
          Storage.setItem('permissions', permissions)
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
        .catch()
    } else {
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
    }
  } else {
    window.document.title = window.g.vue_app_title
    if (whiteList.indexOf(to.path) !== -1) {
      next()
    } else {
      // login._tmplg().then(
      //   res => {
      //     if (res.data.user !== null && res.data.user !== undefined) {
      //       Storage.setItem(Storage.CUR_PO, res.data.user)
      //       Storage.setItem(Storage.CUR_TOKEN, res.data.token)
      //     }
      //     next()
      //   },
      //   err => {
      //     console.log(err)
      //   }
      // )

      login._autoLogin().then(
        (res) => {
          if (res.data.user !== null && res.data.user !== undefined) {
            Storage.setItem(Storage.CUR_PO, res.data.user)
            Storage.setItem(Storage.CUR_TOKEN, res.data.token)
            getRouterinfo()
              .then((res) => {
                const permissions = res.data.permissions || []
                Storage.setItem('permissions', permissions)
                next()
              })
              .catch()
          } else {
            // let uu = '/'
            // next(uu)
          }
        },
        (err) => {
          if (
            err.response &&
            err.response.data &&
            err.response.data.code === 302
          ) {
            location.href = err.response.data.msg
          } else {
            // if (whiteList.indexOf(to.path) === -1) {
            //   location.href = login.getLoginUrl()
            // }
          }
        }
      )
    }
  }
})

router.afterEach(() => {
  window.scrollTo(0, 0)
})

import { login, logout } from '@/api/login'
import Storage from '@/utils/storage'

const user = {
  state: {
    po: Storage.getItemObj(Storage.CUR_PO),
    token: Storage.getItemObj(Storage.CUR_TOKEN),
    alertEdit: Storage.getItemObj(Storage.ALERT_EDIT),
    code: 0,
    permissions: []
  },

  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_CODE: (state, code) => {
      state.code = code
    },
    SET_PO: (state, po) => {
      state.po = po
    },
    SET_ALERTEDIT: (state, flag) => {
      state.alertEdit = flag
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions
    }
  },

  actions: {
    updatePo ({ commit }, po) {
      Storage.setItem(Storage.CUR_PO, po)
      commit('SET_PO', po)
    },
    updateToken ({ commit }, token) {
      Storage.setItem(Storage.CUR_TOKEN, token)
      commit('SET_TOKEN', token)
    },
    mockData ({ commit }, po) {
      Storage.setItem(Storage.CUR_PO, po)
      commit('SET_PO', po)
      commit('SET_TOKEN', po.token)
      Storage.setItem(Storage.CUR_TOKEN, po.token)
    },
    updateAlertEdit ({ commit }, flag) {
      Storage.setItem(Storage.ALERT_EDIT, flag)
      commit('SET_ALERTEDIT', flag)
    },
    // 用户名登录
    login ({ commit }, userInfo) {
      const username = userInfo.username.trim()
      return new Promise((resolve, reject) => {
        login(username, userInfo.password, userInfo.captcha, userInfo.uuid)
          .then(response => {
            const data = response.data
            commit('SET_TOKEN', data.token)
            Storage.setItem(Storage.CUR_TOKEN, data.token)
            commit('SET_PO', data.user)
            Storage.setItem(Storage.CUR_PO, data.user)
            commit('SET_ALERTEDIT', true)
            Storage.setItem(Storage.ALERT_EDIT, true)
            resolve()
          })
          .catch(error => {
            reject(new Error(error))
          })
      })
    },

    // 填充用户权限
    FillUserPermissions ({ commit }, permissions) {
      commit('SET_PERMISSIONS', permissions)
    },

    // 登出
    LogOut ({ commit, state }) {
      return new Promise((resolve, reject) => {
        logout(state.token, state.po.ssoSid)
          .then(() => {
            commit('SET_TOKEN', '')
            commit('SET_ALERTEDIT', true)
            commit('SET_PO', null)
            commit('SET_PERMISSIONS', [])
            Storage.clear()
            resolve()
          })
          .catch(error => {
            reject(error)
          })
      })
    },

    // 前端 登出
    FedLogOut ({ commit }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '')
        commit('SET_PO', null)
        commit('SET_ALERTEDIT', true)
        commit('SET_PERMISSIONS', [])
        Storage.clear()
        resolve()
      })
    }
  }
}

export default user

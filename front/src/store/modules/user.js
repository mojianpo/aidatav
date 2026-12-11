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
    updateAlertEdit ({ commit }, flag) {
      Storage.setItem(Storage.ALERT_EDIT, flag)
      commit('SET_ALERTEDIT', flag)
    }
  }
}

export default user

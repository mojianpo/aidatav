import Vue from 'vue'
import Vuex from 'vuex'
import errorLog from './modules/errorLog'
import dashboard from './modules/dashboard'
import editor from './modules/report'
import user from './modules/user'

Vue.use(Vuex)
const getters = {}
const store = new Vuex.Store({
  modules: {
    dashboard,
    getters,
    errorLog,
    editor,
    user
  }
})

export default store

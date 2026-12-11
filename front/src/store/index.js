import Vue from 'vue'
import Vuex from 'vuex'
import errorLog from './modules/errorLog'
import dashboard from './modules/dashboard'

Vue.use(Vuex)
const getters = {}
const store = new Vuex.Store({
  modules: {
    dashboard,
    getters,
    errorLog
  }
})

export default store

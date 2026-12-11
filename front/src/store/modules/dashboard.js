const dashboard = {
  state: {
    panellistjson: {},
    activeDashboardItem: {},
    newLayoutList: [],
    dataChanged: false,
    showAside:
      JSON.parse(sessionStorage.getItem('showAside')) === null ||
      JSON.parse(sessionStorage.getItem('showAside')) === undefined
        ? true
        : JSON.parse(sessionStorage.getItem('showAside')),
  },
  mutations: {
    SET_ACTIVE_DASHBOARD_ITEM: (state, activeDashboardItem) => {
      state.activeDashboardItem = activeDashboardItem
    },
    SET_NEWLAYOUTLIST: (state, newLayoutList) => {
      state.newLayoutList = newLayoutList
    },
    SET_DATACHANGED: (state, dataChanged) => {
      state.dataChanged = dataChanged
    },
    SET_SHOWASIDE: (state, showAside) => {
      state.showAside = showAside
    },
    SET_PANELLISTJSON: (state, panellistjson) => {
      state.panellistjson = panellistjson
    },
  },
  actions: {
    setActiveDashboardItem({ commit }, activeDashboardItem) {
      commit('SET_ACTIVE_DASHBOARD_ITEM', activeDashboardItem)
    },
    setdataChanged({ commit }, dataChanged) {
      commit('SET_DATACHANGED', dataChanged)
    },
  },
}

export default dashboard

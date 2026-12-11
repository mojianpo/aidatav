// 项目 / GIS 服务列表：纯前端无项目库，恒空。
export default {
  _getGroups() {
    return Promise.resolve({ data: { items: [] } })
  },
  _getInfo() {
    return Promise.resolve({ data: { item: null } })
  },
  _getGisGroups() {
    return Promise.resolve({
      data: { code: 200, msg: 'success', items: [] },
    })
  },
  _getGisItems() {
    return Promise.resolve({
      data: { code: 200, msg: 'success', items: [] },
    })
  },
}

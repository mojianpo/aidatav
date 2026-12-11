// 项目 / GIS 服务列表：纯前端无项目库，恒空。
export function _getGroups() {
  return Promise.resolve({ data: { items: [] } })
}

export function _getInfo() {
  return Promise.resolve({ data: { item: null } })
}

export function _getGisGroups() {
  return Promise.resolve({
    data: { code: 200, msg: 'success', items: [] },
  })
}

export function _getGisItems() {
  return Promise.resolve({
    data: { code: 200, msg: 'success', items: [] },
  })
}

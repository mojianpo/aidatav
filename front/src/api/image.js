// 图片库分组：纯前端无图片库，恒空。
export default {
  _getImageGroups() {
    return Promise.resolve({ data: { code: 200, items: [] } })
  },
}

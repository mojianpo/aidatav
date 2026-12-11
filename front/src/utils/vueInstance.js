const vueInstance = {}
let vue = null
vueInstance.init = function (vueIns) {
  vue = vueIns
}
vueInstance.vue = function () {
  return vue
}
export default vueInstance

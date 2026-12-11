// import store from '@/store'
import Storage from '@/utils/storage'
let check = function (binding) {
  const { value } = binding
  if (value && value instanceof Array && value.length > 0) {
    let permissions = Storage.getItem('permissions')
    for (let i of value) {
      if (!permissions || !permissions.includes(i)) {
        return false
      }
    }
  }
  return true
}

export default {
  bind (el, binding) {
    let auth = check(binding)
    if (!auth) {
      el.parentNode && el.parentNode.removeChild(el)
    }
  }
}

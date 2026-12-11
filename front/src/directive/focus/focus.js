export default {
  bind (el, binding) {},
  update (el) {
    el.focus()
    let cc = el.querySelector('input')
    if (!cc) {
      cc = el.querySelector('textarea')
    }
    if (!cc) {
      cc = el.querySelector('select')
    }
    if (!cc) {
      cc = el.querySelector('button')
    }
    if (cc) {
      cc.focus()
    }
  },
  inserted (el) {
    el.focus()
    let cc = el.querySelector('input')
    if (!cc) {
      cc = el.querySelector('textarea')
    }
    if (!cc) {
      cc = el.querySelector('select')
    }
    if (!cc) {
      cc = el.querySelector('button')
    }
    if (cc) {
      cc.focus()
    }
  }
}

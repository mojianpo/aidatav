export default {
  bind (el, binding) {
    el.addEventListener('click', () => {
      if (!el.style.pointerEvents || el.style.pointerEvents !== 'none') {
        el.style.pointerEvents = 'none'
        setTimeout(() => {
          el.style.pointerEvents = ''
        }, 2000)
      }
    })
  }
}

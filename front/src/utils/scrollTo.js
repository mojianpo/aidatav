Math.easeInOutQuad = function (t, b, c, d) {
  t /= d / 2
  if (t < 1) {
    return c / 2 * t * t + b
  }
  t--
  return -c / 2 * (t * (t - 2) - 1) + b
}

const requestAnimFrame = (function () {
  return window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || function (callback) { window.setTimeout(callback, 1000 / 60) }
})()

/**
 *
 * @param {number} amount
 */
function move (dom, amount) {
  if (!dom) {
    dom = document.documentElement || document.body
  }
  dom.scrollTop = amount
}

function position (dom) {
  if (!dom) {
    dom = document.documentElement || document.body
  }
  return dom.scrollTop
}

/**
 * @param {element} dom
 * @param {number} to
 * @param {number} duration
 * @param {Function} callback
 */
export default function scrollTo (dom, to, duration, callback) {
  const start = position(dom)
  const change = to - start
  const increment = 20
  let currentTime = 0
  duration = (typeof (duration) === 'undefined') ? 500 : duration
  let animateScroll = function () {
    // increment the time
    currentTime += increment
    // find the value with the quadratic in-out easing function
    let val = Math.easeInOutQuad(currentTime, start, change, duration)
    // move the document.body
    move(dom, val)
    // do the animation unless its over
    if (currentTime < duration) {
      requestAnimFrame(animateScroll)
    } else {
      if (callback && typeof (callback) === 'function') {
        // the animation is done so lets callback
        callback()
      }
    }
  }
  animateScroll()
}

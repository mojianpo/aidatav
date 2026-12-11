import chroma from 'chroma-js'
export default {
  // 随机产生一个颜色值
  randomColor () {
    return '#' + Math.floor(Math.random() * 256).toString(10)
  },
  normalColor (color) {
    let h = function (val) {
      // RGB(A)颜色转换为HEX十六进制的颜色值
      var r
      var g
      var b
      var a
      var regRgba = /rgba?\((\d{1,3}),(\d{1,3}),(\d{1,3})(,([.\d]+))?\)/
      var rsa = val.replace(/\s+/g, '').match(regRgba)
      if (rsa) {
        r = parseInt(rsa[1]).toString(16)
        r = r.length === 1 ? '0' + r : r
        g = (+rsa[2]).toString(16)
        g = g.length === 1 ? '0' + g : g
        b = (+rsa[3]).toString(16)
        b = b.length === 1 ? '0' + b : b
        a = +(rsa[5] ? rsa[5] : 1) * 100
        return {
          hex: '#' + r + g + b,
          alpha: Math.ceil(a)
        }
      } else {
        return {
          hex: val,
          alpha: 100
        }
      }
    }
    let s = 100
    if (color.indexOf('rgb') >= 0 || color.indexOf('RGB') >= 0) {
      let sh = h(color)
      color = sh.hex
      s = sh.alpha
    } else if (color === 'red') {
      color = '#ff0000'
    } else if (color === 'white') {
      color = '#ffffff'
    } else if (color === 'black') {
      color = '#000000'
    } else if (color === 'yellow') {
      color = '#00ff00'
    } else if (color === 'blue') {
      color = '#0000ff'
    } else if (color === 'green') {
      color = '#008000'
    }

    s = (parseInt(s * 2.55)).toString(16)
    if (s.length === 1) {
      s = '0' + s
    } else {
      s = s[0] + s[1]
    }
    return color + s
  },
  // 计算渐变过渡色数据
  gradientColors (startColor, endColor, step) {
    let h = function (val) {
      // RGB(A)颜色转换为HEX十六进制的颜色值
      var r
      var g
      var b
      var a

      var regRgba = /rgba?\((\d{1,3}),(\d{1,3}),(\d{1,3})(,([.\d]+))?\)/
      var rsa = val.replace(/\s+/g, '').match(regRgba)
      if (rsa) {
        r = parseInt(rsa[1]).toString(16)
        r = r.length === 1 ? '0' + r : r
        g = (+rsa[2]).toString(16)
        g = g.length === 1 ? '0' + g : g
        b = (+rsa[3]).toString(16)
        b = b.length === 1 ? '0' + b : b
        a = +(rsa[5] ? rsa[5] : 1) * 100
        return {
          hex: '#' + r + g + b,
          alpha: Math.ceil(a)
        }
      } else {
        return {
          hex: val,
          alpha: 100
        }
      }
    }
    let s = 100
    let e = 100
    if (startColor.indexOf('rgb') >= 0 || startColor.indexOf('RGB') >= 0) {
      let sh = h(startColor)
      startColor = sh.hex
      s = sh.alpha
    } else if (startColor === 'red') {
      startColor = '#ff0000'
    } else if (startColor === 'white') {
      startColor = '#ffffff'
    } else if (startColor === 'black') {
      startColor = '#000000'
    } else if (startColor === 'yellow') {
      startColor = '#00ff00'
    } else if (startColor === 'blue') {
      startColor = '#0000ff'
    } else if (startColor === 'green') {
      startColor = '#008000'
    } else if (startColor.length === 4) {
      startColor = startColor + startColor.slice(1)
    }
    if (endColor.indexOf('rgb') >= 0 || endColor.indexOf('RGB') >= 0) {
      let eh = h(endColor)
      endColor = eh.hex
      e = eh.alpha
    } else if (endColor === 'red') {
      endColor = '#ff0000'
    } else if (endColor === 'white') {
      endColor = '#ffffff'
    } else if (endColor === 'black') {
      endColor = '#000000'
    } else if (endColor === 'yellow') {
      endColor = '#00ff00'
    } else if (endColor === 'blue') {
      endColor = '#0000ff'
    } else if (endColor === 'green') {
      endColor = '#008000'
    } else if (endColor.length === 4) {
      endColor = endColor + endColor.slice(1)
    }
    s = (parseInt(s * 2.55)).toString(16)
    e = (parseInt(e * 2.55)).toString(16)
    if (s.length === 1) {
      s = '0' + s
    } else {
      s = s[0] + s[1]
    }
    if (e.length === 1) {
      e = '0' + e
    } else {
      e = e[0] + e[1]
    }
    let tem = chroma
      .bezier([startColor, endColor])
      .scale()
      .colors(step)
    let pos = tem.length / 2
    tem.forEach((ee, i) => {
      if (i < pos) {
        tem[i] = ee + s
      } else {
        tem[i] = ee + e
      }
    })
    if (step === 1) {
      tem = [startColor + s]
    } else if (step === 2) {
      tem = [startColor + s, endColor + e]
    }
    tem = tem.map(e => {
      let tp = chroma(e).rgba()
      return 'rgba(' + tp[0] + ',' + tp[1] + ',' + tp[2] + ',' + tp[3] + ')'
    })
    return tem
  },
  torgba (v) {
    return 'rgba(' + chroma(v).rgba().join() + ')'
  }
}

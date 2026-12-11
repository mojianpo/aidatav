export function clearwatermark (el, tmpEl) {
  // 清除
  if (el) {
    let oldArr = el.querySelectorAll('div.beswatermark')
    if (oldArr) {
      for (let old of oldArr) {
        el.removeChild(old)
      }
    }
  }

  if (tmpEl) {
    let oldArr = tmpEl.querySelectorAll('div.beswatermark')
    if (oldArr) {
      for (let old of oldArr) {
        tmpEl.removeChild(old)
      }
    }
  }
}

export function watermark (settings, tmpEl) {
  // 默认设置
  let defaultSettings = {
    el: null,
    watermark_txt: window.g.vue_app_title || '',
    mode: false, // 1 创建 其他为取消
    watermark_x: 20, // 水印起始位置x轴坐标
    watermark_y: 20, // 水印起始位置Y轴坐标
    watermark_rows: 20, // 水印行数
    watermark_cols: 20, // 水印列数
    watermark_x_space: 100, // 水印x轴间隔
    watermark_y_space: 50, // 水印y轴间隔
    watermark_color: '#aaa', // 水印字体颜色
    watermark_alpha: 0.4, // 水印透明度
    watermark_fontsize: 16, // 水印字体大小
    watermark_width: 210, // 水印宽度
    watermark_height: 80, // 水印长度
    watermark_angle: 15 // 水印倾斜度数
  }

  Object.assign(defaultSettings, settings)
  if (defaultSettings.el === null || defaultSettings.el === undefined) {
    return
  }
  let oTemp = defaultSettings.el

  // 清除
  let oldArr = oTemp.querySelectorAll('div.beswatermark')
  if (oldArr) {
    for (let old of oldArr) {
      oTemp.removeChild(old)
    }
  }
  if (tmpEl) {
    oldArr = tmpEl.querySelectorAll('div.beswatermark')
    if (oldArr) {
      for (let old of oldArr) {
        tmpEl.removeChild(old)
      }
    }
    oTemp = tmpEl
  }

  if (!defaultSettings.mode || defaultSettings.watermark_txt === '') {
    return
  }

  // 获取页面最大宽度
  let pwidth = Math.max(oTemp.scrollWidth, oTemp.clientWidth) - 50
  let cutWidth = pwidth * 0.015
  let pagewidth = pwidth - cutWidth
  // 获取页面最大高度
  let pageheight = Math.max(oTemp.scrollHeight, oTemp.clientHeight) - 50
  // 如果将水印列数设置为0，或水印列数设置过大，超过页面最大宽度，则重新计算水印列数和水印x轴间隔
  if (
    defaultSettings.watermark_cols === 0 ||
    parseInt(defaultSettings.watermark_x + defaultSettings.watermark_width * defaultSettings.watermark_cols + defaultSettings.watermark_x_space * (defaultSettings.watermark_cols - 1)) > pagewidth
  ) {
    defaultSettings.watermark_cols = parseInt((pagewidth - defaultSettings.watermark_x + defaultSettings.watermark_x_space) / (defaultSettings.watermark_width + defaultSettings.watermark_x_space))
    defaultSettings.watermark_x_space = parseInt((pagewidth - defaultSettings.watermark_x - defaultSettings.watermark_width * defaultSettings.watermark_cols) / (defaultSettings.watermark_cols - 1))
  }
  // 如果将水印行数设置为0，或水印行数设置过大，超过页面最大长度，则重新计算水印行数和水印y轴间隔
  // if (
  //   defaultSettings.watermark_rows === 0 ||
  //   parseInt(defaultSettings.watermark_y + defaultSettings.watermark_height * defaultSettings.watermark_rows + defaultSettings.watermark_y_space * (defaultSettings.watermark_rows - 1)) > pageheight
  // ) {
  //   defaultSettings.watermark_rows = parseInt((defaultSettings.watermark_y_space + pageheight - defaultSettings.watermark_y) / (defaultSettings.watermark_height + defaultSettings.watermark_y_space))
  //   defaultSettings.watermark_y_space = parseInt((pageheight - defaultSettings.watermark_y - defaultSettings.watermark_height * defaultSettings.watermark_rows) / (defaultSettings.watermark_rows - 1))
  // }
  defaultSettings.watermark_rows = parseInt((defaultSettings.watermark_y_space + pageheight - defaultSettings.watermark_y) / (defaultSettings.watermark_height + defaultSettings.watermark_y_space))
  defaultSettings.watermark_y_space = parseInt((pageheight - defaultSettings.watermark_y - defaultSettings.watermark_height * defaultSettings.watermark_rows) / (defaultSettings.watermark_rows - 1))

  let x
  let y
  for (let i = 0; i < defaultSettings.watermark_rows; i++) {
    y = defaultSettings.watermark_y + (defaultSettings.watermark_y_space + defaultSettings.watermark_height) * i
    for (let j = 0; j < defaultSettings.watermark_cols; j++) {
      x = defaultSettings.watermark_x + (defaultSettings.watermark_width + defaultSettings.watermark_x_space) * j

      let maskdiv = document.createElement('div')
      maskdiv.id = 'beswatermark' + i + j
      maskdiv.className = 'beswatermark'
      /// 三个节点
      let div0 = document.createElement('div')
      div0.appendChild(document.createTextNode(defaultSettings.watermark_txt))
      maskdiv.appendChild(div0)

      // 设置水印div倾斜显示
      maskdiv.style.webkitTransform = 'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      maskdiv.style.MozTransform = 'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      maskdiv.style.msTransform = 'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      maskdiv.style.OTransform = 'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      maskdiv.style.transform = 'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      maskdiv.style.visibility = ''
      maskdiv.style.position = 'absolute'
      maskdiv.style.left = x + 'px'
      maskdiv.style.top = y + 'px'
      maskdiv.style.overflow = 'hidden'
      maskdiv.style.zIndex = '2000'
      maskdiv.style.pointerEvents = 'none' // pointer-events:none  让水印不遮挡页面的点击事件
      maskdiv.style.opacity = defaultSettings.watermark_alpha
      maskdiv.style.fontSize = defaultSettings.watermark_fontsize + 'px'
      maskdiv.style.color = defaultSettings.watermark_color
      maskdiv.style.textAlign = 'center'
      maskdiv.style.width = defaultSettings.watermark_width + 'px'
      maskdiv.style.height = defaultSettings.watermark_height + 'px'
      maskdiv.style.display = 'block'
      oTemp.appendChild(maskdiv)
    }
  }
}

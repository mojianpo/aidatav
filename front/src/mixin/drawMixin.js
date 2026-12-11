
export default {
  data () {
    return {
      // * 定时函数
      drawTiming: null
    }
  },
  mounted () {
    setTimeout(() => {
      this.calcRate()
    }, 100)
    window.addEventListener('resize', this.resize)
  },
  beforeDestroy () {
    if (this.drawTiming) {
      clearTimeout(this.drawTiming)
      this.drawTiming = null
    }
    window.removeEventListener('resize', this.resize)
  },
  methods: {
    calcRate () {
      // * 设计稿尺寸（px）
      let baseWidth = 0
      let baseHeight = 0
      if (this.$route.query.ratio) {
        let wh = this.$route.query.ratio.split('*')
        baseWidth = parseInt(wh[0])
        baseHeight = parseInt(wh[1])
      } else {
        return
      }
      const appRef = document.querySelector('#app')
      if (!appRef) return
      const scalew = parseFloat((window.innerWidth / baseWidth).toFixed(5))
      if (appRef) {
        document.body.style.cssText = 'background: #333!important;'
        appRef.style.width = baseWidth + 'px'
        appRef.style.height = baseHeight + 'px'
        let hh = (baseHeight * (1 / scalew - 1)) / 2
        if (hh > 0) {
          hh = -hh
        }
        if (window.innerHeight > baseHeight * scalew) {
          // 上下移入中心
          hh = (window.innerHeight - baseHeight * scalew) / 1
          hh = (baseHeight * (1 / scalew - 1)) / 2 - hh
        }
        appRef.style.transform = `scale(${scalew})translate(-${baseWidth * (1 / scalew - 1) / 2}px, -${hh}px)`
      }
    },
    resize () {
      clearTimeout(this.drawTiming)
      this.drawTiming = setTimeout(() => {
        this.calcRate()
      }, 200)
    }
  }
}

<template>
  <div class="gaojing-chart"
       ref="gaojingElement">
    <ul class="gaojingdatashuxing-chart"
        :style="ulstyle(item)"
        ref="datashuxing">
      <li class="note"
          v-for="(item,index) in data"
          :key="index"
          @click="interaction(item,$event)">
        <div class="icon"
             :style="iconstyle(item)" v-if="showAlarmIcon">
          <svg width='28px'
               height='29px'
               viewBox='0 0 28 29'
               version='1.1'
               xmlns='http://www.w3.org/2000/svg'
               xmlns:xlink='http://www.w3.org/1999/xlink'>
            <title>告警-1</title>
            <g id='我的应用'
               stroke='none'
               stroke-width='1'
               fill='none'
               fill-rule='evenodd'>
              <g id='告警-1'
                 :fill='item.levelcolor'
                 fill-rule='nonzero'>
                <path d='M13.9856557,5.73770492 C19.2670673,5.73770492 23.5484973,10.0191349 23.5484973,15.3005464 L23.5484973,15.3005464 L23.5484973,25.8196721 L26.8954918,25.8196721 C27.1595624,25.8196721 27.3736339,26.0337436 27.3736339,26.2978142 L27.3736339,26.2978142 L27.3736339,28.2103825 C27.3736339,28.4744531 27.1595624,28.6885246 26.8954918,28.6885246 L26.8954918,28.6885246 L1.07581967,28.6885246 C0.811749096,28.6885246 0.597677596,28.4744531 0.597677596,28.2103825 L0.597677596,28.2103825 L0.597677596,26.2978142 C0.597677596,26.0337436 0.811749096,25.8196721 1.07581967,25.8196721 L1.07581967,25.8196721 L4.42281421,25.8196721 L4.42281421,15.3005464 C4.42281421,10.0191349 8.70424419,5.73770492 13.9856557,5.73770492 Z M15.1654058,10.6826932 L9.05179278,17.7913435 C8.9775904,17.8801855 8.9613599,18.0037186 9.010106,18.1086287 C9.05885212,18.2135388 9.16384747,18.2810429 9.27977836,18.282008 L13.0895372,18.282008 L12.3755824,23.2544729 C12.3605741,23.3840787 12.4315045,23.50844 12.5508735,23.5618083 C12.6702426,23.6151767 12.8105228,23.5852449 12.8975494,23.4878378 L19.0111624,16.3791874 C19.0853647,16.2903455 19.1015953,16.1668124 19.0528491,16.0619023 C19.0041031,15.9569922 18.8991078,15.889488 18.7831768,15.888523 L14.973418,15.888523 L15.6873729,10.916058 C15.7023813,10.7864523 15.6314508,10.6620909 15.5120817,10.6087226 C15.3927127,10.5553542 15.2524324,10.5852859 15.1654058,10.6826932 Z'
                      id='形状结合'></path>
                <polygon id='路径'
                         points='12.5512295 0 15.420082 0 15.420082 3.82513661 12.5512295 3.82513661'></polygon>
                <polygon id='路径'
                         points='5.09490485 2.76831281 7.57940397 1.33388658 9.49197228 4.64655206 7.00747315 6.08097829'></polygon>
                <polygon id='路径'
                         points='0.0149659964 8.89158367 1.44939223 6.40708455 4.76205771 8.31965285 3.32763148 10.804152'></polygon>
                <polygon id='路径'
                         points='23.2090617 8.31851697 26.521727 6.40594866 27.9561532 8.89044776 24.6434879 10.8030161'></polygon>
                <polygon id='路径'
                         points='18.4782594 4.64360659 20.3908277 1.3309411 22.8753268 2.76536734 20.9627585 6.07803282'></polygon>
              </g>
            </g>
          </svg>
        </div>
        <div class="icon"
             :style="normalIconstyle(item)" v-else>
        </div>
        <div class="itemBox">
          <div class="item"
               :style="itemstyle(item)">
            {{item.message || ''}}
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import $ from 'jquery'
import boot from '@/utils/jquery.bootstrap.newsbox.js'
import gaojingbg from '@/assets/images/gaojingbg.png'

export default {
  name: 'gaojingChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      animationTimer: null,
      dataParam: {},
      defaultConfig: {},
      data: [],
      datearr: [],
      lunbo: '',
      ref: 'gaojingElement',
      showAlarmIcon: true
    }
  },
  watch: {},
  components: {},
  computed: {
    iconstyle () {
      return function (item) {
        let style = {}
        style['animation'] = 'opacityShine 2s'
        style['animation-iteration-count'] = 'infinite'
        return style
      }
    },
    normalIconstyle () {
      return function (item) {
        let style = {}
        style['background-image'] = `url(${formatBg(this.mergedConfig.normalImage)})`// `url(${window.g.vue_app_media_api + this.mergedConfig.normalImage})`// '/global/thd/wj/qiangzhi.png'
        style['background-size'] = 'contain'
        style['background-repeat'] = 'no-repeat'
        style['background-position'] = 'center'
        return style
      }
    },
    ulstyle () {
      return function (item) {
        let style = {}
        style['border'] = '1px solid transparent'
        if (this.mergedConfig) {
          try {
            let bg = formatBg(this.mergedConfig.borderImage)
            if (bg === '') {
              style['border-image'] = `url(${gaojingbg}) 1 fill`
            } else if (bg.startsWith('linear')) {
              style['border-image'] = bg
            } else {
              if (bg.indexOf('http:') === 0) {
                bg = urlImageToBase64(bg)
              }
              style['border-image'] = 'url(' + bg + ') 1 fill'
            }
          } catch (e) {
            console.warn(e)
          }
        }
        return style
      }
    },
    itemstyle () {
      return function (item) {
        let style = {}
        style['color'] = item.levelcolor || '#00ffea'
        style['font-weight'] = 500
        const { mergedConfig } = this
        if (mergedConfig) {
          style['font-size'] = mergedConfig.fontsize + 'px'
        }

        return style
      }
    }
  },
  mounted () {
    boot()
  },
  methods: {
    interaction (item, event) {
      let label = item[this.dataParam.config.labelName[0]]
      let value = item[this.dataParam.config.labelName[1]]
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    autoShowDom () {
      if (this.$refs['datashuxing']) {
        let arr = this.$refs['datashuxing'].querySelectorAll('.item')
        if (arr) {
          for (let span of arr) {
            if (
              span.scrollWidth > span.clientWidth ||
              span.offsetWidth > span.clientWidth
            ) {
              // 有滚动条
              let v = span.scrollWidth - span.clientWidth
              if (v <= 0) {
                v = span.offsetWidth - span.clientWidth
              }
              v = v + 45
              v = -v
              $(span).css('left', v + 'px')
              setTimeout(() => {
                $(span).css('left', '0px')
              }, 4000)
            } else {
              $(span).css('left', '0px')
            }
          }
        }
      }
    },
    disposeDom () {},
    loadChart (dataParam) {
      // let tem = new Date().getTime()
      // this.datearr.push(tem)
      // if (this.datearr.length >= 1000) {
      //   this.datearr = [1600000000, 1600001000]
      // }
      // if (this.datearr.length >= 2) {
      //   let last = this.datearr.length - 1
      //   let prelast = this.datearr.length - 2
      //   if (this.datearr[last] - this.datearr[prelast] > 500) {
      //     this.lunbo.clear(this.lunbo)
      //   } else {
      //     this.lunbo.clear(this.lunbo)
      //   }
      // }
      if (this.lunbo.clear) {
        this.lunbo.clear(this.lunbo)
      }
      let { defaultConfig } = this
      this.dataParam = dataParam
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      this.showAlarmIcon = this.mergedConfig.showAlarmIcon
      this.data = this.dataParam.data || []
      let qiehuanTime = 15000
      if (this.dataParam.config) {
        qiehuanTime = this.dataParam.config.qiehuanTime * 1000
      }

      this.$nextTick(() => {
        $(this.$refs['gaojingElement']).css('visibility', 'visible')
        setTimeout(() => {
          if (this.data.length > 0) {
            this.lunbo = $(this.$refs['datashuxing']).bootstrapNews({
              newsPerPage: 1,
              autoplay: true,
              pauseOnHover: true,
              direction: 'up',
              newsTickerInterval: qiehuanTime,
              onToDo: function () {}
            })
          }
        }, 200)

        if (this.dataParam.config) {
          if (this.dataParam.config.autoScroll) {
            this.autoShowDom()
            this.animationTimer = setInterval(() => {
              this.autoShowDom()
            }, 10000)
          } else {
            clearInterval(this.animationTimer)
            this.animationTimer = null
          }
        }
      })
    }
  },
  beforeDestroy () {
    if (this.animationTimer) {
      clearInterval(this.animationTimer)
      this.animationTimer = null
    }
  }
}
</script>

<style lang="scss" scoped>
.gaojing-chart {
  visibility: hidden;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  z-index: 1;
}
.gaojingdatashuxing-chart {
  width: 100%;
  height: 100%;
}
</style>
<style lang="scss">
.gaojingdatashuxing-chart li.note {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  overflow: hidden;
  .icon {
    border: 1px solid transparent;
    // width: 50vh;
    width: 70px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
.itemBox {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  overflow: hidden;
  .item {
    display: flex;
    align-items: center;
    white-space: nowrap;
    left: 0;
    width: 100%;
    position: absolute;
    transition-duration: 3s;
    transition-property: left;
  }
}
</style>

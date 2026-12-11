<template>
  <span class="chart_title"
        :title="title"
        :style="style"><span class="subtitle"
          :style="modestyle">{{ formatTitle(title) }}</span>
    <!--    <span class="more"-->
    <!--          v-if="more && (moreurl || moreEvents)"-->
    <!--          @click="moreopen">{{more}}</span>-->
    <more :more="more"
          :moreurl="moreurl"
          :moreEvents="moreEvents"
          :dataJson="dataJson"/>
  </span>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import { Base64 } from 'js-base64'
export default {
  name: 'DcTitleBox5',
  props: {
    more: {
      type: String,
      default: () => '',
    },
    moreurl: {
      type: String,
      default: () => '',
    },
    title: {
      type: String,
      default: () => '',
    },
    color: {
      type: Array,
      default: () => [],
    },
    titleFontColor: {
      type: String,
      default: null,
    },
    titleFontSize: {
      type: Number,
      default: null,
    },
    dataJson: {
      type: Object,
      default: function () {
        return {}
      }
    },
    moreEvents: {
      type: String,
      default: () => '',
    }
  },
  data() {
    return {
      defaultColor: ['#7BD2E9', '#40EDFF'],

      mergedColor: [],
    }
  },
  computed: {
    modestyle() {
      let style = {}
      if (this.$route.path.indexOf('sharepage') >= 0) {
        style['width'] = '80%'
      }
      return style
    },
    style() {
      let style = {}
      if (this.titleFontColor === null) {
        style['color'] = 'inherit!important'
      } else {
        style['color'] = this.titleFontColor + '!important'
      }
      style['font-size'] = this.titleFontSize + 'px'
      let c0 = '#7BD2E9'
      let c1 = '#40EDFF'

      if (this.mergedColor && this.mergedColor.length > 1) {
        c0 = this.mergedColor[0]
        c1 = this.mergedColor[1]
      }
      let svg = `<svg width="581px" height="36px" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
       <linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="linearGradient-1">
            <stop stop-color="#31DCFD" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#3198FD" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50.0026643%" y1="100%" x2="50.0026643%" y2="0%" id="linearGradient-2">
            <stop stop-color="#31DCFD" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#3198FD" offset="100%"></stop>
        </linearGradient>
        <radialGradient cx="51.6297329%" cy="48.8977072%" fx="51.6297329%" fy="48.8977072%" r="898.280423%" gradientTransform="translate(0.516297,0.488977),scale(0.039052,1.000000),translate(-0.516297,-0.488977)" id="radialGradient-3">
            <stop stop-color="${c1}" offset="0%"></stop>
            <stop stop-color="#31DCFD" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
    </defs>
    <g id="切图" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g transform="translate(-734.000000, -860.000000)" id="边框--标题（大）">
            <g transform="translate(734.000000, 860.000000)">
                <polyline id="路径" stroke="url(#linearGradient-1)" opacity="0.5" points="182.4 0.5 149.7 0.5 0.14 0.5"></polyline>
                <polyline id="路径" stroke="url(#linearGradient-2)" opacity="0.5" points="580.63 0.5 425.67 0.5 392.96 0.5"></polyline>
                <polyline id="路径" stroke="url(#radialGradient-3)" points="580.77 0.5 414.77 0.5 382.06 0.5 193.3 0.5 160.6 0.5 -5.68434189e-14 0.5 -5.68434189e-14 23.18"></polyline>
                <polyline id="路径" stroke="${c0}" opacity="0.2" points="225.08 35.03 245.4 35.03 248.3 30.39 339.72 30.39 341.9 33.87 361.49 33.87"></polyline>
                <line x1="19.01" y1="14.15" x2="111.88" y2="14.15" id="路径" stroke="${c0}" opacity="0.2"></line>
                <polyline id="路径" stroke="${c0}" opacity="0.2" points="62.54 7.19 148.17 7.19 151.07 11.83 169.93 11.83"></polyline>
                <line x1="116.24" y1="14.15" x2="169.93" y2="14.15" id="路径" stroke="${c0}" opacity="0.2"></line>
                <line x1="82.86" y1="14.15" x2="111.88" y2="14.15" id="路径" stroke="${c1}" stroke-width="2" opacity="0.8"></line>
                <polyline id="路径" stroke="${c1}" stroke-width="2" opacity="0.8" points="173.56 8.35 180.82 8.35 196.06 32.71 221.45 32.71"></polyline>
                <line x1="567.57" y1="14.15" x2="474.69" y2="14.15" id="路径" stroke="${c0}" opacity="0.2"></line>
                <polyline id="路径" stroke="${c0}" opacity="0.2" points="524.03 7.19 438.41 7.19 435.5 11.83 416.64 11.83"></polyline>
                <line x1="470.33" y1="14.15" x2="416.64" y2="14.15" id="路径" stroke="${c0}" opacity="0.2"></line>
                <line x1="503.71" y1="14.15" x2="474.69" y2="14.15" id="路径" stroke="${c1}" stroke-width="2" opacity="0.8"></line>
                <polyline id="路径" stroke="${c1}" stroke-width="2" opacity="0.8" points="413.01 8.35 405.75 8.35 390.52 32.71 365.12 32.71"></polyline>
            </g>
        </g>
         <g id="编组备份" opacity="0.1" transform="translate(10.000000, 5.000000)" fill="#22BBFF" fill-rule="nonzero">
                    <rect id="矩形" x="0" y="0" width="560" height="40"></rect>
         </g>
    </g>
</svg>`

      let bg = 'data:image/svg+xml;base64,' + Base64.encode(svg)
      style['border'] = '1px solid transparent'
      style['border-image'] = 'url(' + bg + ') 1 fill'

      return style
    },
  },
  watch: {
    color: {
      handler(val, oldVal) {
        const { mergeColor } = this
        mergeColor()
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    moreopen() {
      let url = this.moreurl || ''
      if (url) {
        window.open(url, '_blank')
      }
    },
    formatTitle(title) {
      return title
    },
    mergeColor() {
      const { color, defaultColor } = this

      this.mergedColor = deepMerge(deepClone(defaultColor, true), color || [])
    },
  },
}
</script>

<style lang="scss" scoped>
.chart_title {
  line-height: 35px;
  height: 35px;
  white-space: nowrap;
  text-overflow: ellipsis;
  display: inline-block;
  width: 100%;
  text-align: center;
  justify-content: center;
  background-repeat: no-repeat;
  background-size: 80% 100%;
  background-position: center;
  .subtitle {
    width: calc(100% - 100px);
    min-width: 40px;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-block;
    z-index: 2001;
    overflow: hidden;
  }
  .more {
    position: absolute;
    right: 15px;
    height: 100%;
    z-index: 2001;
    cursor: pointer;
  }
}
</style>
